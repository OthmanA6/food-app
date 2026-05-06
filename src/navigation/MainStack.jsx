import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Tabs from '@/screens/main/Tabs';
import FoodDetailsScreen from '@/screens/food/FoodDetailsScreen';

const Stack = createNativeStackNavigator();

export default function MainStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={Tabs} />
      <Stack.Screen name="FoodDetails" component={FoodDetailsScreen} />
    </Stack.Navigator>
  );
}
