import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

const InterviewScreen = () => {
  const questions = [
    {
      id: '1',
      question: 'Tell me about yourself.',
    },
    {
      id: '2',
      question:
        'Why should we hire you?',
    },
    {
      id: '3',
      question:
        'Explain a challenging project you worked on.',
    },
    {
      id: '4',
      question:
        'What are your strengths and weaknesses?',
    },
    {
      id: '5',
      question:
        'Where do you see yourself in 5 years?',
    },
    {
      id: '6',
      question:
        'Why do you want to join our company?',
    },
    {
      id: '7',
      question:
        'How do you handle deadlines?',
    },
    {
      id: '8',
      question:
        'Describe a situation where you solved a problem.',
    },
  ];

  const [started, setStarted] =
    useState(false);

  const [currentIndex, setCurrentIndex] =
    useState(0);

  const [score, setScore] = useState(0);

  const progress =
    ((currentIndex + 1) /
      questions.length) *
    100;

  const handleNext = () => {
    if (
      currentIndex <
      questions.length - 1
    ) {
      setCurrentIndex(
        currentIndex + 1
      );
    }
  };

  const handleRestart = () => {
    setStarted(false);
    setCurrentIndex(0);
    setScore(0);
  };

  const handleSelfEvaluate = () => {
    setScore(score + 1);
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={
        false
      }
    >
      <Text style={styles.title}>
        🎤 Mock Interview
      </Text>

      <Text style={styles.subtitle}>
        Practice interview questions
        and improve confidence
      </Text>

      {!started ? (
        <View style={styles.startCard}>
          <Text style={styles.startText}>
            Ready for your mock
            interview?
          </Text>

          <TouchableOpacity
            style={styles.startBtn}
            onPress={() =>
              setStarted(true)
            }
          >
            <Text
              style={
                styles.startBtnText
              }
            >
              Start Interview
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          {/* Progress */}
          <View
            style={styles.progressCard}
          >
            <Text
              style={
                styles.progressTitle
              }
            >
              Progress
            </Text>

            <View
              style={
                styles.progressBar
              }
            >
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${progress}%`,
                  },
                ]}
              />
            </View>

            <Text
              style={
                styles.progressText
              }
            >
              Question{' '}
              {currentIndex + 1} of{' '}
              {questions.length}
            </Text>
          </View>

          {/* Question */}
          <View
            style={styles.questionCard}
          >
            <Text
              style={
                styles.questionLabel
              }
            >
              Interview Question
            </Text>

            <Text
              style={
                styles.questionText
              }
            >
              {
                questions[
                  currentIndex
                ].question
              }
            </Text>
          </View>

          {/* Self Evaluation */}
          <TouchableOpacity
            style={styles.scoreBtn}
            onPress={
              handleSelfEvaluate
            }
          >
            <Text
              style={
                styles.scoreBtnText
              }
            >
              ✅ I Answered Well
            </Text>
          </TouchableOpacity>

          <Text
            style={styles.scoreText}
          >
            Confidence Score:
            {' '}
            {score}
          </Text>

          {/* Next Button */}
          {currentIndex <
          questions.length - 1 ? (
            <TouchableOpacity
              style={styles.nextBtn}
              onPress={
                handleNext
              }
            >
              <Text
                style={
                  styles.nextBtnText
                }
              >
                Next Question
              </Text>
            </TouchableOpacity>
          ) : (
            <View
              style={
                styles.completeCard
              }
            >
              <Text
                style={
                  styles.completeText
                }
              >
                🎉 Interview
                Completed
              </Text>

              <Text
                style={
                  styles.finalScore
                }
              >
                Final Score:
                {' '}
                {score}
              </Text>

              <TouchableOpacity
                style={
                  styles.restartBtn
                }
                onPress={
                  handleRestart
                }
              >
                <Text
                  style={
                    styles.restartText
                  }
                >
                  Restart
                </Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Tips */}
          <View
            style={styles.tipCard}
          >
            <Text
              style={
                styles.tipTitle
              }
            >
              💡 Interview Tips
            </Text>

            <Text
              style={styles.tipText}
            >
              • Speak clearly and
              confidently.
            </Text>

            <Text
              style={styles.tipText}
            >
              • Use real project
              examples.
            </Text>

            <Text
              style={styles.tipText}
            >
              • Focus on your
              problem-solving
              approach.
            </Text>

            <Text
              style={styles.tipText}
            >
              • Maintain positive
              body language.
            </Text>
          </View>
        </>
      )}
    </ScrollView>
  );
};

export default InterviewScreen;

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

  subtitle: {
    color: '#6B7280',
    marginTop: 5,
    marginBottom: 25,
  },

  startCard: {
    backgroundColor: '#FFFFFF',
    padding: 25,
    borderRadius: 15,
    alignItems: 'center',
  },

  startText: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 20,
  },

  startBtn: {
    backgroundColor: '#4F46E5',
    paddingHorizontal: 30,
    paddingVertical: 14,
    borderRadius: 12,
  },

  startBtnText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  progressCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 15,
    marginBottom: 20,
  },

  progressTitle: {
    fontWeight: 'bold',
    marginBottom: 10,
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

  questionCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },

  questionLabel: {
    color: '#6B7280',
    marginBottom: 10,
  },

  questionText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },

  scoreBtn: {
    backgroundColor: '#10B981',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },

  scoreBtnText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  scoreText: {
    textAlign: 'center',
    marginTop: 15,
    fontWeight: 'bold',
    color: '#111827',
  },

  nextBtn: {
    backgroundColor: '#4F46E5',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },

  nextBtnText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  completeCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    marginTop: 20,
    alignItems: 'center',
  },

  completeText: {
    fontSize: 22,
    fontWeight: 'bold',
  },

  finalScore: {
    marginTop: 10,
    fontSize: 18,
    color: '#4F46E5',
    fontWeight: 'bold',
  },

  restartBtn: {
    marginTop: 20,
    backgroundColor: '#4F46E5',
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 12,
  },

  restartText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  tipCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    marginTop: 25,
    marginBottom: 30,
  },

  tipTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  tipText: {
    marginBottom: 8,
    color: '#374151',
  },
});