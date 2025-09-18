import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Camera as CameraIcon, Play, Clock, Target, Battery } from 'lucide-react-native';
import { CameraView, Camera } from 'expo-camera';

type BatteryTest = {
  id: string;
  name: string;
  description: string;
  duration: string;
  points: number;
  icon: string;
};

type Sport = { id: string; name: string; icon: string; tests: string[] };
type SportCategory = { id: string; name: string; sports: Sport[] };

const batteryTests: BatteryTest[] = [
  {
    id: 'sit-ups',
    name: 'Sit-ups Test',
    description: 'Assess core strength and muscular endurance',
    duration: '60 seconds',
    points: 75,
    icon: '💪',
  },
  {
    id: 'shuttle-run',
    name: 'Shuttle Run Test',
    description: 'Test speed, agility, and change of direction',
    duration: '2 minutes',
    points: 150,
    icon: '🏃‍♂️',
  },
  {
    id: 'endurance-run',
    name: 'Endurance Run',
    description: '1600m cardiovascular fitness assessment',
    duration: '8-12 minutes',
    points: 200,
    icon: '🏃‍♀️',
  },
  {
    id: 'vertical-jump',
    name: 'Vertical Jump Test',
    description: 'Measure explosive leg power and jumping ability',
    duration: '30 seconds',
    points: 100,
    icon: '🦵',
  },
  {
    id: 'sit-reach',
    name: 'Sit and Reach',
    description: 'Flexibility and hamstring assessment',
    duration: '2 minutes',
    points: 50,
    icon: '🧘‍♂️',
  },
  {
    id: 'push-ups',
    name: 'Push-ups Test',
    description: 'Upper body strength and endurance',
    duration: '60 seconds',
    points: 80,
    icon: '💪',
  },
  {
    id: 'plank',
    name: 'Plank Hold',
    description: 'Core stability and endurance',
    duration: '3 minutes max',
    points: 90,
    icon: '🏋️‍♂️',
  },
];

const sportsSpecific: SportCategory[] = [
  {
    id: 'athletics',
    name: 'Athletics',
    sports: [
      { id: 'long-jump', name: 'Long Jump', icon: '🏃‍♂️', tests: ['sit-ups', 'vertical-jump', 'shuttle-run'] },
      { id: 'shot-put', name: 'Shot Put', icon: '🏋️‍♂️', tests: ['sit-ups', 'push-ups', 'plank'] },
      { id: 'javelin', name: 'Javelin', icon: '🏹', tests: ['sit-ups', 'push-ups', 'shuttle-run'] },
      { id: 'discus', name: 'Discus', icon: '🥏', tests: ['sit-ups', 'push-ups', 'plank'] },
    ]
  },
  {
    id: 'swimming',
    name: 'Swimming',
    sports: [
      { id: 'freestyle', name: 'Freestyle', icon: '🏊‍♂️', tests: ['sit-ups', 'push-ups', 'endurance-run'] },
      { id: 'butterfly', name: 'Butterfly', icon: '🏊‍♀️', tests: ['sit-ups', 'push-ups', 'plank'] },
      { id: 'backstroke', name: 'Backstroke', icon: '🏊‍♂️', tests: ['sit-ups', 'push-ups', 'sit-reach'] },
    ]
  },
  {
    id: 'team-sports',
    name: 'Team Sports',
    sports: [
      { id: 'football', name: 'Football', icon: '⚽', tests: ['shuttle-run', 'endurance-run', 'vertical-jump'] },
      { id: 'basketball', name: 'Basketball', icon: '🏀', tests: ['vertical-jump', 'shuttle-run', 'endurance-run'] },
      { id: 'volleyball', name: 'Volleyball', icon: '🏐', tests: ['vertical-jump', 'shuttle-run', 'sit-ups'] },
    ]
  },
];

