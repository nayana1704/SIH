import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  Trophy, 
  Medal,
  Crown,
  Star,
  TrendingUp,
  Users,
  MapPin,
} from 'lucide-react-native';

const leaderboardData = [
  {
    rank: 1,
    name: 'Arjun Kumar',
    location: 'Delhi',
    score: 95,
    improvement: '+12',
    avatar: '👨‍🦱',
    badges: ['🏆', '⚡', '🎯'],
    specialty: 'All-rounder',
  },
  {
    rank: 2,
    name: 'Priya Sharma',
    location: 'Mumbai',
    score: 93,
    improvement: '+8',
    avatar: '👩‍🦰',
    badges: ['🥈', '💪', '🔥'],
    specialty: 'Strength',
  },
  {
    rank: 3,
    name: 'Rahul Singh',
    location: 'Bangalore',
    score: 91,
    improvement: '+15',
    avatar: '👨‍🦲',
    badges: ['🥉', '🏃‍♂️', '⭐'],
    specialty: 'Endurance',
  },
  // Current user
  {
    rank: 156,
    name: 'You',
    location: 'Your City',
    score: 85,
    improvement: '+8',
    avatar: '👤',
    badges: ['🎯', '⚡'],
    specialty: 'Rising Star',
    isCurrentUser: true,
  },
  // More users
  {
    rank: 4,
    name: 'Sneha Patel',
    location: 'Ahmedabad',
    score: 89,
    improvement: '+6',
    avatar: '👩‍🦱',
    badges: ['🏃‍♀️', '💫'],
    specialty: 'Agility',
  },
  {
    rank: 5,
    name: 'Vikash Yadav',
    location: 'Lucknow',
    score: 87,
    improvement: '+10',
    avatar: '👨‍🦳',
    badges: ['💪', '🎖️'],
    specialty: 'Strength',
  },
];

