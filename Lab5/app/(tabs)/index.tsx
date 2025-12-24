import { Audio, AVPlaybackStatusSuccess } from 'expo-av';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef } from 'react';
import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

type Note = {
  id: number;
  label: string;
  color: string;
  accent: string;
  description: string;
};

const sounds: Record<number, any> = {
  1: require('../../assets/note1.wav'),
  2: require('../../assets/note2.wav'),
  3: require('../../assets/note3.wav'),
  4: require('../../assets/note4.wav'),
  5: require('../../assets/note5.wav'),
  6: require('../../assets/note6.wav'),
  7: require('../../assets/note7.wav'),
};

const notes: Note[] = [
  { id: 1, label: 'C', color: '#ff6b6b', accent: '#ff9f9f', description: 'Warm and bright' },
  { id: 2, label: 'D', color: '#f7a35c', accent: '#ffd29a', description: 'Sunny and upbeat' },
  { id: 3, label: 'E', color: '#f6d365', accent: '#fff0a5', description: 'Light and clear' },
  { id: 4, label: 'F', color: '#81e6d9', accent: '#b2f5ea', description: 'Smooth and calm' },
  { id: 5, label: 'G', color: '#63b3ed', accent: '#b3dcff', description: 'Fresh and airy' },
  { id: 6, label: 'A', color: '#7f5af0', accent: '#b8a4ff', description: 'Bold and rich' },
  { id: 7, label: 'B', color: '#9f7aea', accent: '#d6c4ff', description: 'Bright and crisp' },
];

export default function App() {
  const activeSound = useRef<Audio.Sound | null>(null);

  const playSound = async (noteId: number) => {
    try {
      if (activeSound.current) {
        await activeSound.current.unloadAsync();
        activeSound.current = null;
      }

      const { sound } = await Audio.Sound.createAsync(sounds[noteId]);
      activeSound.current = sound;
      await sound.playAsync();

      sound.setOnPlaybackStatusUpdate((status) => {
        if (!status.isLoaded) return;

        if ((status as AVPlaybackStatusSuccess).didJustFinish) {
          sound.unloadAsync();
          if (activeSound.current === sound) {
            activeSound.current = null;
          }
        }
      });
    } catch (error) {
      console.warn('Unable to play note', error);
    }
  };

  useEffect(() => {
    return () => {
      activeSound.current?.unloadAsync();
    };
  }, []);

  return (
    <LinearGradient
      colors={['#0b1224', '#0f172a', '#0b1224']}
      style={styles.background}
    >
      <View style={styles.accentBlobOne} pointerEvents="none" />
      <View style={styles.accentBlobTwo} pointerEvents="none" />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={styles.title}>Pocket Xylophone</Text>
          <Text style={styles.subtitle}>
            Tap any bar to hear its note. Designed for clarity, contrast, and easy reach.
          </Text>
        </View>

        <View style={styles.keys}>
          {notes.map((note) => (
            <Pressable
              key={note.id}
              onPress={() => playSound(note.id)}
              accessibilityRole="button"
              accessibilityLabel={`Play note ${note.label}`}
              accessibilityHint={`Plays the ${note.label} note, ${note.description.toLowerCase()}.`}
              hitSlop={8}
              style={({ pressed }) => [
                styles.keyWrapper,
                pressed && styles.keyWrapperPressed,
              ]}
            >
              <LinearGradient
                colors={[note.accent, note.color]}
                start={[0, 0]}
                end={[1, 1]}
                style={styles.key}
              >
                <View>
                  <Text style={styles.keyLabel}>{note.label}</Text>
                  <Text style={styles.keyCaption}>{note.description}</Text>
                </View>
              </LinearGradient>
            </Pressable>
          ))}
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    position: 'relative',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  accentBlobOne: {
    position: 'absolute',
    top: -120,
    left: -80,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: '#7c3aed33',
  },
  accentBlobTwo: {
    position: 'absolute',
    bottom: -100,
    right: -60,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#22d3ee22',
  },
  header: {
    paddingTop: 8,
    paddingBottom: 20,
    gap: 6,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#e2e8f0',
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 16,
    color: '#94a3b8',
    lineHeight: 22,
  },
  keys: {
    flex: 1,
    gap: 12,
    justifyContent: 'center',
  },
  keyWrapper: {
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 14,
    elevation: 8,
  },
  keyWrapperPressed: {
    transform: [{ translateY: 2 }],
    opacity: 0.92,
  },
  key: {
    paddingVertical: 18,
    paddingHorizontal: 20,
    justifyContent: 'center',
    borderRadius: 18,
  },
  keyLabel: {
    color: '#0b1224',
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: 1,
  },
  keyCaption: {
    color: '#0b1224',
    fontSize: 14,
    marginTop: 2,
    opacity: 0.8,
  },
});
