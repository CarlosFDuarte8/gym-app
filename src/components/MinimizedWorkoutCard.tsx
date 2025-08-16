import React from 'react';
import { View, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import {
  Text,
  Card,
  Button,
  Avatar,
  useTheme,
  ProgressBar,
  IconButton,
} from 'react-native-paper';
import { useWorkout } from '../contexts/WorkoutContext';
import { useNotifications } from '../contexts/NotificationContext';

interface MinimizedWorkoutCardProps {
  onResume: () => void;
  onCancel?: () => void;
}

export const MinimizedWorkoutCard: React.FC<MinimizedWorkoutCardProps> = ({
  onResume,
  onCancel,
}) => {
  const { colors } = useTheme();
  const { currentWorkout, workoutProgress, getWorkoutSummary } = useWorkout();
  const { sendEncouragementMessage } = useNotifications();

  if (!currentWorkout || !workoutProgress) {
    return null;
  }

  const summary = getWorkoutSummary();
  const timeElapsedMinutes = Math.floor(summary.timeElapsed / 60);
  const timeElapsedSeconds = summary.timeElapsed % 60;

  const remainingExercises =
    workoutProgress.totalExercises - workoutProgress.currentExerciseIndex;
  const progressDecimal = summary.progressPercentage / 100;

  const handleMotivate = async () => {
    await sendEncouragementMessage();
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Card style={[styles.card, { backgroundColor: colors.surfaceVariant }]}>
        <TouchableOpacity onPress={onResume} style={styles.cardContent}>
          <Card.Content style={styles.content}>
            {/* Header com ícone e título */}
            <View style={styles.header}>
              <Avatar.Icon
                size={36}
                icon="dumbbell"
                style={{ backgroundColor: colors.primary }}
              />
              <View style={styles.headerText}>
                <Text variant="titleMedium" style={{ color: colors.onSurface }}>
                  Treino em Andamento
                </Text>
                <Text
                  variant="bodySmall"
                  style={{ color: colors.onSurfaceVariant }}
                >
                  Toque para continuar
                </Text>
              </View>
              {onCancel && (
                <IconButton
                  icon="close"
                  size={20}
                  onPress={onCancel}
                  style={styles.closeButton}
                />
              )}
            </View>

            {/* Progresso visual */}
            <View style={styles.progressSection}>
              <View style={styles.progressHeader}>
                <Text variant="bodyMedium" style={{ color: colors.onSurface }}>
                  Progresso: {summary.completedSets}/{summary.totalSets} séries
                </Text>
                <Text
                  variant="bodySmall"
                  style={{ color: colors.onSurfaceVariant }}
                >
                  {summary.progressPercentage}%
                </Text>
              </View>
              <ProgressBar
                progress={progressDecimal}
                color={colors.primary}
                style={styles.progressBar}
              />
            </View>

            {/* Estatísticas rápidas */}
            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Text
                  variant="bodySmall"
                  style={{ color: colors.onSurfaceVariant }}
                >
                  Tempo
                </Text>
                <Text variant="titleSmall" style={{ color: colors.onSurface }}>
                  {timeElapsedMinutes}:
                  {timeElapsedSeconds.toString().padStart(2, '0')}
                </Text>
              </View>

              <View style={styles.statDivider} />

              <View style={styles.statItem}>
                <Text
                  variant="bodySmall"
                  style={{ color: colors.onSurfaceVariant }}
                >
                  Restantes
                </Text>
                <Text variant="titleSmall" style={{ color: colors.onSurface }}>
                  {remainingExercises} exercícios
                </Text>
              </View>

              <View style={styles.statDivider} />

              <View style={styles.statItem}>
                <Text
                  variant="bodySmall"
                  style={{ color: colors.onSurfaceVariant }}
                >
                  Exercício Atual
                </Text>
                <Text
                  variant="titleSmall"
                  style={{ color: colors.onSurface, textAlign: 'center' }}
                >
                  {workoutProgress.currentExerciseIndex + 1}/
                  {workoutProgress.totalExercises}
                </Text>
              </View>
            </View>

            {/* Botões de ação */}
            <View style={styles.actions}>
              <Button
                mode="text"
                onPress={handleMotivate}
                style={styles.motivateButton}
                icon="heart"
                compact
              >
                Motivar
              </Button>
              <Button
                mode="contained"
                onPress={onResume}
                style={styles.resumeButton}
                contentStyle={styles.resumeButtonContent}
                icon="play"
              >
                Voltar ao Treino
              </Button>
            </View>
          </Card.Content>
        </TouchableOpacity>
      </Card>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 16,
    borderRadius: 12,
    elevation: 4,
  },
  cardContent: {
    borderRadius: 12,
  },
  content: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerText: {
    flex: 1,
    marginLeft: 12,
  },
  closeButton: {
    margin: 0,
  },
  progressSection: {
    marginBottom: 16,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 8,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: 'rgba(0,0,0,0.12)',
    marginHorizontal: 8,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  motivateButton: {
    borderRadius: 8,
  },
  resumeButton: {
    borderRadius: 8,
    flex: 1,
    marginLeft: 12,
  },
  resumeButtonContent: {
    height: 40,
  },
});

export default MinimizedWorkoutCard;
