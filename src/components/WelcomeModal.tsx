import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Image,
  Dimensions,
  SafeAreaView,
  Modal,
} from 'react-native';
import {
  Text,
  Button,
  Card,
  IconButton,
  useTheme,
  Avatar,
  List,
} from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';

interface WelcomeModalProps {
  visible: boolean;
  onDismiss: () => void;
}

const { width: screenWidth } = Dimensions.get('window');

const steps = [
  {
    id: 1,
    title: 'Bem-vindo ao My Gym App! 💪',
    subtitle: 'Seu parceiro completo para treinos',
    content:
      'Este aplicativo foi criado para te ajudar a alcançar seus objetivos fitness de forma organizada e eficiente.',
    icon: 'hand-wave',
    image: require('../../assets/splash-icon.png'), // placeholder
  },
  {
    id: 2,
    title: 'Como Iniciar um Treino 🏃‍♂️',
    subtitle: 'Simples e rápido',
    content: '',
    icon: 'play-circle',
    steps: [
      { text: 'Acesse a aba "Treinos" no menu inferior', icon: 'view-grid' },
      {
        text: 'Escolha um plano de treino ou crie o seu próprio',
        icon: 'clipboard-text',
      },
      { text: 'Toque em "Iniciar Treino" para começar', icon: 'play' },
      {
        text: 'Você pode escolher qualquer exercício para começar!',
        icon: 'dumbbell',
      },
    ],
  },
  {
    id: 3,
    title: 'Acompanhe seu Progresso 📊',
    subtitle: 'Veja sua evolução',
    content: '',
    icon: 'chart-line',
    steps: [
      {
        text: 'O app registra automaticamente seus treinos',
        icon: 'check-circle',
      },
      { text: 'Visualize estatísticas na tela inicial', icon: 'chart-bar' },
      { text: 'Acompanhe sua sequência de treinos', icon: 'fire' },
      {
        text: 'Veja seu histórico completo na aba "Relatórios"',
        icon: 'history',
      },
    ],
  },
  {
    id: 4,
    title: 'Configure Lembretes 🔔',
    subtitle: 'Nunca perca um treino',
    content: '',
    icon: 'bell',
    steps: [
      {
        text: 'Configure horários personalizados para cada dia',
        icon: 'clock',
      },
      {
        text: 'Receba notificações mesmo com o app fechado',
        icon: 'bell-outline',
      },
      { text: 'Mensagens motivacionais para te manter focado', icon: 'heart' },
      { text: 'Timer de descanso automático entre exercícios', icon: 'timer' },
    ],
  },
  {
    id: 5,
    title: 'Recursos Avançados ⚡',
    subtitle: 'Maximize seus resultados',
    content: '',
    icon: 'star',
    steps: [
      { text: 'Crie seus próprios exercícios e planos', icon: 'plus-circle' },
      { text: 'Exporte seus dados para backup', icon: 'export' },
      {
        text: 'Acompanhe medidas corporais e progresso físico',
        icon: 'account',
      },
      {
        text: 'Interface adaptável para qualquer dispositivo',
        icon: 'responsive',
      },
    ],
  },
  {
    id: 6,
    title: 'Você está pronto! 🎯',
    subtitle: 'Comece sua jornada fitness',
    content:
      'Agora que você conhece todas as funcionalidades, está na hora de colocar a mão na massa e começar a treinar!',
    icon: 'rocket-launch',
    image: require('../../assets/icon.png'), // placeholder
  },
];

