import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Animated,
  Easing,
  Vibration,
} from 'react-native';
import {
  Text,
  Button,
  Card,
  Avatar,
  useTheme,
  Divider,
  Chip,
  IconButton,
  ProgressBar,
  Modal,
  Portal,
} from 'react-native-paper';
import { useWorkout } from '../contexts/WorkoutContext';
import { useTrainingPlans } from '../contexts/TrainingPlanContext';
import { useAuth } from '../contexts/AuthContext';
import { TrainingPlan, Exercise } from '../types/workout';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../utils/constants';
import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation';

// Tipagens para compatibilidade com o código existente
type ActiveExercise = {
  exerciseId: number;
  sets: number;
  reps: number;
  currentSet: number;
  completed: boolean;
  name: string;
  description: string;
};

// Tipo para props da tela
type WorkoutDetailScreenProps = {
  route: RouteProp<RootStackParamList, 'WorkoutDetail'>;
  navigation: StackNavigationProp<RootStackParamList, 'WorkoutDetail'>;
};

const WorkoutDetailScreen = ({ route, navigation }: WorkoutDetailScreenProps) => {
  const { colors } = useTheme();
  const { plan } = route.params as { plan: TrainingPlan };
  const { user } = useAuth();
  const { 
    startWorkout: contextStartWorkout, 
    completeWorkout, 
    completeSet: contextCompleteSet, 
    restTimer, 
    startRestTimer, 
    stopRestTimer 
  } = useWorkout();
  const { getExerciseById } = useTrainingPlans();

  // Estado do treino
  const [activeExercises, setActiveExercises] = useState<ActiveExercise[]>([]);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [currentSet, setCurrentSet] = useState(1);
  const [workoutStarted, setWorkoutStarted] = useState(false);
  const [workoutCompleted, setWorkoutCompleted] = useState(false);
  const [isResting, setIsResting] = useState(false);
  const [showStartModal, setShowStartModal] = useState(true);
  const [rating, setRating] = useState(5); // Avaliação padrão do treino

  // Animação
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  // Funções de manipulação de estado do workout
  const handleNextSet = useCallback(() => {
    if (activeExercises.length > 0 && currentExerciseIndex < activeExercises.length) {
      if (currentSet === activeExercises[currentExerciseIndex].sets) {
        // Próximo exercício
        setCurrentExerciseIndex(currentExerciseIndex + 1);
        setCurrentSet(1);
      } else {
        // Próximo set
        setCurrentSet(currentSet + 1);
      }
    }
  }, [activeExercises, currentExerciseIndex, currentSet]);
  
  const handleFinishWorkout = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleRestTimer = useCallback(() => {
    setIsResting(true);
    startRestTimer(plan.restTime);
    Vibration.vibrate([200, 100, 200]);
  }, [plan.restTime, startRestTimer]);

  const handleStartWorkout = useCallback(() => {
    if (plan) {
      contextStartWorkout(plan);
      setWorkoutStarted(true);
      setShowStartModal(false);
      Vibration.vibrate(100);
    }
  }, [plan, contextStartWorkout]);

  const handleCompleteSet = useCallback(() => {
    // Vibrar para feedback
    Vibration.vibrate(100);

    contextCompleteSet(currentExerciseIndex, currentSet)
      .then(() => {
        const updatedExercises = [...activeExercises];
        const currentEx = updatedExercises[currentExerciseIndex];

        // Se for o último set do exercício, marca como completed
        if (currentSet === currentEx.sets) {
          updatedExercises[currentExerciseIndex] = {
            ...currentEx,
            completed: true,
          };
          setActiveExercises(updatedExercises);
        }

        // Sempre inicia descanso após concluir um set
        setIsResting(true);
        startRestTimer(plan.restTime);
        Vibration.vibrate([200, 100, 200]);
      })
      .catch(error => {
        console.error('Erro ao completar set:', error);
      });
  }, [activeExercises, currentExerciseIndex, currentSet, contextCompleteSet, plan.restTime, startRestTimer]);

  // Inicializar exercícios
  useEffect(() => {
    const loadExerciseDetails = async () => {
      try {
        // Carregar exercícios do storage
        let exercisesList: Exercise[] = [];
        if (user) {
          const exercisesData = await AsyncStorage.getItem(`${STORAGE_KEYS.EXERCISES}_${user.id}`);
          console.log('Exercícios carregados do storage:', exercisesData);
          if (exercisesData) {
            exercisesList = JSON.parse(exercisesData);
          }
        }
        
        const initializedExercises = plan.exercises.map((ex) => {
          // Primeiro tenta buscar do contexto
          let exerciseDetails = getExerciseById(ex.exerciseId);
          
          // Se não encontrar, busca na lista carregada do storage
          if (!exerciseDetails) {
            exerciseDetails = exercisesList.find(e => e.exerciseId === ex.exerciseId);
          }
          
          return {
            ...ex,
            currentSet: 1,
            completed: false,
            name: exerciseDetails?.name || 'Exercício',
            description: exerciseDetails?.description || '',
          };
        });
        setActiveExercises(initializedExercises);
      } catch (error) {
        console.error('Erro ao carregar detalhes dos exercícios:', error);
      }
    };
    
    loadExerciseDetails();
  }, [plan, user, getExerciseById]);

  // Função para avançar para o próximo set/exercício
  const advanceSession = useCallback(() => {
    setIsResting(false);
    if (activeExercises.length > 0 && currentExerciseIndex < activeExercises.length) {
      const currentEx = activeExercises[currentExerciseIndex];
      if (currentSet === currentEx.sets) {
        // Se for o último exercício, finalizar treino
        if (currentExerciseIndex === activeExercises.length - 1) {
          completeWorkout(rating)
            .then(() => {
              setWorkoutCompleted(true);
            })
            .catch(error => {
              console.error('Erro ao completar o treino:', error);
            });
          return;
        }
        // Próximo exercício
        setCurrentExerciseIndex(currentExerciseIndex + 1);
        setCurrentSet(1);
      } else {
        // Próximo set
        setCurrentSet(currentSet + 1);
      }
    }
  }, [activeExercises, currentExerciseIndex, currentSet, completeWorkout, rating]);

  // Observar o restTimer do contexto
  useEffect(() => {
    if (restTimer && restTimer.remaining === 0 && isResting) {
      advanceSession();
    }
  }, [restTimer, isResting, advanceSession]);

  // Animação ao iniciar
  useEffect(() => {
    if (workoutStarted) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 500,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [workoutStarted, fadeAnim, scaleAnim]);

  const currentExercise = activeExercises[currentExerciseIndex] || {};
  const progress = workoutStarted
    ? currentExerciseIndex / activeExercises.length +
      currentSet /
        (activeExercises[currentExerciseIndex]?.sets || 1) /
        activeExercises.length
    : 0;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Cabeçalho */}
      <View style={styles.header}>
        <Text
          variant="titleLarge"
          style={[styles.title, { color: colors.onSurface }]}
        >
          {plan.name}
        </Text>
        <Text variant="bodyMedium" style={{ color: colors.onSurfaceVariant }}>
          {plan.description}
        </Text>
      </View>

      {/* Barra de progresso */}
      <ProgressBar
        progress={progress}
        color={colors.primary}
        style={styles.progressBar}
      />

      {/* Conteúdo principal */}
      <ScrollView contentContainerStyle={styles.content}>
        {!workoutStarted ? (
          // Pré-visualização do treino
          <View style={styles.previewContainer}>
            <Text
              variant="titleMedium"
              style={[styles.sectionTitle, { color: colors.onSurface }]}
            >
              Exercícios do Treino
            </Text>

            {activeExercises.map((exercise, index) => (
              <Card
                key={index}
                style={[
                  styles.exerciseCard,
                  { backgroundColor: colors.surfaceVariant },
                ]}
              >
                <Card.Title
                  title={`${index + 1}. ${exercise.name}`}
                  subtitle={`${exercise.sets} séries de ${exercise.reps} repetições`}
                  left={(props) => (
                    <Avatar.Text {...props} label={`${index + 1}`} />
                  )}
                />
                <Card.Content>
                  <Text
                    variant="bodyMedium"
                    style={{ color: colors.onSurfaceVariant }}
                  >
                    {exercise.description}
                  </Text>
                </Card.Content>
              </Card>
            ))}
          </View>
        ) : workoutCompleted ? (
          // Treino completo
          <View style={styles.completedContainer}>
            <Avatar.Icon
              size={120}
              icon="check-circle"
              style={{ backgroundColor: colors.primary }}
            />
            <Text
              variant="headlineMedium"
              style={[styles.completedText, { color: colors.onSurface }]}
            >
              Treino Concluído!
            </Text>
            <Text
              variant="bodyLarge"
              style={{
                color: colors.onSurfaceVariant,
                textAlign: 'center',
                marginTop: 8,
              }}
            >
              Você completou todos os exercícios do treino.
            </Text>
            
            <Text
              variant="bodyLarge"
              style={{
                color: colors.onSurfaceVariant,
                textAlign: 'center',
                marginTop: 24,
                marginBottom: 8
              }}
            >
              Como foi seu treino?
            </Text>
            
            <View style={styles.ratingContainer}>
              {[1, 2, 3, 4, 5].map((star) => (
                <IconButton
                  key={star}
                  icon={star <= rating ? "star" : "star-outline"}
                  iconColor={star <= rating ? colors.primary : colors.outline}
                  size={32}
                  onPress={() => setRating(star)}
                />
              ))}
            </View>
            
            <Button
              mode="contained"
              onPress={handleFinishWorkout}
              style={styles.finishButton}
              labelStyle={styles.finishButtonLabel}
            >
              Voltar para a Home
            </Button>
          </View>
        ) : isResting ? (
          // Tela de descanso
          <Animated.View
            style={[
              styles.restContainer,
              { backgroundColor: colors.surfaceVariant },
              { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
            ]}
          >
            <Text
              variant="displayMedium"
              style={[styles.restTimer, { color: colors.primary }]}
            >
              {restTimer ? restTimer.remaining : 0}
            </Text>
            <Text
              variant="titleLarge"
              style={[styles.restText, { color: colors.onSurface }]}
            >
              Descanso
            </Text>
            <Text
              variant="bodyLarge"
              style={{ color: colors.onSurfaceVariant, marginTop: 8 }}
            >
              Próximo:{' '}
              {activeExercises[currentExerciseIndex + 1]?.name ||
                'Finalizar treino'}
            </Text>
            <Button
              mode="outlined"
              onPress={() => {
                stopRestTimer();
                advanceSession();
              }}
              style={styles.skipRestButton}
            >
              Pular Descanso
            </Button>
          </Animated.View>
        ) : (
          // Tela de exercício ativo
          <Animated.View
            style={[
              styles.exerciseContainer,
              { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
            ]}
          >
            <Text
              variant="titleLarge"
              style={[styles.currentExerciseTitle, { color: colors.primary }]}
            >
              {currentExercise.name}
            </Text>

            <View style={styles.setInfoContainer}>
              <Text variant="headlineSmall" style={{ color: colors.onSurface }}>
                Série {currentSet} de {currentExercise.sets}
              </Text>
              <Text variant="headlineSmall" style={{ color: colors.onSurface }}>
                {currentExercise.reps} repetições
              </Text>
            </View>

            <Text
              variant="bodyLarge"
              style={[
                styles.exerciseDescription,
                { color: colors.onSurfaceVariant },
              ]}
            >
              {currentExercise.description}
            </Text>

            <Button
              mode="contained"
              onPress={handleCompleteSet}
              style={styles.completeButton}
              labelStyle={styles.completeButtonLabel}
            >
              Concluir Série
            </Button>
          </Animated.View>
        )}
      </ScrollView>

      {/* Modal de início */}
      <Portal>
        <Modal
          visible={showStartModal && !workoutStarted}
          onDismiss={() => setShowStartModal(false)}
          contentContainerStyle={[
            styles.modalContainer,
            { backgroundColor: colors.background },
          ]}
        >
          <View style={styles.modalContent}>
            <Avatar.Icon
              size={80}
              icon="dumbbell"
              style={{ backgroundColor: colors.primary }}
            />
            <Text
              variant="headlineSmall"
              style={[styles.modalTitle, { color: colors.onSurface }]}
            >
              Preparado para começar?
            </Text>
            <Text
              variant="bodyLarge"
              style={[styles.modalText, { color: colors.onSurfaceVariant }]}
            >
              {plan.name} - {activeExercises.length} exercícios
            </Text>
            <View style={styles.modalButtons}>
              <Button
                mode="outlined"
                onPress={() => navigation.goBack()}
                style={styles.modalButton}
              >
                Voltar
              </Button>
              <Button
                mode="contained"
                onPress={handleStartWorkout}
                style={styles.modalButton}
                labelStyle={styles.startButtonLabel}
              >
                Iniciar Treino
              </Button>
            </View>
          </View>
        </Modal>
      </Portal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    marginHorizontal: 16,
  },
  content: {
    flexGrow: 1,
    padding: 16,
  },
  previewContainer: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 16,
  },
  exerciseCard: {
    marginBottom: 12,
    borderRadius: 12,
  },
  exerciseContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  currentExerciseTitle: {
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
  },
  setInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 32,
  },
  exerciseDescription: {
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
  },
  completeButton: {
    width: '100%',
    borderRadius: 12,
    paddingVertical: 8,
  },
  completeButtonLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    paddingVertical: 4,
  },
  restContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    borderRadius: 16,
  },
  restTimer: {
    fontWeight: 'bold',
    marginBottom: 16,
  },
  restText: {
    fontWeight: 'bold',
  },
  skipRestButton: {
    marginTop: 24,
  },
  completedContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  completedText: {
    fontWeight: 'bold',
    marginTop: 24,
  },
  finishButton: {
    marginTop: 32,
    borderRadius: 12,
    width: '100%',
  },
  finishButtonLabel: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalContainer: {
    padding: 24,
    margin: 24,
    borderRadius: 16,
  },
  modalContent: {
    alignItems: 'center',
  },
  modalTitle: {
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  modalText: {
    textAlign: 'center',
    marginBottom: 24,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 16,
  },
  modalButton: {
    flex: 1,
    marginHorizontal: 8,
    borderRadius: 12,
  },
  startButtonLabel: {
    fontWeight: 'bold',
  },
  ratingContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 24,
  },
});

export default WorkoutDetailScreen;
