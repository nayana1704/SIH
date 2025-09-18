import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  TextInput,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Plus, SquareCheck as CheckSquare, Square, Trash2, Target } from 'lucide-react-native';

const initialTodos = [
  { id: 1, text: 'Complete Vertical Jump Test', completed: false, category: 'Battery Test' },
  { id: 2, text: 'Practice Shuttle Run technique', completed: true, category: 'Training' },
  { id: 3, text: 'Schedule Endurance Run assessment', completed: false, category: 'Battery Test' },
  { id: 4, text: 'Review nutrition plan with coach', completed: false, category: 'Preparation' },
  { id: 5, text: 'Complete Sit-ups final test', completed: true, category: 'Battery Test' },
];

export default function TodoScreen() {
  const [todos, setTodos] = useState(initialTodos);
  const [newTodo, setNewTodo] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Battery Test');

  const categories = ['Battery Test', 'Training', 'Preparation', 'Recovery'];

  const addTodo = () => {
    if (newTodo.trim()) {
      const newId = Math.max(...todos.map(t => t.id), 0) + 1;
      setTodos([
        ...todos,
        {
          id: newId,
          text: newTodo.trim(),
          completed: false,
          category: selectedCategory,
        }
      ]);
      setNewTodo('');
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this task?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => {
          setTodos(todos.filter(todo => todo.id !== id));
        }}
      ]
    );
  };

  const completedCount = todos.filter(todo => todo.completed).length;
  const totalCount = todos.length;
  const completionPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1E201E" />
      
      {/* Header */}
      <LinearGradient
        colors={['#1E201E', '#3C3D37']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Training To-Do</Text>
        <Text style={styles.headerSubtitle}>Plan and track your test goals</Text>
        
        {/* Progress Overview */}
        <View style={styles.progressCard}>
          <View style={styles.progressInfo}>
            <Text style={styles.progressTitle}>Progress Overview</Text>
            <Text style={styles.progressStats}>
              {completedCount} of {totalCount} tasks completed
            </Text>
          </View>
          <View style={styles.progressCircle}>
            <Text style={styles.progressPercentage}>{completionPercentage}%</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Add New Todo */}
        <View style={styles.addSection}>
          <Text style={styles.sectionTitle}>Add New Task</Text>
          <View style={styles.addContainer}>
            <TextInput
              style={styles.textInput}
              placeholder="Enter your training goal..."
              placeholderTextColor="#697565"
              value={newTodo}
              onChangeText={setNewTodo}
              multiline
            />
            <View style={styles.categorySelector}>
              <Text style={styles.categoryLabel}>Category:</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View style={styles.categoryButtons}>
                  {categories.map((category) => (
                    <TouchableOpacity
                      key={category}
                      style={[
                        styles.categoryButton,
                        selectedCategory === category && styles.categoryButtonActive
                      ]}
                      onPress={() => setSelectedCategory(category)}
                    >
                      <Text style={[
                        styles.categoryButtonText,
                        selectedCategory === category && styles.categoryButtonTextActive
                      ]}>
                        {category}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
            </View>
            <TouchableOpacity
              style={styles.addButton}
              onPress={addTodo}
              disabled={!newTodo.trim()}
            >
              <LinearGradient
                colors={newTodo.trim() ? ['#3C3D37', '#697565'] : ['#697565', '#697565']}
                style={styles.addButtonGradient}
              >
                <Plus size={20} color="#ECDFCC" />
                <Text style={styles.addButtonText}>Add Task</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>

        {/* Todo Categories */}
        {categories.map((category) => {
          const categoryTodos = todos.filter(todo => todo.category === category);
          if (categoryTodos.length === 0) return null;

          return (
            <View key={category} style={styles.categorySection}>
              <View style={styles.categoryHeader}>
                <Text style={styles.categoryTitle}>{category}</Text>
                <Text style={styles.categoryCount}>
                  {categoryTodos.filter(t => t.completed).length}/{categoryTodos.length}
                </Text>
              </View>
              
              {categoryTodos.map((todo) => (
                <View key={todo.id} style={styles.todoItem}>
                  <TouchableOpacity
                    style={styles.todoCheckbox}
                    onPress={() => toggleTodo(todo.id)}
                  >
                    {todo.completed ? (
                      <CheckSquare size={24} color="#697565" />
                    ) : (
                      <Square size={24} color="#697565" />
                    )}
                  </TouchableOpacity>
                  
                  <Text style={[
                    styles.todoText,
                    todo.completed && styles.todoTextCompleted
                  ]}>
                    {todo.text}
                  </Text>
                  
                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => deleteTodo(todo.id)}
                  >
                    <Trash2 size={18} color="#697565" />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          );
        })}

        {/* Motivational Section */}
        <View style={styles.motivationSection}>
          <LinearGradient
            colors={['#3C3D37', '#697565']}
            style={styles.motivationCard}
          >
            <Target size={24} color="#ECDFCC" />
            <View style={styles.motivationContent}>
              <Text style={styles.motivationTitle}>Stay Focused!</Text>
              <Text style={styles.motivationText}>
                {completedCount === totalCount 
                  ? "Excellent! You've completed all your tasks. Time to set new goals!"
                  : `You're ${totalCount - completedCount} tasks away from completing your training goals. Keep pushing!`
                }
              </Text>
            </View>
          </LinearGradient>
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
  progressCard: {
    backgroundColor: '#ECDFCC',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressInfo: {
    flex: 1,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E201E',
    marginBottom: 4,
  },
  progressStats: {
    fontSize: 14,
    color: '#697565',
  },
  progressCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#3C3D37',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressPercentage: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ECDFCC',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  addSection: {
    marginTop: 24,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E201E',
    marginBottom: 16,
  },
  addContainer: {
    backgroundColor: '#1E201E',
    borderRadius: 16,
    padding: 20,
  },
  textInput: {
    backgroundColor: '#3C3D37',
    borderRadius: 12,
    padding: 16,
    color: '#ECDFCC',
    fontSize: 16,
    minHeight: 80,
    textAlignVertical: 'top',
    marginBottom: 16,
  },
  categorySelector: {
    marginBottom: 16,
  },
  categoryLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ECDFCC',
    marginBottom: 8,
  },
  categoryButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#3C3D37',
    borderWidth: 1,
    borderColor: '#697565',
  },
  categoryButtonActive: {
    backgroundColor: '#697565',
    borderColor: '#697565',
  },
  categoryButtonText: {
    fontSize: 12,
    color: '#ECDFCC',
    fontWeight: '500',
  },
  categoryButtonTextActive: {
    color: '#ECDFCC',
    fontWeight: '600',
  },
  addButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  addButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 8,
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ECDFCC',
  },
  categorySection: {
    marginBottom: 24,
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E201E',
  },
  categoryCount: {
    fontSize: 14,
    color: '#697565',
    fontWeight: '600',
  },
  todoItem: {
    backgroundColor: '#1E201E',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  todoCheckbox: {
    marginRight: 12,
  },
  todoText: {
    flex: 1,
    fontSize: 14,
    color: '#ECDFCC',
    lineHeight: 20,
  },
  todoTextCompleted: {
    textDecorationLine: 'line-through',
    opacity: 0.6,
  },
  deleteButton: {
    padding: 8,
    marginLeft: 8,
  },
  motivationSection: {
    marginBottom: 24,
  },
  motivationCard: {
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  motivationContent: {
    flex: 1,
  },
  motivationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ECDFCC',
    marginBottom: 4,
  },
  motivationText: {
    fontSize: 14,
    color: '#ECDFCC',
    opacity: 0.9,
    lineHeight: 20,
  },
  bottomPadding: {
    height: 20,
  },
});