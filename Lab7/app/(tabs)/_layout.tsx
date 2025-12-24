import { Tabs } from 'expo-router';
import React from 'react';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        tabBarStyle: { display: 'none' },
        // Header styling in English for clarity and consistency
        headerStyle: {
          backgroundColor: '#0f1629',
          height: 96,
        },
        headerTitleStyle: {
          fontSize: 20,
          fontWeight: '700',
          color: '#e7f0ff',
          letterSpacing: 0.4,
        },
        headerTintColor: '#9ad8ff',
        headerTitleAlign: 'center',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Boss Level Challenge 2 - Destiny',
        }}
      />
    </Tabs>
  );
}