export default function TestsScreen() {
  const [selectedCategory, setSelectedCategory] = useState<'battery' | null>('battery');
  const [selectedSport, setSelectedSport] = useState<Sport | null>(null);
  const [selectedTest, setSelectedTest] = useState<BatteryTest | null>(null);
  const [showingCamera, setShowingCamera] = useState(false);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [cameraMode, setCameraMode] = useState<'Train' | 'Final' | null>(null);

  const startTest = (test: BatteryTest, mode: 'Train' | 'Final') => {
    handleStartCamera(test, mode);
  };

  const handleStartCamera = async (test: BatteryTest, mode: 'Train' | 'Final') => {
    setCameraMode(mode);
    const { status } = await Camera.requestCameraPermissionsAsync();
    setHasPermission(status === 'granted');
    setShowingCamera(true);
  };

  const renderBatteryTests = () => (
    <ScrollView style={styles.testsContainer}>
      <Text style={styles.categoryTitle}>Battery Tests</Text>
      <Text style={styles.categorySubtitle}>Complete all 7 fundamental fitness assessments</Text>
      
      {batteryTests.map((test) => (
        <TouchableOpacity key={test.id} style={styles.testCard} onPress={() => setSelectedTest(test)}>
          <View style={styles.testHeader}>
            <View style={styles.testIcon}>
              <Text style={styles.testEmoji}>{test.icon}</Text>
            </View>
            <View style={styles.testInfo}>
              <Text style={styles.testName}>{test.name}</Text>
              <Text style={styles.testDescription}>{test.description}</Text>
              <View style={styles.testMeta}>
                <Clock size={16} color="#697565" />
                <Text style={styles.testDuration}>{test.duration}</Text>
                <Target size={16} color="#697565" />
                <Text style={styles.testPoints}>{test.points} pts</Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );

  const instructionsByTest = {
    'sit-ups': [
      'Lie on your back with knees bent and feet flat on the ground.',
      'Cross your arms over your chest.',
      'Engage your core and lift your upper body towards your knees.',
      'Lower back down with control.'
    ],
    'shuttle-run': [
      'Start behind the first line.',
      'Sprint to the second line and touch it with your hand.',
      'Return to the start line and repeat as instructed.',
      'Focus on quick direction changes.'
    ],
    'endurance-run': [
      'Warm up properly before starting.',
      'Maintain a steady pace throughout.',
      'Breathe rhythmically and relax your shoulders.'
    ],
    'vertical-jump': [
      'Stand with feet shoulder-width apart.',
      'Swing your arms and bend your knees.',
      'Jump as high as possible and land softly.'
    ],
    'sit-reach': [
      'Sit with legs extended and feet against the box/wall.',
      'Place one hand over the other and reach forward slowly.',
      'Hold briefly at maximum reach without bouncing.'
    ],
    'push-ups': [
      'Keep your body in a straight line from head to heels.',
      'Lower until elbows are at 90 degrees.',
      'Push back up without locking elbows.'
    ],
    'plank': [
      'Place elbows beneath shoulders and keep body straight.',
      'Engage core, glutes, and legs.',
      'Hold position without dropping hips.'
    ],
  } as Record<string, string[]>;

  const renderSportTests = (sport: Sport) => (
    <ScrollView style={styles.testsContainer}>
      <Text style={styles.categoryTitle}>{sport.name} Tests</Text>
      <Text style={styles.categorySubtitle}>Required assessments for {sport.name.toLowerCase()}</Text>
      
      {sport.tests.map((testId: string) => {
        const test = batteryTests.find((t) => t.id === testId);
        if (!test) return null;
        
        return (
          <View key={test.id} style={styles.testCard}>
            <View style={styles.testHeader}>
              <View style={styles.testIcon}>
                <Text style={styles.testEmoji}>{test.icon}</Text>
              </View>
              <View style={styles.testInfo}>
                <Text style={styles.testName}>{test.name}</Text>
                <Text style={styles.testDescription}>{test.description}</Text>
                <View style={styles.testMeta}>
                  <Clock size={16} color="#697565" />
                  <Text style={styles.testDuration}>{test.duration}</Text>
                  <Target size={16} color="#697565" />
                  <Text style={styles.testPoints}>{test.points} pts</Text>
                </View>
              </View>
            </View>
            
            <View style={styles.testActions}>
              <TouchableOpacity
                style={[styles.actionButton, styles.trainButton]}
                onPress={() => startTest(test, 'Train')}
              >
                <Play size={16} color="#ECDFCC" />
                <Text style={styles.actionButtonText}>Train</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionButton, styles.finalButton]}
                onPress={() => startTest(test, 'Final')}
              >
                <CameraIcon size={16} color="#ECDFCC" />
                <Text style={styles.actionButtonText}>Final</Text>
              </TouchableOpacity>
            </View>
          </View>
        );
      })}
    </ScrollView>
  );

  const getTestImage = (testId: string) => {
    // Placeholder image mapping. Replace with specific images when available
    return require('../../assets/images/icon.png');
  };

  const renderTestDetail = (test: BatteryTest) => (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1E201E" />
      <LinearGradient colors={['#1E201E', '#3C3D37']} style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => setSelectedTest(null)}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{test.name}</Text>
        <Text style={styles.headerSubtitle}>{test.duration} • {test.points} pts</Text>
      </LinearGradient>

      <ScrollView style={styles.testsContainer}>
        <View style={{ backgroundColor: '#1E201E', borderRadius: 16, overflow: 'hidden', marginTop: 16 }}>
          <Image source={getTestImage(test.id)} style={{ width: '100%', height: 180 }} resizeMode="cover" />
        </View>

        <View style={{ marginTop: 16 }}>
          <Text style={styles.categoryTitle}>About this test</Text>
          <Text style={styles.testDescription}>{test.description}</Text>
        </View>

        <View style={{ marginTop: 12 }}>
          <Text style={styles.categoryTitle}>Instructions</Text>
          {instructionsByTest[test.id]?.map((step, idx) => (
            <View key={idx} style={{ flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8 }}>
              <Text style={{ color: '#697565', marginRight: 8 }}>{idx + 1}.</Text>
              <Text style={{ color: '#1E201E', flex: 1 }}>{step}</Text>
            </View>
          ))}
        </View>

        <View style={{ flexDirection: 'row', gap: 12, marginTop: 16 }}>
          <TouchableOpacity style={[styles.actionButton, styles.trainButton]} onPress={() => startTest(test, 'Train')}>
            <Play size={16} color="#ECDFCC" />
            <Text style={styles.actionButtonText}>Train</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionButton, styles.finalButton]} onPress={() => startTest(test, 'Final')}>
            <CameraIcon size={16} color="#ECDFCC" />
            <Text style={styles.actionButtonText}>Final</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );

  if (showingCamera) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#000" />
        {hasPermission === false ? (
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ color: '#1E201E', padding: 16, textAlign: 'center' }}>Camera permission denied. Please enable it in Settings.</Text>
            <TouchableOpacity style={[styles.actionButton, styles.finalButton]} onPress={() => setShowingCamera(false)}>
              <Text style={styles.actionButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={{ flex: 1 }}>
            <CameraView style={{ flex: 1 }} facing="back" />
            <View style={{ position: 'absolute', top: 50, left: 20, right: 20, flexDirection: 'row', justifyContent: 'space-between' }}>
              <TouchableOpacity style={[styles.actionButton, { backgroundColor: 'rgba(0,0,0,0.5)' }]} onPress={() => setShowingCamera(false)}>
                <Text style={[styles.actionButtonText, { color: '#ECDFCC' }]}>Close</Text>
              </TouchableOpacity>
              <View style={[styles.actionButton, { backgroundColor: 'rgba(0,0,0,0.5)' }]}>
                <Text style={[styles.actionButtonText, { color: '#ECDFCC' }]}>{cameraMode} Mode</Text>
              </View>
            </View>
          </View>
        )}
      </View>
    );
  }

  if (selectedSport) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#1E201E" />
        <LinearGradient colors={['#1E201E', '#3C3D37']} style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => setSelectedSport(null)}
          >
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Sport-Specific Tests</Text>
        </LinearGradient>
        {renderSportTests(selectedSport)}
      </View>
    );
  }

  if (selectedTest) {
    return renderTestDetail(selectedTest);
  }

  if (selectedCategory === 'battery') {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#1E201E" />
        <LinearGradient colors={['#1E201E', '#3C3D37']} style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => setSelectedCategory(null)}
          >
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Battery Tests</Text>
        </LinearGradient>
        {renderBatteryTests()}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1E201E" />
      
      <LinearGradient colors={['#1E201E', '#3C3D37']} style={styles.header}>
        <Text style={styles.headerTitle}>Assessment Tests</Text>
        <Text style={styles.headerSubtitle}>Choose your test category</Text>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Battery Tests */}
        <TouchableOpacity
          style={styles.categoryCard}
          onPress={() => setSelectedCategory('battery')}
        >
          <LinearGradient colors={['#3C3D37', '#697565']} style={styles.categoryGradient}>
            <Battery size={32} color="#ECDFCC" />
            <View style={styles.categoryInfo}>
              <Text style={styles.categoryName}>Battery Tests</Text>
              <Text style={styles.categoryDescription}>
                Complete all 7 fundamental fitness assessments
              </Text>
              <Text style={styles.categoryCount}>7 Tests Available</Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>

        {/* Sports Specific Tests */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sports Specific Tests</Text>
          <Text style={styles.sectionSubtitle}>
            Choose your sport to see required assessments
          </Text>
          
          {sportsSpecific.map((category) => (
            <View key={category.id} style={styles.sportCategory}>
              <Text style={styles.sportCategoryTitle}>{category.name}</Text>
              <View style={styles.sportsGrid}>
                {category.sports.map((sport) => (
                  <TouchableOpacity
                    key={sport.id}
                    style={styles.sportCard}
                    onPress={() => setSelectedSport(sport)}
                  >
                    <Text style={styles.sportIcon}>{sport.icon}</Text>
                    <Text style={styles.sportName}>{sport.name}</Text>
                    <Text style={styles.sportTestCount}>
                      {sport.tests.length} tests
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ))}
        </View>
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
    alignItems: 'center',
  },
  backButton: {
    position: 'absolute',
    left: 20,
    top: 70,
  },
  backButtonText: {
    color: '#ECDFCC',
    fontSize: 16,
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ECDFCC',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#ECDFCC',
    opacity: 0.8,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  categoryCard: {
    marginTop: 20,
    borderRadius: 16,
    overflow: 'hidden',
  },
  categoryGradient: {
    flexDirection: 'row',
    padding: 24,
    alignItems: 'center',
  },
  categoryInfo: {
    flex: 1,
    marginLeft: 16,
  },
  categoryName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ECDFCC',
    marginBottom: 4,
  },
  categoryDescription: {
    fontSize: 14,
    color: '#ECDFCC',
    opacity: 0.8,
    marginBottom: 8,
  },
  categoryCount: {
    fontSize: 12,
    color: '#ECDFCC',
    opacity: 0.6,
  },
  section: {
    marginTop: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E201E',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#697565',
    marginBottom: 20,
  },
  sportCategory: {
    marginBottom: 24,
  },
  sportCategoryTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#3C3D37',
    marginBottom: 12,
  },
  sportsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  sportCard: {
    backgroundColor: '#1E201E',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    width: '47%',
    minHeight: 100,
    justifyContent: 'center',
  },
  sportIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  sportName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ECDFCC',
    textAlign: 'center',
    marginBottom: 4,
  },
  sportTestCount: {
    fontSize: 12,
    color: '#697565',
  },
  testsContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  categoryTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E201E',
    marginTop: 20,
    marginBottom: 4,
  },
  categorySubtitle: {
    fontSize: 14,
    color: '#697565',
    marginBottom: 20,
  },
  testCard: {
    backgroundColor: '#1E201E',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  testHeader: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  testIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#3C3D37',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  testEmoji: {
    fontSize: 24,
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
    marginBottom: 8,
  },
  testMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  testDuration: {
    fontSize: 12,
    color: '#697565',
    marginRight: 12,
  },
  testPoints: {
    fontSize: 12,
    color: '#697565',
  },
  testActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    gap: 8,
  },
  trainButton: {
    backgroundColor: '#3C3D37',
  },
  finalButton: {
    backgroundColor: '#697565',
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ECDFCC',
  },
});