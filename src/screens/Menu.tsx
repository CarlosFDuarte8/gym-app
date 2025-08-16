// um menu completo de opções
import React from "react";
import { View, Text, StyleSheet, ListRenderItem, FlatList, Alert } from "react-native";
import { Divider, List, Badge } from "react-native-paper";
import {} from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from '../contexts/AuthContext';

const MenuScreens = () => {
  const navigation = useNavigation();
  const { user, logout } = useAuth();

  const menuOptions = [
    {
      titleSection: "",
      options: [
        {
          title: user?.name || "Usuário",
          description: user?.email || "email@exemplo.com",
          icon: "account",
          screen: "Profile",
          isAdmin: user?.isAdmin,
        },
      ],
    },
    {
      titleSection: "Atalhos",
      options: [
        {
          title: "Avaliação Física",
          description: "Acesse sua avaliação física",
          icon: "chart-bar",
          screen: "PhysicalAssessment",
        },
        {
          title: "Treinos",
          description: "Acesse seus treinos",
          icon: "dumbbell",
          screen: "Workout",
        },
        {
          title: "Relatórios",
          description: "Acompanhe seu progresso",
          icon: "chart-line",
          screen: "Reports",
        },
      ],
    },
    {
      titleSection: "Gerenciamento",
      options: [
        {
          title: "Categorias",
          description: "Gerencie as categorias de exercícios",
          icon: "folder",
          screen: "CategoryManagement",
        },
        {
          title: "Exercícios",
          description: "Adicione e edite exercícios",
          icon: "dumbbell",
          screen: "ExerciseManagement",
        },
        {
          title: "Planos de Treino",
          description: "Crie e gerencie seus planos",
          icon: "clipboard-text",
          screen: "TrainingPlanManagement",
        },
      ],
    },
    {
      titleSection: "Configurações",
      options: [
        ...(user?.isAdmin ? [{
          title: "Configurações do Sistema",
          description: "Gerenciar usuários e dados do app",
          icon: "cog",
          screen: "Settings",
        }] : []),
        {
          title: "Alterar Senha",
          description: "Altere sua senha",
          icon: "lock",
          screen: "ChangePassword",
        },
        {
          title: "Notificações",
          description: "Gerencie suas notificações",
          icon: "bell",
          screen: "NotificationSettings",
        },
        {
          title: "Tema",
          description: "Altere o tema do aplicativo",
          icon: "palette",
          screen: "ThemeSettings",
        },
      ],
    },
    {
      titleSection: "Ajuda",
      options: [
        {
          title: "FAQ",
          description: "Perguntas frequentes",
          icon: "help-circle",
          screen: "FAQ",
        },
        {
          title: "Suporte",
          description: "Entre em contato com o suporte",
          icon: "lifebuoy",
          screen: "Support",
        },
        {
          title: "Tutorial",
          description: "Como usar o aplicativo",
          icon: "school",
          screen: "Tutorial",
        },
      ],
    },
    {
      titleSection: "Sobre",
      options: [
        {
          title: "Versão do App",
          description: "1.0.0",
          icon: "information",
          screen: "AppVersion",
        },
        {
          title: "Termos de Uso",
          description: "Leia nossos termos de uso",
          icon: "file-document",
          screen: "TermsOfUse",
        },
        {
          title: "Política de Privacidade",
          description: "Como protegemos seus dados",
          icon: "shield-check",
          screen: "PrivacyPolicy",
        },
      ],
    },
    {
      titleSection: "",
      options: [
        {
          title: "Exportar Dados",
          description: "Faça backup dos seus dados",
          icon: "export",
          screen: "ExportData",
        },
        {
          title: "Sair",
          description: "Desconectar da sua conta",
          icon: "logout",
          screen: "Logout",
        },
      ],
    },
  ];

  const handleNavigation = (screen: string) => {
    if(screen === 'Logout') {
      Alert.alert(
        "Sair",
        "Você tem certeza que deseja sair?",
        [
          {
            text: "Cancelar",
            style: "cancel"
          },
          {
            text: "Sair",
            onPress: async () => {
              try {
                await logout();
                // O logout já fará a navegação automática
              } catch (error) {
                Alert.alert("Erro", "Erro ao fazer logout");
              }
            }
          }
        ]
      );
    } else if (screen === 'ExportData') {
      Alert.alert(
        "Exportar Dados",
        "Esta funcionalidade estará disponível em breve.",
        [{ text: "OK", style: "default" }]
      );
    } else if (['ChangePassword',  'ThemeSettings', 'FAQ', 'Support', 'Tutorial', 'AppVersion', 'TermsOfUse', 'PrivacyPolicy', ].includes(screen)) {
      Alert.alert(
        "Em Desenvolvimento",
        "Esta funcionalidade estará disponível em breve.",
        [{ text: "OK", style: "default" }]
      );
    } else {
      (navigation as any).navigate(screen);
    }
  };
  const renderMenuItem: ListRenderItem<(typeof menuOptions)[0]> = ({
    item,
    index,
  }) => (
    <List.Section key={index} title={item.titleSection}>
      <View style={styles.card}>
        {item.options.map((option, idx) => (
          <>
            <List.Item
              key={idx}
              title={option.title}
              description={option.description}
              left={(props) => <List.Icon {...props} icon={option.icon} />}
              right={(props) => <List.Icon {...props} icon="chevron-right" />}
              onPress={() => handleNavigation(option.screen)}
            />
            {idx < item.options.length - 1 ? (
              <Divider style={{ marginLeft: 55 }} />
            ) : null}
          </>
        ))}
      </View>
    </List.Section>
  );
  return (
    <View style={styles.container}>
      {/* renderizar os menus, com o titulo da cessaõ, se houver, depois um card
      onde vai mostra cada options, no lado esquerdo o icone e no no meio o texto e
      no lado um arrow right  */}
      <FlatList
        data={menuOptions}
        renderItem={renderMenuItem}
        keyExtractor={(item, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        // contentContainerStyle={{ padding: 10 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  card: {
    marginVertical: 10,
    backgroundColor: "#fff",
    borderRadius: 8,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    paddingVertical: 8,
    width: "90%",
    alignSelf: "center",
  },
});

export default MenuScreens;
