import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { Alert, FlatList, ScrollView, StyleSheet, View } from 'react-native';
import {
    Avatar,
    Button,
    Card,
    FAB,
    IconButton,
    Modal,
    Portal,
    Searchbar,
    Snackbar,
    Text,
    TextInput,
    useTheme
} from 'react-native-paper';
import { Category } from '~/types';
import { NavigationProps } from '~/types/navigation';



const CategoryManagementScreen = () => {
  const navigation = useNavigation<NavigationProps>();
  const { colors } = useTheme();
  const [categories, setCategories] = useState<Category[]>([]);
  const [filteredCategories, setFilteredCategories] = useState<Category[]>([]);
  const [visible, setVisible] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Form fields
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  // Load categories from storage
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const savedCategories = await AsyncStorage.getItem('categories');
        if (savedCategories) {
          const categoriesData = JSON.parse(savedCategories);
          setCategories(categoriesData);
          setFilteredCategories(categoriesData);
        } else {
          // Initialize with default categories
          const defaultCategories = [
            {
              categoryId: 1,
              name: 'Coxas e Glúteos',
              description:
                'Exercícios focados em fortalecer e tonificar as coxas e glúteos.',
            },
            {
              categoryId: 2,
              name: 'Panturrilhas',
              description:
                'Exercícios para desenvolver a musculatura das panturrilhas.',
            },
            {
              categoryId: 3,
              name: 'Bíceps',
              description:
                'Exercícios voltados para o fortalecimento dos bíceps.',
            },
            {
              categoryId: 4,
              name: 'Tríceps',
              description:
                'Exercícios voltados para o fortalecimento dos tríceps.',
            },
            {
              categoryId: 5,
              name: 'Ombros',
              description:
                'Exercícios voltados para o fortalecimento dos ombros.',
            },
            {
              categoryId: 6,
              name: 'Abdômen',
              description:
                'Exercícios voltados para o fortalecimento dos músculos abdominais.',
            },
            {
              categoryId: 7,
              name: 'Costas',
              description:
                'Exercícios voltados para o fortalecimento dos músculos das costas.',
            },
            {
              categoryId: 8,
              name: 'Peito',
              description:
                'Exercícios voltados para o fortalecimento dos músculos do peito.',
            },
            {
              categoryId: 9,
              name: 'Cardio',
              description:
                'Exercícios focados em melhorar a resistência cardiovascular.',
            },
            {
              categoryId: 10,
              name: 'Ante-braços',
              description:
                'Exercícios voltados para o fortalecimento dos músculos dos ante-braços.',
            },
            {
              categoryId: 11,
              name: 'Trapézios',
              description:
                'Exercícios voltados para o fortalecimento dos trapézios.',
            },
            {
              categoryId: 12,
              name: 'Alongamentos',
              description:
                'Exercícios focados no alongamento e flexibilidade muscular.',
            },
          ];
          await AsyncStorage.setItem(
            'categories',
            JSON.stringify(defaultCategories)
          );
          setCategories(defaultCategories);
          setFilteredCategories(defaultCategories);
        }
      } catch (error) {
        console.error('Error loading categories:', error);
      }
    };

    loadCategories();
  }, []);

  // Filter categories based on search
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredCategories(categories);
    } else {
      const filtered = categories.filter(
        (category) =>
          category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          category.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredCategories(filtered);
    }
  }, [searchQuery, categories]);

  // Save categories to storage
  const saveCategories = async (updatedCategories: Category[]) => {
    try {
      await AsyncStorage.setItem(
        'categories',
        JSON.stringify(updatedCategories)
      );
      setCategories(updatedCategories);
      setSnackbarMessage('Categoria salva com sucesso!');
      setSnackbarVisible(true);
    } catch (error) {
      console.error('Error saving categories:', error);
      setSnackbarMessage('Erro ao salvar categoria');
      setSnackbarVisible(true);
    }
  };

  const handleAddCategory = () => {
    setEditingCategory(null);
    setName('');
    setDescription('');
    setVisible(true);
  };

  const handleEditCategory = (category: Category) => {
    setEditingCategory(category);
    setName(category.name);
    setDescription(category.description);
    setVisible(true);
  };

  const handleDeleteCategory = async (categoryId: number) => {
    Alert.alert(
      'Confirmar exclusão',
      'Tem certeza que deseja excluir esta categoria? Todos os exercícios vinculados a ela serão afetados.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: () => {
            const updatedCategories = categories.filter(
              (c) => c.categoryId !== categoryId
            );
            saveCategories(updatedCategories);
          },
        },
      ]
    );
  };

  const handleSubmit = () => {
    if (!name.trim()) {
      setSnackbarMessage('Nome da categoria é obrigatório');
      setSnackbarVisible(true);
      return;
    }

    if (!description.trim()) {
      setSnackbarMessage('Descrição da categoria é obrigatória');
      setSnackbarVisible(true);
      return;
    }

    // Check if category name already exists (excluding current editing category)
    const existingCategory = categories.find(
      (c) =>
        c.name.toLowerCase() === name.toLowerCase() &&
        c.categoryId !== editingCategory?.categoryId
    );

    if (existingCategory) {
      setSnackbarMessage('Já existe uma categoria com este nome');
      setSnackbarVisible(true);
      return;
    }

    const newCategory: Category = {
      categoryId: editingCategory?.categoryId || Date.now(),
      name: name.trim(),
      description: description.trim(),
    };

    let updatedCategories;
    if (editingCategory) {
      updatedCategories = categories.map((c) =>
        c.categoryId === editingCategory.categoryId ? newCategory : c
      );
    } else {
      updatedCategories = [...categories, newCategory];
    }

    // Sort alphabetically
    updatedCategories.sort((a, b) => a.name.localeCompare(b.name));

    saveCategories(updatedCategories);
    setVisible(false);
  };

  const renderCategoryItem = ({ item }: { item: Category }) => (
    <Card
      style={[styles.categoryCard, { backgroundColor: colors.surfaceVariant }]}
    >
      <Card.Title
        title={item.name}
        subtitle={item.description}
        left={(props) => <Avatar.Icon {...props} icon="folder" />}
        right={(props) => (
          <View style={styles.cardActions}>
            <IconButton
              {...props}
              icon="pencil"
              onPress={() => handleEditCategory(item)}
            />
            <IconButton
              {...props}
              icon="trash-can-outline"
              onPress={() => handleDeleteCategory(item.categoryId)}
            />
          </View>
        )}
      />
      <Card.Content>
        <Text variant="bodyMedium" style={{ color: colors.onSurfaceVariant }}>
          {item.exerciseCount
            ? `${item.exerciseCount} exercícios`
            : 'Nenhum exercício cadastrado'}
        </Text>
      </Card.Content>
      <Card.Actions>
        <Button
          mode="text"
          onPress={() =>
            navigation.navigate('ExerciseManagement', {
              categoryId: item.categoryId,
            })
          }
        >
          Ver Exercícios
        </Button>
      </Card.Actions>
    </Card>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text
          variant="headlineMedium"
          style={[styles.title, { color: colors.onSurface }]}
        >
          Gerenciar Categorias
        </Text>
        <Text
          variant="bodyMedium"
          style={[styles.subtitle, { color: colors.onSurfaceVariant }]}
        >
          {filteredCategories.length} categorias encontradas
        </Text>
      </View>

      <Searchbar
        placeholder="Buscar categorias..."
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchbar}
      />

      {filteredCategories.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Avatar.Icon
            size={80}
            icon="folder-outline"
            style={{ backgroundColor: colors.surfaceVariant }}
          />
          <Text
            variant="titleMedium"
            style={[styles.emptyText, { color: colors.onSurface }]}
          >
            {searchQuery
              ? 'Nenhuma categoria encontrada'
              : 'Nenhuma categoria cadastrada'}
          </Text>
          {!searchQuery && (
            <Button
              mode="contained"
              onPress={handleAddCategory}
              style={styles.emptyButton}
            >
              Criar Primeira Categoria
            </Button>
          )}
        </View>
      ) : (
        <FlatList
          data={filteredCategories}
          renderItem={renderCategoryItem}
          keyExtractor={(item) => item.categoryId.toString()}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}

      <FAB
        style={[styles.fab, { backgroundColor: colors.primary }]}
        icon="plus"
        onPress={handleAddCategory}
        label="Nova Categoria"
      />

      {/* Modal para adicionar/editar categoria */}
      <Portal>
        <Modal
          visible={visible}
          onDismiss={() => setVisible(false)}
          contentContainerStyle={[
            styles.modalContainer,
            { backgroundColor: colors.background },
          ]}
        >
          <ScrollView contentContainerStyle={styles.modalContent}>
            <Text
              variant="titleLarge"
              style={[styles.modalTitle, { color: colors.onSurface }]}
            >
              {editingCategory ? 'Editar Categoria' : 'Nova Categoria'}
            </Text>

            <TextInput
              label="Nome da Categoria *"
              value={name}
              onChangeText={setName}
              mode="outlined"
              style={styles.input}
              maxLength={50}
            />

            <TextInput
              label="Descrição *"
              value={description}
              onChangeText={setDescription}
              mode="outlined"
              multiline
              numberOfLines={3}
              style={styles.input}
              maxLength={200}
            />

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
                {editingCategory ? 'Atualizar' : 'Criar'}
              </Button>
            </View>
          </ScrollView>
        </Modal>
      </Portal>

      {/* Snackbar para feedback */}
      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={3000}
        style={{ backgroundColor: colors.primary }}
      >
        {snackbarMessage}
      </Snackbar>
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
  categoryCard: {
    marginBottom: 12,
    borderRadius: 12,
  },
  cardActions: {
    flexDirection: 'row',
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
    margin: 16,
    borderRadius: 12,
    maxHeight: '80%',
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

export default CategoryManagementScreen;
