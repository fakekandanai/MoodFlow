import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { COLORS, MOODS, SHADOWS, SIZES } from '../constants/theme';

export default function MoodSelector({ selectedMood, onSelect }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>How are you feeling?</Text>
      <View style={styles.moodRow}>
        {MOODS.map((mood) => (
          <TouchableOpacity
            key={mood.id}
            style={[
              styles.moodButton,
              selectedMood === mood.id && styles.moodButtonSelected,
              selectedMood === mood.id && { borderColor: mood.color },
            ]}
            onPress={() => onSelect(mood.id)}
            activeOpacity={0.7}
          >
            <Text style={styles.emoji}>{mood.emoji}</Text>
            <Text
              style={[
                styles.label,
                selectedMood === mood.id && { color: mood.color, fontWeight: '600' },
              ]}
            >
              {mood.label}
            </Text>
          </TouchableOpacity>
        ))}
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
    textAlign: 'center',
  },
  moodRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  moodButton: {
    alignItems: 'center',
    padding: SIZES.padding / 2,
    borderRadius: SIZES.radius,
    borderWidth: 2,
    borderColor: 'transparent',
    backgroundColor: COLORS.surfaceSecondary,
    minWidth: 60,
  },
  moodButtonSelected: {
    backgroundColor: COLORS.surface,
    ...SHADOWS.small,
  },
  emoji: {
    fontSize: 32,
    marginBottom: 4,
  },
  label: {
    fontSize: SIZES.xs,
    color: COLORS.textSecondary,
  },
});
