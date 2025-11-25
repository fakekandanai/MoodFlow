import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { COLORS, SHADOWS, SIZES } from '../constants/theme';

export default function NoteInput({ value, onChangeText }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add a note (optional)</Text>
      <TextInput
        style={styles.input}
        placeholder="What's on your mind?"
        placeholderTextColor={COLORS.textLight}
        value={value}
        onChangeText={onChangeText}
        multiline
        numberOfLines={4}
        textAlignVertical="top"
      />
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
  input: {
    backgroundColor: COLORS.surfaceSecondary,
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    fontSize: SIZES.md,
    color: COLORS.text,
    minHeight: 100,
  },
});
