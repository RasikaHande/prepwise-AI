import React from 'react'
import { Text } from 'react-native'
import HomeScreen from '../TabScreen/HomeScreen';
import PlannerScreen from '../TabScreen/PlannerScreen';
import PlacementScreen from '../TabScreen/PlacementScreen';
import AIAssistantScreen from '../TabScreen/AIAssistantScreen';
import ProfileScreen from '../TabScreen/ProfileScreen';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

const TabNavigation = () => {
  return (
    <Tab.Navigator 
         screenOptions={({route})=>({
          headerShown:false ,

          tabBarActiveTintColor:'#4F46E5',
          tabBarInactiveTintColor:'#9CA3AF',

          tabBarStyle:
          {
            height:65,
            paddingBottom:80,
            paddingTop:8,
          },

          tabBarIcon: ({color, size, focused})=>
          {
             let iconName;

             if(route.name === 'Home')
             {
              iconName = focused ?'home' :'home-outline'
             }

             else if(route.name === 'Planner')
             {
              iconName = focused ?'calendar' :'calendar-outline'
             }

             else if (route.name === 'Placement')
             {
              iconName = focused ?'briefcase' :'briefcase-outline'
             }

             else if(route.name === 'AIAssistant')
             {
              iconName = focused ?'sparkles' :'sparkles-outline'
             }

             else if(route.name === 'Profile')
             {
              iconName = focused ?'person' :'person-outline'
             }

             return(
              <Ionicons name={iconName} size={size} color={color}/>
             );
          },

         })}>

      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Planner" component={PlannerScreen} />
      <Tab.Screen name="Placement" component={PlacementScreen} />
      <Tab.Screen name="AIAssistant" component={AIAssistantScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default TabNavigation