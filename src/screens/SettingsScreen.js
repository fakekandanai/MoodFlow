import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { COLORS, SHADOWS, SIZES } from '../constants/theme';
import { useMood } from '../context/MoodContext';

export default function SettingsScreen({ navigation }) {
  const { moods } = useMood();

  const handleClearData = () => {
    Alert.alert(
      'Clear All Data',
      'This will permanently delete all your mood entries and settings. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete Everything',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.clear();
              Alert.alert('Data Cleared', 'All data has been deleted. Please restart the app.');
            } catch (error) {
              Alert.alert('Error', 'Failed to clear data.');
            }
          },
        },
      ]
    );
  };

  const handleExportData = () => {
    const data = JSON.stringify(moods, null, 2);
    Alert.alert(
      'Export Data',
      `You have ${moods.length} mood entries.\n\nIn a production app, this would export to a file or cloud storage.`,
      [{ text: 'OK' }]
    );
  };

  const settingsGroups = [
    {
      title: 'General',
      items: [
        {
          id: 'reminders',
          icon: 'notifications-outline',
          label: 'Reminders',
          description: 'Manage daily mood reminders',
          onPress: () => navigation.navigate('Reminders'),
        },
      ],
    },
    {
      title: 'Data',
      items: [
        {
          id: 'export',
          icon: 'download-outline',
          label: 'Export Data',
          description: 'Download your mood history',
          onPress: handleExportData,
        },
        {
          id: 'clear',
          icon: 'trash-outline',
          label: 'Clear All Data',
          description: 'Delete all entries and settings',
          onPress: handleClearData,
          danger: true,
        },
      ],
    },
    {
      title: 'About',
      items: [
        {
          id: 'version',
          icon: 'information-circle-outline',
          label: 'Version',
          description: '1.0.0',
        },
        {
          id: 'privacy',
          icon: 'shield-checkmark-outline',
          label: 'Privacy',
          description: 'Your data stays on your device',
        },
      ],
    },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color={COLORS.text} />
          </TouchableOpacity>
          <Text style={styles.title}>Settings</Text>
          <View style={styles.placeholder} />
        </View>

        <View style={styles.statsCard}>
          <Text style={styles.statsEmoji}>📊</Text>
          <View style={styles.statsInfo}>
            <Text style={styles.statsValue}>{moods.length}</Text>
            <Text style={styles.statsLabel}>Total Mood Entries</Text>
          </View>
        </View>

        {settingsGroups.map((group) => (
          <View key={group.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{group.title}</Text>
            <View style={styles.sectionContent}>
              {group.items.map((item, index) => (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.settingItem,
                    index < group.items.length - 1 && styles.settingItemBorder,
                  ]}
                  onPress={item.onPress}
                  disabled={!item.onPress}
                  activeOpacity={item.onPress ? 0.7 : 1}
                >
                  <View
                    style={[
                      styles.iconContainer,
                      item.danger && styles.iconContainerDanger,
                    ]}
                  >
                    <Ionicons
                      name={item.icon}
                      size={22}
                      color={item.danger ? COLORS.error : COLORS.primary}
                    />
                  </View>
                  <View style={styles.settingText}>
                    <Text
                      style={[
                        styles.settingLabel,
                        item.danger && styles.settingLabelDanger,
                      ]}
                    >
                      {item.label}
                    </Text>
                    <Text style={styles.settingDescription}>{item.description}</Text>
                  </View>
                  {item.onPress && (
                    <Ionicons
                      name="chevron-forward"
                      size={20}
                      color={COLORS.textLight}
                    />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        <View style={styles.footer}>
          <Text style={styles.footerText}>Made with 💜 for mental wellness</Text>
          <Text style={styles.footerSubtext}>MoodFlow v1.0.0</Text>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SIZES.padding,
    paddingTop: SIZES.padding,
    paddingBottom: SIZES.padding / 2,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.small,
  },
  title: {
    fontSize: SIZES.xl,
    fontWeight: '700',
    color: COLORS.text,
  },
  placeholder: {
    width: 40,
  },
  statsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    marginHorizontal: SIZES.margin,
    marginTop: SIZES.margin,
    borderRadius: SIZES.radiusLg,
    padding: SIZES.padding * 1.25,
    ...SHADOWS.medium,
  },
  statsEmoji: {
    fontSize: 40,
    marginRight: 16,
  },
  statsInfo: {
    flex: 1,
  },
  statsValue: {
    fontSize: SIZES.xxxl,
    fontWeight: '700',
    color: COLORS.surface,
  },
  statsLabel: {
    fontSize: SIZES.md,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  section: {
    marginTop: SIZES.margin * 1.5,
    paddingHorizontal: SIZES.padding,
  },
  sectionTitle: {
    fontSize: SIZES.sm,
    fontWeight: '600',
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
    marginLeft: 4,
  },
  sectionContent: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radius,
    ...SHADOWS.small,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SIZES.padding,
  },
  settingItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: COLORS.primary + '15',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  iconContainerDanger: {
    backgroundColor: COLORS.error + '15',
  },
  settingText: {
    flex: 1,
  },
  settingLabel: {
    fontSize: SIZES.md,
    fontWeight: '500',
    color: COLORS.text,
  },
  settingLabelDanger: {
    color: COLORS.error,
  },
  settingDescription: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: SIZES.padding * 2,
  },
  footerText: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
  },
  footerSubtext: {
    fontSize: SIZES.sm,
    color: COLORS.textLight,
    marginTop: 4,
  },
  bottomPadding: {
    height: 50,
  },
});
