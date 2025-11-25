import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';
import { COLORS, SHADOWS, SIZES, MOODS } from '../constants/theme';
import { useMood } from '../context/MoodContext';
import MoodSelector from '../components/MoodSelector';
import ActivitySelector from '../components/ActivitySelector';
import NoteInput from '../components/NoteInput';
import Button from '../components/Button';
import MoodCard from '../components/MoodCard';

export default function HomeScreen({ navigation }) {
  const { moods, saveMood, deleteMood, getMoodStreak, getAverageMood } = useMood();
  const [selectedMood, setSelectedMood] = useState(null);
  const [selectedActivities, setSelectedActivities] = useState([]);
  const [note, setNote] = useState('');
  const [isLogging, setIsLogging] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const todayMoods = moods.filter(
    (m) => new Date(m.timestamp).toDateString() === new Date().toDateString()
  );

  const toggleActivity = (activityId) => {
    setSelectedActivities((prev) =>
      prev.includes(activityId)
        ? prev.filter((id) => id !== activityId)
        : [...prev, activityId]
    );
  };

  const handleSaveMood = async () => {
    if (!selectedMood) {
      Alert.alert('Select a mood', 'Please select how you are feeling.');
      return;
    }

    setIsLogging(true);
    try {
      await saveMood({
        moodLevel: selectedMood,
        activities: selectedActivities,
        note: note.trim(),
      });
      setSelectedMood(null);
      setSelectedActivities([]);
      setNote('');
      setShowForm(false);
      Alert.alert('Saved!', 'Your mood has been logged successfully.');
    } catch (error) {
      Alert.alert('Error', 'Failed to save mood. Please try again.');
    } finally {
      setIsLogging(false);
    }
  };

  const handleDeleteMood = (moodId) => {
    Alert.alert('Delete Entry', 'Are you sure you want to delete this mood entry?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteMood(moodId) },
    ]);
  };

  const streak = getMoodStreak();
  const avgMood = getAverageMood(7);
  const avgMoodData = MOODS.find((m) => m.id === Math.round(avgMood));

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good {getTimeOfDay()}! 👋</Text>
            <Text style={styles.date}>{format(new Date(), 'EEEE, MMMM d')}</Text>
          </View>
          <TouchableOpacity
            style={styles.settingsButton}
            onPress={() => navigation.navigate('Settings')}
          >
            <Ionicons name="settings-outline" size={24} color={COLORS.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statEmoji}>🔥</Text>
            <Text style={styles.statValue}>{streak}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statEmoji}>{avgMoodData?.emoji || '❓'}</Text>
            <Text style={styles.statValue}>{avgMood.toFixed(1)}</Text>
            <Text style={styles.statLabel}>Avg Mood</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statEmoji}>📝</Text>
            <Text style={styles.statValue}>{moods.length}</Text>
            <Text style={styles.statLabel}>Total Logs</Text>
          </View>
        </View>

        {!showForm ? (
          <TouchableOpacity
            style={styles.logButton}
            onPress={() => setShowForm(true)}
            activeOpacity={0.9}
          >
            <View style={styles.logButtonContent}>
              <View style={styles.logButtonIcon}>
                <Ionicons name="add" size={32} color={COLORS.surface} />
              </View>
              <View>
                <Text style={styles.logButtonTitle}>Log Your Mood</Text>
                <Text style={styles.logButtonSubtitle}>How are you feeling right now?</Text>
              </View>
            </View>
          </TouchableOpacity>
        ) : (
          <View style={styles.formContainer}>
            <View style={styles.formHeader}>
              <Text style={styles.formTitle}>New Mood Entry</Text>
              <TouchableOpacity onPress={() => setShowForm(false)}>
                <Ionicons name="close" size={24} color={COLORS.textSecondary} />
              </TouchableOpacity>
            </View>

            <MoodSelector selectedMood={selectedMood} onSelect={setSelectedMood} />

            <View style={styles.spacer} />

            <ActivitySelector
              selectedActivities={selectedActivities}
              onToggle={toggleActivity}
            />

            <View style={styles.spacer} />

            <NoteInput value={note} onChangeText={setNote} />

            <View style={styles.spacer} />

            <Button
              title="Save Mood"
              onPress={handleSaveMood}
              loading={isLogging}
              disabled={!selectedMood}
            />
          </View>
        )}

        {todayMoods.length > 0 && (
          <View style={styles.todaySection}>
            <Text style={styles.sectionTitle}>Today's Entries</Text>
            {todayMoods.map((mood) => (
              <MoodCard
                key={mood.id}
                mood={mood}
                onDelete={() => handleDeleteMood(mood.id)}
                showDate={false}
              />
            ))}
          </View>
        )}

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
}

function getTimeOfDay() {
  const hour = new Date().getHours();
  if (hour < 12) return 'morning';
  if (hour < 17) return 'afternoon';
  return 'evening';
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.padding,
    paddingTop: SIZES.padding,
    paddingBottom: SIZES.padding / 2,
  },
  greeting: {
    fontSize: SIZES.xxl,
    fontWeight: '700',
    color: COLORS.text,
  },
  date: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  settingsButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.small,
  },
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: SIZES.padding,
    gap: 12,
    marginBottom: SIZES.margin,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    alignItems: 'center',
    ...SHADOWS.small,
  },
  statEmoji: {
    fontSize: 24,
    marginBottom: 4,
  },
  statValue: {
    fontSize: SIZES.xl,
    fontWeight: '700',
    color: COLORS.text,
  },
  statLabel: {
    fontSize: SIZES.xs,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  logButton: {
    marginHorizontal: SIZES.margin,
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.radiusLg,
    padding: SIZES.padding * 1.5,
    ...SHADOWS.large,
  },
  logButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logButtonIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  logButtonTitle: {
    fontSize: SIZES.xl,
    fontWeight: '700',
    color: COLORS.surface,
  },
  logButtonSubtitle: {
    fontSize: SIZES.sm,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  formContainer: {
    marginHorizontal: SIZES.margin,
  },
  formHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.margin,
  },
  formTitle: {
    fontSize: SIZES.xl,
    fontWeight: '700',
    color: COLORS.text,
  },
  spacer: {
    height: SIZES.margin,
  },
  todaySection: {
    paddingHorizontal: SIZES.padding,
    marginTop: SIZES.margin * 1.5,
  },
  sectionTitle: {
    fontSize: SIZES.lg,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SIZES.margin / 2,
  },
  bottomPadding: {
    height: 100,
  },
});
