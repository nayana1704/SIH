import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { User, Settings, Award, TrendingUp, Calendar, MapPin, Phone, Mail, CreditCard as Edit3, LogOut, Bell, Shield, CircleHelp as HelpCircle, Star, Target } from 'lucide-react-native';

const profileStats = [
  { label: 'Tests Completed', value: '12', icon: Target, color: '#FF6B35' },
  { label: 'Total Points', value: '1,245', icon: Star, color: '#697565' },
  { label: 'National Rank', value: '#156', icon: TrendingUp, color: '#3C3D37' },
];

const recommendedTests = [
  { name: 'Vertical Jump Test', icon: '🦵', difficulty: 'Medium', points: 100, description: 'Improve your explosive power' },
  { name: 'Shuttle Run', icon: '🏃‍♂️', difficulty: 'Hard', points: 150, description: 'Enhance agility and speed' },
  { name: 'Plank Hold', icon: '🏋️‍♂️', difficulty: 'Easy', points: 90, description: 'Build core stability' },
];

const menuItems = [
  { id: 'notifications', title: 'Notifications', icon: Bell, hasSwitch: true, enabled: true },
  { id: 'privacy', title: 'Privacy & Security', icon: Shield, hasChevron: true },
  { id: 'help', title: 'Help & Support', icon: HelpCircle, hasChevron: true },
  { id: 'settings', title: 'App Settings', icon: Settings, hasChevron: true },
];

