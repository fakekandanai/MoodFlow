import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { COLORS, ACTIVITIES, SHADOWS, SIZES } from '../constants/theme';

export default function ActivitySelector({ selectedActivities, onToggle }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>What have you been up to?</Text>
      <View style={styles.activitiesGrid}>
        {ACTIVITIES.map((activity) => {
          const isSelected = selectedActivities.includes(activity.id);
          return (
            <TouchableOpacity
              key={activity.id}
              style={[
                styles.activityButton,
                isSelected && styles.activityButtonSelected,
              ]}
              onPress={() => onToggle(activity.id)}
              activeOpacity={0.7}
            >
              <Text style={styles.emoji}>{activity.emoji}</Text>
              <Text
                style={[
                  styles.label,
                  isSelected && styles.labelSelected,
                ]}
              >
                {activity.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radiusLg,
    padding: SIZES.padding,
    ...SHADOWS.medium,
  },
  title: {
    fontSize: SIZES.xl,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SIZES.padding,
  },
  activitiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  activityButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: COLORS.surfaceSecondary,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  activityButtonSelected: {
    backgroundColor: COLORS.primaryLight + '20',
    borderColor: COLORS.primary,
  },
  emoji: {
    fontSize: 18,
    marginRight: 6,
  },
  label: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
  },
  labelSelected: {
    color: COLORS.primary,
    fontWeight: '500',
  },
});
