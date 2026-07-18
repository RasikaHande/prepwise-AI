import React, { useRef, useState } from 'react'
import { Dimensions, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'

const { width } = Dimensions.get('window');

const slides = [
  {
    id: '1',
    icon: '📚',
    title: 'Smart Study Planner',
    description: 'Plan your daily study schedule and stay organized.'
  },
  {
    id: '2',
    icon: '🤖',
    title: 'AI Study Assistant ',
    description: 'Get instant learning guidance and personalized study suggestions.'
  },
  {
    id: '3',
    icon: '💼',
    title: 'Placement Preparation',
    description: 'Practice aptitude, technical, HR questions and mock interviews.'
  },
];


const OnboardingScreen = ({ navigation }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);


  //   to move/next one by one on onbaording screen slides
  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current.scrollToIndex({
        index: currentIndex + 1,
      })
    }
    else {
      navigation.replace('LogInScreen')
    }
  };



  //   if user skip the onboarding screen then directly go to login screen
  const handleSkip = () => {
    navigation.replace('LogInScreen')
  };



  //   This helps us know which onboarding page the user is currently viewing.
  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index)
    }
  }).current;



  const viewConfig = useRef({
    viewAreaCoveragePercentThreshold: 50,
  }).current;




  return (
    <View style={styles.container}>
      {/* skip button */}
      {currentIndex !== slides.length - 1 && (
        <TouchableOpacity onPress={handleSkip} style={styles.skipBtn}>
          <Text style={styles.skipText}> Skip </Text>
        </TouchableOpacity>
      )}



      {/* Slides */}
      <FlatList
        ref={flatListRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewConfig}

        renderItem={({ item }) => (
          <View style={styles.slide}>
            <Text style={styles.icon}>
              {item.icon}
            </Text>

            <Text style={styles.title}>
              {item.title}
            </Text>

            <Text style={styles.description}>
              {item.description}
            </Text>
          </View>
        )}
      />


      {/* Pagination Dots */}
      <View style={styles.dotContainer}>
        {
          slides.map((_, index) => (
            <View
              key={index}
              style={
                [styles.dot, currentIndex === index && styles.activeDot]
              }
            />
          ))
        }
      </View>



      {/* Buttons */}
      <TouchableOpacity onPress={handleNext} style={styles.nextBtn}>
        <Text style={styles.nextBtnText}>
          {
            currentIndex === slides.length - 1
              ? 'Get Started'
              : 'Next'
          }
        </Text>
      </TouchableOpacity>
    </View>
  );
};
export default OnboardingScreen;




const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF'
  },

  // skip
  skipBtn: {
    position: 'absolute',
    top: 60,
    right: 20,
    zIndex: 10
  },

  skipText: {
    color: '#4F46E5',
    fontSize: 16,
    fontWeight: '600'
  },

  //slides
  slide: {
    width,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30
  },

  icon: {
    fontSize: 100,
    marginBottom: 30
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'center'
  },

  description: {
    fontSize: 16,
    textAlign: 'center',
    color: '#6B7280',
    marginTop: 15,
    lineHeight: 24
  },


  //dot
  dotContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 30
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#D1D5DB',
    marginHorizontal: 5
  },

  activeDot: {
    width: 25,
    backgroundColor: '#4F46E5'
  },

  //next button
  nextBtn: {
    backgroundColor: '#4F46E5',
    alignItems: 'center',
    marginHorizontal: 25,
    marginBottom: 50,
    paddingVertical: 15,
    borderRadius: 12
  },

  nextBtnText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold'
  }

})