export default function ProfileScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const handleEditProfile = () => {
    Alert.alert(
      'Edit Profile',
      'Profile editing feature will be available in the next update.',
      [{ text: 'OK' }]
    );
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: () => {
          Alert.alert('Logged out', 'You have been successfully logged out.');
        }}
      ]
    );
  };

  const handleMenuPress = (itemId) => {
    switch (itemId) {
      case 'notifications':
        setNotificationsEnabled(!notificationsEnabled);
        break;
      case 'privacy':
        Alert.alert('Privacy & Security', 'Privacy settings will be available soon.');
        break;
      case 'help':
        Alert.alert('Help & Support', 'Contact support: support@sai.gov.in');
        break;
      case 'settings':
        Alert.alert('App Settings', 'Settings panel will be available soon.');
        break;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1E201E" />
      
      {/* Header with Profile Info */}
      <LinearGradient
        colors={['#1E201E', '#3C3D37']}
        style={styles.header}
      >
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatar}>👤</Text>
            <TouchableOpacity style={styles.editAvatarButton}>
              <Edit3 size={16} color="#ECDFCC" />
            </TouchableOpacity>
          </View>
          
          <View style={styles.profileInfo}>
            <Text style={styles.userName}>Rajesh Kumar</Text>
            <View style={styles.userMeta}>
              <MapPin size={16} color="#ECDFCC" />
              <Text style={styles.userLocation}>Mumbai, Maharashtra</Text>
            </View>
            <Text style={styles.userCategory}>Age Group: 18-25 • Male</Text>
          </View>
          
          <TouchableOpacity style={styles.editButton} onPress={handleEditProfile}>
            <Edit3 size={20} color="#1E201E" />
          </TouchableOpacity>
        </View>

        {/* Contact Info */}
        <View style={styles.contactInfo}>
          <View style={styles.contactItem}>
            <Mail size={16} color="#ECDFCC" />
            <Text style={styles.contactText}>rajesh.kumar@email.com</Text>
          </View>
          <View style={styles.contactItem}>
            <Phone size={16} color="#ECDFCC" />
            <Text style={styles.contactText}>+91 98765 43210</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Performance Stats */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Performance Overview</Text>
          <View style={styles.statsGrid}>
            {profileStats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <View key={index} style={styles.statCard}>
                  <View style={[styles.statIcon, { backgroundColor: `${stat.color}20` }]}>
                    <IconComponent size={20} color={stat.color} />
                  </View>
                  <Text style={styles.statValue}>{stat.value}</Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* Recommended Tests */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recommended Tests</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          
          {recommendedTests.map((test, index) => (
            <View key={index} style={styles.testCard}>
              <View style={styles.testIcon}>
                <Text style={styles.testEmoji}>{test.icon}</Text>
              </View>
              <View style={styles.testInfo}>
                <Text style={styles.testName}>{test.name}</Text>
                <Text style={styles.testDescription}>{test.description}</Text>
                <View style={styles.testMeta}>
                  <View style={[styles.difficultyBadge, 
                    test.difficulty === 'Easy' && styles.difficultyEasy,
                    test.difficulty === 'Medium' && styles.difficultyMedium,
                    test.difficulty === 'Hard' && styles.difficultyHard,
                  ]}>
                    <Text style={styles.difficultyText}>{test.difficulty}</Text>
                  </View>
                  <Text style={styles.testPoints}>{test.points} pts</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Progress Insight */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Training Insights</Text>
          <View style={styles.insightCard}>
            <LinearGradient
              colors={['#3C3D37', '#697565']}
              style={styles.insightGradient}
            >
              <TrendingUp size={24} color="#ECDFCC" />
              <View style={styles.insightContent}>
                <Text style={styles.insightTitle}>Excellent Progress!</Text>
                <Text style={styles.insightText}>
                  Your performance has improved by 18% this month. Keep up the great work!
                </Text>
              </View>
            </LinearGradient>
          </View>
        </View>

        {/* Settings Menu */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings & Support</Text>
          <View style={styles.menuContainer}>
            {menuItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <TouchableOpacity
                  key={item.id}
                  style={styles.menuItem}
                  onPress={() => handleMenuPress(item.id)}
                >
                  <View style={styles.menuItemLeft}>
                    <View style={styles.menuIcon}>
                      <IconComponent size={20} color="#697565" />
                    </View>
                    <Text style={styles.menuItemText}>{item.title}</Text>
                  </View>
                  
                  {item.hasSwitch && (
                    <View style={[
                      styles.switch,
                      (item.id === 'notifications' ? notificationsEnabled : item.enabled) && styles.switchActive
                    ]}>
                      <View style={[
                        styles.switchThumb,
                        (item.id === 'notifications' ? notificationsEnabled : item.enabled) && styles.switchThumbActive
                      ]} />
                    </View>
                  )}
                  
                  {item.hasChevron && (
                    <Edit3 size={16} color="#697565" />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* SAI Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About SAI</Text>
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>Sports Authority of India</Text>
            <Text style={styles.infoText}>
              The Sports Authority of India (SAI) is the apex national sports body of India. 
              This app helps identify and nurture sporting talent across the country.
            </Text>
            <TouchableOpacity style={styles.infoButton}>
              <Text style={styles.infoButtonText}>Learn More</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <LogOut size={20} color="#697565" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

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
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 16,
  },
  avatar: {
    fontSize: 48,
    backgroundColor: 'rgba(236, 223, 204, 0.2)',
    width: 80,
    height: 80,
    borderRadius: 40,
    textAlign: 'center',
    lineHeight: 80,
  },
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#697565',
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#ECDFCC',
  },
  profileInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ECDFCC',
    marginBottom: 4,
  },
  userMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  userLocation: {
    fontSize: 14,
    color: '#ECDFCC',
    opacity: 0.9,
  },
  userCategory: {
    fontSize: 12,
    color: '#ECDFCC',
    opacity: 0.8,
  },
  editButton: {
    backgroundColor: '#ECDFCC',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactInfo: {
    gap: 8,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  contactText: {
    fontSize: 14,
    color: '#ECDFCC',
    opacity: 0.9,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  section: {
    marginTop: 24,
    marginBottom: 8,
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
  viewAllText: {
    fontSize: 14,
    color: '#697565',
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 16,
  },
  statCard: {
    backgroundColor: '#1E201E',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    width: '47%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ECDFCC',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#697565',
    textAlign: 'center',
  },
  testCard: {
    backgroundColor: '#1E201E',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  testIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#3C3D37',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  testEmoji: {
    fontSize: 20,
  },
  testInfo: {
    flex: 1,
  },
  testName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ECDFCC',
    marginBottom: 4,
  },
  testDescription: {
    fontSize: 14,
    color: '#697565',
    lineHeight: 20,
    marginBottom: 8,
  },
  testMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  difficultyEasy: {
    backgroundColor: '#697565',
  },
  difficultyMedium: {
    backgroundColor: '#3C3D37',
  },
  difficultyHard: {
    backgroundColor: '#1E201E',
  },
  difficultyText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#ECDFCC',
  },
  testPoints: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#697565',
  },
  insightCard: {
    borderRadius: 16,
    overflow: 'hidden',
    marginTop: 12,
  },
  insightGradient: {
    flexDirection: 'row',
    padding: 20,
    alignItems: 'center',
    gap: 16,
  },
  insightContent: {
    flex: 1,
  },
  insightTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ECDFCC',
    marginBottom: 4,
  },
  insightText: {
    fontSize: 14,
    color: '#ECDFCC',
    opacity: 0.9,
    lineHeight: 20,
  },
  menuContainer: {
    backgroundColor: '#1E201E',
    borderRadius: 16,
    overflow: 'hidden',
    marginTop: 12,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#3C3D37',
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#3C3D37',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  menuItemText: {
    fontSize: 16,
    color: '#ECDFCC',
    fontWeight: '500',
  },
  switch: {
    width: 48,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#3C3D37',
    padding: 2,
    justifyContent: 'center',
  },
  switchActive: {
    backgroundColor: '#697565',
  },
  switchThumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#ECDFCC',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  switchThumbActive: {
    transform: [{ translateX: 20 }],
  },
  infoCard: {
    backgroundColor: '#1E201E',
    borderRadius: 16,
    padding: 20,
    marginTop: 12,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ECDFCC',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#697565',
    lineHeight: 20,
    marginBottom: 16,
  },
  infoButton: {
    backgroundColor: '#697565',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  infoButtonText: {
    fontSize: 14,
    color: '#ECDFCC',
    fontWeight: '600',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1E201E',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 16,
    marginTop: 24,
    gap: 8,
    borderWidth: 1,
    borderColor: '#697565',
  },
  logoutText: {
    fontSize: 16,
    color: '#697565',
    fontWeight: '600',
  },
  bottomPadding: {
    height: 40,
  },
});