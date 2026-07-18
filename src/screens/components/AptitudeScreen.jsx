import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

const aptitudeQuestions = [
  {
    id: 1,
    question: 'What is 20% of 250?',
    options: ['25', '50', '75', '100'],
    answer: '50',
  },
  {
    id: 2,
    question: 'If a train travels 60 km in 1 hour, how far will it travel in 3 hours?',
    options: ['120 km', '150 km', '180 km', '200 km'],
    answer: '180 km',
  },
  {
    id: 3,
    question: 'Find the next number: 2, 4, 8, 16, ?',
    options: ['24', '30', '32', '36'],
    answer: '32',
  },
  {
    id: 4,
    question: 'A shopkeeper buys an item for ₹500 and sells it for ₹600. Profit?',
    options: ['₹50', '₹100', '₹150', '₹200'],
    answer: '₹100',
  },
  {
    id: 5,
    question: 'Which is the smallest prime number?',
    options: ['0', '1', '2', '3'],
    answer: '2',
  },
];

const AptitudeScreen = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [selectedOption, setSelectedOption] =
    useState(null);

  const [score, setScore] = useState(0);

  const [showResult, setShowResult] =
    useState(false);

  const question =
    aptitudeQuestions[currentQuestion];

  const progress =
    ((currentQuestion + 1) /
      aptitudeQuestions.length) *
    100;

  const handleNext = () => {
    if (!selectedOption) return;

    if (
      selectedOption === question.answer
    ) {
      setScore(score + 1);
    }

    if (
      currentQuestion <
      aptitudeQuestions.length - 1
    ) {
      setCurrentQuestion(
        currentQuestion + 1
      );
      setSelectedOption(null);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setScore(0);
    setShowResult(false);
  };

  if (showResult) {
    return (
      <View style={styles.resultContainer}>
        <Text style={styles.resultEmoji}>
          🎉
        </Text>

        <Text style={styles.resultTitle}>
          Quiz Completed
        </Text>

        <Text style={styles.scoreText}>
          Score: {score}/
          {aptitudeQuestions.length}
        </Text>

        <TouchableOpacity
          style={styles.restartBtn}
          onPress={restartQuiz}
        >
          <Text style={styles.restartText}>
            Restart Quiz
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.title}>
        🧠 Aptitude Practice
      </Text>

      <Text style={styles.questionCount}>
        Question {currentQuestion + 1} of{' '}
        {aptitudeQuestions.length}
      </Text>

      {/* Progress Bar */}
      <View style={styles.progressBar}>
        <View
          style={[
            styles.progressFill,
            { width: `${progress}%` },
          ]}
        />
      </View>

      {/* Question */}
      <View style={styles.questionCard}>
        <Text style={styles.question}>
          {question.question}
        </Text>
      </View>

      {/* Options */}
      {question.options.map(
        (option, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.optionBtn,
              selectedOption === option &&
                styles.selectedOption,
            ]}
            onPress={() =>
              setSelectedOption(option)
            }
          >
            <Text
              style={[
                styles.optionText,
                selectedOption === option && {
                  color: '#FFFFFF',
                },
              ]}
            >
              {option}
            </Text>
          </TouchableOpacity>
        )
      )}

      {/* Next Button */}
      <TouchableOpacity
        style={styles.nextBtn}
        onPress={handleNext}
      >
        <Text style={styles.nextText}>
          {currentQuestion ===
          aptitudeQuestions.length - 1
            ? 'Finish Quiz'
            : 'Next Question'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default AptitudeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
  },

  questionCount: {
    marginTop: 10,
    color: '#6B7280',
    fontSize: 15,
  },

  progressBar: {
    height: 12,
    backgroundColor: '#E5E7EB',
    borderRadius: 10,
    marginTop: 20,
  },

  progressFill: {
    height: 12,
    backgroundColor: '#4F46E5',
    borderRadius: 10,
  },

  questionCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    marginTop: 25,
    elevation: 2,
  },

  question: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },

  optionBtn: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginTop: 15,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  selectedOption: {
    backgroundColor: '#4F46E5',
  },

  optionText: {
    fontSize: 16,
    color: '#111827',
  },

  nextBtn: {
    backgroundColor: '#4F46E5',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 30,
  },

  nextText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  resultContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: 20,
  },

  resultEmoji: {
    fontSize: 70,
  },

  resultTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 15,
  },

  scoreText: {
    fontSize: 22,
    color: '#4F46E5',
    marginTop: 10,
    fontWeight: 'bold',
  },

  restartBtn: {
    backgroundColor: '#4F46E5',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 12,
    marginTop: 25,
  },

  restartText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});