export const WelcomeModal: React.FC<WelcomeModalProps> = ({
  visible,
  onDismiss,
}) => {
  const { colors } = useTheme();
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFinish = () => {
    onDismiss();
  };

  const handleSkip = () => {
    onDismiss();
  };

  const currentStepData = steps[currentStep];
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === steps.length - 1;

  return (
    <Modal visible={visible} onDismiss={onDismiss}>
      <SafeAreaView
        style={[styles.container, { backgroundColor: colors.surface }]}
      >
        <View style={[styles.container, { backgroundColor: colors.surface }]}>
          {/* Header com progresso */}
          <View style={styles.header}>
            <View style={styles.progressContainer}>
              <Text
                variant="bodySmall"
                style={{ color: colors.onSurfaceVariant }}
              >
                {currentStep + 1} de {steps.length}
              </Text>
              <View
                style={[
                  styles.progressBar,
                  { backgroundColor: colors.outline },
                ]}
              >
                <View
                  style={[
                    styles.progressFill,
                    {
                      backgroundColor: colors.primary,
                      width: `${((currentStep + 1) / steps.length) * 100}%`,
                    },
                  ]}
                />
              </View>
            </View>
            <IconButton
              icon="close"
              size={24}
              onPress={handleSkip}
              style={styles.closeButton}
            />
          </View>

          {/* Conteúdo principal */}
          <ScrollView
            style={styles.content}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.stepContent}>
              {/* Ícone ou imagem */}
              <View style={styles.iconContainer}>
                {currentStepData.image ? (
                  <Image
                    source={currentStepData.image}
                    style={styles.stepImage}
                  />
                ) : (
                  <Avatar.Icon
                    size={80}
                    icon={currentStepData.icon}
                    style={{ backgroundColor: colors.primary }}
                  />
                )}
              </View>

              {/* Título e subtítulo */}
              <Text
                variant="headlineSmall"
                style={[styles.title, { color: colors.onSurface }]}
              >
                {currentStepData.title}
              </Text>

              <Text
                variant="bodyLarge"
                style={[styles.subtitle, { color: colors.onSurfaceVariant }]}
              >
                {currentStepData.subtitle}
              </Text>

              {/* Conteúdo */}
              {currentStepData.content && (
                <Text
                  variant="bodyMedium"
                  style={[
                    styles.description,
                    { color: colors.onSurfaceVariant },
                  ]}
                >
                  {currentStepData.content}
                </Text>
              )}

              {/* Lista de passos */}
              {currentStepData.steps && (
                <Card
                  style={[
                    styles.stepsCard,
                    { backgroundColor: colors.surfaceVariant },
                  ]}
                >
                  <Card.Content>
                    {currentStepData.steps.map((step, index) => (
                      <List.Item
                        key={index}
                        title={step.text}
                        left={() => (
                          <Avatar.Icon
                            size={32}
                            icon={step.icon}
                            style={{ backgroundColor: colors.primary }}
                          />
                        )}
                        titleStyle={{ fontSize: 14, lineHeight: 20 }}
                        style={styles.stepItem}
                      />
                    ))}
                  </Card.Content>
                </Card>
              )}

              {/* Dicas adicionais para o último step */}
              {isLastStep && (
                <Card
                  style={[
                    styles.tipsCard,
                    { backgroundColor: colors.primaryContainer },
                  ]}
                >
                  <Card.Content>
                    <Text
                      variant="titleMedium"
                      style={{
                        color: colors.onPrimaryContainer,
                        marginBottom: 8,
                      }}
                    >
                      💡 Dicas para começar:
                    </Text>
                    <Text
                      variant="bodyMedium"
                      style={{
                        color: colors.onPrimaryContainer,
                        lineHeight: 20,
                      }}
                    >
                      • Comece com treinos mais leves se você é iniciante{'\n'}•
                      Mantenha consistência - é melhor treinar 3x por semana do
                      que 1x intensamente{'\n'}• Escute seu corpo e respeite os
                      dias de descanso{'\n'}• Hidrate-se bem antes, durante e
                      após os treinos
                    </Text>
                  </Card.Content>
                </Card>
              )}
            </View>
          </ScrollView>

          {/* Footer com botões */}
          <View style={styles.footer}>
            <View style={styles.buttonContainer}>
              {!isFirstStep && (
                <Button
                  mode="text"
                  onPress={handlePrevious}
                  style={styles.button}
                >
                  Anterior
                </Button>
              )}

              <View style={styles.spacer} />

              {isLastStep ? (
                <Button
                  mode="contained"
                  onPress={handleFinish}
                  style={[styles.button, styles.primaryButton]}
                  contentStyle={styles.buttonContent}
                >
                  Começar!
                </Button>
              ) : (
                <Button
                  mode="contained"
                  onPress={handleNext}
                  style={[styles.button, styles.primaryButton]}
                  contentStyle={styles.buttonContent}
                >
                  Próximo
                </Button>
              )}
            </View>

            {/* Indicadores de pontos */}
            <View style={styles.dotsContainer}>
              {steps.map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.dot,
                    {
                      backgroundColor:
                        index === currentStep ? colors.primary : colors.outline,
                    },
                  ]}
                />
              ))}
            </View>
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modal: {
    margin: 0,
    flex: 1,
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  progressContainer: {
    flex: 1,
    marginRight: 16,
  },
  progressBar: {
    height: 4,
    borderRadius: 2,
    marginTop: 4,
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  closeButton: {
    margin: 0,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  stepContent: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  iconContainer: {
    marginBottom: 24,
  },
  stepImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  title: {
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 16,
  },
  description: {
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  stepsCard: {
    width: '100%',
    marginBottom: 16,
    borderRadius: 12,
  },
  stepItem: {
    paddingVertical: 4,
  },
  tipsCard: {
    width: '100%',
    borderRadius: 12,
    marginTop: 8,
  },
  footer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  button: {
    borderRadius: 12,
  },
  primaryButton: {
    minWidth: 120,
  },
  buttonContent: {
    height: 48,
  },
  spacer: {
    flex: 1,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});

export default WelcomeModal;
