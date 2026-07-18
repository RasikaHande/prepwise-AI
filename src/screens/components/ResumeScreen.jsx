import React, { useMemo, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput,
} from 'react-native';

const ResumeScreen = () => {
  const [search, setSearch] = useState('');
  const [completedSections, setCompletedSections] =
    useState([]);

  const resumeSections = [
    'Personal Information',
    'Career Objective',
    'Education',
    'Skills',
    'Projects',
    'Internships',
    'Certifications',
    'Achievements',
  ];

  const tips = [
    'Keep your resume to 1 page.',
    'Use action verbs like Developed, Built, Designed.',
    'Highlight relevant projects.',
    'Customize resume for every job.',
    'Keep formatting clean and professional.',
    'Use measurable achievements whenever possible.',
    'Add GitHub and LinkedIn profiles.',
    'Proofread before submitting.',
  ];

  const filteredTips = tips.filter((tip) =>
    tip.toLowerCase().includes(search.toLowerCase())
  );

  const toggleSection = (section) => {
    if (completedSections.includes(section)) {
      setCompletedSections(
        completedSections.filter(
          (item) => item !== section
        )
      );
    } else {
      setCompletedSections([
        ...completedSections,
        section,
      ]);
    }
  };

  const resumeScore = Math.round(
    (completedSections.length /
      resumeSections.length) *
      100
  );

  const dailyTips = [
    'Keep your resume ATS friendly.',
    'Use bullet points instead of paragraphs.',
    'Show projects with measurable impact.',
    'Keep contact details updated.',
    'Focus on achievements rather than responsibilities.',
  ];

  const tipOfTheDay = useMemo(() => {
    return dailyTips[
      new Date().getDate() % dailyTips.length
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
          📄 Resume Builder Guide
        </Text>

        <Text style={styles.subtitle}>
          Build a recruiter-friendly resume
        </Text>
      </View>

      {/* Search */}
      <View style={styles.section}>
        <TextInput
          placeholder="Search Resume Tips..."
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>

      {/* Resume Score */}
      <View style={styles.scoreCard}>
        <Text style={styles.scoreTitle}>
          Resume Completion Score
        </Text>

        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${resumeScore}%`,
              },
            ]}
          />
        </View>

        <Text style={styles.scoreText}>
          {resumeScore}% Complete
        </Text>
      </View>

      {/* Tip of the Day */}
      <View style={styles.tipOfDayCard}>
        <Text style={styles.tipDayTitle}>
          💡 Resume Tip of the Day
        </Text>

        <Text style={styles.tipDayText}>
          {tipOfTheDay}
        </Text>
      </View>

      {/* Resume Checklist */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Resume Checklist
        </Text>

        {resumeSections.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.checklistCard}
            onPress={() =>
              toggleSection(item)
            }
          >
            <Text style={styles.checklistText}>
              {completedSections.includes(item)
                ? '✅'
                : '⬜'}{' '}
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Resume Tips */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Resume Tips
        </Text>

        {filteredTips.length > 0 ? (
          filteredTips.map((tip, index) => (
            <View
              key={index}
              style={styles.tipCard}
            >
              <Text style={styles.tipText}>
                📌 {tip}
              </Text>
            </View>
          ))
        ) : (
          <Text style={styles.noResult}>
            No Tips Found
          </Text>
        )}
      </View>

      {/* Recruiter Advice */}
      <View style={styles.recruiterCard}>
        <Text style={styles.recruiterTitle}>
          🎯 What Recruiters Look For
        </Text>

        <Text style={styles.recruiterText}>
          • Relevant skills
        </Text>

        <Text style={styles.recruiterText}>
          • Strong projects
        </Text>

        <Text style={styles.recruiterText}>
          • Clean formatting
        </Text>

        <Text style={styles.recruiterText}>
          • Internship experience
        </Text>

        <Text style={styles.recruiterText}>
          • Measurable achievements
        </Text>
      </View>
    </ScrollView>
  );
};

export default ResumeScreen;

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

  scoreCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
  },

  scoreTitle: {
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

  scoreText: {
    marginTop: 10,
    color: '#4F46E5',
    fontWeight: '600',
  },

  tipOfDayCard: {
    backgroundColor: '#4F46E5',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
  },

  tipDayTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  tipDayText: {
    color: '#FFFFFF',
    fontSize: 16,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 15,
  },

  checklistCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },

  checklistText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#111827',
  },

  tipCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },

  tipText: {
    color: '#374151',
  },

  recruiterCard: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    padding: 20,
    borderRadius: 15,
    marginBottom: 30,
  },

  recruiterTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  recruiterText: {
    marginBottom: 8,
    color: '#374151',
  },

  noResult: {
    textAlign: 'center',
    color: '#6B7280',
  },
});