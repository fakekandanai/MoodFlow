import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Switch,
  Alert,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Notifications from 'expo-notifications';
import { COLORS, SHADOWS, SIZES } from '../constants/theme';
import { useMood } from '../context/MoodContext';
import Button from '../components/Button';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

const PRESET_TIMES = [
  { id: 'morning', label: 'Morning', time: '09:00', emoji: '🌅' },
  { id: 'afternoon', label: 'Afternoon', time: '14:00', emoji: '☀️' },
  { id: 'evening', label: 'Evening', time: '20:00', emoji: '🌙' },
];

export default function RemindersScreen() {
  const { reminders, addReminder, deleteReminder, settings, updateSettings } = useMood();
  const [notificationsEnabled, setNotificationsEnabled] = useState(settings.notifications);
  const [activeReminders, setActiveReminders] = useState({});

  useEffect(() => {
    checkPermissions();
    const reminderMap = {};
    reminders.forEach((r) => {
      reminderMap[r.id] = true;
    });
    setActiveReminders(reminderMap);
  }, [reminders]);

  const checkPermissions = async () => {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Notifications Disabled',
          'Enable notifications in settings to receive mood reminders.'
        );
        setNotificationsEnabled(false);
      }
    }
  };

  const toggleNotifications = async (value) => {
    setNotificationsEnabled(value);
    await updateSettings({ notifications: value });

    if (!value) {
      await Notifications.cancelAllScheduledNotificationsAsync();
    } else {
      reminders.forEach((reminder) => {
        scheduleNotification(reminder);
      });
    }
  };

  const scheduleNotification = async (reminder) => {
    const [hours, minutes] = reminder.time.split(':').map(Number);

    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'MoodFlow Reminder 🌈',
        body: `Time to log your ${reminder.label.toLowerCase()} mood! How are you feeling?`,
        sound: true,
      },
      trigger: {
        hour: hours,
        minute: minutes,
        repeats: true,
      },
    });
  };

  const toggleReminder = async (preset) => {
    const existingReminder = reminders.find((r) => r.id === preset.id);

    if (existingReminder) {
      await deleteReminder(existingReminder.id);
      await Notifications.cancelScheduledNotificationAsync(preset.id);
      setActiveReminders((prev) => ({ ...prev, [preset.id]: false }));
    } else {
      const newReminder = {
        id: preset.id,
        label: preset.label,
        time: preset.time,
        enabled: true,
      };
      await addReminder(newReminder);
      if (notificationsEnabled) {
        await scheduleNotification(newReminder);
      }
      setActiveReminders((prev) => ({ ...prev, [preset.id]: true }));
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Reminders</Text>
          <Text style={styles.subtitle}>Never forget to track your mood</Text>
        </View>

        <View style={styles.settingsCard}>
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Ionicons name="notifications" size={24} color={COLORS.primary} />
              <View style={styles.settingText}>
                <Text style={styles.settingTitle}>Push Notifications</Text>
                <Text style={styles.settingDescription}>
                  Receive daily reminders to log your mood
                </Text>
              </View>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={toggleNotifications}
              trackColor={{ false: COLORS.border, true: COLORS.primaryLight }}
              thumbColor={notificationsEnabled ? COLORS.primary : COLORS.textLight}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Daily Reminders</Text>
          <Text style={styles.sectionSubtitle}>
            Choose when you want to be reminded
          </Text>

          {PRESET_TIMES.map((preset) => {
            const isActive = reminders.some((r) => r.id === preset.id);
            return (
              <TouchableOpacity
                key={preset.id}
                style={[styles.reminderCard, isActive && styles.reminderCardActive]}
                onPress={() => toggleReminder(preset)}
                activeOpacity={0.7}
              >
                <View style={styles.reminderInfo}>
                  <Text style={styles.reminderEmoji}>{preset.emoji}</Text>
                  <View>
                    <Text style={styles.reminderLabel}>{preset.label}</Text>
                    <Text style={styles.reminderTime}>{preset.time}</Text>
                  </View>
                </View>
                <View
                  style={[
                    styles.checkbox,
                    isActive && styles.checkboxActive,
                  ]}
                >
                  {isActive && (
                    <Ionicons name="checkmark" size={18} color={COLORS.surface} />
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.tipCard}>
          <Ionicons name="bulb-outline" size={24} color={COLORS.warning} />
          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>Pro Tip</Text>
            <Text style={styles.tipText}>
              Logging your mood at consistent times helps build a habit and provides
              more accurate insights into your emotional patterns.
            </Text>
          </View>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: SIZES.padding,
    paddingTop: SIZES.padding,
    paddingBottom: SIZES.padding / 2,
  },
  title: {
    fontSize: SIZES.xxl,
    fontWeight: '700',
    color: COLORS.text,
  },
  subtitle: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  settingsCard: {
    backgroundColor: COLORS.surface,
    marginHorizontal: SIZES.margin,
    marginTop: SIZES.margin,
    borderRadius: SIZES.radiusLg,
    padding: SIZES.padding,
    ...SHADOWS.medium,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingText: {
    marginLeft: 12,
    flex: 1,
  },
  settingTitle: {
    fontSize: SIZES.lg,
    fontWeight: '600',
    color: COLORS.text,
  },
  settingDescription: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  section: {
    paddingHorizontal: SIZES.padding,
    marginTop: SIZES.margin * 1.5,
  },
  sectionTitle: {
    fontSize: SIZES.lg,
    fontWeight: '600',
    color: COLORS.text,
  },
  sectionSubtitle: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    marginTop: 4,
    marginBottom: SIZES.margin,
  },
  reminderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
    ...SHADOWS.small,
  },
  reminderCardActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary + '08',
  },
  reminderInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reminderEmoji: {
    fontSize: 32,
    marginRight: 16,
  },
  reminderLabel: {
    fontSize: SIZES.lg,
    fontWeight: '600',
    color: COLORS.text,
  },
  reminderTime: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  tipCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.warning + '15',
    marginHorizontal: SIZES.margin,
    marginTop: SIZES.margin * 1.5,
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
  },
  tipContent: {
    marginLeft: 12,
    flex: 1,
  },
  tipTitle: {
    fontSize: SIZES.md,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  tipText: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  bottomPadding: {
    height: 100,
  },
});
