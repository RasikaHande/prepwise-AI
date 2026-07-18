import React, { useMemo, useState } from 'react'
import { ScrollView, Text, TouchableOpacity, View, StyleSheet } from 'react-native'

const HomeScreen = ({ navigation }) => {

  //header
  const currentHour = new Date().getHours();
  const greeting =
    currentHour < 12
      ? 'Good Morning'
      : currentHour < 18
        ? 'Good Afternoon' : 'Good Evening';

  const currentDate = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });


  //Stats
  const [streak] = useState(7);
  const [studyHours] = useState(25);
  const [tasksCompleted] = useState(14);


  //Progess Bar
  const [totalTasks] = useState(20);
  const progress = totalTasks > 0
    ? (tasksCompleted / totalTasks) * 100
    : 0;


  //Schedule
  const todaySchedule = [
    {
      id: '1',
      time: '09:00 AM',
      task: 'React Revision',
    },
    {
      id: '2',
      time: '11:00 AM',
      task: 'Aptitude Practice',
    },
    {
      id: '3',
      time: '03:00 PM',
      task: 'JavaScript MCQs',
    },
  ];


  //Quote Section
  const quotes = [
    'Success is consistency.',
    'Stay focused on your goals.',
    'Small progress is still progress.',
    'Practice makes progress.',
    'Every expert was once a beginner.',
  ];

  const quoteOfTheDay = useMemo(() => {
    return quotes[new Date().getDate() % quotes.length];
  }, []);




  return (
    <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        {/* greet */}
        <Text style={styles.greeting}>
          👋 {greeting}, Buddy
        </Text>

        {/* date */}
        <Text style={styles.date}>
          {currentDate}
        </Text>
      </View>


      {/*Stats*/}
      <View style={styles.statsContainer}>
        <View style={styles.card}>
          <Text style={styles.cardNumber}>
            🔥{streak}
          </Text>
          <Text style={styles.cardText}>
            Day Streak
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardNumber}>
            📚 {studyHours}
          </Text>
          <Text style={styles.cardText}>
            Study Hours
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardNumber}>
            🎯 {tasksCompleted}
          </Text>
          <Text style={styles.cardText}>
            Tasks Done
          </Text>
        </View>
      </View>


      {/*Progress bar */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Today's Goal
        </Text>

        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress}%`}]} />
        </View>

        <Text style={styles.progressText}>
          {Math.round(progress)} % Completed
        </Text>

        <Text style={styles.progressText}>
          {tasksCompleted}/{totalTasks} Tasks Completed
        </Text>
      </View>


      {/* Quick Action */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Quick Actions
        </Text>

        <View style={styles.actionContainer}>
          {/* planner btn */}
          <TouchableOpacity onPress={() => navigation.navigate('Planner')} style={styles.actionBtn}>
            <Text style={styles.actionText}>
              📅 Planner
            </Text>
          </TouchableOpacity>


          {/* placement btn */}
          <TouchableOpacity onPress={() => navigation.navigate('Placement')} style={styles.actionBtn}>
            <Text style={styles.actionText}>
              💼 Placement
            </Text>
          </TouchableOpacity>


          {/* AI assistant btn */}
          <TouchableOpacity onPress={() => navigation.navigate('AIAssistant')} style={styles.actionBtn}>
            <Text style={styles.actionText}>
              🤖 AI Assistant
            </Text>
          </TouchableOpacity>


          {/* profile btn */}
          <TouchableOpacity onPress={() => navigation.navigate('Profile')} style={styles.actionBtn}>
            <Text style={styles.actionText}>
              👤 Profile
            </Text>
          </TouchableOpacity>

        </View>
      </View>


      {/* Schedule */}
      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          Today's Schedule
        </Text>

        {todaySchedule.map((item) => (

          <View key={item.id} style={styles.scheduleCard}>
            <Text style={styles.scheduleTime}>
              {item.time}
            </Text>

            <Text style={styles.scheduleTask}>
              {item.task}
            </Text>
          </View>
        ))}
      </View>


      {/* Quote */}
      <View style={styles.quoteCard}>
        <Text style={styles.quoteTitle}>
          💡 Quote of the Day
        </Text>

        <Text style={styles.quoteText}>
          "{quoteOfTheDay}"
        </Text>
      </View>
    </ScrollView>
  )
}

export default HomeScreen;




const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },


  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },

  greeting: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#111827',
  },

  date: {
    marginTop: 5,
    color: '#6B7280',
    fontSize: 15,
  },





  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 15,
    marginTop: 15,
  },

  card: {
    backgroundColor: '#FFFFFF',
    width: '31%',
    paddingVertical: 20,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 3,
  },

  cardNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4F46E5',
  },

  cardText: {
    fontSize: 12,
    marginTop: 5,
    color: '#6B7280',
    textAlign: 'center',
  },




  section: {
    marginTop: 25,
    paddingHorizontal: 20,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 15,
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
    fontWeight: '600',
    color: '#4F46E5',
  },




  actionContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  actionBtn: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    paddingVertical: 18,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 12,
    elevation: 2,
  },

  actionText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },





  scheduleCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 15,
    marginBottom: 10,
    elevation: 2,
  },

  scheduleTime: {
    fontWeight: 'bold',
    color: '#4F46E5',
    marginBottom: 5,
  },

  scheduleTask: {
    color: '#374151',
  },




  quoteCard: {
    backgroundColor: '#4F46E5',
    margin: 20,
    borderRadius: 18,
    padding: 20,
  },

  quoteTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  quoteText: {
    color: '#FFFFFF',
    fontSize: 16,
    lineHeight: 24,
  },
});