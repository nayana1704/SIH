import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  StatusBar,
  Animated,
  FlatList,
  Platform,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Award, Target, TrendingUp, SquareCheck as CheckSquare, Square, ChartBar as BarChart3, User as UserIcon } from 'lucide-react-native';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

const tests = [
  {
    id: 'vertical-jump',
    name: 'Vertical Jump',
    description: 'Measure explosive leg power',
    duration: '30 seconds',
    icon: '🦵',
    difficulty: 'Medium',
    points: 100,
  },
  {
    id: 'shuttle-run',
    name: 'Shuttle Run',
    description: 'Test agility and speed',
    duration: '2 minutes',
    icon: '🏃‍♂️',
    difficulty: 'Hard',
    points: 150,
  },
  {
    id: 'sit-ups',
    name: 'Sit-ups',
    description: 'Core strength assessment',
    duration: '1 minute',
    icon: '💪',
    difficulty: 'Easy',
    points: 75,
  },
  {
    id: 'endurance-run',
    name: 'Endurance Run',
    description: '1600m cardiovascular test',
    duration: '8-12 minutes',
    icon: '🏃‍♀️',
    difficulty: 'Hard',
    points: 200,
  },
];

const todoItems = [
  { id: 1, text: 'Complete morning warm-up routine', completed: false },
  { id: 2, text: 'Practice vertical jump technique', completed: true },
  { id: 3, text: 'Review nutrition plan', completed: false },
  { id: 4, text: 'Schedule medical checkup', completed: false },
  { id: 5, text: 'Complete shuttle run assessment', completed: true },
  { id: 6, text: 'Update training log', completed: false },
];

const consistencyData = [
  { day: 'Mon', value: 85 },
  { day: 'Tue', value: 92 },
  { day: 'Wed', value: 78 },
  { day: 'Thu', value: 88 },
  { day: 'Fri', value: 95 },
  { day: 'Sat', value: 82 },
  { day: 'Sun', value: 90 },
];

