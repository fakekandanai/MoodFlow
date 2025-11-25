import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';
import { COLORS, MOODS, ACTIVITIES, SHADOWS, SIZES } from '../constants/theme';

export default function MoodCard({ mood, onDelete, showDate = true }) {
  const moodData = MOODS.find((m) => m.id === mood.moodLevel);
  const activities = mood.activities?.map((id) => 
    ACTIVITIES.find((a) => a.id === id)
  ).filter(Boolean) || [];

  return (
    <View style={[styles.container, { borderLeftColor: moodData?.color }]}>
      <View style={styles.header}>
        <View style={styles.moodInfo}>
          <Text style={styles.emoji}>{moodData?.emoji}</Text>
          <View>
            <Text style={[styles.moodLabel, { color: moodData?.color }]}>
              {moodData?.label}
            </Text>
            {showDate && (
              <Text style={styles.timestamp}>
                {format(new Date(mood.timestamp), 'MMM d, yyyy • h:mm a')}
              </Text>
            )}
          </View>
        </View>
        {onDelete && (
          <TouchableOpacity onPress={onDelete} style={styles.deleteButton}>
            <Ionicons name="trash-outline" size={18} color={COLORS.textLight} />
          </TouchableOpacity>
        )}
      </View>

      {activities.length > 0 && (
        <View style={styles.activitiesRow}>
          {activities.map((activity) => (
            <View key={activity.id} style={styles.activityTag}>
              <Text style={styles.activityEmoji}>{activity.emoji}</Text>
              <Text style={styles.activityLabel}>{activity.label}</Text>
            </View>
          ))}
        </View>
      )}

      {mood.note && (
        <Text style={styles.note}>{mood.note}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    marginBottom: SIZES.margin / 2,
    borderLeftWidth: 4,
    ...SHADOWS.small,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  moodInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 36,
    marginRight: 12,
  },
  moodLabel: {
    fontSize: SIZES.lg,
    fontWeight: '600',
  },
  timestamp: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  deleteButton: {
    padding: 4,
  },
  activitiesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 12,
  },
  activityTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceSecondary,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
  },
  activityEmoji: {
    fontSize: 12,
    marginRight: 4,
  },
  activityLabel: {
    fontSize: SIZES.xs,
    color: COLORS.textSecondary,
  },
  note: {
    fontSize: SIZES.md,
    color: COLORS.text,
    marginTop: 12,
    lineHeight: 20,
  },
});
