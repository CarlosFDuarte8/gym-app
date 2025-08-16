import React, { useState, useEffect } from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';
import { 
  Text, 
  Button, 
  Card, 
  TextInput, 
  useTheme, 
  Divider, 
  Chip, 
  IconButton, 
  Modal, 
  Portal, 
  ProgressBar,
  Snackbar,
  Avatar
} from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DatePickerModal } from 'react-native-paper-dates';

type Metric = {
  id: string;
  date: string;
  weight: number;
  height: number;
  bmi: number;
  bodyFat?: number;
  muscleMass?: number;
  observations?: string;
  goalWeight?: number;
  nextAssessmentDate?: string;
};

const PhysicalAssessmentScreen = () => {
  const { colors } = useTheme();
  const [metrics, setMetrics] = useState<Metric[]>([]);
  const [visible, setVisible] = useState(false);
  const [editingMetric, setEditingMetric] = useState<Metric | null>(null);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  
  // Form fields
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bodyFat, setBodyFat] = useState('');
  const [muscleMass, setMuscleMass] = useState('');
  const [observations, setObservations] = useState('');
  const [goalWeight, setGoalWeight] = useState('');
  const [nextAssessmentDate, setNextAssessmentDate] = useState<Date | undefined>(undefined);

  // Load metrics from storage
  useEffect(() => {
    const loadMetrics = async () => {
      try {
        const savedMetrics = await AsyncStorage.getItem('physicalMetrics');
        if (savedMetrics) {
          setMetrics(JSON.parse(savedMetrics));
        }
      } catch (error) {
        console.error('Error loading metrics:', error);
      }
    };
    
    loadMetrics();
  }, []);

  // Save metrics to storage
  const saveMetrics = async (updatedMetrics: Metric[]) => {
    try {
      await AsyncStorage.setItem('physicalMetrics', JSON.stringify(updatedMetrics));
      setMetrics(updatedMetrics);
      setSnackbarMessage('Avaliação salva com sucesso!');
      setSnackbarVisible(true);
    } catch (error) {
      console.error('Error saving metrics:', error);
      setSnackbarMessage('Erro ao salvar avaliação');
      setSnackbarVisible(true);
    }
  };

  const calculateBMI = (weight: number, height: number) => {
    return (weight / ((height / 100) ** 2)).toFixed(1);
  };

  const calculateIdealWeight = (height: number) => {
    // Fórmula de Hamwi para peso ideal
    const heightInInches = height / 2.54;
    let idealWeight;
    
    if (height > 152.4) { // Acima de 5 pés (152.4 cm)
      idealWeight = 48 + 2.7 * (heightInInches - 60);
    } else {
      idealWeight = 45 + 2.2 * (heightInInches - 60);
    }
    
    return idealWeight.toFixed(1);
  };

  const handleAddMetric = () => {
    setEditingMetric(null);
    setWeight('');
    setHeight('');
    setBodyFat('');
    setMuscleMass('');
    setObservations('');
    setGoalWeight('');
    setNextAssessmentDate(undefined);
    setVisible(true);
  };

  const handleEditMetric = (metric: Metric) => {
    setEditingMetric(metric);
    setWeight(metric.weight.toString());
    setHeight(metric.height.toString());
    setBodyFat(metric.bodyFat?.toString() || '');
    setMuscleMass(metric.muscleMass?.toString() || '');
    setObservations(metric.observations || '');
    setGoalWeight(metric.goalWeight?.toString() || '');
    setNextAssessmentDate(metric.nextAssessmentDate ? new Date(metric.nextAssessmentDate) : undefined);
    setVisible(true);
  };

  const handleDeleteMetric = async (id: string) => {
    Alert.alert(
      'Confirmar exclusão',
      'Tem certeza que deseja excluir esta avaliação?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Excluir', 
          style: 'destructive',
          onPress: () => {
            const updatedMetrics = metrics.filter(m => m.id !== id);
            saveMetrics(updatedMetrics);
          }
        }
      ]
    );
  };

  const handleSubmit = () => {
    if (!weight || !height) {
      setSnackbarMessage('Peso e altura são obrigatórios');
      setSnackbarVisible(true);
      return;
    }

    const numericWeight = parseFloat(weight);
    const numericHeight = parseFloat(height);
    const numericBodyFat = bodyFat ? parseFloat(bodyFat) : undefined;
    const numericMuscleMass = muscleMass ? parseFloat(muscleMass) : undefined;
    const numericGoalWeight = goalWeight ? parseFloat(goalWeight) : undefined;

    if (isNaN(numericWeight) || isNaN(numericHeight)) {
      setSnackbarMessage('Peso e altura devem ser números válidos');
      setSnackbarVisible(true);
      return;
    }

    const newMetric: Metric = {
      id: editingMetric?.id || Date.now().toString(),
      date: editingMetric?.date || new Date().toISOString().split('T')[0],
      weight: numericWeight,
      height: numericHeight,
      bmi: parseFloat(calculateBMI(numericWeight, numericHeight)),
      bodyFat: numericBodyFat,
      muscleMass: numericMuscleMass,
      observations: observations,
      goalWeight: numericGoalWeight,
      nextAssessmentDate: nextAssessmentDate?.toISOString().split('T')[0]
    };

    let updatedMetrics;
    if (editingMetric) {
      updatedMetrics = metrics.map(m => m.id === editingMetric.id ? newMetric : m);
    } else {
      updatedMetrics = [...metrics, newMetric];
    }

    // Sort by date (newest first)
    updatedMetrics.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    saveMetrics(updatedMetrics);
    setVisible(false);
  };

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('pt-BR', options);
  };

  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return 'Abaixo do peso';
    if (bmi < 25) return 'Peso normal';
    if (bmi < 30) return 'Sobrepeso';
    if (bmi < 35) return 'Obesidade grau I';
    if (bmi < 40) return 'Obesidade grau II';
    return 'Obesidade grau III';
  };

  const getDaysUntilNextAssessment = (dateString?: string) => {
    if (!dateString) return null;
    
    const today = new Date();
    const nextDate = new Date(dateString);
    const diffTime = nextDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Vencida';
    if (diffDays === 0) return 'Hoje';
    if (diffDays === 1) return 'Amanhã';
    return `Em ${diffDays} dias`;
  };

  const calculateProgress = (current: number, goal: number) => {
    if (!goal) return 0;
    const progress = ((current - goal) / (current - goal)) * 100;
    return Math.min(Math.max(progress, 0), 100);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text variant="headlineMedium" style={[styles.title, { color: colors.onSurface }]}>
            Avaliação Física
          </Text>
          <Button 
            mode="contained" 
            onPress={handleAddMetric}
            style={styles.addButton}
            icon="plus"
          >
            Nova Avaliação
          </Button>
        </View>

        {metrics.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text variant="bodyLarge" style={{ color: colors.onSurfaceVariant, textAlign: 'center' }}>
              Nenhuma avaliação física registrada ainda.
            </Text>
          </View>
        ) : (
          <>
            <View style={styles.summaryContainer}>
              <Text variant="titleLarge" style={[styles.sectionTitle, { color: colors.onSurface }]}>
                Seu Progresso
              </Text>
              
              {metrics.length > 1 && (
                <View style={styles.progressContainer}>
                  <View style={styles.progressItem}>
                    <Text variant="bodyMedium" style={{ color: colors.onSurfaceVariant }}>
                      Peso Inicial
                    </Text>
                    <Text variant="bodyLarge" style={{ color: colors.onSurface }}>
                      {metrics[metrics.length - 1].weight} kg
                    </Text>
                  </View>
                  
                  <View style={styles.progressItem}>
                    <Text variant="bodyMedium" style={{ color: colors.onSurfaceVariant }}>
                      Peso Atual
                    </Text>
                    <Text variant="bodyLarge" style={{ color: colors.onSurface }}>
                      {metrics[0].weight} kg
                    </Text>
                  </View>
                  
                  <View style={styles.progressItem}>
                    <Text variant="bodyMedium" style={{ color: colors.onSurfaceVariant }}>
                      Diferença
                    </Text>
                    <Text 
                      variant="bodyLarge" 
                      style={{ 
                        color: metrics[0].weight < metrics[metrics.length - 1].weight ? 
                          colors.primary : colors.error 
                      }}
                    >
                      {Math.abs(metrics[0].weight - metrics[metrics.length - 1].weight).toFixed(1)} kg
                    </Text>
                  </View>
                </View>
              )}

              {/* Peso Ideal e Objetivo */}
              {metrics[0] && (
                <View style={styles.weightGoalsContainer}>
                  <Card style={[styles.goalCard, { backgroundColor: colors.surfaceVariant }]}>
                    <Card.Title
                      title="Peso Ideal"
                      subtitle={`Baseado na altura de ${metrics[0].height} cm`}
                    />
                    <Card.Content>
                      <Text variant="bodyLarge" style={{ color: colors.onSurface }}>
                        {calculateIdealWeight(metrics[0].height)} kg
                      </Text>
                    </Card.Content>
                  </Card>

                  {metrics[0].goalWeight && (
                    <Card style={[styles.goalCard, { backgroundColor: colors.surfaceVariant }]}>
                      <Card.Title
                        title="Seu Objetivo"
                        subtitle={`Meta de peso: ${metrics[0].goalWeight} kg`}
                      />
                      <Card.Content>
                        <View style={styles.progressBarContainer}>
                          <Text variant="bodyMedium" style={{ color: colors.onSurfaceVariant }}>
                            Progresso: {metrics[0].weight} kg → {metrics[0].goalWeight} kg
                          </Text>
                          <ProgressBar 
                            progress={calculateProgress(metrics[0].weight, metrics[0].goalWeight) / 100}
                            color={colors.primary}
                            style={styles.progressBar}
                          />
                        </View>
                      </Card.Content>
                    </Card>
                  )}
                </View>
              )}

              {/* Próxima Avaliação */}
              {metrics[0]?.nextAssessmentDate && (
                <Card style={[styles.assessmentCard, { backgroundColor: colors.surfaceVariant }]}>
                  <Card.Title
                    title="Próxima Avaliação"
                    subtitle={getDaysUntilNextAssessment(metrics[0].nextAssessmentDate)}
                    left={(props) => <Avatar.Icon {...props} icon="calendar" />}
                  />
                  <Card.Content>
                    <Text variant="bodyMedium" style={{ color: colors.onSurface }}>
                      {formatDate(metrics[0].nextAssessmentDate)}
                    </Text>
                  </Card.Content>
                </Card>
              )}
            </View>

            <Divider style={[styles.divider, { backgroundColor: colors.outline }]} />

            <View style={styles.metricsContainer}>
              <Text variant="titleLarge" style={[styles.sectionTitle, { color: colors.onSurface }]}>
                Histórico Completo
              </Text>
              
              {metrics.map((metric) => (
                <Card key={metric.id} style={[styles.metricCard, { backgroundColor: colors.surfaceVariant }]}>
                  <Card.Title
                    title={formatDate(metric.date)}
                    subtitle={`IMC: ${metric.bmi} - ${getBMICategory(metric.bmi)}`}
                    right={(props) => (
                      <View style={styles.cardActions}>
                        <IconButton 
                          {...props} 
                          icon="pencil" 
                          onPress={() => handleEditMetric(metric)}
                        />
                        <IconButton 
                          {...props} 
                          icon="trash-can-outline" 
                          onPress={() => handleDeleteMetric(metric.id)}
                        />
                      </View>
                    )}
                  />
                  <Card.Content>
                    <View style={styles.metricRow}>
                      <Text variant="bodyMedium" style={{ color: colors.onSurfaceVariant }}>
                        Peso:
                      </Text>
                      <Text variant="bodyMedium" style={{ color: colors.onSurface }}>
                        {metric.weight} kg
                      </Text>
                    </View>
                    
                    <View style={styles.metricRow}>
                      <Text variant="bodyMedium" style={{ color: colors.onSurfaceVariant }}>
                        Altura:
                      </Text>
                      <Text variant="bodyMedium" style={{ color: colors.onSurface }}>
                        {metric.height} cm
                      </Text>
                    </View>
                    
                    {metric.goalWeight && (
                      <View style={styles.metricRow}>
                        <Text variant="bodyMedium" style={{ color: colors.onSurfaceVariant }}>
                          Meta:
                        </Text>
                        <Text variant="bodyMedium" style={{ color: colors.onSurface }}>
                          {metric.goalWeight} kg
                        </Text>
                      </View>
                    )}
                    
                    {metric.nextAssessmentDate && (
                      <View style={styles.metricRow}>
                        <Text variant="bodyMedium" style={{ color: colors.onSurfaceVariant }}>
                          Próxima avaliação:
                        </Text>
                        <Text variant="bodyMedium" style={{ color: colors.onSurface }}>
                          {formatDate(metric.nextAssessmentDate)}
                        </Text>
                      </View>
                    )}
                    
                    {metric.bodyFat && (
                      <View style={styles.metricRow}>
                        <Text variant="bodyMedium" style={{ color: colors.onSurfaceVariant }}>
                          % Gordura:
                        </Text>
                        <Text variant="bodyMedium" style={{ color: colors.onSurface }}>
                          {metric.bodyFat}%
                        </Text>
                      </View>
                    )}
                    
                    {metric.muscleMass && (
                      <View style={styles.metricRow}>
                        <Text variant="bodyMedium" style={{ color: colors.onSurfaceVariant }}>
                          Massa muscular:
                        </Text>
                        <Text variant="bodyMedium" style={{ color: colors.onSurface }}>
                          {metric.muscleMass} kg
                        </Text>
                      </View>
                    )}
                    
                    {metric.observations && (
                      <View style={styles.metricRow}>
                        <Text variant="bodyMedium" style={{ color: colors.onSurfaceVariant }}>
                          Observações:
                        </Text>
                        <Text variant="bodyMedium" style={{ color: colors.onSurface }}>
                          {metric.observations}
                        </Text>
                      </View>
                    )}
                  </Card.Content>
                </Card>
              ))}
            </View>
          </>
        )}
      </ScrollView>

      {/* Modal para adicionar/editar avaliação */}
      <Portal>
        <Modal 
          visible={visible} 
          onDismiss={() => setVisible(false)}
          contentContainerStyle={[styles.modalContainer, { backgroundColor: colors.background }]}
        >
          <ScrollView contentContainerStyle={styles.modalContent}>
            <Text variant="titleLarge" style={[styles.modalTitle, { color: colors.onSurface }]}>
              {editingMetric ? 'Editar Avaliação' : 'Nova Avaliação'}
            </Text>
            
            <TextInput
              label="Peso (kg)"
              value={weight}
              onChangeText={setWeight}
              keyboardType="numeric"
              mode="outlined"
              style={styles.input}
            />
            
            <TextInput
              label="Altura (cm)"
              value={height}
              onChangeText={setHeight}
              keyboardType="numeric"
              mode="outlined"
              style={styles.input}
            />
            
            {weight && height && (
              <View style={styles.bmiContainer}>
                <Text variant="bodyMedium" style={{ color: colors.onSurfaceVariant }}>
                  IMC calculado:
                </Text>
                <Text variant="bodyLarge" style={{ color: colors.onSurface }}>
                  {calculateBMI(parseFloat(weight), parseFloat(height))} - 
                  {getBMICategory(parseFloat(calculateBMI(parseFloat(weight), parseFloat(height))))}
                </Text>
              </View>
            )}
            
            {height && (
              <View style={styles.bmiContainer}>
                <Text variant="bodyMedium" style={{ color: colors.onSurfaceVariant }}>
                  Peso ideal (Hamwi):
                </Text>
                <Text variant="bodyLarge" style={{ color: colors.onSurface }}>
                  {calculateIdealWeight(parseFloat(height))} kg
                </Text>
              </View>
            )}
            
            <TextInput
              label="Peso objetivo (kg, opcional)"
              value={goalWeight}
              onChangeText={setGoalWeight}
              keyboardType="numeric"
              mode="outlined"
              style={styles.input}
            />
            
            <Button 
              mode="outlined" 
              onPress={() => setShowDatePicker(true)}
              style={styles.input}
              icon="calendar"
            >
              {nextAssessmentDate ? 
                `Próxima avaliação: ${formatDate(nextAssessmentDate.toISOString())}` : 
                'Definir próxima avaliação (opcional)'}
            </Button>
            
            <DatePickerModal
              locale="pt"
              mode="single"
              visible={showDatePicker}
              onDismiss={() => setShowDatePicker(false)}
              date={nextAssessmentDate}
              onConfirm={({ date }) => {
                setNextAssessmentDate(date);
                setShowDatePicker(false);
              }}
              label="Selecione a data"
              saveLabel="Confirmar"
              cancelLabel="Cancelar"
            />
            
            <TextInput
              label="% Gordura Corporal (opcional)"
              value={bodyFat}
              onChangeText={setBodyFat}
              keyboardType="numeric"
              mode="outlined"
              style={styles.input}
            />
            
            <TextInput
              label="Massa Muscular (kg, opcional)"
              value={muscleMass}
              onChangeText={setMuscleMass}
              keyboardType="numeric"
              mode="outlined"
              style={styles.input}
            />
            
            <TextInput
              label="Observações (opcional)"
              value={observations}
              onChangeText={setObservations}
              mode="outlined"
              multiline
              numberOfLines={3}
              style={styles.input}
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
                Salvar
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
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontWeight: 'bold',
    flex: 1,
  },
  addButton: {
    marginLeft: 16,
    borderRadius: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  summaryContainer: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 12,
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  progressItem: {
    alignItems: 'center',
    flex: 1,
  },
  weightGoalsContainer: {
    marginTop: 16,
    gap: 12,
  },
  goalCard: {
    borderRadius: 12,
  },
  assessmentCard: {
    marginTop: 12,
    borderRadius: 12,
  },
  progressBarContainer: {
    marginTop: 8,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    marginTop: 4,
  },
  divider: {
    marginVertical: 16,
    height: 1,
  },
  metricsContainer: {
    marginBottom: 16,
  },
  metricCard: {
    marginBottom: 12,
    borderRadius: 12,
  },
  cardActions: {
    flexDirection: 'row',
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 4,
  },
  modalContainer: {
    padding: 16,
    // margin: 16,
    borderRadius: 12,
    // maxHeight: '80%',
    flex: 1,
  },
  modalContent: {
    paddingBottom: 16,
    flex: 1,
  },
  modalTitle: {
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  input: {
    marginBottom: 16,
  },
  bmiContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 8,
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

export default PhysicalAssessmentScreen;