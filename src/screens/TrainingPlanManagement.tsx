import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Alert,
  FlatList,
  TouchableOpacity,
  Modal,
  KeyboardAvoidingView,
  SafeAreaView,
} from 'react-native';
import {
  Text,
  Button,
  Card,
  TextInput,
  useTheme,
  Divider,
  IconButton,
  Snackbar,
  Avatar,
  FAB,
  Searchbar,
  Chip,
  Menu,
  List,
  Checkbox,
} from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Exercise = {
  exerciseId: number;
  categoryId: number;
  name: string;
  description: string;
  image: string;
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
  createdAt?: string;
};

type Category = {
  categoryId: number;
  name: string;
  description: string;
};

const TrainingPlanManagementScreen = ({ navigation }: any) => {
  const { colors } = useTheme();

  const [plans, setPlans] = useState<TrainingPlan[]>([]);
  const [filteredPlans, setFilteredPlans] = useState<TrainingPlan[]>([]);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [visible, setVisible] = useState(false);
  const [exerciseModalVisible, setExerciseModalVisible] = useState(false);
  const [editingPlan, setEditingPlan] = useState<TrainingPlan | null>(null);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Form fields
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState('');
  const [intensity, setIntensity] = useState<'Baixo' | 'Médio' | 'Alto'>(
    'Médio'
  );
  const [level, setLevel] = useState<
    'Iniciante' | 'Intermediário' | 'Avançado'
  >('Iniciante');
  const [goal, setGoal] = useState('');
  const [restTime, setRestTime] = useState('60');
  const [duration, setDuration] = useState('60');
  const [selectedExercises, setSelectedExercises] = useState<PlanExercise[]>(
    []
  );
  const [recommendedDays, setRecommendedDays] = useState<string[]>([]);

  const daysOfWeek = [
    'Segunda',
    'Terça',
    'Quarta',
    'Quinta',
    'Sexta',
    'Sábado',
    'Domingo',
  ];
  const planTypes = [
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
        // Load categories
        const savedCategories = await AsyncStorage.getItem('categories');
        if (savedCategories) {
          setCategories(JSON.parse(savedCategories));
        }

        // Load exercises
        const savedExercises = await AsyncStorage.getItem('exercises');
        if (savedExercises) {
          setExercises(JSON.parse(savedExercises));
        }

        // Load training plans
        const savedPlans = await AsyncStorage.getItem('trainingPlans');
        if (savedPlans) {
          const plansData = JSON.parse(savedPlans);
          setPlans(plansData);
        } else {
          // Initialize with default plans
          const defaultPlans = [
            {
              treinningPlanId: 1,
              name: 'Iniciante - Corpo Todo',
              description:
                'Plano ideal para iniciantes que querem trabalhar o corpo inteiro.',
              exercises: [
                { exerciseId: 1, sets: 3, reps: 12 },
                { exerciseId: 3, sets: 3, reps: 10 },
              ],
              restTime: 60,
              type: 'Força',
              intensity: 'Baixo' as const,
              duration: 45,
              recommendedDays: ['Segunda', 'Quarta', 'Sexta'],
              goal: 'Condicionamento físico geral',
              level: 'Iniciante' as const,
              createdAt: new Date().toISOString(),
            },
            {
              treinningPlanId: 2,
              name: 'Hipertrofia - Membros Superiores',
              description:
                'Foco no desenvolvimento dos músculos dos braços e tórax.',
              exercises: [{ exerciseId: 3, sets: 4, reps: 8 }],
              restTime: 90,
              type: 'Hipertrofia',
              intensity: 'Alto' as const,
              duration: 75,
              recommendedDays: ['Terça', 'Quinta', 'Sábado'],
              goal: 'Ganho de massa muscular',
              level: 'Intermediário' as const,
              createdAt: new Date().toISOString(),
            },
          ];
          await AsyncStorage.setItem(
            'trainingPlans',
            JSON.stringify(defaultPlans)
          );
          setPlans(defaultPlans);
        }
      } catch (error) {
        console.error('Error loading data:', error);
      }
    };

    loadData();
  }, []);

  // Filter plans based on search
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredPlans(plans);
    } else {
      const filtered = plans.filter(
        (plan) =>
          plan.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          plan.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          plan.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
          plan.goal?.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredPlans(filtered);
    }
  }, [searchQuery, plans]);

  // Save plans to storage
  const savePlans = async (updatedPlans: TrainingPlan[]) => {
    try {
      await AsyncStorage.setItem('trainingPlans', JSON.stringify(updatedPlans));
      setPlans(updatedPlans);
      setSnackbarMessage('Plano salvo com sucesso!');
      setSnackbarVisible(true);
    } catch (error) {
      console.error('Error saving plans:', error);
      setSnackbarMessage('Erro ao salvar plano');
      setSnackbarVisible(true);
    }
  };

  const handleAddPlan = () => {
    setEditingPlan(null);
    resetForm();
    setVisible(true);
  };

  const resetForm = () => {
    setName('');
    setDescription('');
    setType('');
    setIntensity('Médio');
    setLevel('Iniciante');
    setGoal('');
    setRestTime('60');
    setDuration('60');
    setSelectedExercises([]);
    setRecommendedDays([]);
  };

  const handleEditPlan = (plan: TrainingPlan) => {
    setEditingPlan(plan);
    setName(plan.name);
    setDescription(plan.description);
    setType(plan.type);
    setIntensity(plan.intensity);
    setLevel(plan.level || 'Iniciante');
    setGoal(plan.goal || '');
    setRestTime(plan.restTime.toString());
    setDuration(plan.duration.toString());
    setSelectedExercises([...plan.exercises]);
    setRecommendedDays([...plan.recommendedDays]);
    setVisible(true);
  };

  const handleDeletePlan = async (planId: number) => {
    Alert.alert(
      'Confirmar exclusão',
      'Tem certeza que deseja excluir este plano de treino?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: () => {
            const updatedPlans = plans.filter(
              (p) => p.treinningPlanId !== planId
            );
            savePlans(updatedPlans);
          },
        },
      ]
    );
  };

  const handleSubmit = () => {
    if (!name.trim()) {
      setSnackbarMessage('Nome do plano é obrigatório');
      setSnackbarVisible(true);
      return;
    }

    if (!description.trim()) {
      setSnackbarMessage('Descrição do plano é obrigatória');
      setSnackbarVisible(true);
      return;
    }

    if (!type) {
      setSnackbarMessage('Tipo do treino é obrigatório');
      setSnackbarVisible(true);
      return;
    }

    if (selectedExercises.length === 0) {
      setSnackbarMessage('Adicione pelo menos um exercício');
      setSnackbarVisible(true);
      return;
    }

    if (recommendedDays.length === 0) {
      setSnackbarMessage('Selecione pelo menos um dia da semana');
      setSnackbarVisible(true);
      return;
    }

    // Check if plan name already exists (excluding current editing plan)
    const existingPlan = plans.find(
      (p) =>
        p.name.toLowerCase() === name.toLowerCase() &&
        p.treinningPlanId !== editingPlan?.treinningPlanId
    );

    if (existingPlan) {
      setSnackbarMessage('Já existe um plano com este nome');
      setSnackbarVisible(true);
      return;
    }

    const newPlan: TrainingPlan = {
      treinningPlanId: editingPlan?.treinningPlanId || Date.now(),
      name: name.trim(),
      description: description.trim(),
      exercises: selectedExercises,
      restTime: parseInt(restTime) || 60,
      type: type,
      intensity: intensity,
      duration: parseInt(duration) || 60,
      recommendedDays: recommendedDays,
      goal: goal.trim() || undefined,
      level: level,
      createdAt: editingPlan?.createdAt || new Date().toISOString(),
    };

    let updatedPlans;
    if (editingPlan) {
      updatedPlans = plans.map((p) =>
        p.treinningPlanId === editingPlan.treinningPlanId ? newPlan : p
      );
    } else {
      updatedPlans = [...plans, newPlan];
    }

    // Sort by creation date (newest first)
    updatedPlans.sort(
      (a, b) =>
        new Date(b.createdAt || 0).getTime() -
        new Date(a.createdAt || 0).getTime()
    );

    savePlans(updatedPlans);
    setVisible(false);
  };

  const handleAddExercise = () => {
    setExerciseModalVisible(true);
  };

  const handleSelectExercise = (exercise: Exercise) => {
    const existing = selectedExercises.find(
      (e) => e.exerciseId === exercise.exerciseId
    );
    if (existing) {
      setSnackbarMessage('Exercício já adicionado');
      setSnackbarVisible(true);
      return;
    }

    const newExercise: PlanExercise = {
      exerciseId: exercise.exerciseId,
      sets: 3,
      reps: 12,
    };

    setSelectedExercises([...selectedExercises, newExercise]);
    setExerciseModalVisible(false);
  };

  const handleRemoveExercise = (exerciseId: number) => {
    setSelectedExercises(
      selectedExercises.filter((e) => e.exerciseId !== exerciseId)
    );
  };

  const handleUpdateExercise = (
    exerciseId: number,
    field: 'sets' | 'reps',
    value: string
  ) => {
    const numValue = parseInt(value) || 1;
    setSelectedExercises(
      selectedExercises.map((e) =>
        e.exerciseId === exerciseId ? { ...e, [field]: numValue } : e
      )
    );
  };

  const toggleDay = (day: string) => {
    if (recommendedDays.includes(day)) {
      setRecommendedDays(recommendedDays.filter((d) => d !== day));
    } else {
      setRecommendedDays([...recommendedDays, day]);
    }
  };

  const getExerciseName = (exerciseId: number) => {
    const exercise = exercises.find((e) => e.exerciseId === exerciseId);
    return exercise?.name || 'Exercício não encontrado';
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

  const renderPlanItem = ({ item }: { item: TrainingPlan }) => (
    <Card style={[styles.planCard, { backgroundColor: colors.surfaceVariant }]}>
      <Card.Title
        title={item.name}
        subtitle={`${item.exercises.length} exercícios • ${formatDuration(item.duration)}`}
        left={(props) => <Avatar.Icon {...props} icon="dumbbell" />}
        right={(props) => (
          <View style={styles.cardActions}>
            <IconButton
              {...props}
              icon="pencil"
              onPress={() => handleEditPlan(item)}
            />
            <IconButton
              {...props}
              icon="trash-can-outline"
              onPress={() => handleDeletePlan(item.treinningPlanId)}
            />
          </View>
        )}
      />
      <Card.Content>
        <Text
          variant="bodyMedium"
          style={{ color: colors.onSurfaceVariant, marginBottom: 8 }}
        >
          {item.description}
        </Text>

        <View style={styles.chipsContainer}>
          <Chip style={styles.chip}>{item.type}</Chip>

          <Chip
            style={[
              styles.chip,
              { backgroundColor: getIntensityColor(item.intensity) },
            ]}
            textStyle={{ color: colors.onPrimary }}
          >
            {item.intensity}
          </Chip>

          {item.level && <Chip style={styles.chip}>{item.level}</Chip>}
        </View>

        <View style={styles.daysContainer}>
          <Text
            variant="bodySmall"
            style={{ color: colors.onSurfaceVariant, marginBottom: 4 }}
          >
            Dias recomendados:
          </Text>
          <Text variant="bodyMedium" style={{ color: colors.onSurface }}>
            {item.recommendedDays.join(', ')}
          </Text>
        </View>

        {item.goal && (
          <View style={styles.goalContainer}>
            <Text
              variant="bodySmall"
              style={{ color: colors.onSurfaceVariant, marginBottom: 4 }}
            >
              Objetivo:
            </Text>
            <Text variant="bodyMedium" style={{ color: colors.onSurface }}>
              {item.goal}
            </Text>
          </View>
        )}
      </Card.Content>
      <Card.Actions>
        <Button
          mode="text"
          onPress={() => navigation.navigate('WorkoutDetail', { plan: item })}
        >
          Visualizar
        </Button>
      </Card.Actions>
    </Card>
  );

  const renderExerciseItem = ({ item }: { item: Exercise }) => (
    <TouchableOpacity onPress={() => handleSelectExercise(item)}>
      <List.Item
        title={item.name}
        description={`${categories.find((c) => c.categoryId === item.categoryId)?.name || 'Categoria'} • ${item.difficulty || 'N/A'}`}
        left={(props) =>
          item.image ? (
            <Avatar.Image {...props} source={{ uri: item.image }} />
          ) : (
            <Avatar.Icon {...props} icon="dumbbell" />
          )
        }
        right={(props) => <List.Icon {...props} icon="plus" />}
      />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View style={styles.header}>
        <Text
          variant="headlineMedium"
          style={[styles.title, { color: colors.onSurface }]}
        >
          Planos de Treino
        </Text>
        <Text
          variant="bodyMedium"
          style={[styles.subtitle, { color: colors.onSurfaceVariant }]}
        >
          {filteredPlans.length} planos encontrados
        </Text>
      </View>

      <Searchbar
        placeholder="Buscar planos..."
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchbar}
      />

      {filteredPlans.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Avatar.Icon
            size={80}
            icon="clipboard-text-outline"
            style={{ backgroundColor: colors.surfaceVariant }}
          />
          <Text
            variant="titleMedium"
            style={[styles.emptyText, { color: colors.onSurface }]}
          >
            {searchQuery ? 'Nenhum plano encontrado' : 'Nenhum plano criado'}
          </Text>
          {!searchQuery && (
            <Button
              mode="contained"
              onPress={handleAddPlan}
              style={styles.emptyButton}
            >
              Criar Primeiro Plano
            </Button>
          )}
        </View>
      ) : (
        <FlatList
          data={filteredPlans}
          renderItem={renderPlanItem}
          keyExtractor={(item) => item.treinningPlanId.toString()}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}

      <FAB
        style={[styles.fab]}
        icon="plus"
        onPress={handleAddPlan}
        label="Novo Plano"
      />

      {/* Modal para adicionar/editar plano */}

      <Modal visible={visible && !exerciseModalVisible}>
        <SafeAreaView style={{ flex: 1 }}>
          <KeyboardAvoidingView
            behavior="padding"
            style={[
              styles.modalContainer,
              { backgroundColor: colors.background },
            ]}
          >
            <ScrollView contentContainerStyle={styles.modalContent}>
              <Text
                variant="titleLarge"
                style={[styles.modalTitle, { color: colors.onSurface }]}
              >
                {editingPlan ? 'Editar Plano' : 'Novo Plano'}
              </Text>

              <TextInput
                label="Nome do Plano *"
                value={name}
                onChangeText={setName}
                mode="outlined"
                style={styles.input}
                maxLength={100}
              />

              <TextInput
                label="Descrição *"
                value={description}
                onChangeText={setDescription}
                mode="outlined"
                multiline
                numberOfLines={3}
                style={styles.input}
                maxLength={300}
              />

              <TextInput
                label="Objetivo"
                value={goal}
                onChangeText={setGoal}
                mode="outlined"
                style={styles.input}
                placeholder="Ex: Ganho de massa muscular, Emagrecimento"
                maxLength={100}
              />

              {/* Type selection */}
              <Text
                variant="bodyMedium"
                style={{ color: colors.onSurface, marginBottom: 8 }}
              >
                Tipo de Treino *
              </Text>
              <View style={styles.typeContainer}>
                {planTypes.map((planType) => (
                  <Chip
                    key={planType}
                    selected={type === planType}
                    onPress={() => setType(planType)}
                    style={[
                      styles.typeChip,
                      type === planType && { backgroundColor: colors.primary },
                    ]}
                    textStyle={
                      type === planType ? { color: colors.onPrimary } : {}
                    }
                  >
                    {planType}
                  </Chip>
                ))}
              </View>

              {/* Intensity and Level */}
              <View style={styles.rowContainer}>
                <View style={styles.halfContainer}>
                  <Text
                    variant="bodyMedium"
                    style={{ color: colors.onSurface, marginBottom: 8 }}
                  >
                    Intensidade
                  </Text>
                  <View style={styles.intensityContainer}>
                    {(['Baixo', 'Médio', 'Alto'] as const).map((level) => (
                      <Chip
                        key={level}
                        selected={intensity === level}
                        onPress={() => setIntensity(level)}
                        style={[
                          styles.intensityChip,
                          intensity === level && {
                            backgroundColor: getIntensityColor(level),
                          },
                        ]}
                        textStyle={
                          intensity === level ? { color: colors.onPrimary } : {}
                        }
                      >
                        {level}
                      </Chip>
                    ))}
                  </View>
                </View>

                <View style={styles.halfContainer}>
                  <Text
                    variant="bodyMedium"
                    style={{ color: colors.onSurface, marginBottom: 8 }}
                  >
                    Nível
                  </Text>
                  <View style={styles.levelContainer}>
                    {(['Iniciante', 'Intermediário', 'Avançado'] as const).map(
                      (lvl) => (
                        <Chip
                          key={lvl}
                          selected={level === lvl}
                          onPress={() => setLevel(lvl)}
                          style={[
                            styles.levelChip,
                            level === lvl && {
                              backgroundColor: colors.primary,
                            },
                          ]}
                          textStyle={
                            level === lvl ? { color: colors.onPrimary } : {}
                          }
                        >
                          {lvl}
                        </Chip>
                      )
                    )}
                  </View>
                </View>
              </View>

              {/* Duration and Rest Time */}
              <View style={styles.rowContainer}>
                <TextInput
                  label="Duração (min) *"
                  value={duration}
                  onChangeText={setDuration}
                  mode="outlined"
                  keyboardType="numeric"
                  style={[styles.input, styles.halfInput]}
                />

                <TextInput
                  label="Descanso (seg) *"
                  value={restTime}
                  onChangeText={setRestTime}
                  mode="outlined"
                  keyboardType="numeric"
                  style={[styles.input, styles.halfInput]}
                />
              </View>

              {/* Days selection */}
              <Text
                variant="bodyMedium"
                style={{ color: colors.onSurface, marginBottom: 8 }}
              >
                Dias Recomendados *
              </Text>
              <View style={styles.daysSelectionContainer}>
                {daysOfWeek.map((day) => (
                  <TouchableOpacity
                    key={day}
                    onPress={() => toggleDay(day)}
                    style={[
                      styles.dayChip,
                      recommendedDays.includes(day) && {
                        backgroundColor: colors.primary,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.dayChipText,
                        recommendedDays.includes(day) && {
                          color: colors.onPrimary,
                        },
                      ]}
                    >
                      {day.substring(0, 3)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Exercises section */}
              <View style={styles.exercisesSection}>
                <View style={styles.exercisesSectionHeader}>
                  <Text
                    variant="bodyMedium"
                    style={{ color: colors.onSurface }}
                  >
                    Exercícios ({selectedExercises.length})
                  </Text>
                  <Button
                    mode="outlined"
                    onPress={handleAddExercise}
                    icon="plus"
                    compact
                  >
                    Adicionar
                  </Button>
                </View>

                {selectedExercises.map((exercise, index) => (
                  <View key={exercise.exerciseId} style={styles.exerciseItem}>
                    <View style={styles.exerciseInfo}>
                      <Text
                        variant="bodyMedium"
                        style={{ color: colors.onSurface, flex: 1 }}
                      >
                        {getExerciseName(exercise.exerciseId)}
                      </Text>
                      <IconButton
                        icon="trash-can-outline"
                        size={20}
                        onPress={() =>
                          handleRemoveExercise(exercise.exerciseId)
                        }
                      />
                    </View>

                    <View style={styles.exerciseInputs}>
                      <TextInput
                        label="Séries"
                        value={exercise.sets.toString()}
                        onChangeText={(value) =>
                          handleUpdateExercise(
                            exercise.exerciseId,
                            'sets',
                            value
                          )
                        }
                        mode="outlined"
                        keyboardType="numeric"
                        style={styles.exerciseInput}
                        dense
                      />
                      <TextInput
                        label="Reps"
                        value={exercise.reps.toString()}
                        onChangeText={(value) =>
                          handleUpdateExercise(
                            exercise.exerciseId,
                            'reps',
                            value
                          )
                        }
                        mode="outlined"
                        keyboardType="numeric"
                        style={styles.exerciseInput}
                        dense
                      />
                    </View>
                  </View>
                ))}
              </View>

              <View style={styles.modalButtons}>
                <Button
                  mode="outlined"
                  onPress={() => setVisible(false)}
                  style={styles.modalButton}
                >
                  Cancelar
                </Button>
                <Button
                  mode="contained"
                  onPress={handleSubmit}
                  style={styles.modalButton}
                >
                  {editingPlan ? 'Atualizar' : 'Criar'}
                </Button>
              </View>
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </Modal>

      {/* Modal para selecionar exercícios */}

      <Modal
        visible={exerciseModalVisible}
        onDismiss={() => setExerciseModalVisible(false)}
      >
        <SafeAreaView style={{ flex: 1 }}>
          <KeyboardAvoidingView
            style={[
              styles.exerciseModalContainer,
              { backgroundColor: colors.background },
            ]}
            behavior="padding"
          >
            <View style={styles.exerciseModalContent}>
              <Text
                variant="titleLarge"
                style={[styles.modalTitle, { color: colors.onSurface }]}
              >
                Selecionar Exercício
              </Text>

              <FlatList
                data={exercises}
                renderItem={renderExerciseItem}
                keyExtractor={(item) => item.exerciseId.toString()}
                style={styles.exercisesList}
              />

              <Button
                mode="outlined"
                onPress={() => setExerciseModalVisible(false)}
                style={styles.closeButton}
              >
                Fechar
              </Button>
            </View>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </Modal>

      {/* Snackbar para feedback */}
      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={3000}
        style={{ backgroundColor: colors.primary }}
      >
        {snackbarMessage}
      </Snackbar>
    </SafeAreaView>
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
  searchbar: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 12,
  },
  listContent: {
    padding: 16,
    paddingTop: 0,
    paddingBottom: 100,
  },
  planCard: {
    marginBottom: 12,
    borderRadius: 12,
  },
  cardActions: {
    flexDirection: 'row',
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  chip: {
    marginRight: 8,
    marginBottom: 4,
  },
  daysContainer: {
    marginTop: 8,
  },
  goalContainer: {
    marginTop: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyText: {
    marginTop: 16,
    marginBottom: 24,
    textAlign: 'center',
  },
  emptyButton: {
    borderRadius: 12,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 10,
    borderRadius: 16,
  },
  modalContainer: {
    padding: 16,
    // margin: 16,
    // borderRadius: 12,
    // maxHeight: '90%',
  },
  modalContent: {
    paddingBottom: 16,
  },
  modalTitle: {
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  input: {
    marginBottom: 16,
  },
  typeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  typeChip: {
    marginRight: 8,
    marginBottom: 8,
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  halfContainer: {
    flex: 1,
    marginRight: 8,
  },
  halfInput: {
    flex: 1,
    marginRight: 8,
  },
  intensityContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  intensityChip: {
    marginRight: 4,
    marginBottom: 4,
  },
  levelContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  levelChip: {
    marginRight: 4,
    marginBottom: 4,
  },
  daysSelectionContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  dayChip: {
    padding: 8,
    margin: 4,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ccc',
    minWidth: 40,
    alignItems: 'center',
  },
  dayChipText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  exercisesSection: {
    marginBottom: 16,
  },
  exercisesSectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  exerciseItem: {
    backgroundColor: 'rgba(0,0,0,0.05)',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  exerciseInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  exerciseInputs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  exerciseInput: {
    flex: 1,
    marginRight: 8,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  modalButton: {
    flex: 1,
    marginHorizontal: 4,
    borderRadius: 8,
  },
  exerciseModalContainer: {
    padding: 16,
    // margin: 16,
    // borderRadius: 12,
    // maxHeight: '80%',
    flex: 1,
  },
  exerciseModalContent: {
    flex: 1,
  },
  exercisesList: {
    flex: 1,
    marginVertical: 16,
  },
  closeButton: {
    marginTop: 16,
    borderRadius: 8,
  },
});

export default TrainingPlanManagementScreen;
