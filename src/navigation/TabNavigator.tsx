import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialIcons';

import AllScreen from '../screens/all/AllScreen';
import TipsScreen from '../screens/all/TipsScreen';
import CasesScreen from '../screens/all/CasesScreen';
import NewsScreen from '../screens/all/NewsScreen';
import ProfileScreen from '../screens/all/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarIcon: ({color, size}) => {
          let iconName;

          if (route.name === 'All') iconName = 'dashboard';
          if (route.name === 'Tips') iconName = 'lightbulb';
          if (route.name === 'Cases') iconName = 'menu-book';
          if (route.name === 'News') iconName = 'article';
          if (route.name === 'Profile') iconName = 'person';

          return <Icon name={iconName} size={size} color={color} />;
        },
      })}>
      <Tab.Screen name="All" component={AllScreen} />
      <Tab.Screen name="Tips" component={TipsScreen} />
      <Tab.Screen name="Cases" component={CasesScreen} />
      <Tab.Screen name="News" component={NewsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}