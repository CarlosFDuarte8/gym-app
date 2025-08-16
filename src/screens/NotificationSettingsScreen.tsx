import React, { useState, useEffect } from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';
import {
  Text,
  Card,
  Button,
  Avatar,
  useTheme,
  List,
  Switch,
  TextInput,
  Chip,
  Dialog,
  Portal,
  Snackbar,
} from 'react-native-paper';
import { useNotifications } from '../contexts/NotificationContext';
import { DailySchedule } from '../types/notification';

const DAYS_OF_WEEK = [
  { key: 'monday', label: 'Segunda-feira' },
  { key: 'tuesday', label: 'Terça-feira' },
  { key: 'wednesday', label: 'Quarta-feira' },
  { key: 'thursday', label: 'Quinta-feira' },
  { key: 'friday', label: 'Sexta-feira' },
  { key: 'saturday', label: 'Sábado' },
  { key: 'sunday', label: 'Domingo' },
];

export const NotificationSettingsScreen: React.FC = () => {
  const { colors } = useTheme();
  const {
    settings,
    hasPermission,
    requestPermission,
    updateSettings,
    updateWorkoutSchedule,
    sendTestNotification,
    scheduleWorkoutReminders,
  } = useNotifications();

  const [schedule, setSchedule] = useState<DailySchedule[]>([]);
  const [customMessage, setCustomMessage] = useState('');
  const [advanceNotice, setAdvanceNotice] = useState(15);
  const [showTimeDialog, setShowTimeDialog] = useState(false);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<{
    hours: string;
    minutes: string;
  }>({ hours: '06', minutes: '00' });
  const [snackbar, setSnackbar] = useState({ visible: false, message: '' });

  useEffect(() => {
    if (settings) {
      setSchedule(settings.workoutReminders.schedule);
      setCustomMessage(settings.workoutReminders.customMessage || '');
      setAdvanceNotice(settings.workoutReminders.advanceNotice);
    }
  }, [settings]);

  const handlePermissionRequest = async () => {
    const granted = await requestPermission();
    if (granted) {
      setSnackbar({ visible: true, message: 'Permissão concedida!' });
    } else {
      Alert.alert(
        'Permissão Negada',
        'Para receber notificações, você precisa permitir nas configurações do seu dispositivo.',
        [{ text: 'OK' }]
      );
    }
  };

  const handleToggleNotifications = async (enabled: boolean) => {
    if (enabled && !hasPermission) {
      await handlePermissionRequest();
      return;
    }

    await updateSettings({ enabled });

    if (enabled) {
      await scheduleWorkoutReminders();
      setSnackbar({ visible: true, message: 'Notificações ativadas!' });
    } else {
      setSnackbar({ visible: true, message: 'Notificações desativadas!' });
    }
  };

  const handleToggleWorkoutReminders = async (enabled: boolean) => {
    await updateSettings({
      workoutReminders: {
        ...settings!.workoutReminders,
        enabled,
      },
    });

    if (enabled) {
      await scheduleWorkoutReminders();
    }
  };

  const handleToggleRestReminders = async (enabled: boolean) => {
    await updateSettings({
      restReminders: {
        ...settings!.restReminders,
        enabled,
      },
    });
  };

  const handleToggleAchievements = async (enabled: boolean) => {
    await updateSettings({
      achievements: {
        ...settings!.achievements,
        enabled,
      },
    });
  };

  const handleToggleMotivational = async (enabled: boolean) => {
    await updateSettings({
      motivational: {
        ...settings!.motivational,
        enabled,
      },
    });
  };

  const handleDayToggle = async (dayKey: string, enabled: boolean) => {
    const updatedSchedule = schedule.map((day) =>
      day.day === dayKey ? { ...day, enabled } : day
    );

    setSchedule(updatedSchedule);
    await updateWorkoutSchedule(updatedSchedule);

    if (settings?.workoutReminders.enabled) {
      await scheduleWorkoutReminders();
    }
  };

  const handleTimeChange = (dayKey: string) => {
    const day = schedule.find((d) => d.day === dayKey);
    if (day) {
      const [hours, minutes] = day.time.split(':');
      setSelectedTime({
        hours: hours.padStart(2, '0'),
        minutes: minutes.padStart(2, '0'),
      });
      setSelectedDay(dayKey);
      setShowTimeDialog(true);
    }
  };

  const handleTimeConfirm = async () => {
    if (!selectedDay) return;
    const hoursNum = parseInt(selectedTime.hours, 10);
    const minutesNum = parseInt(selectedTime.minutes, 10);
    if (
      isNaN(hoursNum) ||
      isNaN(minutesNum) ||
      hoursNum < 0 ||
      hoursNum > 23 ||
      minutesNum < 0 ||
      minutesNum > 59
    ) {
      setSnackbar({ visible: true, message: 'Horário inválido!' });
      return;
    }
    const newTime = `${selectedTime.hours.padStart(2, '0')}:${selectedTime.minutes.padStart(2, '0')}`;
    const updatedSchedule = schedule.map((day) =>
      day.day === selectedDay ? { ...day, time: newTime } : day
    );
    setSchedule(updatedSchedule);
    await updateWorkoutSchedule(updatedSchedule);
    if (settings?.workoutReminders.enabled) {
      await scheduleWorkoutReminders();
    }
    setShowTimeDialog(false);
    setSelectedDay(null);
  };

  const handleCustomMessageSave = async () => {
    await updateSettings({
      workoutReminders: {
        ...settings!.workoutReminders,
        customMessage: customMessage.trim() || undefined,
      },
    });

    setSnackbar({ visible: true, message: 'Mensagem personalizada salva!' });
  };

  const handleAdvanceNoticeChange = async (value: string) => {
    const numValue = parseInt(value, 10);
    if (!isNaN(numValue) && numValue >= 0 && numValue <= 60) {
      setAdvanceNotice(numValue);
      await updateSettings({
        workoutReminders: {
          ...settings!.workoutReminders,
          advanceNotice: numValue,
        },
      });
    }
  };

  const handleTestNotification = async () => {
    await sendTestNotification();
    setSnackbar({ visible: true, message: 'Notificação de teste enviada!' });
  };

  if (!settings) {
    return null;
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Permissão */}
        {!hasPermission && (
          <Card
            style={[styles.card, { backgroundColor: colors.errorContainer }]}
          >
            <Card.Content>
              <List.Item
                title="Permissão de Notificações"
                description="Para receber notificações, você precisa permitir o acesso"
                left={(props) => <List.Icon {...props} icon="alert" />}
                right={() => (
                  <Button
                    mode="contained"
                    onPress={handlePermissionRequest}
                    style={styles.permissionButton}
                  >
                    Permitir
                  </Button>
                )}
              />
            </Card.Content>
          </Card>
        )}

        {/* Configurações Gerais */}
        <Card style={styles.card}>
          <Card.Title
            title="Configurações Gerais"
            left={(props) => <Avatar.Icon {...props} icon="cog" />}
          />
          <Card.Content>
            <List.Item
              title="Notificações"
              description="Ativar/desativar todas as notificações"
              right={() => (
                <Switch
                  value={settings.enabled}
                  onValueChange={handleToggleNotifications}
                  disabled={!hasPermission}
                />
              )}
            />
            <List.Item
              title="Lembretes de Treino"
              description="Notificações nos horários configurados"
              right={() => (
                <Switch
                  value={settings.workoutReminders.enabled}
                  onValueChange={handleToggleWorkoutReminders}
                  disabled={!settings.enabled}
                />
              )}
            />
            <List.Item
              title="Timer de Descanso"
              description="Aviso quando o descanso terminar"
              right={() => (
                <Switch
                  value={settings.restReminders.enabled}
                  onValueChange={handleToggleRestReminders}
                  disabled={!settings.enabled}
                />
              )}
            />
            <List.Item
              title="Conquistas"
              description="Notificações de conquistas desbloqueadas"
              right={() => (
                <Switch
                  value={settings.achievements.enabled}
                  onValueChange={handleToggleAchievements}
                  disabled={!settings.enabled}
                />
              )}
            />
            <List.Item
              title="Mensagens Motivacionais"
              description="Receber mensagens de encorajamento"
              right={() => (
                <Switch
                  value={settings.motivational.enabled}
                  onValueChange={handleToggleMotivational}
                  disabled={!settings.enabled}
                />
              )}
            />
          </Card.Content>
        </Card>

        {/* Horários dos Lembretes */}
        <Card style={styles.card}>
          <Card.Title
            title="Horários dos Lembretes"
            left={(props) => <Avatar.Icon {...props} icon="clock" />}
          />
          <Card.Content>
            <Text
              variant="bodyMedium"
              style={{ marginBottom: 16, color: colors.onSurfaceVariant }}
            >
              Configure os dias e horários para receber lembretes de treino:
            </Text>

            {DAYS_OF_WEEK.map(({ key, label }) => {
              const dayConfig = schedule.find((d) => d.day === key);
              return (
                <List.Item
                  key={key}
                  title={label}
                  description={
                    dayConfig?.enabled ? `Às ${dayConfig.time}` : 'Desativado'
                  }
                  left={() => (
                    <Switch
                      value={dayConfig?.enabled || false}
                      onValueChange={(enabled) => handleDayToggle(key, enabled)}
                      disabled={!settings.workoutReminders.enabled}
                    />
                  )}
                  right={() => (
                    <Chip
                      onPress={() => handleTimeChange(key)}
                      disabled={
                        !dayConfig?.enabled ||
                        !settings.workoutReminders.enabled
                      }
                      style={styles.timeChip}
                    >
                      {dayConfig?.time || '06:00'}
                    </Chip>
                  )}
                />
              );
            })}
          </Card.Content>
        </Card>

        {/* Mensagem Personalizada */}
        <Card style={styles.card}>
          <Card.Title
            title="Mensagem Personalizada"
            left={(props) => <Avatar.Icon {...props} icon="message-text" />}
          />
          <Card.Content>
            <Text
              variant="bodyMedium"
              style={{ marginBottom: 16, color: colors.onSurfaceVariant }}
            >
              Personalize a mensagem dos lembretes de treino:
            </Text>

            <TextInput
              mode="outlined"
              placeholder="Ex: Hora do treino! Vamos lá! 💪"
              value={customMessage}
              onChangeText={setCustomMessage}
              multiline
              numberOfLines={2}
              style={styles.messageInput}
            />

            <Button
              mode="contained"
              onPress={handleCustomMessageSave}
              style={styles.saveButton}
              icon="content-save"
            >
              Salvar Mensagem
            </Button>
          </Card.Content>
        </Card>

        {/* Aviso Antecipado */}
        <Card style={styles.card}>
          <Card.Title
            title="Aviso Antecipado"
            left={(props) => <Avatar.Icon {...props} icon="timer" />}
          />
          <Card.Content>
            <Text
              variant="bodyMedium"
              style={{ marginBottom: 16, color: colors.onSurfaceVariant }}
            >
              Quantos minutos antes do horário de treino você quer ser avisado:
            </Text>

            <TextInput
              mode="outlined"
              label="Minutos antes"
              value={advanceNotice.toString()}
              onChangeText={handleAdvanceNoticeChange}
              keyboardType="numeric"
              style={styles.advanceInput}
            />
          </Card.Content>
        </Card>

        {/* Teste */}
        <Card style={styles.card}>
          <Card.Title
            title="Teste"
            left={(props) => <Avatar.Icon {...props} icon="test-tube" />}
          />
          <Card.Content>
            <Text
              variant="bodyMedium"
              style={{ marginBottom: 16, color: colors.onSurfaceVariant }}
            >
              Teste se as notificações estão funcionando:
            </Text>

            <Button
              mode="outlined"
              onPress={handleTestNotification}
              style={styles.testButton}
              icon="bell-ring"
              disabled={!settings.enabled}
            >
              Enviar Notificação de Teste
            </Button>
          </Card.Content>
        </Card>
      </ScrollView>

      {/* Dialog de Seleção de Horário */}
      <Portal>
        <Dialog
          style={{ borderRadius: 8 }}
          visible={showTimeDialog}
          onDismiss={() => setShowTimeDialog(false)}
        >
          <Dialog.Title>Selecionar Horário</Dialog.Title>
          <Dialog.Content>
            <View style={styles.timePickerContainer}>
              <TextInput
                mode="outlined"
                label="Hora"
                value={selectedTime.hours}
                onChangeText={(text) => {
                  // Permite string vazia ou até 2 dígitos
                  if (/^\d{0,2}$/.test(text)) {
                    setSelectedTime({ ...selectedTime, hours: text });
                  }
                }}
                keyboardType="numeric"
                style={styles.timeInput}
                maxLength={2}
              />
              <Text variant="headlineMedium" style={styles.timeSeparator}>
                :
              </Text>
              <TextInput
                mode="outlined"
                label="Minuto"
                value={selectedTime.minutes}
                onChangeText={(text) => {
                  if (/^\d{0,2}$/.test(text)) {
                    setSelectedTime({ ...selectedTime, minutes: text });
                  }
                }}
                keyboardType="numeric"
                style={styles.timeInput}
                maxLength={2}
              />
            </View>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setShowTimeDialog(false)}>Cancelar</Button>
            <Button onPress={handleTimeConfirm}>Confirmar</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>

      {/* Snackbar */}
      <Snackbar
        visible={snackbar.visible}
        onDismiss={() => setSnackbar({ visible: false, message: '' })}
        duration={3000}
      >
        {snackbar.message}
      </Snackbar>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 8,
  },
  card: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 12,
  },
  permissionButton: {
    borderRadius: 8,
  },
  timeChip: {
    marginRight: 8,
  },
  messageInput: {
    marginBottom: 16,
  },
  saveButton: {
    borderRadius: 8,
  },
  advanceInput: {
    width: 120,
  },
  testButton: {
    borderRadius: 8,
  },
  timePickerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },
  timeInput: {
    width: 80,
  },
  timeSeparator: {
    marginHorizontal: 16,
    textAlign: 'center',
  },
});

export default NotificationSettingsScreen;