export default function LeaderboardScreen() {

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown size={24} color="#ECDFCC" />;
      case 2:
        return <Medal size={24} color="#697565" />;
      case 3:
        return <Medal size={24} color="#3C3D37" />;
      default:
        return (
          <View style={styles.rankNumber}>
            <Text style={styles.rankText}>#{rank}</Text>
          </View>
        );
    }
  };

  const getRankStyle = (rank: number, isCurrentUser?: boolean) => {
    if (isCurrentUser) {
      return styles.currentUserCard;
    }
    switch (rank) {
      case 1:
        return styles.goldCard;
      case 2:
        return styles.silverCard;
      case 3:
        return styles.bronzeCard;
      default:
        return styles.regularCard;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1E201E" />
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <LinearGradient
            colors={['#1E201E', '#3C3D37']}
            style={styles.headerGradient}
          >
            <Text style={styles.headerTitle}>Leaderboard</Text>
            <Text style={styles.headerSubtitle}>See how you rank among athletes</Text>
          </LinearGradient>
        </View>

        {/* Top 3 Podium */}
        <View style={styles.podiumContainerStatic}>
          <View style={styles.podium}>
            {/* Second Place */}
            <View style={[styles.podiumPosition, styles.secondPlace]}>
              <Text style={styles.podiumAvatar}>{leaderboardData[1].avatar}</Text>
              <View style={styles.podiumRank}>
                <Medal size={20} color="#697565" />
              </View>
              <Text style={styles.podiumName}>{leaderboardData[1].name.split(' ')[0]}</Text>
              <Text style={styles.podiumScore}>{leaderboardData[1].score}</Text>
            </View>
            
            {/* First Place */}
            <View style={[styles.podiumPosition, styles.firstPlace]}>
              <Text style={styles.podiumAvatar}>{leaderboardData[0].avatar}</Text>
              <View style={styles.podiumRank}>
                <Crown size={24} color="#ECDFCC" />
              </View>
              <Text style={styles.podiumName}>{leaderboardData[0].name.split(' ')[0]}</Text>
              <Text style={styles.podiumScore}>{leaderboardData[0].score}</Text>
            </View>
            
            {/* Third Place */}
            <View style={[styles.podiumPosition, styles.thirdPlace]}>
              <Text style={styles.podiumAvatar}>{leaderboardData[2].avatar}</Text>
              <View style={styles.podiumRank}>
                <Medal size={20} color="#3C3D37" />
              </View>
              <Text style={styles.podiumName}>{leaderboardData[2].name.split(' ')[0]}</Text>
              <Text style={styles.podiumScore}>{leaderboardData[2].score}</Text>
            </View>
          </View>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Users size={20} color="#697565" />
            <Text style={styles.statValue}>12,456</Text>
            <Text style={styles.statLabel}>Active Athletes</Text>
          </View>
          <View style={styles.statCard}>
            <TrendingUp size={20} color="#3C3D37" />
            <Text style={styles.statValue}>+2,341</Text>
            <Text style={styles.statLabel}>This Month</Text>
          </View>
        </View>

        {/* Rankings List */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Rankings</Text>
          </View>
          
          {leaderboardData.map((athlete, index) => (
            <View
              key={`${athlete.rank}-${athlete.name}`}
              style={[styles.athleteCard, getRankStyle(athlete.rank, athlete.isCurrentUser)]}
            >
              <View style={styles.athleteRank}>
                {getRankIcon(athlete.rank)}
              </View>
              
              <View style={styles.athleteInfo}>
                <View style={styles.athleteHeader}>
                  <Text style={styles.athleteAvatar}>{athlete.avatar}</Text>
                  <View style={styles.athleteDetails}>
                    <Text style={[
                      styles.athleteName,
                      athlete.isCurrentUser && styles.currentUserName
                    ]}>
                      {athlete.name}
                    </Text>
                    <View style={styles.athleteLocation}>
                      <MapPin size={12} color="#666" />
                      <Text style={styles.locationText}>{athlete.location}</Text>
                    </View>
                  </View>
                </View>
                
                <View style={styles.athleteMeta}>
                  <View style={styles.badgesContainer}>
                    {athlete.badges.map((badge, idx) => (
                      <Text key={idx} style={styles.badge}>{badge}</Text>
                    ))}
                  </View>
                  <Text style={styles.specialtyText}>{athlete.specialty}</Text>
                </View>
              </View>
              
              <View style={styles.athleteScore}>
                <Text style={[
                  styles.scoreValue,
                  athlete.isCurrentUser && styles.currentUserScore
                ]}>
                  {athlete.score}
                </Text>
                <View style={styles.improvementContainer}>
                  <TrendingUp size={12} color="#697565" />
                  <Text style={styles.improvementText}>{athlete.improvement}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Your Position Highlight */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Performance</Text>
          <View style={styles.performanceCard}>
            <LinearGradient
              colors={['#3C3D37', '#697565']}
              style={styles.performanceGradient}
            >
              <Star size={24} color="#ECDFCC" />
              <View style={styles.performanceContent}>
                <Text style={styles.performanceTitle}>Keep climbing!</Text>
                <Text style={styles.performanceText}>
                  You're in the top 25% nationally. Complete more tests to improve your ranking.
                </Text>
              </View>
              <Text style={styles.performanceRank}>#156</Text>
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
  headerGradient: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    alignItems: 'center',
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
  },
  podiumContainerStatic: {
    left: 0,
    right: 0,
    zIndex: 2,
    paddingHorizontal: 20,
  },
  podium: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
    gap: 16,
  },
  podiumPosition: {
    alignItems: 'center',
    backgroundColor: '#1E201E',
    borderRadius: 16,
    padding: 16,
    minWidth: 80,
  },
  firstPlace: {
    paddingTop: 24,
    transform: [{ scale: 1.1 }],
    borderWidth: 2,
    borderColor: '#ECDFCC',
  },
  secondPlace: {
    borderWidth: 2,
    borderColor: '#697565',
  },
  thirdPlace: {
    borderWidth: 2,
    borderColor: '#3C3D37',
  },
  podiumAvatar: {
    fontSize: 32,
    marginBottom: 8,
  },
  podiumRank: {
    marginBottom: 8,
  },
  podiumName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ECDFCC',
    marginBottom: 4,
  },
  podiumScore: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#697565',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    backgroundColor: '#1E201E',
    borderRadius: 12,
    padding: 16,
    flex: 1,
    alignItems: 'center',
    gap: 8,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ECDFCC',
  },
  statLabel: {
    fontSize: 12,
    color: '#697565',
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E201E',
  },
  athleteCard: {
    backgroundColor: '#1E201E',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  currentUserCard: {
    borderWidth: 2,
    borderColor: '#697565',
    backgroundColor: '#3C3D37',
  },
  goldCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#ECDFCC',
  },
  silverCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#697565',
  },
  bronzeCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#3C3D37',
  },
  regularCard: {},
  athleteRank: {
    marginRight: 16,
    alignItems: 'center',
    minWidth: 40,
  },
  rankNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#3C3D37',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#ECDFCC',
  },
  athleteInfo: {
    flex: 1,
  },
  athleteHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  athleteAvatar: {
    fontSize: 24,
    marginRight: 12,
  },
  athleteDetails: {
    flex: 1,
  },
  athleteName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ECDFCC',
    marginBottom: 2,
  },
  currentUserName: {
    color: '#697565',
  },
  athleteLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationText: {
    fontSize: 12,
    color: '#697565',
  },
  athleteMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badgesContainer: {
    flexDirection: 'row',
    gap: 4,
  },
  badge: {
    fontSize: 16,
  },
  specialtyText: {
    fontSize: 11,
    color: '#697565',
    fontStyle: 'italic',
  },
  athleteScore: {
    alignItems: 'center',
    marginLeft: 16,
  },
  scoreValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ECDFCC',
    marginBottom: 4,
  },
  currentUserScore: {
    color: '#697565',
  },
  improvementContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  improvementText: {
    fontSize: 12,
    color: '#697565',
    fontWeight: '600',
  },
  performanceCard: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  performanceGradient: {
    flexDirection: 'row',
    padding: 20,
    alignItems: 'center',
    gap: 16,
  },
  performanceContent: {
    flex: 1,
  },
  performanceTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ECDFCC',
    marginBottom: 4,
  },
  performanceText: {
    fontSize: 14,
    color: '#ECDFCC',
    opacity: 0.9,
    lineHeight: 20,
  },
  performanceRank: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ECDFCC',
  },
  bottomPadding: {
    height: 20,
  },
});