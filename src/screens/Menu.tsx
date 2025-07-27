// um menu completo de opções
import React from "react";
import { View, Text, StyleSheet, ListRenderItem, FlatList, Alert } from "react-native";
import { Divider, List } from "react-native-paper";
import {} from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

const menuOptions = [
  {
    titleSection: "",
    options: [
      {
        title: "Carlos",
        description: "carlos@duarte.app",
        icon: "account",
        screen: "Profile",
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
        screen: "Workouts",
      },
      {
        title: "Alimentação",
        description: "Acesse seu plano alimentar",
        icon: "food",
        screen: "Nutrition",
      },
    ],
  },
  {
    titleSection: "Configurações",
    options: [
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
        screen: "Notifications",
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
    ],
  },
  {
    titleSection: "",
    options: [
      {
        title: "Sair",
        description: "Desconectar da sua conta",
        icon: "logout",
        screen: "Logout",
      },
    ],
  },
];
const MenuScreens = () => {
    const navigation = useNavigation();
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
                        onPress: () => {
                            // Aqui você pode adicionar a lógica de logout
                            console.log("Usuário saiu");
                            // navigation.navigate('HomeScreen'); // Redireciona para a tela inicial
                        }
                    }
                ]
            );
        }else{
            navigation.navigate(screen);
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
