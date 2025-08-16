import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import {
  Text,
  Button,
  Card,
  useTheme,
  Divider,
  Chip,
  IconButton,
  Avatar,
  Searchbar,
  FAB,
  Menu,
} from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Exercise = {
  exerciseId: number;
  categoryId: number;
  name: string;
  description: string;
  image: string;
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

const WorkoutScreen = () => {
  const navigation = useNavigation();
  const { colors } = useTheme();

  const [plans, setPlans] = useState<TrainingPlan[]>([]);
  const [filteredPlans, setFilteredPlans] = useState<TrainingPlan[]>([]);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMenuVisible, setFilterMenuVisible] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<string>('Todos');

  const filterOptions = [
    'Todos',
    'Força',
    'Resistência',
    'Hipertrofia',
    'Cardio',
    'Funcional',
    'Mobilidade',
  ];

  // Load data from storage
  useEffect(() => {
    const loadData = async () => {
      try {
        // Load training plans
        const savedPlans = await AsyncStorage.getItem('trainingPlans');
        console.log('Loaded training plans:', savedPlans);
        if (savedPlans) {
          const plansData = JSON.parse(savedPlans);
          setPlans(plansData);
        }

        // Load exercises
        const savedExercises = await AsyncStorage.getItem('exercises');
        console.log('Loaded exercises:', savedExercises);
        if (savedExercises) {
          setExercises(JSON.parse(savedExercises));
        }
      } catch (error) {
        console.error('Error loading data:', error);
      }
    };

    loadData();
  }, []);

  // Filter plans based on search and type
  useEffect(() => {
    let filtered = plans;

    // Filter by type
    if (selectedFilter !== 'Todos') {
      filtered = filtered.filter((plan) => plan.type === selectedFilter);
    }

    // Filter by search query
    if (searchQuery.trim() !== '') {
      filtered = filtered.filter(
        (plan) =>
          plan.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          plan.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          plan.goal?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredPlans(filtered);
  }, [searchQuery, plans, selectedFilter]);

  const getCurrentDay = (): string => {
    const days = [
      'Domingo',
      'Segunda',
      'Terça',
      'Quarta',
      'Quinta',
      'Sexta',
      'Sábado',
    ];
    const today = new Date().getDay();
    return days[today];
  };

  const getIntensityColor = (intensity: string) => {
    switch (intensity) {
      case 'Baixo':
        return colors.primary;
      case 'Médio':
        return colors.secondary;
      case 'Alto':
        return colors.error;
      default:
        return colors.outline;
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

  const isRecommendedToday = (plan: TrainingPlan) => {
    const today = getCurrentDay();
    return plan.recommendedDays.includes(today);
  };

  const handleStartWorkout = (plan: TrainingPlan) => {
    (navigation as any).navigate('WorkoutDetail', { plan });
  };

  const renderPlanCard = ({ item }: { item: TrainingPlan }) => (
    <Card
      style={[
        styles.card,
        { backgroundColor: colors.surfaceVariant },
        isRecommendedToday(item) && {
          borderColor: colors.primary,
          borderWidth: 2,
        },
      ]}
    >
      <Card.Title
        title={item.name}
        subtitle={item.description}
        left={(props) => <Avatar.Icon {...props} icon="dumbbell" />}
        right={(props) =>
          isRecommendedToday(item) && (
            <Avatar.Icon
              {...props}
              icon="star"
              size={32}
              style={{ backgroundColor: colors.primary }}
            />
          )
        }
      />
      <Card.Content>
        <View style={styles.chipContainer}>
          <Chip icon="clock" style={styles.chip}>
            {formatDuration(item.duration)}
          </Chip>
          <Chip
            style={[
              styles.chip,
              { backgroundColor: getIntensityColor(item.intensity) },
            ]}
            textStyle={{ color: colors.onPrimary }}
          >
            {item.intensity}
          </Chip>
          <Chip style={styles.chip}>{item.type}</Chip>
          {item.level && <Chip style={styles.chip}>{item.level}</Chip>}
        </View>

        <Text variant="bodyMedium" style={styles.exerciseCount}>
          {item.exercises.length} exercícios
        </Text>

        <View style={styles.daysContainer}>
          <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
            Dias recomendados: {item.recommendedDays.join(', ')}
          </Text>
        </View>

        {item.goal && (
          <View style={styles.goalContainer}>
            <Text
              variant="bodySmall"
              style={{ color: colors.onSurfaceVariant }}
            >
              Objetivo: {item.goal}
            </Text>
          </View>
        )}

        {isRecommendedToday(item) && (
          <View style={styles.todayBanner}>
            <Text
              variant="bodySmall"
              style={{ color: colors.primary, fontWeight: 'bold' }}
            >
              ⭐ Recomendado para hoje
            </Text>
          </View>
        )}
      </Card.Content>
      <Card.Actions>
        <Button
          mode="text"
          onPress={() =>
            (navigation as any).navigate('TrainingPlanDetail', { plan: item })
          }
          style={styles.detailsButton}
        >
          Detalhes
        </Button>
        <Button
          mode="contained"
          onPress={() => handleStartWorkout(item)}
          style={styles.startButton}
          labelStyle={styles.startButtonLabel}
        >
          Iniciar Treino
        </Button>
      </Card.Actions>
    </Card>
  );

  // Separate today's plans and other plans
  const todaysPlans = filteredPlans.filter((plan) => isRecommendedToday(plan));
  const otherPlans = filteredPlans.filter((plan) => !isRecommendedToday(plan));

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text
          variant="headlineMedium"
          style={[styles.title, { color: colors.onSurface }]}
        >
          Meus Treinos
        </Text>
        <Text
          variant="bodyMedium"
          style={[styles.subtitle, { color: colors.onSurfaceVariant }]}
        >
          {filteredPlans.length} planos disponíveis
        </Text>
      </View>

      <View style={styles.filtersContainer}>
        <Searchbar
          placeholder="Buscar treinos..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
        />

        <Menu
          visible={filterMenuVisible}
          onDismiss={() => setFilterMenuVisible(false)}
          anchor={
            <Button
              mode="outlined"
              onPress={() => setFilterMenuVisible(true)}
              style={styles.filterButton}
              icon="filter"
            >
              {selectedFilter}
            </Button>
          }
        >
          {filterOptions.map((option) => (
            <Menu.Item
              key={option}
              onPress={() => {
                setSelectedFilter(option);
                setFilterMenuVisible(false);
              }}
              title={option}
            />
          ))}
        </Menu>
      </View>

      {filteredPlans.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Avatar.Icon
            size={80}
            icon="dumbbell"
            style={{ backgroundColor: colors.surfaceVariant }}
          />
          <Text
            variant="titleMedium"
            style={[styles.emptyText, { color: colors.onSurface }]}
          >
            {searchQuery || selectedFilter !== 'Todos'
              ? 'Nenhum treino encontrado'
              : 'Nenhum plano de treino disponível'}
          </Text>
          <Text
            variant="bodyMedium"
            style={[styles.emptySubtext, { color: colors.onSurfaceVariant }]}
          >
            {!searchQuery && selectedFilter === 'Todos'
              ? 'Crie seus primeiros planos de treino para começar'
              : 'Tente ajustar os filtros de busca'}
          </Text>
          {!searchQuery && selectedFilter === 'Todos' && (
            <Button
              mode="contained"
              onPress={() =>
                (navigation as any).navigate('TrainingPlanManagement')
              }
              style={styles.createButton}
              icon="plus"
            >
              Criar Plano de Treino
            </Button>
          )}
        </View>
      ) : (
        <ScrollView
          style={styles.content}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Today's Plans Section */}
          {todaysPlans.length > 0 && (
            <>
              <View style={styles.sectionHeader}>
                <Text
                  variant="titleLarge"
                  style={[styles.sectionTitle, { color: colors.onSurface }]}
                >
                  Recomendado para Hoje
                </Text>
                <Text
                  variant="bodyMedium"
                  style={{ color: colors.onSurfaceVariant }}
                >
                  {getCurrentDay()}
                </Text>
              </View>

              <FlatList
                data={todaysPlans}
                renderItem={renderPlanCard}
                keyExtractor={(item) => `today-${item.treinningPlanId}`}
                scrollEnabled={false}
                contentContainerStyle={styles.planList}
              />
            </>
          )}

          {/* Other Plans Section */}
          {otherPlans.length > 0 && (
            <>
              {todaysPlans.length > 0 && (
                <Divider
                  style={[styles.divider, { backgroundColor: colors.outline }]}
                />
              )}

              <View style={styles.sectionHeader}>
                <Text
                  variant="titleLarge"
                  style={[styles.sectionTitle, { color: colors.onSurface }]}
                >
                  Outros Treinos
                </Text>
                <Text
                  variant="bodyMedium"
                  style={{ color: colors.onSurfaceVariant }}
                >
                  {otherPlans.length} disponíveis
                </Text>
              </View>

              <FlatList
                data={otherPlans}
                renderItem={renderPlanCard}
                keyExtractor={(item) => `other-${item.treinningPlanId}`}
                scrollEnabled={false}
                contentContainerStyle={styles.planList}
              />
            </>
          )}
        </ScrollView>
      )}

      <FAB
        style={[styles.fab]}
        icon="plus"
        onPress={() => (navigation as any).navigate('TrainingPlanManagement')}
        label="Novo Plano"
      />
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
  filtersContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  searchbar: {
    marginBottom: 12,
    borderRadius: 12,
  },
  filterButton: {
    borderRadius: 12,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontWeight: 'bold',
  },
  planList: {
    paddingBottom: 8,
  },
  card: {
    marginBottom: 16,
    borderRadius: 12,
    overflow: 'hidden',
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
    gap: 8,
  },
  chip: {
    marginRight: 4,
    marginBottom: 4,
  },
  exerciseCount: {
    opacity: 0.7,
    marginTop: 4,
  },
  daysContainer: {
    marginTop: 8,
  },
  goalContainer: {
    marginTop: 4,
  },
  todayBanner: {
    marginTop: 8,
    padding: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(26, 42, 108, 0.1)',
  },
  detailsButton: {
    marginRight: 8,
  },
  startButton: {
    flex: 1,
    borderRadius: 12,
  },
  startButtonLabel: {
    fontWeight: 'bold',
  },
  divider: {
    marginVertical: 24,
    height: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyText: {
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  emptySubtext: {
    marginBottom: 24,
    textAlign: 'center',
    lineHeight: 20,
  },
  createButton: {
    borderRadius: 12,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    borderRadius: 16,
  },
});

export default WorkoutScreen;
