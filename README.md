# 🏋️‍♂️ My Gym App

Um aplicativo completo e profissional para gerenciamento de academia e treinos, desenvolvido em React Native com Expo.

## 📱 Sobre o Projeto

O **My Gym App** é uma solução abrangente para o gerenciamento de atividades de academia, oferecendo funcionalidades completas para:

- **Gestão de Categorias de Exercícios**: Organize exercícios por grupos musculares
- **Cadastro de Exercícios**: Base completa com instruções, imagens e detalhes técnicos
- **Planos de Treino**: Criação e gerenciamento de rotinas personalizadas
- **Acompanhamento de Progresso**: Relatórios detalhados e estatísticas
- **Avaliação Física**: Controle de medidas corporais e evolução

## ✨ Funcionalidades

### 🎯 Principais Features

- **Dashboard Intuitivo**: Visão geral do progresso e estatísticas
- **Gerenciamento Completo**: CRUD para categorias, exercícios e planos
- **Interface Profissional**: Design moderno usando Material Design
- **Offline First**: Funciona sem conexão com internet
- **Backup Local**: Dados salvos com AsyncStorage
- **Navegação Fluida**: React Navigation com tabs e stack

### 📊 Funcionalidades Avançadas

- **Relatórios Detalhados**: Gráficos de progresso semanal/mensal
- **Sistema de Conquistas**: Gamificação para motivar usuários
- **Calculadora de IMC**: Ferramentas de saúde integradas
- **Timer de Descanso**: Controle de intervalos entre séries
- **Seletor de Imagens**: Capture ou selecione fotos para exercícios
- **Busca Avançada**: Filtros por categoria, dificuldade e tipo

## 🛠️ Tecnologias Utilizadas

### Core
- **React Native** 0.79.5
- **Expo** ~53.0.20
- **TypeScript** ~5.8.3

### Navegação
- **React Navigation** 7.x
- **Bottom Tabs Navigator**
- **Stack Navigator**

### UI/UX
- **React Native Paper** 5.14.5
- **React Native Vector Icons**
- **React Native Animatable**
- **Expo Linear Gradient**

### Funcionalidades
- **AsyncStorage** - Persistência de dados
- **Expo Image Picker** - Seleção de imagens
- **React Native Charts** - Gráficos e relatórios
- **React Native Calendars** - Calendário de treinos
- **Date-fns** - Manipulação de datas

## 📁 Estrutura do Projeto

```
my-gym-app/
├── src/
│   ├── screens/          # Telas do aplicativo
│   │   ├── Auth.tsx
│   │   ├── Home.tsx
│   │   ├── Menu.tsx
│   │   ├── Workout.tsx
│   │   ├── WorkoutDetail.tsx
│   │   ├── PhysicalAssessment.tsx
│   │   ├── CategoryManagement.tsx
│   │   ├── ExerciseManagement.tsx
│   │   ├── TrainingPlanManagement.tsx
│   │   ├── TrainingPlanDetail.tsx
│   │   └── Reports.tsx
│   ├── navigation/       # Configuração de navegação
│   │   ├── index.tsx
│   │   ├── app.navigation.tsx
│   │   ├── auth.navigation.tsx
│   │   └── bottom.navigation.tsx
│   ├── mocks/           # Dados de exemplo
│   │   └── gym.ts
│   ├── theme/           # Tema e estilos
│   │   └── index.ts
│   └── utils/           # Utilitários e constantes
│       ├── constants.ts
│       └── index.ts
├── assets/              # Recursos estáticos
├── App.tsx             # Componente principal
├── index.ts            # Ponto de entrada
├── package.json        # Dependências
├── tsconfig.json       # Configuração TypeScript
└── README.md          # Documentação
```

## 🚀 Como Executar

### Pré-requisitos

- Node.js (versão 16 ou superior)
- npm ou yarn
- Expo CLI (`npm install -g @expo/cli`)
- Dispositivo físico ou emulador

### Instalação

1. **Clone o repositório**
```bash
git clone https://github.com/username/my-gym-app.git
cd my-gym-app
```

2. **Instale as dependências**
```bash
npm install
# ou
yarn install
```

3. **Inicie o projeto**
```bash
npm start
# ou
yarn start
```

4. **Execute no dispositivo**
- Para Android: `npm run android`
- Para iOS: `npm run ios`
- Para Web: `npm run web`

## 📱 Telas do Aplicativo

### 🏠 Tela Principal (Home)
- Dashboard com estatísticas gerais
- Resumo de treinos da semana
- Acesso rápido às principais funcionalidades

### 💪 Workout
- Lista de planos de treino disponíveis
- Iniciação de treinos
- Timer e controle de progresso

### 📋 Gerenciamento
- **Categorias**: CRUD completo para grupos musculares
- **Exercícios**: Cadastro com imagens, instruções e detalhes
- **Planos de Treino**: Criação de rotinas personalizadas

### 📊 Relatórios
- Gráficos de progresso
- Estatísticas de treinos
- Histórico de atividades
- Sistema de conquistas

### 📏 Avaliação Física
- Registro de medidas corporais
- Cálculo automático de IMC
- Acompanhamento de evolução

### ⚙️ Menu
- Configurações do aplicativo
- Perfil do usuário
- Informações sobre o app

## 🎨 Design System

### Cores Principais
- **Primary**: #6200EE (Roxo Material)
- **Secondary**: #03DAC6 (Teal)
- **Success**: #4CAF50 (Verde)
- **Warning**: #FF9800 (Laranja)
- **Error**: #F44336 (Vermelho)

## 💾 Persistência de Dados

O aplicativo utiliza **AsyncStorage** para salvar dados localmente:

- Categorias de exercícios
- Base de exercícios
- Planos de treino
- Histórico de workouts
- Perfil do usuário
- Configurações

## 🔧 Configurações

### Constantes Globais
O arquivo `src/utils/constants.ts` contém:
- Configurações do app
- Chaves do AsyncStorage
- Níveis de dificuldade e intensidade
- Tipos de treino
- Grupos musculares
- Equipamentos

### Utilitários
O arquivo `src/utils/index.ts` oferece:
- Funções de formatação
- Cálculos (IMC, calorias, volume)
- Validações de formulário
- Manipulação de arrays
- Utilities de data/hora

## 👨‍💻 Autor

**Carlos Duarte**
- Email: carlos@duarte.app
- GitHub: [@carlosduarte](https://github.com/carlosduarte)

---

**🏋️‍♂️ Desenvolvido com 💪 para transformar sua jornada fitness!**
# gym-app
