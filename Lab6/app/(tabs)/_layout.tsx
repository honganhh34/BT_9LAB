import { Tabs } from 'expo-router';
import React from 'react';

import { IconSymbol } from '@/components/ui/icon-symbol';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        tabBarStyle: { display: 'none' },

        headerStyle: {
          backgroundColor: '#0B1224',
          height: 88,
        },
        headerTitleStyle: {
          fontSize: 24,
          fontWeight: '800',
          letterSpacing: 0.4,
          color: '#E2E8F0',
        },
        headerTitleAlign: 'center',
        headerTintColor: '#38BDF8',
        headerShadowVisible: false,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Quiz',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        // name="explore"
        // options={{
        //   title: 'Explore',
        //   tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
        // }}
      />
    </Tabs>
  );
}
