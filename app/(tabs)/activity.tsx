import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { TrendingUp, Target, ChartBar as BarChart3, Calendar, ChevronRight, Activity } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const performanceData = [
  {
    test: 'Vertical Jump',
    score: 85,
    percentile: 78,
    improvement: '+12%',
    date: '2024-01-15',
    benchmark: 'Above Average',
    aiInsights: [
      'Excellent takeoff technique',
      'Consistent landing form',
      'Room for improvement in arm swing timing'
    ]
  },
  {
    test: 'Sit-ups',
    score: 92,
    percentile: 85,
    improvement: '+8%',
    date: '2024-01-14',
    benchmark: 'Excellent',
    aiInsights: [
      'Perfect form maintained throughout',
      'Strong core stability',
      'Optimal pacing strategy'
    ]
  },
  {
    test: 'Shuttle Run',
    score: 78,
    percentile: 65,
    improvement: '+5%',
    date: '2024-01-12',
    benchmark: 'Good',
    aiInsights: [
      'Quick acceleration',
      'Efficient direction changes',
      'Consider working on deceleration technique'
    ]
  }
];

const weeklyProgress = [
  { week: 'Week 1', score: 72 },
  { week: 'Week 2', score: 78 },
  { week: 'Week 3', score: 81 },
  { week: 'Week 4', score: 85 },
];

