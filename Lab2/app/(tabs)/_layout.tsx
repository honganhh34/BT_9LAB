import { Tabs } from 'expo-router';
import React from 'react';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        tabBarStyle: { display: 'none' },
        headerStyle: {
          backgroundColor: '#111827',
          height: 88,
        },
        headerTitleStyle: {
          fontSize: 22,
          fontWeight: '800',
          color: '#f8fafc',
          letterSpacing: 0.3,
        },
        headerTintColor: '#c7d2fe',
        headerShadowVisible: false,
        headerTitleAlign: 'center',
      }}
    >
      <Tabs.Screen
        name="micard"
        options={{
          title: 'Micard',
        }}
      />
    </Tabs>
  );
}
