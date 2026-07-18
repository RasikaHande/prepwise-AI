import React, { useMemo, useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

const PlacementScreen = ({navigation}) => {
  const [search, setSearch] = useState('');

 const categories = [
  {
    id: '1',
    icon: '🧠',
    title: 'Aptitude',
    screen: 'AptitudeScreen',
  },
  {
    id: '2',
    icon: '💻',
    title: 'Technical',
    screen: 'TechnicalScreen',
  },
  {
    id: '3',
    icon: '🗣',
    title: 'HR Interview',
    screen: 'HRScreen',
  },
  {
    id: '4',
    icon: '🎯',
    title: 'Mock Interview',
    screen: 'InterviewScreen',
  },
  {
    id: '5',
    icon: '📄',
    title: 'Resume Tips',
    screen: 'ResumeScreen',
  },
  {
    id: '6',
    icon: '🏢',
    title: 'Company Prep',
    screen: 'CompanyPrepScreen',
  },
];

  const topics = [
    'JavaScript Fundamentals',
    'React Interview Questions',
    'React Native Concepts',
    'HTML & CSS',
    'Node.js Basics',
    'MongoDB Interview Questions',
    'DBMS Concepts',
    'Operating System',
    'Computer Networks',
    'HR Interview Questions',
    'Aptitude Practice',
    'Resume Building',
  ];

  const completedTopics = 8;
  const totalTopics = 12;

  const progress =
    (completedTopics / totalTopics) * 100;

  const filteredTopics = topics.filter((item) =>
    item
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const goals = [
    'Solve 20 Aptitude Questions',
    'Practice React Interview Questions',
    'Revise DBMS Concepts',
    'Complete HR Mock Interview',
    'Practice JavaScript MCQs',
  ];

  const todayGoal = useMemo(() => {
    return goals[
      new Date().getDate() % goals.length
    ];
  }, []);

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>
          💼 Placement Preparation
        </Text>

        <Text style={styles.subtitle}>
          Prepare for Aptitude, Technical &
          HR Interviews
        </Text>
      </View>

      {/* Search */}
      <View style={styles.section}>
        <TextInput
          placeholder="Search Topics..."
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>

      {/* Progress */}
      <View style={styles.progressCard}>
        <Text style={styles.progressTitle}>
          Placement Progress
        </Text>

        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${progress}%`,
              },
            ]}
          />
        </View>

        <Text style={styles.progressText}>
          {completedTopics}/{totalTopics} Topics
          Completed
        </Text>
      </View>

      {/* Categories */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Categories
        </Text>

        <View style={styles.categoryContainer}>
          {categories.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.categoryCard}
              onPress={() =>navigation.navigate(item.screen)}
            >
              <Text style={styles.categoryIcon}>
                {item.icon}
              </Text>

              <Text style={styles.categoryText}>
                {item.title}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Daily Goal */}
      <View style={styles.goalCard}>
        <Text style={styles.goalTitle}>
          🎯 Today's Placement Goal
        </Text>

        <Text style={styles.goalText}>
          {todayGoal}
        </Text>
      </View>

      {/* Recommended Topics */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Recommended Topics
        </Text>

        {filteredTopics.length > 0 ? (
          filteredTopics.map(
            (topic, index) => (
              <View
                key={index}
                style={styles.topicCard}
              >
                <Text
                  style={styles.topicText}
                >
                  📘 {topic}
                </Text>
              </View>
            )
          )
        ) : (
          <Text style={styles.noResult}>
            No Topics Found
          </Text>
        )}
      </View>
    </ScrollView>
  );
};

export default PlacementScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#111827',
  },

  subtitle: {
    color: '#6B7280',
    marginTop: 6,
    marginBottom: 20,
  },

  section: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },

  searchInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 55,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  progressCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    padding: 15,
    borderRadius: 15,
    marginBottom: 20,
  },

  progressTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  progressBar: {
    height: 12,
    backgroundColor: '#E5E7EB',
    borderRadius: 10,
  },

  progressFill: {
    height: 12,
    backgroundColor: '#4F46E5',
    borderRadius: 10,
  },

  progressText: {
    marginTop: 10,
    color: '#4F46E5',
    fontWeight: '600',
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 15,
  },

  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  categoryCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    paddingVertical: 25,
    alignItems: 'center',
    marginBottom: 12,
    elevation: 2,
  },

  categoryIcon: {
    fontSize: 30,
    marginBottom: 8,
  },

  categoryText: {
    fontWeight: '600',
    color: '#111827',
    textAlign: 'center',
  },

  goalCard: {
    backgroundColor: '#4F46E5',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
  },

  goalTitle: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 10,
  },

  goalText: {
    color: '#FFFFFF',
    fontSize: 16,
  },

  topicCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 2,
  },

  topicText: {
    color: '#111827',
    fontWeight: '500',
  },

  noResult: {
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 20,
  },
});