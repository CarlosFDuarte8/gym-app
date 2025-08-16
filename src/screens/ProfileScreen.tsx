import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Alert,
  Share,
} from 'react-native';
import {
  Text,
  Card,
  Button,
  Avatar,
  useTheme,
  List,
  Divider,
  Switch,
  Dialog,
  Portal,
  TextInput,
  ActivityIndicator,
  Snackbar,
} from 'react-native-paper';
import { useAuth } from '../contexts/AuthContext';
import { useNotifications } from '../contexts/NotificationContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../utils/constants';

interface UserStats {
  totalWorkouts: number;
  totalTime: number; // em minutos
  currentStreak: number;
  longestStreak: number;
  joinDate: string;
  favoriteTime: string;
}

export const ProfileScreen: React.FC = () => {
  const { colors } = useTheme();
  const { user, logout, exportUserData, importUserData, resetUserData } = useAuth();
  const { settings: notificationSettings, updateSettings, sendTestNotification } = useNotifications();
  
  const [userStats, setUserStats] = useState<UserStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [showExportDialog, setShowExportDialog] = useState(false);
  const [showImportDialog, setShowImportDialog] = useState(false);
  const [showResetDialog, setShowResetDialog] = useState(false);
  const [importData, setImportData] = useState('');
  const [snackbar, setSnackbar] = useState({ visible: false, message: '' });

  // Estados para configurações
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [achievementsEnabled, setAchievementsEnabled] = useState(false);
  const [motivationalEnabled, setMotivationalEnabled] = useState(false);

  useEffect(() => {
    loadUserStats();
    loadNotificationSettings();
  }, []);

  const loadUserStats = async () => {
    if (!user) return;

    try {
      // Carregar estatísticas básicas
      const workoutsKey = `${STORAGE_KEYS.WORKOUT_SESSIONS}_${user.id}`;
      const workoutsData = await AsyncStorage.getItem(workoutsKey);
      const workouts = workoutsData ? JSON.parse(workoutsData) : [];

      const totalWorkouts = workouts.length;
      const totalTime = workouts.reduce((sum: number, workout: any) => sum + (workout.duration || 0), 0);
      
      // Calcular sequência atual e maior sequência
      const { currentStreak, longestStreak } = calculateStreaks(workouts);

      // Horário favorito (mais comum)
      const favoriteTime = calculateFavoriteTime(workouts);

      const stats: UserStats = {
        totalWorkouts,
        totalTime,
        currentStreak,
        longestStreak,
        joinDate: user.createdAt,
        favoriteTime,
      };

      setUserStats(stats);
    } catch (error) {
      console.error('Erro ao carregar estatísticas:', error);
    }
  };

  const loadNotificationSettings = () => {
    if (notificationSettings) {
      setNotificationsEnabled(notificationSettings.enabled);
      setAchievementsEnabled(notificationSettings.achievements.enabled);
      setMotivationalEnabled(notificationSettings.motivational.enabled);
    }
  };

  const calculateStreaks = (workouts: any[]) => {
    if (workouts.length === 0) return { currentStreak: 0, longestStreak: 0 };

    // Ordenar treinos por data
    const sortedWorkouts = workouts
      .filter(w => w.status === 'completed')
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 1;

    for (let i = 1; i < sortedWorkouts.length; i++) {
      const prevDate = new Date(sortedWorkouts[i - 1].date);
      const currDate = new Date(sortedWorkouts[i].date);
      const diffDays = Math.floor((currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24));

      if (diffDays === 1) {
        tempStreak++;
      } else {
        longestStreak = Math.max(longestStreak, tempStreak);
        tempStreak = 1;
      }
    }

    longestStreak = Math.max(longestStreak, tempStreak);

    // Calcular sequência atual
    const today = new Date();
    const lastWorkout = sortedWorkouts[sortedWorkouts.length - 1];
    if (lastWorkout) {
      const lastDate = new Date(lastWorkout.date);
      const diffDays = Math.floor((today.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
      
      if (diffDays <= 1) {
        // Calcular a sequência atual trabalhando para trás
        currentStreak = 1;
        for (let i = sortedWorkouts.length - 2; i >= 0; i--) {
          const curr = new Date(sortedWorkouts[i + 1].date);
          const prev = new Date(sortedWorkouts[i].date);
          const diff = Math.floor((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
          
          if (diff === 1) {
            currentStreak++;
          } else {
            break;
          }
        }
      }
    }

    return { currentStreak, longestStreak };
  };

  const calculateFavoriteTime = (workouts: any[]) => {
    if (workouts.length === 0) return 'Manhã';

    const timeMap: { [key: string]: number } = {};
    
    workouts.forEach(workout => {
      if (workout.startTime) {
        const hour = new Date(workout.startTime).getHours();
        let period;
        
        if (hour >= 5 && hour < 12) period = 'Manhã';
        else if (hour >= 12 && hour < 18) period = 'Tarde';
        else period = 'Noite';
        
        timeMap[period] = (timeMap[period] || 0) + 1;
      }
    });

    return Object.keys(timeMap).reduce((a, b) => timeMap[a] > timeMap[b] ? a : b, 'Manhã');
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    
    if (hours > 0) {
      return `${hours}h ${mins}min`;
    }
    return `${minutes}min`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const handleExportData = async () => {
    setLoading(true);
    try {
      const result = await exportUserData();
      
      if (result.success && result.data) {
        const jsonString = JSON.stringify(result.data, null, 2);
        
        await Share.share({
          message: `Dados do My Gym App - ${user?.name}\n\nExportado em: ${new Date().toLocaleString('pt-BR')}\n\n${jsonString}`,
          title: `Backup - ${user?.name}`,
        });
        
        setSnackbar({ visible: true, message: 'Dados exportados com sucesso!' });
      } else {
        Alert.alert('Erro', result.error || 'Erro ao exportar dados');
      }
    } catch (error) {
      Alert.alert('Erro', 'Erro inesperado ao exportar dados');
    } finally {
      setLoading(false);
      setShowExportDialog(false);
    }
  };

  const handleImportData = async () => {
    if (!importData.trim()) {
      Alert.alert('Erro', 'Por favor, cole os dados de backup');
      return;
    }

    setLoading(true);
    try {
      const parsedData = JSON.parse(importData);
      const result = await importUserData(parsedData);
      
      if (result.success) {
        setSnackbar({ visible: true, message: 'Dados importados com sucesso!' });
        await loadUserStats();
      } else {
        Alert.alert('Erro', result.error || 'Erro ao importar dados');
      }
    } catch (error) {
      Alert.alert('Erro', 'Formato de dados inválido');
    } finally {
      setLoading(false);
      setShowImportDialog(false);
      setImportData('');
    }
  };

  const handleResetData = async () => {
    setLoading(true);
    try {
      const result = await resetUserData();
      
      if (result.success) {
        setSnackbar({ visible: true, message: 'Dados resetados com sucesso!' });
        await loadUserStats();
      } else {
        Alert.alert('Erro', result.error || 'Erro ao resetar dados');
      }
    } catch (error) {
      Alert.alert('Erro', 'Erro inesperado ao resetar dados');
    } finally {
      setLoading(false);
      setShowResetDialog(false);
    }
  };

  const handleNotificationToggle = async (key: string, value: boolean) => {
    if (!notificationSettings) return;

    let newSettings;
    
    switch (key) {
      case 'notifications':
        setNotificationsEnabled(value);
        newSettings = { enabled: value };
        break;
      case 'achievements':
        setAchievementsEnabled(value);
        newSettings = { achievements: { ...notificationSettings.achievements, enabled: value } };
        break;
      case 'motivational':
        setMotivationalEnabled(value);
        newSettings = { motivational: { ...notificationSettings.motivational, enabled: value } };
        break;
      default:
        return;
    }

    await updateSettings(newSettings);
  };

  const handleTestNotification = async () => {
    await sendTestNotification();
    setSnackbar({ visible: true, message: 'Notificação de teste enviada!' });
  };

  const handleLogout = () => {
    Alert.alert(
      'Sair',
      'Tem certeza que deseja sair da sua conta?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Sair', style: 'destructive', onPress: logout },
      ]
    );
  };

  if (!user) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header do perfil */}
        <Card style={[styles.profileCard, { backgroundColor: colors.surfaceVariant }]}>
          <Card.Content style={styles.profileContent}>
            <Avatar.Text
              size={80}
              label={user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
              style={{ backgroundColor: colors.primary }}
            />
            <View style={styles.profileInfo}>
              <Text variant="headlineSmall" style={{ color: colors.onSurface, fontWeight: 'bold' }}>
                {user.name}
              </Text>
              <Text variant="bodyMedium" style={{ color: colors.onSurfaceVariant }}>
                {user.email}
              </Text>
              <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
                Membro desde {formatDate(user.createdAt)}
              </Text>
            </View>
          </Card.Content>
        </Card>

        {/* Estatísticas */}
        {userStats && (
          <Card style={styles.card}>
            <Card.Title title="Suas Estatísticas" left={(props) => <Avatar.Icon {...props} icon="chart-line" />} />
            <Card.Content>
              <View style={styles.statsGrid}>
                <View style={styles.statItem}>
                  <Text variant="headlineMedium" style={{ color: colors.primary, fontWeight: 'bold' }}>
                    {userStats.totalWorkouts}
                  </Text>
                  <Text variant="bodySmall">Treinos</Text>
                </View>
                <View style={styles.statItem}>
                  <Text variant="headlineMedium" style={{ color: colors.primary, fontWeight: 'bold' }}>
                    {formatDuration(userStats.totalTime)}
                  </Text>
                  <Text variant="bodySmall">Tempo Total</Text>
                </View>
                <View style={styles.statItem}>
                  <Text variant="headlineMedium" style={{ color: colors.primary, fontWeight: 'bold' }}>
                    {userStats.currentStreak}
                  </Text>
                  <Text variant="bodySmall">Sequência Atual</Text>
                </View>
                <View style={styles.statItem}>
                  <Text variant="headlineMedium" style={{ color: colors.primary, fontWeight: 'bold' }}>
                    {userStats.longestStreak}
                  </Text>
                  <Text variant="bodySmall">Maior Sequência</Text>
                </View>
              </View>
              <Divider style={styles.divider} />
              <Text variant="bodyMedium" style={{ color: colors.onSurfaceVariant }}>
                Horário favorito: <Text style={{ fontWeight: 'bold' }}>{userStats.favoriteTime}</Text>
              </Text>
            </Card.Content>
          </Card>
        )}

        {/* Configurações de Notificação */}
        <Card style={styles.card}>
          <Card.Title title="Notificações" left={(props) => <Avatar.Icon {...props} icon="bell" />} />
          <Card.Content>
            <List.Item
              title="Notificações Gerais"
              description="Ativar/desativar todas as notificações"
              right={() => (
                <Switch
                  value={notificationsEnabled}
                  onValueChange={(value) => handleNotificationToggle('notifications', value)}
                />
              )}
            />
            <List.Item
              title="Conquistas"
              description="Notificações de conquistas desbloqueadas"
              right={() => (
                <Switch
                  value={achievementsEnabled}
                  onValueChange={(value) => handleNotificationToggle('achievements', value)}
                />
              )}
            />
            <List.Item
              title="Mensagens Motivacionais"
              description="Receber mensagens de encorajamento"
              right={() => (
                <Switch
                  value={motivationalEnabled}
                  onValueChange={(value) => handleNotificationToggle('motivational', value)}
                />
              )}
            />
            <Button
              mode="outlined"
              onPress={handleTestNotification}
              style={styles.testButton}
              icon="test-tube"
            >
              Testar Notificação
            </Button>
          </Card.Content>
        </Card>

        {/* Dados e Backup */}
        <Card style={styles.card}>
          <Card.Title title="Dados e Backup" left={(props) => <Avatar.Icon {...props} icon="database" />} />
          <Card.Content>
            <List.Item
              title="Exportar Dados"
              description="Fazer backup dos seus dados"
              left={(props) => <List.Icon {...props} icon="export" />}
              onPress={() => setShowExportDialog(true)}
            />
            <List.Item
              title="Importar Dados"
              description="Restaurar dados de um backup"
              left={(props) => <List.Icon {...props} icon="import" />}
              onPress={() => setShowImportDialog(true)}
            />
            <List.Item
              title="Resetar Dados"
              description="Apagar todos os dados e começar do zero"
              left={(props) => <List.Icon {...props} icon="delete-sweep" />}
              onPress={() => setShowResetDialog(true)}
            />
          </Card.Content>
        </Card>

        {/* Sair */}
        <Card style={styles.card}>
          <Card.Content>
            <Button
              mode="contained"
              onPress={handleLogout}
              style={[styles.logoutButton, { backgroundColor: colors.error }]}
              icon="logout"
            >
              Sair da Conta
            </Button>
          </Card.Content>
        </Card>
      </ScrollView>

      {/* Dialogs */}
      <Portal>
        {/* Export Dialog */}
        <Dialog visible={showExportDialog} onDismiss={() => setShowExportDialog(false)}>
          <Dialog.Title>Exportar Dados</Dialog.Title>
          <Dialog.Content>
            <Text variant="bodyMedium">
              Isso criará um backup completo dos seus dados que você pode salvar ou compartilhar.
              Inclui treinos, progresso, configurações e estatísticas.
            </Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setShowExportDialog(false)}>Cancelar</Button>
            <Button onPress={handleExportData} loading={loading}>Exportar</Button>
          </Dialog.Actions>
        </Dialog>

        {/* Import Dialog */}
        <Dialog visible={showImportDialog} onDismiss={() => setShowImportDialog(false)}>
          <Dialog.Title>Importar Dados</Dialog.Title>
          <Dialog.Content>
            <Text variant="bodyMedium" style={{ marginBottom: 16 }}>
              Cole aqui os dados de backup que você deseja importar:
            </Text>
            <TextInput
              mode="outlined"
              placeholder="Cole os dados de backup aqui..."
              value={importData}
              onChangeText={setImportData}
              multiline
              numberOfLines={4}
            />
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setShowImportDialog(false)}>Cancelar</Button>
            <Button onPress={handleImportData} loading={loading}>Importar</Button>
          </Dialog.Actions>
        </Dialog>

        {/* Reset Dialog */}
        <Dialog visible={showResetDialog} onDismiss={() => setShowResetDialog(false)}>
          <Dialog.Title>Resetar Dados</Dialog.Title>
          <Dialog.Content>
            <Text variant="bodyMedium">
              ⚠️ Esta ação irá apagar TODOS os seus dados permanentemente, incluindo:
              {'\n\n'}• Histórico de treinos{'\n'}• Progresso e estatísticas{'\n'}• Exercícios personalizados{'\n'}• Planos de treino{'\n\n'}
              Esta ação não pode ser desfeita!
            </Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setShowResetDialog(false)}>Cancelar</Button>
            <Button 
              onPress={handleResetData} 
              loading={loading}
              buttonColor={colors.error}
              textColor={colors.onError}
            >
              Resetar
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>

      {/* Snackbar */}
      <Snackbar
        visible={snackbar.visible}
        onDismiss={() => setSnackbar({ visible: false, message: '' })}
        duration={3000}
      >
        {snackbar.message}
      </Snackbar>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileCard: {
    margin: 16,
    borderRadius: 12,
  },
  profileContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileInfo: {
    marginLeft: 16,
    flex: 1,
  },
  card: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 12,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  statItem: {
    alignItems: 'center',
    width: '48%',
    marginBottom: 16,
  },
  divider: {
    marginBottom: 16,
  },
  testButton: {
    marginTop: 16,
    borderRadius: 8,
  },
  logoutButton: {
    borderRadius: 8,
  },
});

export default ProfileScreen;
