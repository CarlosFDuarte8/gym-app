import React, { useState, useEffect } from 'react';
import { View, ScrollView, StyleSheet, FlatList } from 'react-native';
import { 
  Text, 
  Button, 
  Card, 
  useTheme, 
  Divider, 
  Chip, 
  Avatar,
  IconButton
} from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Exercise = {
  exerciseId: number;
  categoryId: number;
  name: string;
  description: string;
  image: string;
  instructions?: string;
  muscleGroups?: string[];
  equipment?: string;
  difficulty?: 'Iniciante' | 'Intermediário' | 'Avançado';
};

type PlanExercise = {
  exerciseId: number;
  sets: number;
  reps: number;
};

type TrainingPlan = {
  treinningPlanId: number;
  name: string;
  description: string;
  exercises: PlanExercise[];
  restTime: number;
  type: string;
  intensity: 'Baixo' | 'Médio' | 'Alto';
  duration: number;
  recommendedDays: string[];
  goal?: string;
  level?: 'Iniciante' | 'Intermediário' | 'Avançado';
};

type Category = {
  categoryId: number;
  name: string;
  description: string;
};

const TrainingPlanDetailScreen = ({ route }: any) => {
  const { colors } = useTheme();
  const navigation = useNavigation();
  const { plan } = route.params as { plan: TrainingPlan };
  
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      // Load exercises
      const savedExercises = await AsyncStorage.getItem('exercises');
      if (savedExercises) {
        setExercises(JSON.parse(savedExercises));
      }

      // Load categories
      const savedCategories = await AsyncStorage.getItem('categories');
      if (savedCategories) {
        setCategories(JSON.parse(savedCategories));
      }
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const getExerciseDetails = (exerciseId: number) => {
    return exercises.find(e => e.exerciseId === exerciseId);
  };

  const getCategoryName = (categoryId: number) => {
    const category = categories.find(c => c.categoryId === categoryId);
    return category?.name || 'Categoria não encontrada';
  };

  const getIntensityColor = (intensity: string) => {
    switch (intensity) {
      case 'Baixo': return colors.primary;
      case 'Médio': return colors.secondary;
      case 'Alto': return colors.error;
      default: return colors.outline;
    }
  };

  const getDifficultyColor = (difficulty?: string) => {
    switch (difficulty) {
      case 'Iniciante': return colors.primary;
      case 'Intermediário': return colors.secondary;
      case 'Avançado': return colors.error;
      default: return colors.outline;
    }
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}min`;
    }
    return `${minutes}min`;
  };

  const calculateTotalSets = () => {
    return plan.exercises.reduce((total, exercise) => total + exercise.sets, 0);
  };

  const calculateTotalReps = () => {
    return plan.exercises.reduce((total, exercise) => total + (exercise.sets * exercise.reps), 0);
  };

  const handleStartWorkout = () => {
    (navigation as any).navigate('WorkoutDetail', { plan });
  };

  const renderExerciseItem = ({ item, index }: { item: PlanExercise; index: number }) => {
    const exerciseDetails = getExerciseDetails(item.exerciseId);
    
    if (!exerciseDetails) {
      return (
        <Card style={[styles.exerciseCard, { backgroundColor: colors.errorContainer }]}>
          <Card.Content>
            <Text variant="bodyMedium" style={{ color: colors.onErrorContainer }}>
              Exercício não encontrado (ID: {item.exerciseId})
            </Text>
          </Card.Content>
        </Card>
      );
    }

    return (
      <Card style={[styles.exerciseCard, { backgroundColor: colors.surfaceVariant }]}>
        <Card.Title
          title={`${index + 1}. ${exerciseDetails.name}`}
          subtitle={getCategoryName(exerciseDetails.categoryId)}
          left={(props) => 
            exerciseDetails.image ? (
              <Avatar.Image {...props} source={{ uri: exerciseDetails.image }} />
            ) : (
              <Avatar.Text {...props} label={`${index + 1}`} />
            )
          }
        />
        <Card.Content>
          <Text variant="bodyMedium" style={{ color: colors.onSurfaceVariant, marginBottom: 8 }}>
            {exerciseDetails.description}
          </Text>
          
          <View style={styles.exerciseStats}>
            <View style={styles.statItem}>
              <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
                Séries
              </Text>
              <Text variant="titleMedium" style={{ color: colors.onSurface, fontWeight: 'bold' }}>
                {item.sets}
              </Text>
            </View>
            
            <View style={styles.statItem}>
              <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
                Repetições
              </Text>
              <Text variant="titleMedium" style={{ color: colors.onSurface, fontWeight: 'bold' }}>
                {item.reps}
              </Text>
            </View>
            
            <View style={styles.statItem}>
              <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
                Total
              </Text>
              <Text variant="titleMedium" style={{ color: colors.onSurface, fontWeight: 'bold' }}>
                {item.sets * item.reps}
              </Text>
            </View>
          </View>

          <View style={styles.chipsContainer}>
            {exerciseDetails.difficulty && (
              <Chip 
                style={[styles.chip, { backgroundColor: getDifficultyColor(exerciseDetails.difficulty) }]}
                textStyle={{ color: colors.onPrimary }}
                compact
              >
                {exerciseDetails.difficulty}
              </Chip>
            )}
            
            {exerciseDetails.equipment && (
              <Chip style={styles.chip} compact>
                {exerciseDetails.equipment}
              </Chip>
            )}
          </View>

          {exerciseDetails.muscleGroups && exerciseDetails.muscleGroups.length > 0 && (
            <View style={styles.muscleGroupsContainer}>
              <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant, marginBottom: 4 }}>
                Músculos trabalhados:
              </Text>
              <View style={styles.muscleChipsContainer}>
                {exerciseDetails.muscleGroups.map((muscle, muscleIndex) => (
                  <Chip key={muscleIndex} style={styles.muscleChip} compact>
                    {muscle}
                  </Chip>
                ))}
              </View>
            </View>
          )}

          {exerciseDetails.instructions && (
            <View style={styles.instructionsContainer}>
              <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant, marginBottom: 4 }}>
                Instruções:
              </Text>
              <Text variant="bodySmall" style={{ color: colors.onSurface, lineHeight: 18 }}>
                {exerciseDetails.instructions}
              </Text>
            </View>
          )}
        </Card.Content>
      </Card>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Plan Header */}
        <Card style={[styles.headerCard, { backgroundColor: colors.surfaceVariant }]}>
          <Card.Title
            title={plan.name}
            subtitle={plan.description}
            left={(props) => <Avatar.Icon {...props} icon="dumbbell" />}
          />
          <Card.Content>
            <View style={styles.headerChipsContainer}>
              <Chip style={styles.chip}>
                {plan.type}
              </Chip>
              
              <Chip 
                style={[styles.chip, { backgroundColor: getIntensityColor(plan.intensity) }]}
                textStyle={{ color: colors.onPrimary }}
              >
                {plan.intensity}
              </Chip>
              
              {plan.level && (
                <Chip style={styles.chip}>
                  {plan.level}
                </Chip>
              )}
              
              <Chip icon="clock" style={styles.chip}>
                {formatDuration(plan.duration)}
              </Chip>
            </View>

            {plan.goal && (
              <View style={styles.goalContainer}>
                <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
                  Objetivo:
                </Text>
                <Text variant="bodyMedium" style={{ color: colors.onSurface, fontWeight: 'bold' }}>
                  {plan.goal}
                </Text>
              </View>
            )}

            <View style={styles.daysContainer}>
              <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant, marginBottom: 4 }}>
                Dias recomendados:
              </Text>
              <View style={styles.daysChipsContainer}>
                {plan.recommendedDays.map((day, dayIndex) => (
                  <Chip key={dayIndex} style={styles.dayChip} compact>
                    {day}
                  </Chip>
                ))}
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Plan Statistics */}
        <Card style={[styles.statsCard, { backgroundColor: colors.surfaceVariant }]}>
          <Card.Title title="Estatísticas do Treino" />
          <Card.Content>
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
                  Exercícios
                </Text>
                <Text variant="titleLarge" style={{ color: colors.onSurface, fontWeight: 'bold' }}>
                  {plan.exercises.length}
                </Text>
              </View>
              
              <View style={styles.statItem}>
                <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
                  Total de Séries
                </Text>
                <Text variant="titleLarge" style={{ color: colors.onSurface, fontWeight: 'bold' }}>
                  {calculateTotalSets()}
                </Text>
              </View>
              
              <View style={styles.statItem}>
                <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
                  Total de Reps
                </Text>
                <Text variant="titleLarge" style={{ color: colors.onSurface, fontWeight: 'bold' }}>
                  {calculateTotalReps()}
                </Text>
              </View>
              
              <View style={styles.statItem}>
                <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
                  Descanso
                </Text>
                <Text variant="titleLarge" style={{ color: colors.onSurface, fontWeight: 'bold' }}>
                  {plan.restTime}s
                </Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        <Divider style={[styles.divider, { backgroundColor: colors.outline }]} />

        {/* Exercises List */}
        <View style={styles.exercisesSection}>
          <Text variant="titleLarge" style={[styles.sectionTitle, { color: colors.onSurface }]}>
            Exercícios do Treino
          </Text>
          
          <FlatList
            data={plan.exercises}
            renderItem={renderExerciseItem}
            keyExtractor={(item, index) => `${item.exerciseId}-${index}`}
            scrollEnabled={false}
            contentContainerStyle={styles.exercisesList}
          />
        </View>
      </ScrollView>

      {/* Action Button */}
      <View style={styles.actionContainer}>
        <Button
          mode="contained"
          onPress={handleStartWorkout}
          style={styles.startButton}
          labelStyle={styles.startButtonLabel}
          icon="play"
        >
          Iniciar Este Treino
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 100,
  },
  headerCard: {
    borderRadius: 12,
    marginBottom: 16,
  },
  headerChipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  chip: {
    marginRight: 8,
    marginBottom: 8,
  },
  goalContainer: {
    marginBottom: 12,
  },
  daysContainer: {
    marginTop: 8,
  },
  daysChipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayChip: {
    marginRight: 4,
    marginBottom: 4,
  },
  statsCard: {
    borderRadius: 12,
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  statItem: {
    alignItems: 'center',
    minWidth: '22%',
    marginBottom: 8,
  },
  divider: {
    marginVertical: 16,
    height: 1,
  },
  exercisesSection: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 16,
  },
  exercisesList: {
    gap: 12,
  },
  exerciseCard: {
    borderRadius: 12,
  },
  exerciseStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 12,
    paddingVertical: 12,
    backgroundColor: 'rgba(0,0,0,0.05)',
    borderRadius: 8,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginVertical: 8,
  },
  muscleGroupsContainer: {
    marginTop: 12,
  },
  muscleChipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  muscleChip: {
    marginRight: 4,
    marginBottom: 4,
  },
  instructionsContainer: {
    marginTop: 12,
    padding: 12,
    backgroundColor: 'rgba(0,0,0,0.05)',
    borderRadius: 8,
  },
  actionContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },
  startButton: {
    borderRadius: 12,
    paddingVertical: 4,
  },
  startButtonLabel: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default TrainingPlanDetailScreen;
