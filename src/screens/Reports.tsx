import React, { useState, useEffect } from 'react';
import { View, ScrollView, StyleSheet, Dimensions } from 'react-native';
import { 
  Text, 
  Card, 
  useTheme, 
  Divider, 
  Chip, 
  Avatar,
  Button,
  ProgressBar
} from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get('window');

type WorkoutHistory = {
  workoutId: number;
  date: string;
  duration: number;
  exercises: Array<{
    exerciseId: number;
    sets: number;
    reps: number;
  }>;
  notes: string;
  rating: number;
  planId?: number;
};

type PhysicalMetric = {
  id: string;
  date: string;
  weight: number;
  height: number;
  bmi: number;
  bodyFat?: number;
  muscleMass?: number;
};

type TrainingPlan = {
  treinningPlanId: number;
  name: string;
  type: string;
  exercises: Array<{
    exerciseId: number;
    sets: number;
    reps: number;
  }>;
};

const ReportsScreen = () => {
  const { colors } = useTheme();
  
  const [workoutHistory, setWorkoutHistory] = useState<WorkoutHistory[]>([]);
  const [physicalMetrics, setPhysicalMetrics] = useState<PhysicalMetric[]>([]);
  const [trainingPlans, setTrainingPlans] = useState<TrainingPlan[]>([]);
  
  // Calculated stats
  const [weeklyStats, setWeeklyStats] = useState({
    totalWorkouts: 0,
    totalDuration: 0,
    averageRating: 0,
    favoriteType: '',
  });
  
  const [monthlyStats, setMonthlyStats] = useState({
    totalWorkouts: 0,
    totalDuration: 0,
    averageRating: 0,
    consistency: 0,
  });

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    calculateStats();
  }, [workoutHistory, physicalMetrics, trainingPlans]);

  const loadData = async () => {
    try {
      // Load workout history
      const savedWorkouts = await AsyncStorage.getItem('workoutHistory');
      if (savedWorkouts) {
        setWorkoutHistory(JSON.parse(savedWorkouts));
      }

      // Load physical metrics
      const savedMetrics = await AsyncStorage.getItem('physicalMetrics');
      if (savedMetrics) {
        setPhysicalMetrics(JSON.parse(savedMetrics));
      }

      // Load training plans
      const savedPlans = await AsyncStorage.getItem('trainingPlans');
      if (savedPlans) {
        setTrainingPlans(JSON.parse(savedPlans));
      }
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const calculateStats = () => {
    const now = new Date();
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const oneMonthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    // Weekly stats
    const weeklyWorkouts = workoutHistory.filter(w => 
      new Date(w.date) >= oneWeekAgo
    );
    
    const weeklyDuration = weeklyWorkouts.reduce((total, w) => total + w.duration, 0);
    const weeklyRating = weeklyWorkouts.length > 0 
      ? weeklyWorkouts.reduce((total, w) => total + w.rating, 0) / weeklyWorkouts.length 
      : 0;

    // Find favorite workout type
    const typeCount = weeklyWorkouts.reduce((acc, workout) => {
      const plan = trainingPlans.find(p => p.treinningPlanId === workout.planId);
      if (plan) {
        acc[plan.type] = (acc[plan.type] || 0) + 1;
      }
      return acc;
    }, {} as Record<string, number>);
    
    const favoriteType = Object.keys(typeCount).reduce((a, b) => 
      typeCount[a] > typeCount[b] ? a : b, 'N/A'
    );

    setWeeklyStats({
      totalWorkouts: weeklyWorkouts.length,
      totalDuration: weeklyDuration,
      averageRating: weeklyRating,
      favoriteType: typeCount[favoriteType] ? favoriteType : 'N/A',
    });

    // Monthly stats
    const monthlyWorkouts = workoutHistory.filter(w => 
      new Date(w.date) >= oneMonthAgo
    );
    
    const monthlyDuration = monthlyWorkouts.reduce((total, w) => total + w.duration, 0);
    const monthlyRating = monthlyWorkouts.length > 0 
      ? monthlyWorkouts.reduce((total, w) => total + w.rating, 0) / monthlyWorkouts.length 
      : 0;

    // Calculate consistency (days with workouts / total days)
    const workoutDays = new Set(monthlyWorkouts.map(w => w.date.split('T')[0]));
    const consistency = (workoutDays.size / 30) * 100;

    setMonthlyStats({
      totalWorkouts: monthlyWorkouts.length,
      totalDuration: monthlyDuration,
      averageRating: monthlyRating,
      consistency: consistency,
    });
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}min`;
    }
    return `${minutes}min`;
  };

  const getLatestMetrics = () => {
    if (physicalMetrics.length === 0) return null;
    return physicalMetrics.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
  };

  const getWeightProgress = () => {
    if (physicalMetrics.length < 2) return null;
    
    const sorted = physicalMetrics.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    const first = sorted[0];
    const latest = sorted[sorted.length - 1];
    
    return {
      initial: first.weight,
      current: latest.weight,
      difference: latest.weight - first.weight,
      percentage: ((latest.weight - first.weight) / first.weight) * 100,
    };
  };

  const getConsistencyColor = (consistency: number) => {
    if (consistency >= 80) return colors.primary;
    if (consistency >= 60) return colors.secondary;
    if (consistency >= 40) return colors.secondary;
    return colors.error;
  };

  const getRatingStars = (rating: number) => {
    return '⭐'.repeat(Math.round(rating));
  };

  const latestMetrics = getLatestMetrics();
  const weightProgress = getWeightProgress();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text variant="headlineMedium" style={[styles.title, { color: colors.onSurface }]}>
          Relatórios
        </Text>
        <Text variant="bodyMedium" style={[styles.subtitle, { color: colors.onSurfaceVariant }]}>
          Acompanhe seu progresso
        </Text>
      </View>

      <ScrollView 
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Quick Stats Overview */}
        <View style={styles.quickStatsContainer}>
          <Text variant="titleLarge" style={[styles.sectionTitle, { color: colors.onSurface }]}>
            Visão Geral
          </Text>
          
          <View style={styles.statsRow}>
            <Card style={[styles.statCard, { backgroundColor: colors.surfaceVariant }]}>
              <Card.Content style={styles.statCardContent}>
                <Avatar.Icon 
                  icon="dumbbell" 
                  size={40} 
                  style={{ backgroundColor: colors.primary }} 
                />
                <Text variant="headlineSmall" style={[styles.statNumber, { color: colors.onSurface }]}>
                  {workoutHistory.length}
                </Text>
                <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
                  Total de Treinos
                </Text>
              </Card.Content>
            </Card>

            <Card style={[styles.statCard, { backgroundColor: colors.surfaceVariant }]}>
              <Card.Content style={styles.statCardContent}>
                <Avatar.Icon 
                  icon="clock" 
                  size={40} 
                  style={{ backgroundColor: colors.secondary }} 
                />
                <Text variant="headlineSmall" style={[styles.statNumber, { color: colors.onSurface }]}>
                  {formatDuration(workoutHistory.reduce((total, w) => total + w.duration, 0))}
                </Text>
                <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
                  Tempo Total
                </Text>
              </Card.Content>
            </Card>
          </View>
        </View>

        <Divider style={[styles.divider, { backgroundColor: colors.outline }]} />

        {/* Weekly Performance */}
        <View style={styles.section}>
          <Text variant="titleLarge" style={[styles.sectionTitle, { color: colors.onSurface }]}>
            Última Semana
          </Text>
          
          <Card style={[styles.performanceCard, { backgroundColor: colors.surfaceVariant }]}>
            <Card.Content>
              <View style={styles.performanceRow}>
                <Text variant="bodyMedium" style={{ color: colors.onSurfaceVariant }}>
                  Treinos Realizados:
                </Text>
                <Text variant="bodyLarge" style={{ color: colors.onSurface, fontWeight: 'bold' }}>
                  {weeklyStats.totalWorkouts}
                </Text>
              </View>

              <View style={styles.performanceRow}>
                <Text variant="bodyMedium" style={{ color: colors.onSurfaceVariant }}>
                  Tempo Total:
                </Text>
                <Text variant="bodyLarge" style={{ color: colors.onSurface, fontWeight: 'bold' }}>
                  {formatDuration(weeklyStats.totalDuration)}
                </Text>
              </View>

              <View style={styles.performanceRow}>
                <Text variant="bodyMedium" style={{ color: colors.onSurfaceVariant }}>
                  Avaliação Média:
                </Text>
                <View style={styles.ratingContainer}>
                  <Text variant="bodyLarge" style={{ color: colors.onSurface, fontWeight: 'bold' }}>
                    {weeklyStats.averageRating.toFixed(1)}
                  </Text>
                  <Text variant="bodyMedium" style={{ marginLeft: 8 }}>
                    {getRatingStars(weeklyStats.averageRating)}
                  </Text>
                </View>
              </View>

              <View style={styles.performanceRow}>
                <Text variant="bodyMedium" style={{ color: colors.onSurfaceVariant }}>
                  Tipo Favorito:
                </Text>
                <Chip style={styles.favoriteChip}>
                  {weeklyStats.favoriteType}
                </Chip>
              </View>
            </Card.Content>
          </Card>
        </View>

        <Divider style={[styles.divider, { backgroundColor: colors.outline }]} />

        {/* Monthly Consistency */}
        <View style={styles.section}>
          <Text variant="titleLarge" style={[styles.sectionTitle, { color: colors.onSurface }]}>
            Consistência Mensal
          </Text>
          
          <Card style={[styles.consistencyCard, { backgroundColor: colors.surfaceVariant }]}>
            <Card.Content>
              <View style={styles.consistencyHeader}>
                <Text variant="bodyMedium" style={{ color: colors.onSurfaceVariant }}>
                  Frequência de Treinos
                </Text>
                <Text variant="bodyLarge" style={{ color: colors.onSurface, fontWeight: 'bold' }}>
                  {monthlyStats.consistency.toFixed(1)}%
                </Text>
              </View>
              
              <ProgressBar 
                progress={monthlyStats.consistency / 100} 
                color={getConsistencyColor(monthlyStats.consistency)}
                style={styles.consistencyBar}
              />
              
              <View style={styles.consistencyStats}>
                <View style={styles.consistencyStatItem}>
                  <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
                    Treinos no Mês
                  </Text>
                  <Text variant="bodyLarge" style={{ color: colors.onSurface, fontWeight: 'bold' }}>
                    {monthlyStats.totalWorkouts}
                  </Text>
                </View>
                
                <View style={styles.consistencyStatItem}>
                  <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
                    Tempo Total
                  </Text>
                  <Text variant="bodyLarge" style={{ color: colors.onSurface, fontWeight: 'bold' }}>
                    {formatDuration(monthlyStats.totalDuration)}
                  </Text>
                </View>
              </View>
            </Card.Content>
          </Card>
        </View>

        {/* Physical Progress */}
        {latestMetrics && (
          <>
            <Divider style={[styles.divider, { backgroundColor: colors.outline }]} />
            
            <View style={styles.section}>
              <Text variant="titleLarge" style={[styles.sectionTitle, { color: colors.onSurface }]}>
                Progresso Físico
              </Text>
              
              <Card style={[styles.physicalCard, { backgroundColor: colors.surfaceVariant }]}>
                <Card.Content>
                  <View style={styles.physicalRow}>
                    <View style={styles.physicalItem}>
                      <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
                        Peso Atual
                      </Text>
                      <Text variant="headlineSmall" style={{ color: colors.onSurface, fontWeight: 'bold' }}>
                        {latestMetrics.weight} kg
                      </Text>
                    </View>
                    
                    <View style={styles.physicalItem}>
                      <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
                        IMC
                      </Text>
                      <Text variant="headlineSmall" style={{ color: colors.onSurface, fontWeight: 'bold' }}>
                        {latestMetrics.bmi.toFixed(1)}
                      </Text>
                    </View>
                  </View>

                  {weightProgress && (
                    <View style={styles.progressSection}>
                      <Text variant="bodyMedium" style={{ color: colors.onSurfaceVariant, marginBottom: 8 }}>
                        Evolução do Peso
                      </Text>
                      
                      <View style={styles.weightProgressContainer}>
                        <Text variant="bodyMedium" style={{ color: colors.onSurface }}>
                          {weightProgress.initial} kg → {weightProgress.current} kg
                        </Text>
                        <Text 
                          variant="bodyMedium" 
                          style={{ 
                            color: weightProgress.difference < 0 ? colors.primary : colors.error,
                            fontWeight: 'bold'
                          }}
                        >
                          {weightProgress.difference > 0 ? '+' : ''}{weightProgress.difference.toFixed(1)} kg
                          ({weightProgress.percentage > 0 ? '+' : ''}{weightProgress.percentage.toFixed(1)}%)
                        </Text>
                      </View>
                    </View>
                  )}

                  {latestMetrics.bodyFat && (
                    <View style={styles.additionalMetrics}>
                      <View style={styles.metricItem}>
                        <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
                          % Gordura
                        </Text>
                        <Text variant="bodyLarge" style={{ color: colors.onSurface, fontWeight: 'bold' }}>
                          {latestMetrics.bodyFat}%
                        </Text>
                      </View>
                      
                      {latestMetrics.muscleMass && (
                        <View style={styles.metricItem}>
                          <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
                            Massa Muscular
                          </Text>
                          <Text variant="bodyLarge" style={{ color: colors.onSurface, fontWeight: 'bold' }}>
                            {latestMetrics.muscleMass} kg
                          </Text>
                        </View>
                      )}
                    </View>
                  )}
                </Card.Content>
              </Card>
            </View>
          </>
        )}

        {/* Goals and Achievements */}
        <Divider style={[styles.divider, { backgroundColor: colors.outline }]} />
        
        <View style={styles.section}>
          <Text variant="titleLarge" style={[styles.sectionTitle, { color: colors.onSurface }]}>
            Conquistas
          </Text>
          
          <Card style={[styles.achievementsCard, { backgroundColor: colors.surfaceVariant }]}>
            <Card.Content>
              <View style={styles.achievementsList}>
                {workoutHistory.length >= 10 && (
                  <View style={styles.achievementItem}>
                    <Avatar.Icon icon="trophy" size={32} style={{ backgroundColor: colors.primary }} />
                    <Text variant="bodyMedium" style={{ color: colors.onSurface, marginLeft: 12 }}>
                      10+ Treinos Completados
                    </Text>
                  </View>
                )}
                
                {weeklyStats.totalWorkouts >= 3 && (
                  <View style={styles.achievementItem}>
                    <Avatar.Icon icon="calendar-check" size={32} style={{ backgroundColor: colors.secondary }} />
                    <Text variant="bodyMedium" style={{ color: colors.onSurface, marginLeft: 12 }}>
                      3+ Treinos esta Semana
                    </Text>
                  </View>
                )}
                
                {monthlyStats.consistency >= 70 && (
                  <View style={styles.achievementItem}>
                    <Avatar.Icon icon="chart-line" size={32} style={{ backgroundColor: colors.primary }} />
                    <Text variant="bodyMedium" style={{ color: colors.onSurface, marginLeft: 12 }}>
                      Alta Consistência Mensal
                    </Text>
                  </View>
                )}

                {weeklyStats.averageRating >= 4 && (
                  <View style={styles.achievementItem}>
                    <Avatar.Icon icon="star" size={32} style={{ backgroundColor: colors.secondary }} />
                    <Text variant="bodyMedium" style={{ color: colors.onSurface, marginLeft: 12 }}>
                      Treinos de Alta Qualidade
                    </Text>
                  </View>
                )}
              </View>
              
              {workoutHistory.length === 0 && (
                <View style={styles.noAchievements}>
                  <Text variant="bodyMedium" style={{ color: colors.onSurfaceVariant, textAlign: 'center' }}>
                    Complete seus primeiros treinos para desbloquear conquistas!
                  </Text>
                </View>
              )}
            </Card.Content>
          </Card>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    paddingBottom: 8,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    opacity: 0.8,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 12,
  },
  divider: {
    marginVertical: 16,
    height: 1,
  },
  quickStatsContainer: {
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    flex: 1,
    marginHorizontal: 4,
    borderRadius: 12,
  },
  statCardContent: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  statNumber: {
    fontWeight: 'bold',
    marginVertical: 8,
  },
  performanceCard: {
    borderRadius: 12,
  },
  performanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  favoriteChip: {
    maxWidth: 120,
  },
  consistencyCard: {
    borderRadius: 12,
  },
  consistencyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  consistencyBar: {
    height: 8,
    borderRadius: 4,
    marginBottom: 16,
  },
  consistencyStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  consistencyStatItem: {
    alignItems: 'center',
  },
  physicalCard: {
    borderRadius: 12,
  },
  physicalRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  physicalItem: {
    alignItems: 'center',
  },
  progressSection: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
  weightProgressContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  additionalMetrics: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
  metricItem: {
    alignItems: 'center',
  },
  achievementsCard: {
    borderRadius: 12,
  },
  achievementsList: {
    gap: 12,
  },
  achievementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  noAchievements: {
    paddingVertical: 24,
  },
});

export default ReportsScreen;
