import React, { useState } from "react";
import {
  View,
  ScrollView,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import {
  Text,
  Button,
  Card,
  Avatar,
  useTheme,
  Divider,
  Chip,
  IconButton,
} from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from '@react-navigation/stack';

import { treinningPlans, userWorkouts } from "../mocks/gym";
import { useWorkout } from "../contexts/WorkoutContext";
import MinimizedWorkoutCard from "../components/MinimizedWorkoutCard";
import { AppStackParamList } from "../navigation/app.navigation";

type HomeNavigationProp = StackNavigationProp<AppStackParamList, 'HomeScreen'>;

// Tipagens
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
  intensity: string;
  duration: number;
  recommendedDays: string[];
};

type WorkoutExercise = {
  exerciseId: number;
  sets: number;
  reps: number;
};

type UserWorkout = {
  workoutId: number;
  date: string;
  duration: number;
  exercises: WorkoutExercise[];
  notes: string;
  rating: number;
};

// Função para obter o dia da semana atual
const getCurrentDay = (): string => {
  const days = [
    "Domingo",
    "Segunda",
    "Terça",
    "Quarta",
    "Quinta",
    "Sexta",
    "Sábado",
  ];
  const today = new Date().getDay();
  return days[today];
};

// Componente para o card de treino
const WorkoutCard: React.FC<{
  plan: TrainingPlan;
  onPress: () => void;
  onStartWorkout: (plan: TrainingPlan) => void;
}> = ({ plan, onPress, onStartWorkout }) => {
  const { colors } = useTheme();

  return (
    <Card style={[styles.card, { backgroundColor: colors.surfaceVariant }]}>
      <Card.Title
        title={plan.name}
        subtitle={plan.description}
        left={(props) => <Avatar.Icon {...props} icon="dumbbell" />}
      />
      <Card.Content>
        <View style={styles.chipContainer}>
          <Chip icon="clock" style={styles.chip}>
            {Math.floor(plan.duration / 60)}h {plan.duration % 60}min
          </Chip>
          <Chip icon="arm-flex" style={styles.chip}>
            {plan.type}
          </Chip>
          <Chip icon="speedometer" style={styles.chip}>
            {plan.intensity}
          </Chip>
        </View>
        <Text variant="bodyMedium" style={styles.exerciseCount}>
          {plan.exercises.length} exercícios
        </Text>
      </Card.Content>
      <Card.Actions>
        <Button mode="text" onPress={onPress} style={styles.detailsButton}>
          Detalhes
        </Button>
        <Button
          mode="contained"
          onPress={() => onStartWorkout(plan)}
          style={styles.startButton}
          labelStyle={styles.startButtonLabel}
        >
          Iniciar Treino
        </Button>
      </Card.Actions>
    </Card>
  );
};

// Componente para o histórico de treinos
const HistoryItem: React.FC<{ workout: UserWorkout }> = ({ workout }) => {
  const { colors } = useTheme();

  return (
    <View
      style={[styles.historyItem, { backgroundColor: colors.surfaceVariant }]}
    >
      <Avatar.Icon
        size={36}
        icon="check"
        style={{ backgroundColor: colors.primary }}
      />
      <View style={styles.historyText}>
        <Text variant="bodyMedium">Treino concluído</Text>
        <Text variant="bodySmall" style={styles.historyDate}>
          {new Date(workout.date).toLocaleDateString("pt-BR")} •{" "}
          {workout.duration} min • {workout.rating}/5 ⭐
        </Text>
      </View>
    </View>
  );
};

