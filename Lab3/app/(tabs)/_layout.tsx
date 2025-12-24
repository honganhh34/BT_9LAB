import { Tabs } from 'expo-router';
import React from 'react';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        tabBarStyle: { display: 'none' },
        headerStyle: {
          backgroundColor: '#0a7ea4',
          height: 88,
        },
        headerTitleStyle: {
          fontSize: 24,
          fontWeight: '800',
          color: '#f8fafc',
          letterSpacing: 0.3,
        },
        headerTitleAlign: 'center',
        headerTintColor: '#f8fafc',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Dice Roller',
        }}
      />
    </Tabs>
  );
}
