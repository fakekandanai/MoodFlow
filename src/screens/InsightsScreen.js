import React, { useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { format, subDays, differenceInDays } from 'date-fns';
import { COLORS, MOODS, ACTIVITIES, SHADOWS, SIZES } from '../constants/theme';
import { useMood } from '../context/MoodContext';

export default function InsightsScreen() {
  const { moods, getMoodsByDateRange, getAverageMood, getMoodStreak } = useMood();

  const insights = useMemo(() => {
    const result = [];

    if (moods.length === 0) {
      return [{
        id: 'start',
        icon: 'rocket',
        iconColor: COLORS.primary,
        title: 'Welcome to MoodFlow!',
        description: 'Start logging your moods to receive personalized insights and track your emotional patterns.',
        type: 'info',
      }];
    }

    const streak = getMoodStreak();
    if (streak >= 7) {
      result.push({
        id: 'streak',
        icon: 'flame',
        iconColor: COLORS.warning,
        title: `Amazing ${streak}-Day Streak! 🔥`,
        description: 'You\'ve been consistently tracking your moods. This consistency helps build self-awareness and emotional intelligence.',
        type: 'achievement',
      });
    } else if (streak >= 3) {
      result.push({
        id: 'streak',
        icon: 'trending-up',
        iconColor: COLORS.success,
        title: 'Building a Habit!',
        description: `You're on a ${streak}-day streak. Keep it up! Research shows it takes about 21 days to form a lasting habit.`,
        type: 'motivation',
      });
    }

    const thisWeekMoods = getMoodsByDateRange(subDays(new Date(), 7), new Date());
    const lastWeekMoods = getMoodsByDateRange(subDays(new Date(), 14), subDays(new Date(), 7));

    if (thisWeekMoods.length > 0 && lastWeekMoods.length > 0) {
      const thisWeekAvg = thisWeekMoods.reduce((acc, m) => acc + m.moodLevel, 0) / thisWeekMoods.length;
      const lastWeekAvg = lastWeekMoods.reduce((acc, m) => acc + m.moodLevel, 0) / lastWeekMoods.length;
      const diff = thisWeekAvg - lastWeekAvg;

      if (Math.abs(diff) >= 0.5) {
        result.push({
          id: 'trend',
          icon: diff > 0 ? 'arrow-up-circle' : 'arrow-down-circle',
          iconColor: diff > 0 ? COLORS.success : COLORS.warning,
          title: diff > 0 ? 'Mood Improvement!' : 'Mood Dip Noticed',
          description: diff > 0
            ? `Your average mood is ${Math.abs(diff).toFixed(1)} points higher than last week. Great progress!`
            : `Your mood has been ${Math.abs(diff).toFixed(1)} points lower than last week. Consider what might be affecting you.`,
          type: diff > 0 ? 'positive' : 'attention',
        });
      }
    }

    const activityMoodMap = {};
    moods.forEach((mood) => {
      mood.activities?.forEach((actId) => {
        if (!activityMoodMap[actId]) {
          activityMoodMap[actId] = [];
        }
        activityMoodMap[actId].push(mood.moodLevel);
      });
    });

    let bestActivity = null;
    let bestAvg = 0;
    Object.entries(activityMoodMap).forEach(([actId, levels]) => {
      if (levels.length >= 3) {
        const avg = levels.reduce((a, b) => a + b, 0) / levels.length;
        if (avg > bestAvg) {
          bestAvg = avg;
          bestActivity = ACTIVITIES.find((a) => a.id === actId);
        }
      }
    });

    if (bestActivity && bestAvg >= 3.5) {
      result.push({
        id: 'best-activity',
        icon: 'star',
        iconColor: COLORS.secondary,
        title: `${bestActivity.emoji} ${bestActivity.label} Boosts Your Mood!`,
        description: `When you do "${bestActivity.label}", your average mood is ${bestAvg.toFixed(1)}/5. Try incorporating it more into your routine!`,
        type: 'tip',
      });
    }

    const moodCounts = {};
    moods.forEach((m) => {
      moodCounts[m.moodLevel] = (moodCounts[m.moodLevel] || 0) + 1;
    });
    const dominantMoodId = Object.entries(moodCounts)
      .sort((a, b) => b[1] - a[1])[0]?.[0];
    const dominantMood = MOODS.find((m) => m.id === parseInt(dominantMoodId));

    if (dominantMood) {
      result.push({
        id: 'dominant',
        icon: 'pie-chart',
        iconColor: dominantMood.color,
        title: `Your Most Common Mood: ${dominantMood.emoji}`,
        description: `You've felt "${dominantMood.label}" most often (${moodCounts[dominantMoodId]} times). ${
          dominantMood.id >= 4 
            ? 'That\'s wonderful! Keep nurturing what makes you feel good.' 
            : dominantMood.id <= 2
            ? 'Consider talking to someone you trust about how you\'re feeling.'
            : 'A balanced emotional state is natural. Keep observing your patterns.'
        }`,
        type: 'insight',
      });
    }

    const hourlyMoods = {};
    moods.forEach((m) => {
      const hour = new Date(m.timestamp).getHours();
      const period = hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening';
      if (!hourlyMoods[period]) {
        hourlyMoods[period] = [];
      }
      hourlyMoods[period].push(m.moodLevel);
    });

    let bestPeriod = null;
    let bestPeriodAvg = 0;
    Object.entries(hourlyMoods).forEach(([period, levels]) => {
      const avg = levels.reduce((a, b) => a + b, 0) / levels.length;
      if (avg > bestPeriodAvg) {
        bestPeriodAvg = avg;
        bestPeriod = period;
      }
    });

    if (bestPeriod && Object.keys(hourlyMoods).length >= 2) {
      const periodEmoji = bestPeriod === 'morning' ? '🌅' : bestPeriod === 'afternoon' ? '☀️' : '🌙';
      result.push({
        id: 'time',
        icon: 'time',
        iconColor: COLORS.primary,
        title: `${periodEmoji} Best Time: ${bestPeriod.charAt(0).toUpperCase() + bestPeriod.slice(1)}`,
        description: `You tend to feel best during the ${bestPeriod} with an average mood of ${bestPeriodAvg.toFixed(1)}. Plan important activities during this time!`,
        type: 'tip',
      });
    }

    if (moods.length >= 10) {
      result.push({
        id: 'milestone',
        icon: 'trophy',
        iconColor: COLORS.warning,
        title: 'Milestone Reached! 🎉',
        description: `You've logged ${moods.length} mood entries. You're building a valuable dataset of your emotional patterns!`,
        type: 'achievement',
      });
    }

    result.push({
      id: 'tip',
      icon: 'bulb',
      iconColor: COLORS.primary,
      title: 'Quick Tip 💡',
      description: getRandomTip(),
      type: 'tip',
    });

    return result;
  }, [moods]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Insights</Text>
          <Text style={styles.subtitle}>Personalized mood analysis</Text>
        </View>

        <View style={styles.insightsList}>
          {insights.map((insight) => (
            <View
              key={insight.id}
              style={[
                styles.insightCard,
                insight.type === 'achievement' && styles.achievementCard,
                insight.type === 'attention' && styles.attentionCard,
              ]}
            >
              <View style={[styles.iconContainer, { backgroundColor: insight.iconColor + '20' }]}>
                <Ionicons name={insight.icon} size={28} color={insight.iconColor} />
              </View>
              <Text style={styles.insightTitle}>{insight.title}</Text>
              <Text style={styles.insightDescription}>{insight.description}</Text>
            </View>
          ))}
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
}

function getRandomTip() {
  const tips = [
    'Try logging your mood at the same time each day to build a consistent habit.',
    'Including notes with your mood entries can help you identify patterns later.',
    'Physical activity is proven to boost mood. Even a short walk can help!',
    'Sleep quality significantly affects mood. Aim for 7-9 hours per night.',
    'Gratitude journaling can shift your focus to positive aspects of life.',
    'Social connections are vital for emotional wellbeing. Reach out to someone today!',
    'Mindfulness and deep breathing can help manage stress and improve mood.',
    'Exposure to natural light, especially in the morning, can boost your mood.',
  ];
  return tips[Math.floor(Math.random() * tips.length)];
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
  insightsList: {
    paddingHorizontal: SIZES.padding,
    paddingTop: SIZES.padding / 2,
  },
  insightCard: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radiusLg,
    padding: SIZES.padding * 1.25,
    marginBottom: SIZES.margin,
    ...SHADOWS.medium,
  },
  achievementCard: {
    borderWidth: 2,
    borderColor: COLORS.warning + '40',
    backgroundColor: COLORS.warning + '08',
  },
  attentionCard: {
    borderWidth: 2,
    borderColor: COLORS.warning + '40',
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  insightTitle: {
    fontSize: SIZES.lg,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 8,
  },
  insightDescription: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  bottomPadding: {
    height: 100,
  },
});
