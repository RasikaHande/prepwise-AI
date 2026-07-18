import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import React from 'react'

import SplashScreen from '../StackScreen/SplashScreen';
import OnboardingScreen from '../StackScreen/OnboardingScreen';
import LogInScreen from '../StackScreen/LogInScreen'
import TabNavigation from '../Navigation/TabNavigation'

import AptitudeScreen from '../components/AptitudeScreen'
import TechnicalScreen from '../components/TechnicalScreen'
import HRScreen from '../components/HRScreen'
import InterviewScreen from '../components/InterviewScreen'
import ResumeScreen from '../components/ResumeScreen'
import CompanyPrepScreen from '../components/CompanyPrepScreen'



const Stack = createNativeStackNavigator();

const StackNavigation = () => {
  return (
   <NavigationContainer>
     <Stack.Navigator screenOptions={{headerShown:false}}>
         <Stack.Screen name='splashScreen' component={SplashScreen} />
         <Stack.Screen name='OnboardingScreen' component={OnboardingScreen} />
         <Stack.Screen name='LogInScreen' component={LogInScreen}/>
         <Stack.Screen name='Tabs' component={TabNavigation}/>

         <Stack.Screen name='AptitudeScreen' component={AptitudeScreen}/>
         <Stack.Screen name='TechnicalScreen' component={TechnicalScreen}/>
         <Stack.Screen name='HRScreen' component={HRScreen}/>
         <Stack.Screen name='InterviewScreen' component={InterviewScreen}/>
         <Stack.Screen name='ResumeScreen' component={ResumeScreen}/>
         <Stack.Screen name='CompanyPrepScreen' component={CompanyPrepScreen}/>


   

     </Stack.Navigator>
   </NavigationContainer>
  )
}

export default StackNavigation