export default function ActivityScreen() {
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  const getBenchmarkColor = (benchmark: string) => {
    switch (benchmark) {
      case 'Excellent': return '#697565';
      case 'Above Average': return '#3C3D37';
      case 'Good': return '#697565';
      case 'Needs Improvement': return '#1E201E';
      default: return '#697565';
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1E201E" />
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient
          colors={['#1E201E', '#3C3D37']}
          style={styles.header}
        >
          <Text style={styles.headerTitle}>Activity</Text>
          <Text style={styles.headerSubtitle}>Track your athletic progress</Text>
          
          {/* Overall Score */}
          <View style={styles.overallScoreCard}>
            <View style={styles.scoreCircle}>
              <Text style={styles.scoreNumber}>85</Text>
              <Text style={styles.scoreLabel}>Overall Score</Text>
            </View>
            <View style={styles.scoreDetails}>
              <View style={styles.scoreDetailItem}>
                <TrendingUp size={20} color="#697565" />
                <Text style={styles.scoreDetailText}>+8% This Month</Text>
              </View>
              <View style={styles.scoreDetailItem}>
                <Target size={20} color="#3C3D37" />
                <Text style={styles.scoreDetailText}>#156 National Rank</Text>
              </View>
            </View>
          </View>
        </LinearGradient>

        {/* Period Selection */}
        <View style={styles.periodSelector}>
          {['week', 'month', 'year'].map((period) => (
            <TouchableOpacity
              key={period}
              style={[
                styles.periodButton,
                selectedPeriod === period && styles.periodButtonActive
              ]}
              onPress={() => setSelectedPeriod(period)}
            >
              <Text style={[
                styles.periodButtonText,
                selectedPeriod === period && styles.periodButtonTextActive
              ]}>
                {period.charAt(0).toUpperCase() + period.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Recent Test Results */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Test Results</Text>
          
          {performanceData.map((result, index) => (
            <View key={index} style={styles.resultCard}>
              <View style={styles.resultHeader}>
                <View style={styles.resultInfo}>
                  <Text style={styles.resultTestName}>{result.test}</Text>
                  <Text style={styles.resultDate}>{result.date}</Text>
                </View>
                <View style={styles.resultScore}>
                  <Text style={styles.scoreValue}>{result.score}</Text>
                  <Text style={styles.scoreMax}>/100</Text>
                </View>
              </View>

              <View style={styles.resultStats}>
                <View style={styles.statItem}>
                  <Text style={styles.statLabel}>Percentile</Text>
                  <Text style={styles.statValue}>{result.percentile}%</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statLabel}>Improvement</Text>
                  <Text style={[styles.statValue, styles.improvementText]}>
                    {result.improvement}
                  </Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statLabel}>Benchmark</Text>
                  <Text style={[
                    styles.statValue,
                    { color: getBenchmarkColor(result.benchmark) }
                  ]}>
                    {result.benchmark}
                  </Text>
                </View>
              </View>

              {/* Progress Bar */}
              <View style={styles.progressContainer}>
                <View style={styles.progressBar}>
                  <View style={[
                    styles.progressFill,
                    { width: `${result.score}%` }
                  ]} />
                </View>
                <Text style={styles.progressText}>{result.percentile}th percentile</Text>
              </View>

              {/* AI Insights */}
              <View style={styles.aiInsights}>
                <View style={styles.aiInsightsHeader}>
                  <Activity size={16} color="#697565" />
                  <Text style={styles.aiInsightsTitle}>AI Performance Insights</Text>
                </View>
                {result.aiInsights.map((insight, idx) => (
                  <Text key={idx} style={styles.aiInsightText}>
                    • {insight}
                  </Text>
                ))}
              </View>
            </View>
          ))}
        </View>

        {/* Progress Chart */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Weekly Progress Trend</Text>
          <View style={styles.chartContainer}>
            <View style={styles.chart}>
              {weeklyProgress.map((week, index) => (
                <View key={index} style={styles.chartBar}>
                  <View style={[
                    styles.bar,
                    { height: `${week.score}%` }
                  ]} />
                  <Text style={styles.chartLabel}>{week.week.split(' ')[1]}</Text>
                </View>
              ))}
            </View>
            <View style={styles.chartLegend}>
              <Text style={styles.chartLegendText}>Average score improvement: +13 points</Text>
            </View>
          </View>
        </View>

        {/* Performance Recommendations */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>AI Recommendations</Text>
          <View style={styles.recommendationCard}>
            <LinearGradient
              colors={['#3C3D37', '#697565']}
              style={styles.recommendationGradient}
            >
              <Target size={24} color="#ECDFCC" />
              <View style={styles.recommendationContent}>
                <Text style={styles.recommendationTitle}>Focus on Agility Training</Text>
                <Text style={styles.recommendationText}>
                  Your shuttle run performance shows potential for improvement. Try incorporating 
                  cone drills and direction change exercises into your training routine.
                </Text>
              </View>
              <ChevronRight size={20} color="#ECDFCC" />
            </LinearGradient>
          </View>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ECDFCC',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ECDFCC',
    textAlign: 'center',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#ECDFCC',
    opacity: 0.9,
    textAlign: 'center',
    marginBottom: 24,
  },
  overallScoreCard: {
    backgroundColor: '#ECDFCC',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  scoreCircle: {
    alignItems: 'center',
    marginRight: 20,
  },
  scoreNumber: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#3C3D37',
  },
  scoreLabel: {
    fontSize: 12,
    color: '#697565',
    marginTop: 4,
  },
  scoreDetails: {
    flex: 1,
    gap: 8,
  },
  scoreDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  scoreDetailText: {
    fontSize: 14,
    color: '#1E201E',
    fontWeight: '500',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  periodSelector: {
    flexDirection: 'row',
    backgroundColor: '#1E201E',
    borderRadius: 12,
    padding: 4,
    marginTop: 20,
    marginBottom: 24,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 8,
  },
  periodButtonActive: {
    backgroundColor: '#697565',
  },
  periodButtonText: {
    fontSize: 14,
    color: '#697565',
    fontWeight: '500',
  },
  periodButtonTextActive: {
    color: '#ECDFCC',
    fontWeight: '600',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E201E',
    marginBottom: 16,
  },
  resultCard: {
    backgroundColor: '#1E201E',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  resultInfo: {
    flex: 1,
  },
  resultTestName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ECDFCC',
    marginBottom: 4,
  },
  resultDate: {
    fontSize: 12,
    color: '#697565',
  },
  resultScore: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  scoreValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#697565',
  },
  scoreMax: {
    fontSize: 14,
    color: '#697565',
    marginLeft: 2,
  },
  resultStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: '#697565',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ECDFCC',
  },
  improvementText: {
    color: '#697565',
  },
  progressContainer: {
    marginBottom: 16,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#3C3D37',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#697565',
  },
  progressText: {
    fontSize: 12,
    color: '#697565',
    textAlign: 'right',
    marginTop: 4,
  },
  aiInsights: {
    backgroundColor: '#3C3D37',
    borderRadius: 12,
    padding: 12,
  },
  aiInsightsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  aiInsightsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#697565',
  },
  aiInsightText: {
    fontSize: 12,
    color: '#ECDFCC',
    marginBottom: 2,
    lineHeight: 16,
  },
  chartContainer: {
    backgroundColor: '#1E201E',
    borderRadius: 16,
    padding: 20,
  },
  chart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 120,
    marginBottom: 16,
  },
  chartBar: {
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
  },
  bar: {
    backgroundColor: '#697565',
    width: 24,
    borderRadius: 12,
    marginBottom: 8,
  },
  chartLabel: {
    fontSize: 12,
    color: '#697565',
  },
  chartLegend: {
    borderTopWidth: 1,
    borderTopColor: '#3C3D37',
    paddingTop: 12,
  },
  chartLegendText: {
    fontSize: 12,
    color: '#697565',
    textAlign: 'center',
  },
  recommendationCard: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  recommendationGradient: {
    flexDirection: 'row',
    padding: 20,
    alignItems: 'center',
    gap: 16,
  },
  recommendationContent: {
    flex: 1,
  },
  recommendationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ECDFCC',
    marginBottom: 4,
  },
  recommendationText: {
    fontSize: 14,
    color: '#ECDFCC',
    opacity: 0.9,
    lineHeight: 20,
  },
  bottomPadding: {
    height: 20,
  },
});