import React, { useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LineChart, BarChart } from 'react-native-chart-kit';
import { format, subDays, startOfWeek, endOfWeek, eachDayOfInterval } from 'date-fns';
import { COLORS, MOODS, ACTIVITIES, SHADOWS, SIZES } from '../constants/theme';
import { useMood } from '../context/MoodContext';
import StatCard from '../components/StatCard';

const screenWidth = Dimensions.get('window').width - SIZES.padding * 2;

export default function StatsScreen() {
  const { moods, getMoodsByDateRange, getAverageMood, getMoodStreak } = useMood();

  const weeklyData = useMemo(() => {
    const labels = [];
    const data = [];
    
    for (let i = 6; i >= 0; i--) {
      const date = subDays(new Date(), i);
      labels.push(format(date, 'EEE'));
      
      const dayMoods = moods.filter(
        (m) => new Date(m.timestamp).toDateString() === date.toDateString()
      );
      
      if (dayMoods.length > 0) {
        const avg = dayMoods.reduce((acc, m) => acc + m.moodLevel, 0) / dayMoods.length;
        data.push(avg);
      } else {
        data.push(0);
      }
    }
    
    return { labels, data };
  }, [moods]);

  const moodDistribution = useMemo(() => {
    const distribution = MOODS.map((mood) => ({
      ...mood,
      count: moods.filter((m) => m.moodLevel === mood.id).length,
    }));
    return distribution;
  }, [moods]);

  const activityStats = useMemo(() => {
    const stats = {};
    moods.forEach((mood) => {
      mood.activities?.forEach((actId) => {
        if (!stats[actId]) {
          stats[actId] = { count: 0, totalMood: 0 };
        }
        stats[actId].count++;
        stats[actId].totalMood += mood.moodLevel;
      });
    });

    return ACTIVITIES
      .map((activity) => ({
        ...activity,
        count: stats[activity.id]?.count || 0,
        avgMood: stats[activity.id]
          ? stats[activity.id].totalMood / stats[activity.id].count
          : 0,
      }))
      .filter((a) => a.count > 0)
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }, [moods]);

  const streak = getMoodStreak();
  const avgMood = getAverageMood(30);
  const totalEntries = moods.length;
  const thisWeekEntries = getMoodsByDateRange(subDays(new Date(), 7), new Date()).length;

  const chartConfig = {
    backgroundColor: COLORS.surface,
    backgroundGradientFrom: COLORS.surface,
    backgroundGradientTo: COLORS.surface,
    decimalPlaces: 1,
    color: (opacity = 1) => `rgba(99, 102, 241, ${opacity})`,
    labelColor: (opacity = 1) => COLORS.textSecondary,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: '6',
      strokeWidth: '2',
      stroke: COLORS.primaryLight,
    },
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Statistics</Text>
          <Text style={styles.subtitle}>Your mood insights</Text>
        </View>

        <View style={styles.statsGrid}>
          <StatCard
            icon="flame"
            iconColor={COLORS.warning}
            title="Day Streak"
            value={streak}
          />
          <StatCard
            icon="analytics"
            iconColor={COLORS.primary}
            title="Avg Mood"
            value={avgMood.toFixed(1)}
            subtitle="Last 30 days"
          />
        </View>

        <View style={styles.statsGrid}>
          <StatCard
            icon="calendar"
            iconColor={COLORS.success}
            title="This Week"
            value={thisWeekEntries}
            subtitle="entries"
          />
          <StatCard
            icon="document-text"
            iconColor={COLORS.secondary}
            title="Total Entries"
            value={totalEntries}
          />
        </View>

        <View style={styles.chartContainer}>
          <Text style={styles.chartTitle}>Mood Trend (Last 7 Days)</Text>
          {weeklyData.data.some((d) => d > 0) ? (
            <LineChart
              data={{
                labels: weeklyData.labels,
                datasets: [{ data: weeklyData.data.map((d) => d || 0.1) }],
              }}
              width={screenWidth}
              height={200}
              chartConfig={chartConfig}
              bezier
              style={styles.chart}
              fromZero
              yAxisSuffix=""
              segments={5}
            />
          ) : (
            <View style={styles.noDataContainer}>
              <Text style={styles.noDataEmoji}>📊</Text>
              <Text style={styles.noDataText}>
                Start logging moods to see your trends!
              </Text>
            </View>
          )}
        </View>

        <View style={styles.distributionContainer}>
          <Text style={styles.chartTitle}>Mood Distribution</Text>
          <View style={styles.distributionGrid}>
            {moodDistribution.map((mood) => (
              <View key={mood.id} style={styles.distributionItem}>
                <Text style={styles.distributionEmoji}>{mood.emoji}</Text>
                <View style={styles.distributionBarBg}>
                  <View
                    style={[
                      styles.distributionBar,
                      {
                        backgroundColor: mood.color,
                        width: `${Math.min((mood.count / Math.max(totalEntries, 1)) * 100 * 3, 100)}%`,
                      },
                    ]}
                  />
                </View>
                <Text style={styles.distributionCount}>{mood.count}</Text>
              </View>
            ))}
          </View>
        </View>

        {activityStats.length > 0 && (
          <View style={styles.activitiesContainer}>
            <Text style={styles.chartTitle}>Top Activities</Text>
            {activityStats.map((activity) => {
              const moodData = MOODS.find((m) => m.id === Math.round(activity.avgMood));
              return (
                <View key={activity.id} style={styles.activityRow}>
                  <View style={styles.activityInfo}>
                    <Text style={styles.activityEmoji}>{activity.emoji}</Text>
                    <Text style={styles.activityLabel}>{activity.label}</Text>
                  </View>
                  <View style={styles.activityStats}>
                    <Text style={styles.activityCount}>{activity.count}x</Text>
                    <Text style={styles.activityMood}>
                      {moodData?.emoji} {activity.avgMood.toFixed(1)}
                    </Text>
                  </View>
                </View>
              );
            })}
          </View>
        )}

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
  statsGrid: {
    flexDirection: 'row',
    paddingHorizontal: SIZES.padding,
    gap: 12,
    marginBottom: 12,
  },
  chartContainer: {
    backgroundColor: COLORS.surface,
    marginHorizontal: SIZES.margin,
    marginTop: SIZES.margin / 2,
    borderRadius: SIZES.radiusLg,
    padding: SIZES.padding,
    ...SHADOWS.medium,
  },
  chartTitle: {
    fontSize: SIZES.lg,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SIZES.margin,
  },
  chart: {
    marginLeft: -16,
    borderRadius: SIZES.radius,
  },
  noDataContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  noDataEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  noDataText: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  distributionContainer: {
    backgroundColor: COLORS.surface,
    marginHorizontal: SIZES.margin,
    marginTop: SIZES.margin,
    borderRadius: SIZES.radiusLg,
    padding: SIZES.padding,
    ...SHADOWS.medium,
  },
  distributionGrid: {
    gap: 12,
  },
  distributionItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  distributionEmoji: {
    fontSize: 24,
    width: 36,
  },
  distributionBarBg: {
    flex: 1,
    height: 20,
    backgroundColor: COLORS.surfaceSecondary,
    borderRadius: 10,
    marginHorizontal: 12,
    overflow: 'hidden',
  },
  distributionBar: {
    height: '100%',
    borderRadius: 10,
  },
  distributionCount: {
    width: 30,
    textAlign: 'right',
    fontSize: SIZES.md,
    fontWeight: '600',
    color: COLORS.text,
  },
  activitiesContainer: {
    backgroundColor: COLORS.surface,
    marginHorizontal: SIZES.margin,
    marginTop: SIZES.margin,
    borderRadius: SIZES.radiusLg,
    padding: SIZES.padding,
    ...SHADOWS.medium,
  },
  activityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  activityInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  activityEmoji: {
    fontSize: 24,
    marginRight: 12,
  },
  activityLabel: {
    fontSize: SIZES.md,
    color: COLORS.text,
  },
  activityStats: {
    alignItems: 'flex-end',
  },
  activityCount: {
    fontSize: SIZES.md,
    fontWeight: '600',
    color: COLORS.text,
  },
  activityMood: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
  },
  bottomPadding: {
    height: 100,
  },
});
