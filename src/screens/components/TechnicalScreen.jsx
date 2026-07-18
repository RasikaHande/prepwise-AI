import React, { useMemo, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput,
} from 'react-native';

const TechnicalScreen = () => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState('All');

  const [completedTopics, setCompletedTopics] =
    useState([]);

  const categories = [
    'All',
    'Frontend',
    'Backend',
    'Database',
    'CS Fundamentals',
  ];

  const topics = [
    {
      id: '1',
      title: 'HTML Basics',
      category: 'Frontend',
    },
    {
      id: '2',
      title: 'CSS Flexbox',
      category: 'Frontend',
    },
    {
      id: '3',
      title: 'JavaScript ES6',
      category: 'Frontend',
    },
    {
      id: '4',
      title: 'React Components',
      category: 'Frontend',
    },
    {
      id: '5',
      title: 'Node.js Basics',
      category: 'Backend',
    },
    {
      id: '6',
      title: 'Express.js Routing',
      category: 'Backend',
    },
    {
      id: '7',
      title: 'MongoDB CRUD',
      category: 'Database',
    },
    {
      id: '8',
      title: 'DBMS Concepts',
      category: 'Database',
    },
    {
      id: '9',
      title: 'Operating System',
      category: 'CS Fundamentals',
    },
    {
      id: '10',
      title: 'Computer Networks',
      category: 'CS Fundamentals',
    },
    {
      id: '11',
      title: 'OOP Concepts',
      category: 'CS Fundamentals',
    },
    {
      id: '12',
      title: 'Data Structures',
      category: 'CS Fundamentals',
    },
  ];

  const filteredTopics = topics.filter(
    (item) =>
      (selectedCategory === 'All' ||
        item.category === selectedCategory) &&
      item.title
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  const toggleCompleted = (id) => {
    if (completedTopics.includes(id)) {
      setCompletedTopics(
        completedTopics.filter(
          (item) => item !== id
        )
      );
    } else {
      setCompletedTopics([
        ...completedTopics,
        id,
      ]);
    }
  };

  const progress = Math.round(
    (completedTopics.length /
      topics.length) *
      100
  );

  const challenges = [
    'Explain Event Loop in JavaScript.',
    'Difference between SQL and MongoDB.',
    'Explain React Hooks.',
    'What is REST API?',
    'Difference between let, const and var.',
  ];

  const challengeOfTheDay = useMemo(() => {
    return challenges[
      new Date().getDate() %
        challenges.length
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
          💻 Technical Preparation
        </Text>

        <Text style={styles.subtitle}>
          Prepare for technical interviews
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
          Learning Progress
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
          {progress}% Completed
        </Text>
      </View>

      {/* Daily Challenge */}
      <View style={styles.challengeCard}>
        <Text style={styles.challengeTitle}>
          🎯 Technical Challenge
        </Text>

        <Text style={styles.challengeText}>
          {challengeOfTheDay}
        </Text>
      </View>

      {/* Categories */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Categories
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          {categories.map((item) => (
            <TouchableOpacity
              key={item}
              onPress={() =>
                setSelectedCategory(item)
              }
              style={[
                styles.categoryBtn,
                selectedCategory === item &&
                  styles.activeCategory,
              ]}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === item &&
                    styles.activeText,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Topics */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Technical Topics
        </Text>

        {filteredTopics.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.topicCard}
            onPress={() =>
              toggleCompleted(item.id)
            }
          >
            <Text style={styles.topicTitle}>
              {completedTopics.includes(
                item.id
              )
                ? '✅ '
                : '📘 '}
              {item.title}
            </Text>

            <Text
              style={styles.topicCategory}
            >
              {item.category}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Interview Tips */}
      <View style={styles.tipCard}>
        <Text style={styles.tipTitle}>
          💡 Technical Interview Tips
        </Text>

        <Text style={styles.tipText}>
          • Explain concepts clearly.
        </Text>

        <Text style={styles.tipText}>
          • Practice coding regularly.
        </Text>

        <Text style={styles.tipText}>
          • Revise projects before interviews.
        </Text>

        <Text style={styles.tipText}>
          • Focus on problem solving.
        </Text>

        <Text style={styles.tipText}>
          • Learn core CS fundamentals.
        </Text>
      </View>
    </ScrollView>
  );
};

export default TechnicalScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  header: {
    padding: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#111827',
  },

  subtitle: {
    color: '#6B7280',
    marginTop: 6,
  },

  section: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },

  searchInput: {
    backgroundColor: '#FFFFFF',
    height: 55,
    borderRadius: 12,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  progressCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
  },

  progressTitle: {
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

  challengeCard: {
    backgroundColor: '#4F46E5',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
  },

  challengeTitle: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 10,
  },

  challengeText: {
    color: '#FFFFFF',
    fontSize: 16,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#111827',
  },

  categoryBtn: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 10,
  },

  activeCategory: {
    backgroundColor: '#4F46E5',
  },

  categoryText: {
    color: '#111827',
    fontWeight: '600',
  },

  activeText: {
    color: '#FFFFFF',
  },

  topicCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },

  topicTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },

  topicCategory: {
    marginTop: 5,
    color: '#6B7280',
  },

  tipCard: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    padding: 20,
    borderRadius: 15,
    marginBottom: 30,
  },

  tipTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  tipText: {
    marginBottom: 8,
    color: '#374151',
  },
});