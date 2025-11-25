import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const MoodContext = createContext();

const STORAGE_KEYS = {
  MOODS: '@moodflow_moods',
  SETTINGS: '@moodflow_settings',
  REMINDERS: '@moodflow_reminders',
};

export function MoodProvider({ children }) {
  const [moods, setMoods] = useState([]);
  const [settings, setSettings] = useState({
    notifications: true,
    reminderTime: '20:00',
    theme: 'light',
  });
  const [reminders, setReminders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [moodsData, settingsData, remindersData] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.MOODS),
        AsyncStorage.getItem(STORAGE_KEYS.SETTINGS),
        AsyncStorage.getItem(STORAGE_KEYS.REMINDERS),
      ]);

      if (moodsData) setMoods(JSON.parse(moodsData));
      if (settingsData) setSettings(JSON.parse(settingsData));
      if (remindersData) setReminders(JSON.parse(remindersData));
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveMood = async (moodEntry) => {
    try {
      const newMood = {
        id: Date.now().toString(),
        timestamp: new Date().toISOString(),
        ...moodEntry,
      };
      const updatedMoods = [newMood, ...moods];
      setMoods(updatedMoods);
      await AsyncStorage.setItem(STORAGE_KEYS.MOODS, JSON.stringify(updatedMoods));
      return newMood;
    } catch (error) {
      console.error('Error saving mood:', error);
      throw error;
    }
  };

  const deleteMood = async (moodId) => {
    try {
      const updatedMoods = moods.filter((m) => m.id !== moodId);
      setMoods(updatedMoods);
      await AsyncStorage.setItem(STORAGE_KEYS.MOODS, JSON.stringify(updatedMoods));
    } catch (error) {
      console.error('Error deleting mood:', error);
      throw error;
    }
  };

  const updateSettings = async (newSettings) => {
    try {
      const updated = { ...settings, ...newSettings };
      setSettings(updated);
      await AsyncStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(updated));
    } catch (error) {
      console.error('Error updating settings:', error);
      throw error;
    }
  };

  const addReminder = async (reminder) => {
    try {
      const newReminder = {
        id: Date.now().toString(),
        ...reminder,
      };
      const updatedReminders = [...reminders, newReminder];
      setReminders(updatedReminders);
      await AsyncStorage.setItem(STORAGE_KEYS.REMINDERS, JSON.stringify(updatedReminders));
      return newReminder;
    } catch (error) {
      console.error('Error adding reminder:', error);
      throw error;
    }
  };

  const deleteReminder = async (reminderId) => {
    try {
      const updatedReminders = reminders.filter((r) => r.id !== reminderId);
      setReminders(updatedReminders);
      await AsyncStorage.setItem(STORAGE_KEYS.REMINDERS, JSON.stringify(updatedReminders));
    } catch (error) {
      console.error('Error deleting reminder:', error);
      throw error;
    }
  };

  const getMoodsByDate = (date) => {
    const dateStr = new Date(date).toDateString();
    return moods.filter((m) => new Date(m.timestamp).toDateString() === dateStr);
  };

  const getMoodsByDateRange = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    return moods.filter((m) => {
      const moodDate = new Date(m.timestamp);
      return moodDate >= start && moodDate <= end;
    });
  };

  const getAverageMood = (days = 7) => {
    const now = new Date();
    const startDate = new Date(now.setDate(now.getDate() - days));
    const recentMoods = getMoodsByDateRange(startDate, new Date());
    if (recentMoods.length === 0) return 0;
    const sum = recentMoods.reduce((acc, m) => acc + m.moodLevel, 0);
    return sum / recentMoods.length;
  };

  const getMoodStreak = () => {
    let streak = 0;
    const today = new Date();
    for (let i = 0; i < 365; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dayMoods = getMoodsByDate(date);
      if (dayMoods.length > 0) {
        streak++;
      } else if (i > 0) {
        break;
      }
    }
    return streak;
  };

  const value = {
    moods,
    settings,
    reminders,
    isLoading,
    saveMood,
    deleteMood,
    updateSettings,
    addReminder,
    deleteReminder,
    getMoodsByDate,
    getMoodsByDateRange,
    getAverageMood,
    getMoodStreak,
  };

  return <MoodContext.Provider value={value}>{children}</MoodContext.Provider>;
}

export function useMood() {
  const context = useContext(MoodContext);
  if (!context) {
    throw new Error('useMood must be used within a MoodProvider');
  }
  return context;
}
