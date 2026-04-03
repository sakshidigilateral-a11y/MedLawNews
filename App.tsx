import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar, View, Platform } from 'react-native';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View
        style={{
          flex: 1,
          paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
        }}
      >
        <StatusBar
          backgroundColor="#ffffff"
          barStyle="dark-content"
        />

        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </View>
    </GestureHandlerRootView>
  );
}