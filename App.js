import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ToastProvider } from 'react-native-toast-notifications';
import HomeScreen from './src/screens/HomeScreen';
import CarDetailScreen from './src/screens/CarDetailScreen';
import { Platform } from 'react-native';

if (Platform.OS === 'web') {
  try {
    require('./assets/web.css');
  } catch (error) {

  }
}

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <ToastProvider>
      <NavigationContainer>
        <Stack.Navigator 
          initialRouteName="Home"
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="CarDetail" component={CarDetailScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </ToastProvider>
  );
}
