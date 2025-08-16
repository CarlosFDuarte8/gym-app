import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Alert,
  FlatList,
  Image,
  TouchableOpacity,
  KeyboardAvoidingView,
  Modal,
  Platform,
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
  Portal,
  Snackbar,
  Avatar,
  FAB,
  Searchbar,
  Menu,
  Chip,
} from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { AppStackParamList } from '~/navigation/app.navigation';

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

type Category = {
  categoryId: number;
  name: string;
  description: string;
};

const ExerciseManagementScreen = () => {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<AppStackParamList, 'ExerciseManagement'>>();
  const { colors } = useTheme();
  const { categoryId } = route.params || {};

  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [filteredExercises, setFilteredExercises] = useState<Exercise[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [visible, setVisible] = useState(false);
  const [editingExercise, setEditingExercise] = useState<Exercise | null>(null);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<number | null>(
    categoryId || null
  );
  const [menuVisible, setMenuVisible] = useState(false);

  // Form fields
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [instructions, setInstructions] = useState('');
  const [muscleGroups, setMuscleGroups] = useState('');
  const [equipment, setEquipment] = useState('');
  const [difficulty, setDifficulty] = useState<
    'Iniciante' | 'Intermediário' | 'Avançado'
  >('Iniciante');
  const [image, setImage] = useState('');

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
          const exercisesData = JSON.parse(savedExercises);
          setExercises(exercisesData);
        } else {
          // Initialize with default exercises
          const defaultExercises = [
            {
              exerciseId: 1,
              categoryId: 1,
              name: 'Agachamento',
              description:
                'Exercício de agachamento com foco em coxas e glúteos.',
              image: '',
              instructions:
                '1. Fique em pé com os pés na largura dos ombros\n2. Desça como se fosse sentar em uma cadeira\n3. Mantenha o peito ereto e os joelhos alinhados\n4. Retorne à posição inicial',
              muscleGroups: ['Quadríceps', 'Glúteos', 'Isquiotibiais'],
              equipment: 'Peso corporal',
              difficulty: 'Iniciante' as const,
            },
            {
              exerciseId: 2,
              categoryId: 1,
              name: 'Avanço',
              description: 'Exercício de avanço para coxas e glúteos.',
              image: '',
              instructions:
                '1. Dê um passo à frente com uma perna\n2. Desça até formar um ângulo de 90° nos joelhos\n3. Empurre com a perna da frente para voltar\n4. Alterne as pernas',
              muscleGroups: ['Quadríceps', 'Glúteos'],
              equipment: 'Peso corporal',
              difficulty: 'Intermediário' as const,
            },
            {
              exerciseId: 3,
              categoryId: 3,
              name: 'Rosca Direta',
              description: 'Exercício de rosca direta para bíceps.',
              image: '',
              instructions:
                '1. Segure o peso com as palmas voltadas para cima\n2. Mantenha os cotovelos junto ao corpo\n3. Flexione os braços levantando o peso\n4. Desça controladamente',
              muscleGroups: ['Bíceps'],
              equipment: 'Halteres',
              difficulty: 'Iniciante' as const,
            },
          ];
          await AsyncStorage.setItem(
            'exercises',
            JSON.stringify(defaultExercises)
          );
          setExercises(defaultExercises);
        }
      } catch (error) {
        console.error('Error loading data:', error);
      }
    };

    loadData();
  }, []);

  // Filter exercises based on search and category
  useEffect(() => {
    let filtered = exercises;

    // Filter by category if selected
    if (selectedCategory) {
      filtered = filtered.filter(
        (exercise) => exercise.categoryId === selectedCategory
      );
    }

    // Filter by search query
    if (searchQuery.trim() !== '') {
      filtered = filtered.filter(
        (exercise) =>
          exercise.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          exercise.description
            .toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          exercise.muscleGroups?.some((muscle) =>
            muscle.toLowerCase().includes(searchQuery.toLowerCase())
          )
      );
    }

    setFilteredExercises(filtered);
  }, [searchQuery, exercises, selectedCategory]);

  // Save exercises to storage
  const saveExercises = async (updatedExercises: Exercise[]) => {
    try {
      await AsyncStorage.setItem('exercises', JSON.stringify(updatedExercises));
      setExercises(updatedExercises);
      setSnackbarMessage('Exercício salvo com sucesso!');
      setSnackbarVisible(true);
    } catch (error) {
      console.error('Error saving exercises:', error);
      setSnackbarMessage('Erro ao salvar exercício');
      setSnackbarVisible(true);
    }
  };

  const handleAddExercise = () => {
    setEditingExercise(null);
    setName('');
    setDescription('');
    setInstructions('');
    setMuscleGroups('');
    setEquipment('');
    setDifficulty('Iniciante');
    setImage('');
    setVisible(true);
  };

  const handleEditExercise = (exercise: Exercise) => {
    setEditingExercise(exercise);
    setName(exercise.name);
    setDescription(exercise.description);
    setInstructions(exercise.instructions || '');
    setMuscleGroups(exercise.muscleGroups?.join(', ') || '');
    setEquipment(exercise.equipment || '');
    setDifficulty(exercise.difficulty || 'Iniciante');
    setImage(exercise.image || '');
    setVisible(true);
  };

  const handleDeleteExercise = async (exerciseId: number) => {
    Alert.alert(
      'Confirmar exclusão',
      'Tem certeza que deseja excluir este exercício? Ele será removido de todos os planos de treino.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: () => {
            const updatedExercises = exercises.filter(
              (e) => e.exerciseId !== exerciseId
            );
            saveExercises(updatedExercises);
          },
        },
      ]
    );
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      setSnackbarMessage('Permissão para acessar a galeria é necessária');
      setSnackbarVisible(true);
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      setSnackbarMessage('Permissão para usar a câmera é necessária');
      setSnackbarVisible(true);
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleSubmit = () => {
    if (!name.trim()) {
      setSnackbarMessage('Nome do exercício é obrigatório');
      setSnackbarVisible(true);
      return;
    }

    if (!description.trim()) {
      setSnackbarMessage('Descrição do exercício é obrigatória');
      setSnackbarVisible(true);
      return;
    }

    if (!selectedCategory && !editingExercise) {
      setSnackbarMessage('Selecione uma categoria');
      setSnackbarVisible(true);
      return;
    }

    // Check if exercise name already exists (excluding current editing exercise)
    const existingExercise = exercises.find(
      (e) =>
        e.name.toLowerCase() === name.toLowerCase() &&
        e.exerciseId !== editingExercise?.exerciseId
    );

    if (existingExercise) {
      setSnackbarMessage('Já existe um exercício com este nome');
      setSnackbarVisible(true);
      return;
    }

    const muscleGroupsArray = muscleGroups
      .split(',')
      .map((muscle) => muscle.trim())
      .filter((muscle) => muscle.length > 0);

    const newExercise: Exercise = {
      exerciseId: editingExercise?.exerciseId || Date.now(),
      categoryId: editingExercise?.categoryId || selectedCategory!,
      name: name.trim(),
      description: description.trim(),
      instructions: instructions.trim(),
      muscleGroups:
        muscleGroupsArray.length > 0 ? muscleGroupsArray : undefined,
      equipment: equipment.trim() || undefined,
      difficulty: difficulty,
      image: image,
    };

    let updatedExercises;
    if (editingExercise) {
      updatedExercises = exercises.map((e) =>
        e.exerciseId === editingExercise.exerciseId ? newExercise : e
      );
    } else {
      updatedExercises = [...exercises, newExercise];
    }

    // Sort alphabetically
    updatedExercises.sort((a, b) => a.name.localeCompare(b.name));

    saveExercises(updatedExercises);
    setVisible(false);
  };

  const getCategoryName = (categoryId: number) => {
    const category = categories.find((c) => c.categoryId === categoryId);
    return category?.name || 'Categoria não encontrada';
  };

  const getDifficultyColor = (difficulty?: string) => {
    switch (difficulty) {
      case 'Iniciante':
        return colors.primary;
      case 'Intermediário':
        return colors.secondary;
      case 'Avançado':
        return colors.error;
      default:
        return colors.outline;
    }
  };

  const renderExerciseItem = ({ item }: { item: Exercise }) => (
    <Card
      style={[styles.exerciseCard, { backgroundColor: colors.surfaceVariant }]}
    >
      <Card.Title
        title={item.name}
        subtitle={getCategoryName(item.categoryId)}
        left={(props) =>
          item.image ? (
            <Avatar.Image {...props} source={{ uri: item.image }} />
          ) : (
            <Avatar.Icon {...props} icon="dumbbell" />
          )
        }
        right={(props) => (
          <View style={styles.cardActions}>
            <IconButton
              {...props}
              icon="pencil"
              onPress={() => handleEditExercise(item)}
            />
            <IconButton
              {...props}
              icon="trash-can-outline"
              onPress={() => handleDeleteExercise(item.exerciseId)}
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
          {item.difficulty && (
            <Chip
              style={[
                styles.chip,
                { backgroundColor: getDifficultyColor(item.difficulty) },
              ]}
              textStyle={{ color: colors.onPrimary }}
            >
              {item.difficulty}
            </Chip>
          )}

          {item.equipment && <Chip style={styles.chip}>{item.equipment}</Chip>}
        </View>

        {item.muscleGroups && item.muscleGroups.length > 0 && (
          <View style={styles.muscleGroupsContainer}>
            <Text
              variant="bodySmall"
              style={{ color: colors.onSurfaceVariant, marginBottom: 4 }}
            >
              Músculos trabalhados:
            </Text>
            <View style={styles.muscleChipsContainer}>
              {item.muscleGroups.map((muscle, index) => (
                <Chip key={index} style={styles.muscleChip} compact>
                  {muscle}
                </Chip>
              ))}
            </View>
          </View>
        )}
      </Card.Content>
    </Card>
  );

  const selectedCategoryName = selectedCategory
    ? categories.find((c) => c.categoryId === selectedCategory)?.name
    : 'Todas as categorias';

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={[styles.container, { backgroundColor: colors.background }]}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
      >
        <View style={styles.header}>
          <Text
            variant="headlineMedium"
            style={[styles.title, { color: colors.onSurface }]}
          >
            Gerenciar Exercícios
          </Text>
          <Text
            variant="bodyMedium"
            style={[styles.subtitle, { color: colors.onSurfaceVariant }]}
          >
            {filteredExercises.length} exercícios encontrados
          </Text>
        </View>

        <View style={styles.filtersContainer}>
          <Searchbar
            placeholder="Buscar exercícios..."
            onChangeText={setSearchQuery}
            value={searchQuery}
            style={styles.searchbar}
          />

          <Menu
            visible={menuVisible}
            onDismiss={() => setMenuVisible(false)}
            anchor={
              <Button
                mode="outlined"
                onPress={() => setMenuVisible(true)}
                style={styles.filterButton}
                icon="filter"
              >
                {selectedCategoryName}
              </Button>
            }
          >
            <Menu.Item
              onPress={() => {
                setSelectedCategory(null);
                setMenuVisible(false);
              }}
              title="Todas as categorias"
            />
            {categories.map((category) => (
              <Menu.Item
                key={category.categoryId}
                onPress={() => {
                  setSelectedCategory(category.categoryId);
                  setMenuVisible(false);
                }}
                title={category.name}
              />
            ))}
          </Menu>
        </View>

        {filteredExercises.length === 0 ? (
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
              {searchQuery || selectedCategory
                ? 'Nenhum exercício encontrado'
                : 'Nenhum exercício cadastrado'}
            </Text>
            {!searchQuery && !selectedCategory && (
              <Button
                mode="contained"
                onPress={handleAddExercise}
                style={styles.emptyButton}
              >
                Criar Primeiro Exercício
              </Button>
            )}
          </View>
        ) : (
          <FlatList
            data={filteredExercises}
            renderItem={renderExerciseItem}
            keyExtractor={(item) => item.exerciseId.toString()}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        )}

        <FAB
          style={[styles.fab]}
          icon="plus"
          onPress={handleAddExercise}
          label="Novo Exercício"
        />

        <Modal
          visible={visible}
          onDismiss={() => setVisible(false)}
          animationType="slide"
        >
          <SafeAreaView style={styles.container}>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={[
              styles.modalContainer,
              { backgroundColor: colors.background },
            ]}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 6 : 0}
          >
            <ScrollView
              contentContainerStyle={styles.modalContent}
              keyboardShouldPersistTaps="handled"
            >
              <Text
                variant="titleLarge"
                style={[styles.modalTitle, { color: colors.onSurface }]}
              >
                {editingExercise ? 'Editar Exercício' : 'Novo Exercício'}
              </Text>

              {/* Image picker */}
              <View style={styles.imageContainer}>
                <Text
                  variant="bodyMedium"
                  style={{ color: colors.onSurface, marginBottom: 8 }}
                >
                  Imagem do Exercício
                </Text>

                {image ? (
                  <TouchableOpacity
                    onPress={pickImage}
                    style={styles.imagePreview}
                  >
                    <Image
                      source={{ uri: image }}
                      style={styles.exerciseImage}
                    />
                    <IconButton
                      icon="close"
                      onPress={() => setImage('')}
                      style={styles.removeImageButton}
                    />
                  </TouchableOpacity>
                ) : (
                  <View style={styles.imageButtons}>
                    <Button
                      mode="outlined"
                      onPress={pickImage}
                      icon="image"
                      style={styles.imageButton}
                    >
                      Galeria
                    </Button>
                    <Button
                      mode="outlined"
                      onPress={takePhoto}
                      icon="camera"
                      style={styles.imageButton}
                    >
                      Câmera
                    </Button>
                  </View>
                )}
              </View>

              <TextInput
                label="Nome do Exercício *"
                value={name}
                onChangeText={setName}
                mode="outlined"
                style={styles.input}
                maxLength={100}
              />

              {!editingExercise && (
                <Menu
                  visible={false}
                  onDismiss={() => {}}
                  anchor={
                    <TextInput
                      label="Categoria *"
                      value={
                        selectedCategory
                          ? getCategoryName(selectedCategory)
                          : ''
                      }
                      mode="outlined"
                      style={styles.input}
                      editable={false}
                      right={
                        <TextInput.Icon
                          icon="chevron-down"
                          onPress={() => {
                            Alert.alert(
                              'Selecionar Categoria',
                              'Escolha uma categoria:',
                              categories
                                .map((category) => ({
                                  text: category.name,
                                  onPress: () =>
                                    setSelectedCategory(category.categoryId),
                                }))
                                .concat([{ text: 'Cancelar', style: 'cancel' }])
                            );
                          }}
                        />
                      }
                    />
                  }
                />
              )}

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
                label="Instruções de Execução"
                value={instructions}
                onChangeText={setInstructions}
                mode="outlined"
                multiline
                numberOfLines={4}
                style={styles.input}
                maxLength={1000}
                placeholder="Ex: 1. Posição inicial\n2. Movimento\n3. Finalização"
              />

              <TextInput
                label="Grupos Musculares (separados por vírgula)"
                value={muscleGroups}
                onChangeText={setMuscleGroups}
                mode="outlined"
                style={styles.input}
                placeholder="Ex: Quadríceps, Glúteos, Isquiotibiais"
              />

              <TextInput
                label="Equipamento Necessário"
                value={equipment}
                onChangeText={setEquipment}
                mode="outlined"
                style={styles.input}
                placeholder="Ex: Halteres, Barra, Peso corporal"
              />

              {/* Difficulty selection */}
              <Text
                variant="bodyMedium"
                style={{ color: colors.onSurface, marginBottom: 8 }}
              >
                Nível de Dificuldade
              </Text>
              <View style={styles.difficultyContainer}>
                {(['Iniciante', 'Intermediário', 'Avançado'] as const).map(
                  (level) => (
                    <Chip
                      key={level}
                      selected={difficulty === level}
                      onPress={() => setDifficulty(level)}
                      style={[
                        styles.difficultyChip,
                        difficulty === level && {
                          backgroundColor: getDifficultyColor(level),
                        },
                      ]}
                      textStyle={
                        difficulty === level ? { color: colors.onPrimary } : {}
                      }
                    >
                      {level}
                    </Chip>
                  )
                )}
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
                  {editingExercise ? 'Atualizar' : 'Criar'}
                </Button>
              </View>
            </ScrollView>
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
      </KeyboardAvoidingView>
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
  listContent: {
    padding: 16,
    paddingTop: 0,
    paddingBottom: 100,
  },
  exerciseCard: {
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
  muscleGroupsContainer: {
    marginTop: 8,
  },
  muscleChipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  muscleChip: {
    marginRight: 4,
    marginBottom: 4,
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
    bottom: 0,
    borderRadius: 16,
  },
  modalContainer: {
    padding: 16,
    // margin: 16,
    borderRadius: 12,
    // maxHeight: '90%',
    flex: 1,
  },
  modalContent: {
    // flex: 1,
    paddingBottom: 16,
  },
  modalTitle: {
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  imageContainer: {
    marginBottom: 16,
  },
  imageButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  imageButton: {
    flex: 1,
    marginHorizontal: 4,
    borderRadius: 8,
  },
  imagePreview: {
    position: 'relative',
    alignSelf: 'center',
  },
  exerciseImage: {
    width: 120,
    height: 120,
    borderRadius: 8,
  },
  removeImageButton: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  input: {
    marginBottom: 16,
  },
  difficultyContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  difficultyChip: {
    flex: 1,
    marginHorizontal: 4,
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
});

export default ExerciseManagementScreen;
