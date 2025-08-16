import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Alert,
  ScrollView,
  Share,
} from 'react-native';
import {
  Card,
  Title,
  List,
  Button,
  Dialog,
  Portal,
  Text,
  Divider,
  Chip,
  DataTable,
  IconButton,
  Menu,
  ActivityIndicator,
} from 'react-native-paper';
import { useAuth, User } from '../contexts/AuthContext';
import { FormatUtils } from '../utils';

interface SettingsScreenProps {
  navigation: any;
}

const SettingsScreen: React.FC<SettingsScreenProps> = ({ navigation }) => {
  const { 
    user, 
    logout, 
    getAllUsers, 
    deleteUser, 
    resetUserData, 
    exportUserData, 
    importUserData 
  } = useAuth();

  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string>('');
  const [menuVisible, setMenuVisible] = useState<{ [key: string]: boolean }>({});
  
  // Dialogs
  const [confirmDialog, setConfirmDialog] = useState({
    visible: false,
    title: '',
    message: '',
    action: () => {},
  });

  useEffect(() => {
    if (user?.isAdmin) {
      loadUsers();
    }
  }, [user]);

  const loadUsers = async () => {
    if (!user?.isAdmin) return;
    
    try {
      setLoading(true);
      const allUsers = await getAllUsers();
      setUsers(allUsers);
    } catch (error) {
      Alert.alert('Erro', 'Erro ao carregar usuários');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Confirmar Logout',
      'Tem certeza que deseja sair?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Sair', style: 'destructive', onPress: logout },
      ]
    );
  };

  const handleResetData = (userId?: string) => {
    const targetUser = userId ? users.find(u => u.id === userId) : user;
    const userName = targetUser?.name || 'seus dados';
    
    setConfirmDialog({
      visible: true,
      title: 'Resetar Dados',
      message: `Tem certeza que deseja resetar todos os dados de ${userName}? Esta ação não pode ser desfeita. Apenas as categorias padrão serão mantidas.`,
      action: async () => {
        try {
          setLoading(true);
          const result = await resetUserData(userId);
          if (result.success) {
            Alert.alert('Sucesso', 'Dados resetados com sucesso!');
            if (user?.isAdmin && userId) {
              loadUsers();
            }
          } else {
            Alert.alert('Erro', result.error || 'Erro ao resetar dados');
          }
        } catch (error) {
          Alert.alert('Erro', 'Erro interno do sistema');
        } finally {
          setLoading(false);
        }
      },
    });
  };

  const handleExportData = async (userId?: string) => {
    try {
      setLoading(true);
      const result = await exportUserData(userId);
      
      if (result.success && result.data) {
        const jsonString = JSON.stringify(result.data, null, 2);
        const targetUser = userId ? users.find(u => u.id === userId) : user;
        const fileName = `gym-data-${targetUser?.name?.replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}.json`;
        
        try {
          await Share.share({
            title: 'Exportar Dados do Gym App',
            message: `Dados exportados em ${new Date().toLocaleString('pt-BR')}`,
            url: `data:application/json;base64,${btoa(jsonString)}`,
          });
        } catch (shareError) {
          // Fallback: mostrar dados em alert (para desenvolvimento)
          Alert.alert(
            'Dados Exportados',
            `Os dados foram exportados com sucesso. Em um ambiente de produção, seria salvo como: ${fileName}`,
            [
              { text: 'OK' },
              { 
                text: 'Ver JSON', 
                onPress: () => Alert.alert('Dados JSON', jsonString.substring(0, 500) + '...') 
              }
            ]
          );
        }
      } else {
        Alert.alert('Erro', result.error || 'Erro ao exportar dados');
      }
    } catch (error) {
      Alert.alert('Erro', 'Erro interno do sistema');
    } finally {
      setLoading(false);
    }
  };

  const handleImportData = (userId?: string) => {
    Alert.alert(
      'Importar Dados',
      'Esta funcionalidade permite importar dados de um backup. Em um app completo, seria implementado um seletor de arquivos.',
      [
        { text: 'Cancelar' },
        { 
          text: 'Simular Import', 
          onPress: () => {
            Alert.alert('Info', 'Funcionalidade de importação simulada. Em produção, permitiria selecionar arquivo JSON.');
          }
        }
      ]
    );
  };

  const handleDeleteUser = (targetUser: User) => {
    if (targetUser.id === user?.id) {
      Alert.alert('Erro', 'Você não pode deletar sua própria conta');
      return;
    }

    setConfirmDialog({
      visible: true,
      title: 'Deletar Usuário',
      message: `Tem certeza que deseja deletar o usuário ${targetUser.name}? Esta ação não pode ser desfeita e todos os dados do usuário serão perdidos.`,
      action: async () => {
        try {
          setLoading(true);
          const result = await deleteUser(targetUser.id);
          if (result.success) {
            Alert.alert('Sucesso', 'Usuário deletado com sucesso!');
            loadUsers();
          } else {
            Alert.alert('Erro', result.error || 'Erro ao deletar usuário');
          }
        } catch (error) {
          Alert.alert('Erro', 'Erro interno do sistema');
        } finally {
          setLoading(false);
        }
      },
    });
  };

  const toggleMenu = (userId: string) => {
    setMenuVisible(prev => ({
      ...prev,
      [userId]: !prev[userId],
    }));
  };

  const renderUserActions = (targetUser: User) => (
    <Menu
      visible={menuVisible[targetUser.id] || false}
      onDismiss={() => toggleMenu(targetUser.id)}
      anchor={
        <IconButton
          icon="dots-vertical"
          onPress={() => toggleMenu(targetUser.id)}
          size={20}
        />
      }
    >
      <Menu.Item
        onPress={() => {
          toggleMenu(targetUser.id);
          handleExportData(targetUser.id);
        }}
        title="Exportar Dados"
        leadingIcon="download"
      />
      <Menu.Item
        onPress={() => {
          toggleMenu(targetUser.id);
          handleImportData(targetUser.id);
        }}
        title="Importar Dados"
        leadingIcon="upload"
      />
      <Menu.Item
        onPress={() => {
          toggleMenu(targetUser.id);
          handleResetData(targetUser.id);
        }}
        title="Resetar Dados"
        leadingIcon="refresh"
      />
      {targetUser.id !== user?.id && (
        <Menu.Item
          onPress={() => {
            toggleMenu(targetUser.id);
            handleDeleteUser(targetUser);
          }}
          title="Deletar Usuário"
          leadingIcon="delete"
        />
      )}
    </Menu>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Informações do Usuário */}
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{user?.name}</Text>
            <Text style={styles.userEmail}>{user?.email}</Text>
            {user?.isAdmin && (
              <Chip icon="crown" style={styles.adminChip}>
                Administrador
              </Chip>
            )}
          </View>
        </Card.Content>
      </Card>

      {/* Ações do Usuário */}
      <Card style={styles.card}>
        <Card.Content>
          <Title>Meus Dados</Title>
          
          <List.Item
            title="Exportar Dados"
            description="Fazer backup dos seus dados"
            left={(props) => <List.Icon {...props} icon="download" />}
            onPress={() => handleExportData()}
          />
          
          <List.Item
            title="Importar Dados"
            description="Restaurar dados de um backup"
            left={(props) => <List.Icon {...props} icon="upload" />}
            onPress={() => handleImportData()}
          />
          
          <List.Item
            title="Resetar Dados"
            description="Limpar todos os dados (manter categorias)"
            left={(props) => <List.Icon {...props} icon="refresh" />}
            onPress={() => handleResetData()}
          />
        </Card.Content>
      </Card>

      {/* Gerenciamento de Usuários (Admin) */}
      {user?.isAdmin && (
        <Card style={styles.card}>
          <Card.Content>
            <View style={styles.adminHeader}>
              <Title>Gerenciar Usuários</Title>
              <Button
                mode="outlined"
                onPress={loadUsers}
                loading={loading}
                icon="refresh"
              >
                Atualizar
              </Button>
            </View>

            {loading ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" />
                <Text style={styles.loadingText}>Carregando usuários...</Text>
              </View>
            ) : (
              <DataTable>
                <DataTable.Header>
                  <DataTable.Title>Nome</DataTable.Title>
                  <DataTable.Title>Email</DataTable.Title>
                  <DataTable.Title>Último Login</DataTable.Title>
                  <DataTable.Title numeric>Ações</DataTable.Title>
                </DataTable.Header>

                {users.map((targetUser) => (
                  <DataTable.Row key={targetUser.id}>
                    <DataTable.Cell>
                      <View>
                        <Text>{targetUser.name}</Text>
                        {targetUser.isAdmin && (
                          <Chip icon="crown" compact style={styles.miniAdminChip}>
                            Admin
                          </Chip>
                        )}
                      </View>
                    </DataTable.Cell>
                    <DataTable.Cell>{targetUser.email}</DataTable.Cell>
                    <DataTable.Cell>
                      {FormatUtils.formatDate(targetUser.lastLogin)}
                    </DataTable.Cell>
                    <DataTable.Cell numeric>
                      {renderUserActions(targetUser)}
                    </DataTable.Cell>
                  </DataTable.Row>
                ))}
              </DataTable>
            )}

            <Text style={styles.userCount}>
              Total de usuários: {users.length}
            </Text>
          </Card.Content>
        </Card>
      )}

      {/* Configurações */}
      <Card style={styles.card}>
        <Card.Content>
          <Title>Configurações</Title>
          
          <List.Item
            title="Sobre o App"
            description="Versão 1.0.0 - My Gym App"
            left={(props) => <List.Icon {...props} icon="information" />}
            onPress={() => Alert.alert('Sobre', 'My Gym App v1.0.0\nDesenvolvido por Carlos Duarte')}
          />
          
          <Divider style={styles.divider} />
          
          <Button
            mode="contained"
            onPress={handleLogout}
            icon="logout"
            style={styles.logoutButton}
          >
            Sair
          </Button>
        </Card.Content>
      </Card>

      {/* Dialog de Confirmação */}
      <Portal>
        <Dialog
          visible={confirmDialog.visible}
          onDismiss={() => setConfirmDialog(prev => ({ ...prev, visible: false }))}
        >
          <Dialog.Title>{confirmDialog.title}</Dialog.Title>
          <Dialog.Content>
            <Text>{confirmDialog.message}</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button
              onPress={() => setConfirmDialog(prev => ({ ...prev, visible: false }))}
            >
              Cancelar
            </Button>
            <Button
              onPress={() => {
                setConfirmDialog(prev => ({ ...prev, visible: false }));
                confirmDialog.action();
              }}
              mode="contained"
            >
              Confirmar
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  card: {
    marginBottom: 16,
    elevation: 2,
  },
  userInfo: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 16,
    color: '#666',
    marginBottom: 12,
  },
  adminChip: {
    backgroundColor: '#FFD700',
  },
  adminHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  loadingText: {
    marginTop: 16,
    color: '#666',
  },
  miniAdminChip: {
    marginTop: 4,
    height: 20,
    backgroundColor: '#FFD700',
  },
  userCount: {
    textAlign: 'center',
    marginTop: 16,
    color: '#666',
    fontSize: 14,
  },
  divider: {
    marginVertical: 16,
  },
  logoutButton: {
    marginTop: 16,
    backgroundColor: '#F44336',
  },
});

export default SettingsScreen;
