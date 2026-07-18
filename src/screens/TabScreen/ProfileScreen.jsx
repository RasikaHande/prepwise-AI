import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity,} from 'react-native';

const ProfileScreen = () => {
  const [user] = useState({
    name: 'Rasika Hande',
    role: 'Frontend Developer',
    location: 'Nagpur, Maharashtra',
  });

  const [stats] = useState([
    { id: '1', icon: '🔥', value: 7, label: 'Day Streak' },
    { id: '2', icon: '📚', value: 25, label: 'Study Hours' },
    { id: '3', icon: '🎯', value: 14, label: 'Tasks Done' },
    { id: '4', icon: '💼', value: 5, label: 'Mock Interviews' },
  ]);

  const [skills] = useState([
    'HTML',
    'CSS',
    'JavaScript',
    'React',
    'React Native',
    'Node.js',
    'MongoDB',
  ]);

  const [achievements] = useState([
    '🏆 7 Day Study Streak',
    '🏆 Completed 20 Study Tasks',
    '🏆 Placement Ready Badge',
    '🏆 React Native Learner',
  ]);

  const [goals] = useState([
    'Complete React Native Project',
    'Practice Aptitude Daily',
    'Prepare for Placement Interviews',
  ]);

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Profile Card */}
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>👤</Text>
        </View>

        <Text style={styles.name}>
          {user.name}
        </Text>

        <Text style={styles.role}>
          {user.role}
        </Text>

        <Text style={styles.location}>
          📍 {user.location}
        </Text>

        <TouchableOpacity style={styles.editBtn}>
          <Text style={styles.editBtnText}>
            Edit Profile
          </Text>
        </TouchableOpacity>
      </View>


      {/* Statistics */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Statistics
        </Text>

        <View style={styles.statsContainer}>
          {stats.map((item) => (
            <View
              key={item.id}
              style={styles.statCard}
            >
              <Text style={styles.statValue}>
                {item.icon} {item.value}
              </Text>

              <Text style={styles.statLabel}>
                {item.label}
              </Text>
            </View>
          ))}
        </View>
      </View>


      {/* Skills */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Skills
        </Text>

        <View style={styles.skillContainer}>
          {skills.map((skill, index) => (
            <View
              key={index}
              style={styles.skillChip}
            >
              <Text style={styles.skillText}>
                {skill}
              </Text>
            </View>
          ))}
        </View>
      </View>


      {/* Achievements */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Achievements
        </Text>

        {achievements.map(
          (achievement, index) => (
            <View
              key={index}
              style={styles.achievementCard}
            >
              <Text
                style={styles.achievementText}
              >
                {achievement}
              </Text>
            </View>
          )
        )}
      </View>


      {/* Goals */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Learning Goals
        </Text>

        {goals.map((goal, index) => (
          <View
            key={index}
            style={styles.goalCard}
          >
            <Text style={styles.goalText}>
              🎯 {goal}
            </Text>
          </View>
        ))}
      </View>


      {/* Logout */}
      <TouchableOpacity style={styles.logoutBtn}>
        <Text style={styles.logoutText}>
          Logout
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default ProfileScreen;




const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  profileCard: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
    elevation: 3,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    fontSize: 42,
  },

  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 15,
  },

  role: {
    fontSize: 16,
    color: '#4F46E5',
    marginTop: 5,
  },

  location: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 5,
  },

  editBtn: {
    backgroundColor: '#4F46E5',
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 15,
  },

  editBtnText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  section: {
    marginHorizontal: 20,
    marginBottom: 25,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 15,
  },

  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  statCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 15,
    marginBottom: 12,
    elevation: 2,
    alignItems: 'center',
  },

  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4F46E5',
  },

  statLabel: {
    marginTop: 6,
    color: '#6B7280',
    textAlign: 'center',
  },

  skillContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  skillChip: {
    backgroundColor: '#E0E7FF',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 10,
  },

  skillText: {
    color: '#4F46E5',
    fontWeight: '600',
  },

  achievementCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 2,
  },

  achievementText: {
    color: '#111827',
    fontWeight: '500',
  },

  goalCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 2,
  },

  goalText: {
    color: '#111827',
    fontWeight: '500',
  },

  logoutBtn: {
    backgroundColor: '#EF4444',
    marginHorizontal: 20,
    marginBottom: 40,
    paddingVertical: 15,
    borderRadius: 15,
    alignItems: 'center',
  },

  logoutText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});