import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
} from 'react-native';

const AIAssistantScreen = () => {
  const [message, setMessage] = useState('');

  const [chat, setChat] = useState([
    {
      id: '1',
      sender: 'ai',
      text: '👋 Hi! I am PrepWise AI. Ask me anything about coding, interviews, aptitude or career guidance.',
    },
  ]);

  const generateResponse = (userMessage) => {
    const msg = userMessage.toLowerCase();

    if (msg.includes('react')) {
      return 'React is a JavaScript library used for building user interfaces using reusable components.';
    }

    if (msg.includes('javascript')) {
      return 'JavaScript is a programming language used to create interactive web applications.';
    }

    if (msg.includes('interview')) {
      return 'Interview Tip: Always explain your thought process before giving the final answer.';
    }

    if (msg.includes('resume')) {
      return 'Keep your resume concise, ATS-friendly, and highlight projects with measurable impact.';
    }

    if (msg.includes('aptitude')) {
      return 'Practice percentages, profit-loss, time & work, and logical reasoning regularly.';
    }

    return 'That is an interesting question. Keep learning and practicing consistently 🚀';
  };

  const sendMessage = () => {
    if (!message.trim()) return;

    const userMsg = {
      id: Date.now().toString(),
      sender: 'user',
      text: message,
    };

    const aiMsg = {
      id: (Date.now() + 1).toString(),
      sender: 'ai',
      text: generateResponse(message),
    };

    setChat((prev) => [...prev, userMsg, aiMsg]);

    setMessage('');
  };

  const suggestions = [
    'React Interview Questions',
    'Resume Tips',
    'JavaScript Basics',
    'HR Interview Tips',
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.title}>
        🤖 PrepWise AI Assistant
      </Text>

      <Text style={styles.subtitle}>
        Ask coding, interview and career questions
      </Text>

      {/* Suggestions */}
      <View style={styles.suggestionContainer}>
        {suggestions.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.suggestionBtn}
            onPress={() => setMessage(item)}
          >
            <Text style={styles.suggestionText}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Chat */}
      <FlatList
        data={chat}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingVertical: 15,
        }}
        renderItem={({ item }) => (
          <View
            style={[
              styles.messageContainer,
              item.sender === 'user'
                ? styles.userMessage
                : styles.aiMessage,
            ]}
          >
            <Text
              style={[
                styles.messageText,
                item.sender === 'user' && {
                  color: '#FFFFFF',
                },
              ]}
            >
              {item.text}
            </Text>
          </View>
        )}
      />

      {/* Input */}
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Ask something..."
          value={message}
          onChangeText={setMessage}
          style={styles.input}
        />

        <TouchableOpacity
          style={styles.sendBtn}
          onPress={sendMessage}
        >
          <Text style={styles.sendText}>
            Send
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AIAssistantScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingTop: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#111827',
    paddingHorizontal: 20,
  },

  subtitle: {
    color: '#6B7280',
    marginTop: 5,
    marginBottom: 15,
    paddingHorizontal: 20,
  },

  suggestionContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    marginBottom: 10,
  },

  suggestionBtn: {
    backgroundColor: '#EDE9FE',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },

  suggestionText: {
    color: '#4F46E5',
    fontWeight: '600',
  },

  messageContainer: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 15,
    marginHorizontal: 15,
    marginBottom: 10,
  },

  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#4F46E5',
  },

  aiMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
  },

  messageText: {
    color: '#111827',
    lineHeight: 22,
  },

  inputContainer: {
    flexDirection: 'row',
    padding: 15,
    borderTopWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },

  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    paddingHorizontal: 15,
    marginRight: 10,
  },

  sendBtn: {
    backgroundColor: '#4F46E5',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    borderRadius: 12,
  },

  sendText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});