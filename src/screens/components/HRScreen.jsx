import React, { useMemo, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput,
} from 'react-native';

const HRScreen = () => {
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState(null);
  const [favorites, setFavorites] = useState([]);

  const questions = [
    {
      id: '1',
      question: 'Tell me about yourself.',
      answer:
        'Introduce yourself briefly including your education, skills, projects, and career goals.',
    },
    {
      id: '2',
      question: 'Why should we hire you?',
      answer:
        'Highlight your strengths, technical skills, learning ability, and enthusiasm to contribute.',
    },
    {
      id: '3',
      question: 'What are your strengths?',
      answer:
        'Mention strengths relevant to the role such as problem-solving, teamwork, adaptability, and communication.',
    },
    {
      id: '4',
      question: 'What are your weaknesses?',
      answer:
        'Discuss a genuine weakness and explain how you are actively improving it.',
    },
    {
      id: '5',
      question: 'Where do you see yourself in 5 years?',
      answer:
        'Talk about growing professionally, gaining expertise, and contributing to the organization.',
    },
    {
      id: '6',
      question: 'Why do you want to work with us?',
      answer:
        'Show that you researched the company and align your goals with its mission and growth opportunities.',
    },
  ];

  const filteredQuestions = questions.filter((item) =>
    item.question.toLowerCase().includes(search.toLowerCase())
  );

  const dailyQuestions = [
    'Tell me about yourself.',
    'What are your strengths?',
    'Why should we hire you?',
    'Describe a challenge you faced.',
    'Where do you see yourself in 5 years?',
  ];

  const dailyQuestion = useMemo(() => {
    return dailyQuestions[
      new Date().getDate() % dailyQuestions.length
    ];
  }, []);

  const completedQuestions = favorites.length;
  const totalQuestions = questions.length;

  const progress =
    totalQuestions > 0
      ? (completedQuestions / totalQuestions) * 100
      : 0;

  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(
        favorites.filter((item) => item !== id)
      );
    } else {
      setFavorites([...favorites, id]);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>
          🗣 HR Interview Preparation
        </Text>

        <Text style={styles.subtitle}>
          Practice commonly asked HR interview questions
        </Text>
      </View>

      {/* Search */}
      <View style={styles.section}>
        <TextInput
          placeholder="Search HR Questions..."
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>

      {/* Progress */}
      <View style={styles.progressCard}>
        <Text style={styles.progressTitle}>
          Practice Progress
        </Text>

        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              { width: `${progress}%` },
            ]}
          />
        </View>

        <Text style={styles.progressText}>
          {completedQuestions}/{totalQuestions} Questions Saved
        </Text>
      </View>

      {/* Daily Question */}
      <View style={styles.dailyCard}>
        <Text style={styles.dailyTitle}>
          🎯 Today's HR Question
        </Text>

        <Text style={styles.dailyText}>
          {dailyQuestion}
        </Text>
      </View>

      {/* Questions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          HR Interview Questions
        </Text>

        {filteredQuestions.map((item) => (
          <View
            key={item.id}
            style={styles.questionCard}
          >
            <TouchableOpacity
              onPress={() =>
                setExpandedId(
                  expandedId === item.id
                    ? null
                    : item.id
                )
              }
            >
              <Text style={styles.questionText}>
                {item.question}
              </Text>
            </TouchableOpacity>

            {expandedId === item.id && (
              <Text style={styles.answerText}>
                {item.answer}
              </Text>
            )}

            <TouchableOpacity
              onPress={() =>
                toggleFavorite(item.id)
              }
            >
              <Text style={styles.favoriteBtn}>
                {favorites.includes(item.id)
                  ? '⭐ Saved'
                  : '☆ Save'}
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      {/* Tips */}
      <View style={styles.tipCard}>
        <Text style={styles.tipTitle}>
          💡 HR Interview Tips
        </Text>

        <Text style={styles.tipText}>
          • Maintain eye contact
        </Text>

        <Text style={styles.tipText}>
          • Speak confidently
        </Text>

        <Text style={styles.tipText}>
          • Use real-life examples
        </Text>

        <Text style={styles.tipText}>
          • Research the company
        </Text>

        <Text style={styles.tipText}>
          • Prepare questions to ask the interviewer
        </Text>
      </View>
    </ScrollView>
  );
};

export default HRScreen;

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
    marginTop: 6,
    color: '#6B7280',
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
    padding: 15,
    borderRadius: 15,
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

  dailyCard: {
    backgroundColor: '#4F46E5',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
  },

  dailyTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  dailyText: {
    color: '#FFFFFF',
    fontSize: 16,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#111827',
  },

  questionCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 15,
    marginBottom: 12,
  },

  questionText: {
    fontWeight: '600',
    fontSize: 16,
    color: '#111827',
  },

  answerText: {
    marginTop: 10,
    color: '#4B5563',
    lineHeight: 22,
  },

  favoriteBtn: {
    marginTop: 12,
    color: '#4F46E5',
    fontWeight: '600',
  },

  tipCard: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    padding: 20,
    borderRadius: 15,
  },

  tipTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#111827',
  },

  tipText: {
    marginBottom: 8,
    color: '#374151',
  },
});