import { Tabs } from 'expo-router';
import React from 'react';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        tabBarStyle: { display: 'none' },
        headerStyle: {
          backgroundColor: '#0f172a',
          height: 92,
        },
        headerTitleStyle: {
          fontSize: 24,
          fontWeight: '700',
          color: '#e2e8f0',
        },
        headerTintColor: '#e2e8f0',
        headerTitleAlign: 'center',
        headerShadowVisible: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'I Am Rich',
        }}
      />
    </Tabs>
  );
}