export default function HomeScreen() {
  const router = useRouter();
  const [totalPoints, setTotalPoints] = useState(425);
  const [rank, setRank] = useState(156);
  const [completedTests, setCompletedTests] = useState(7);
  const [currentTipIndex, setCurrentTipIndex] = useState(0);
  const [todos, setTodos] = useState(todoItems);

  const scrollY = useRef(new Animated.Value(0)).current;
  const tipScrollRef = useRef(null);

  const headerTranslateY = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [0, -100],
    extrapolate: 'clamp',
  });

  // Removed sticky rank animations to make stats section scroll naturally

  const sportsTips = [
    {
      id: '1',
      title: 'Hydration',
      description: 'Drink at least 2-3 liters of water daily for optimal performance',
      icon: '💧'
    },
    {
      id: '2',
      title: 'Warm Up',
      description: 'Always warm up for at least 10 minutes before training',
      icon: '🔥'
    },
    {
      id: '3',
      title: 'Rest',
      description: 'Get 7-9 hours of sleep for proper recovery',
      icon: '😴'
    },
    {
      id: '4',
      title: 'Nutrition',
      description: 'Eat a balanced meal within 30 minutes after training',
      icon: '🥗'
    },
    {
      id: '5',
      title: 'Consistency',
      description: 'Regular training is more effective than intense sporadic sessions',
      icon: '📅'
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTipIndex((prevIndex) => (prevIndex + 1) % sportsTips.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (tipScrollRef.current) {
      tipScrollRef.current.scrollToIndex({
        index: currentTipIndex,
        animated: true,
      });
    }
  }, [currentTipIndex]);

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  interface Tip {
    id: string;
    title: string;
    description: string;
    icon: string;
  }

  const renderTip = ({ item }: { item: Tip }) => (
    <View style={styles.tipCard}>
      <Text style={styles.tipIcon}>{item.icon}</Text>
      <Text style={styles.tipTitle}>{item.title}</Text>
      <Text style={styles.tipDescription}>{item.description}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1E201E" />
      
      {/* Header */}
      <Animated.View 
        style={[
          styles.header,
          { transform: [{ translateY: headerTranslateY }] }
        ]}
      >
        <LinearGradient
          colors={['#1E201E', '#3C3D37']}
          style={styles.headerGradient}
        >
          <View style={styles.headerTopRow}>
            <TouchableOpacity
              accessibilityLabel="Open profile"
              onPress={() => router.push('/(tabs)/profile')}
              style={styles.profileButton}
            >
              <UserIcon size={20} color="#1E201E" />
            </TouchableOpacity>
          </View>
          <View style={styles.headerContent}>
            <Text style={styles.welcomeText}>Welcome to SAI</Text>
            <Text style={styles.titleText}>Sports Talent Assessment</Text>
            <Text style={styles.subtitleText}>Discover your athletic potential</Text>
          </View>
        </LinearGradient>
      </Animated.View>

      <Animated.ScrollView 
        style={styles.content} 
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        contentContainerStyle={{ paddingTop: 180 }}
      >
        {/* Stats Section (non-sticky) */}
        <View style={{ paddingHorizontal: 16, marginBottom: 16 }}>
          <LinearGradient
            colors={['#3C3D37', '#697565']}
            style={styles.statsContainer}
          >
            <View style={styles.statCard}>
              <Target size={20} color="#ECDFCC" />
              <Text style={[styles.statNumber, {color: '#ECDFCC'}]}>{totalPoints}</Text>
              <Text style={[styles.statLabel, {color: '#ECDFCC'}]}>Points</Text>
            </View>
            <View style={styles.statCard}>
              <TrendingUp size={20} color="#ECDFCC" />
              <Text style={[styles.statNumber, {color: '#ECDFCC'}]}>#{rank}</Text>
              <Text style={[styles.statLabel, {color: '#ECDFCC'}]}>Rank</Text>
            </View>
            <View style={styles.statCard}>
              <Award size={20} color="#ECDFCC" />
              <Text style={[styles.statNumber, {color: '#ECDFCC'}]}>{completedTests}</Text>
              <Text style={[styles.statLabel, {color: '#ECDFCC'}]}>Tests</Text>
            </View>
          </LinearGradient>
        </View>
        

        {/* Auto-moving Sports Tips */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sports Tips</Text>
          <FlatList
            ref={tipScrollRef}
            data={sportsTips}
            renderItem={renderTip}
            keyExtractor={item => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tipsContainer}
            snapToInterval={280}
            decelerationRate="fast"
            pagingEnabled
            getItemLayout={(data, index) => ({
              length: 280,
              offset: 280 * index,
              index,
            })}
          />
        </View>

        {/* To-Do List */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Training Checklist</Text>
          <View style={styles.todoContainer}>
            {todos.map((todo) => (
              <TouchableOpacity
                key={todo.id}
                style={styles.todoItem}
                onPress={() => toggleTodo(todo.id)}
              >
                {todo.completed ? (
                  <CheckSquare size={20} color="#697565" />
                ) : (
                  <Square size={20} color="#697565" />
                )}
                <Text style={[
                  styles.todoText,
                  todo.completed && styles.todoTextCompleted
                ]}>
                  {todo.text}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Consistency Analytics */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Weekly Consistency</Text>
          <View style={styles.analyticsCard}>
            <View style={styles.chartHeader}>
              <BarChart3 size={20} color="#697565" />
              <Text style={styles.chartTitle}>Performance Consistency</Text>
            </View>
            <View style={styles.chart}>
              {consistencyData.map((day, index) => (
                <View key={index} style={styles.chartBar}>
                  <View style={[
                    styles.bar,
                    { height: `${day.value}%`, backgroundColor: '#697565' }
                  ]} />
                  <Text style={styles.chartLabel}>{day.day}</Text>
                </View>
              ))}
            </View>
            <Text style={styles.chartSubtitle}>Average: 87% consistency this week</Text>
          </View>
        </View>

        <View style={styles.bottomPadding} />
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ECDFCC',
  } as ViewStyle,
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    overflow: 'hidden',
    zIndex: 1,
  } as ViewStyle,
  headerGradient: {
    flex: 1,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  } as ViewStyle,
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  } as ViewStyle,
  headerContent: {
    alignItems: 'center',
  } as ViewStyle,
  profileButton: {
    backgroundColor: '#ECDFCC',
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,
  welcomeText: {
    fontSize: 16,
    color: '#ECDFCC',
    opacity: 0.9,
    marginBottom: 4,
  } as TextStyle,
  titleText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ECDFCC',
    marginBottom: 4,
  } as TextStyle,
  subtitleText: {
    fontSize: 14,
    color: '#ECDFCC',
    opacity: 0.8,
  } as TextStyle,
  stickyRank: {
    position: 'absolute',
    top: 180,
    left: 0,
    right: 0,
    zIndex: 10,
    paddingHorizontal: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 5,
      },
    }),
  } as ViewStyle,
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    borderRadius: 15,
    marginTop: 0,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 5,
      },
    }),
  } as ViewStyle,
  statCard: {
    alignItems: 'center',
    backgroundColor: 'transparent',
    borderRadius: 12,
    padding: 10,
    width: '30%',
  } as ViewStyle,
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 4,
  } as TextStyle,
  statLabel: {
    fontSize: 12,
    opacity: 0.8,
  } as TextStyle,
  content: {
    flex: 1,
    padding: 20,
    paddingTop: 100,
    zIndex: 1,
  } as ViewStyle,
  section: {
    marginTop: 24,
  } as ViewStyle,
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E201E',
    marginBottom: 12,
  } as TextStyle,
  tipsContainer: {
    paddingHorizontal: 8,
    paddingBottom: 16,
  } as ViewStyle,
  tipCard: {
    width: 250,
    backgroundColor: '#1E201E',
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  } as ViewStyle,
  tipIcon: {
    fontSize: 24,
    marginBottom: 8,
  } as TextStyle,
  tipTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ECDFCC',
    marginBottom: 4,
  } as TextStyle,
  tipDescription: {
    fontSize: 14,
    color: '#697565',
    lineHeight: 20,
  } as TextStyle,
  todoContainer: {
    backgroundColor: '#1E201E',
    borderRadius: 16,
    padding: 16,
  } as ViewStyle,
  todoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#3C3D37',
  } as ViewStyle,
  todoText: {
    fontSize: 14,
    color: '#ECDFCC',
    marginLeft: 12,
    flex: 1,
  } as TextStyle,
  todoTextCompleted: {
    textDecorationLine: 'line-through',
    opacity: 0.6,
  } as TextStyle,
  analyticsCard: {
    backgroundColor: '#1E201E',
    borderRadius: 16,
    padding: 20,
  } as ViewStyle,
  chartHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  } as ViewStyle,
  chartTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ECDFCC',
    marginLeft: 8,
  } as TextStyle,
  chart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 100,
    marginBottom: 12,
  } as ViewStyle,
  chartBar: {
    alignItems: 'center',
    flex: 1,
  } as ViewStyle,
  bar: {
    width: 20,
    borderRadius: 10,
    marginBottom: 8,
  } as ViewStyle,
  chartLabel: {
    fontSize: 12,
    color: '#697565',
  } as TextStyle,
  chartSubtitle: {
    fontSize: 12,
    color: '#697565',
    textAlign: 'center',
    marginTop: 8,
  } as TextStyle,
  bottomPadding: {
    height: 20,
  } as ViewStyle,
});