// Componente para o item do dia
const DayItem: React.FC<{
  day: string;
  isSelected: boolean;
  onPress: (day: string) => void;
}> = ({ day, isSelected, onPress }) => {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      style={[
        styles.dayItem,
        isSelected && { backgroundColor: colors.primary },
      ]}
      onPress={() => onPress(day)}
    >
      <Text
        style={[styles.dayItemText, isSelected && { color: colors.onPrimary }]}
      >
        {day.substring(0, 3)}
      </Text>
      {isSelected && (
        <View
          style={[styles.dayIndicator, { backgroundColor: colors.onPrimary }]}
        />
      )}
    </TouchableOpacity>
  );
};

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeNavigationProp>();
  const { colors } = useTheme();
  const [selectedDay, setSelectedDay] = useState<string>(getCurrentDay());
  const { currentWorkout } = useWorkout();

  // Dias da semana para navegação
  const daysOfWeek = [
    "Domingo",
    "Segunda",
    "Terça",
    "Quarta",
    "Quinta",
    "Sexta",
    "Sábado",
  ];

  // Filtrar planos de treino para o dia selecionado
  const filteredPlans = treinningPlans.filter((plan) =>
    plan.recommendedDays.includes(selectedDay)
  );

  // Navegar para a tela de treino em andamento
  const handleStartWorkout = (plan: TrainingPlan): void => {
    navigation.navigate("WorkoutDetail", { plan });
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Cabeçalho */}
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
          {selectedDay === getCurrentDay() ? "Hoje" : selectedDay}
        </Text>
      </View>

      {/* Cartão de treino minimizado */}
      {currentWorkout && currentWorkout.status === 'minimized' && (
        <View style={styles.minimizedCardContainer}>
          <MinimizedWorkoutCard 
            onResume={() => {
              // Encontrar o plano correspondente
              const plan = treinningPlans.find(p => p.treinningPlanId === currentWorkout.planId);
              if (plan) {
                navigation.navigate('WorkoutDetail', { plan });
              }
            }}
          />
        </View>
      )}

      {/* Seletor de dias horizontal */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.daysContainer}
        style={{
          maxHeight: 70,
        }}
      >
        {daysOfWeek.map((day) => (
          <DayItem
            key={day}
            day={day}
            isSelected={selectedDay === day}
            onPress={setSelectedDay}
          />
        ))}
      </ScrollView>

      {/* Conteúdo principal */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Planos de treino para o dia selecionado */}
        {filteredPlans.length > 0 ? (
          <FlatList
            data={filteredPlans}
            renderItem={({ item }) => (
              <WorkoutCard
                plan={item}
                onPress={() => navigation.navigate("TrainingPlanDetail", { planId: item.treinningPlanId })}
                onStartWorkout={handleStartWorkout}
              />
            )}
            keyExtractor={(item) => item.treinningPlanId.toString()}
            scrollEnabled={false}
            contentContainerStyle={styles.planList}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Avatar.Icon
              icon="calendar-remove"
              size={80}
              style={{ backgroundColor: colors.surfaceVariant }}
            />
            <Text
              variant="titleMedium"
              style={[styles.emptyText, { color: colors.onSurface }]}
            >
              Nenhum treino agendado para {selectedDay.toLowerCase()}
            </Text>
            <Button
              mode="contained"
              onPress={() => navigation.navigate("TrainingPlanManagement")}
              style={styles.browseButton}
              contentStyle={styles.browseButtonContent}
            >
              Procurar Planos
            </Button>
          </View>
        )}

        {/* Histórico de treinos */}
        <Divider
          style={[styles.divider, { backgroundColor: colors.outline }]}
        />
        <View style={styles.sectionHeader}>
          <Text
            variant="titleLarge"
            style={[styles.sectionTitle, { color: colors.onSurface }]}
          >
            Histórico Recente
          </Text>
          <IconButton
            icon="chevron-right"
            onPress={() => navigation.navigate("Reports")}
          />
        </View>

        {userWorkouts.length > 0 ? (
          <FlatList
            data={userWorkouts}
            renderItem={({ item }) => <HistoryItem workout={item} />}
            keyExtractor={(item) => item.workoutId.toString()}
            scrollEnabled={false}
            contentContainerStyle={styles.historyList}
          />
        ) : (
          <View style={styles.emptyHistoryContainer}>
            <Avatar.Icon
              icon="clipboard-text-outline"
              size={60}
              style={{ backgroundColor: colors.surfaceVariant }}
            />
            <Text
              variant="bodyMedium"
              style={[styles.emptyHistory, { color: colors.onSurfaceVariant }]}
            >
              Nenhum treino concluído recentemente
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

// Estilos
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  title: {
    fontWeight: "bold",
  },
  subtitle: {
    marginTop: 4,
    opacity: 0.8,
  },
  daysContainer: {
    paddingHorizontal: 8,
    paddingVertical: 12,
    height: 70,
  },
  dayItem: {
    width: 60,
    height: 50,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 4,
  },
  dayItemText: {
    fontWeight: "bold",
    fontSize: 16,
  },
  dayIndicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 4,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  card: {
    marginBottom: 16,
    borderRadius: 12,
    overflow: "hidden",
  },
  chipContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 8,
    gap: 8,
  },
  chip: {
    marginRight: 4,
    marginBottom: 4,
  },
  exerciseCount: {
    opacity: 0.7,
  },
  planList: {
    paddingBottom: 8,
  },
  emptyContainer: {
    alignItems: "center",
    paddingVertical: 40,
  },
  emptyText: {
    marginTop: 16,
    marginBottom: 24,
    textAlign: "center",
  },
  browseButton: {
    borderRadius: 12,
  },
  browseButtonContent: {
    height: 48,
  },
  detailsButton: {
    marginRight: 8,
  },
  startButton: {
    flex: 1,
    borderRadius: 12,
  },
  startButtonLabel: {
    fontWeight: "bold",
  },
  divider: {
    marginVertical: 24,
    height: 1,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  sectionTitle: {
    fontWeight: "bold",
  },
  historyItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  historyText: {
    marginLeft: 16,
    flex: 1,
  },
  historyDate: {
    opacity: 0.6,
    marginTop: 4,
  },
  historyList: {
    paddingBottom: 8,
  },
  emptyHistoryContainer: {
    alignItems: "center",
    paddingVertical: 24,
  },
  emptyHistory: {
    textAlign: "center",
    marginTop: 16,
    opacity: 0.6,
  },
  minimizedCardContainer: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
});

export default HomeScreen;
