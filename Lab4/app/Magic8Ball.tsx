import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import Svg, { Circle, Ellipse, Polygon, Text as SvgText, G, Defs, RadialGradient, Stop } from 'react-native-svg';

import { useColorScheme } from '@/hooks/useColorScheme';

const ANSWERS = [
  'It is certain',
  'You can count on it',
  'Yes',
  'Very likely',
  'Ask again soon',
  'Cannot predict right now',
  'Do not rely on it',
  'My answer is no',
];

const palette = {
  light: {
    background: '#ecf2ff',
    surface: '#ffffff',
    surfaceBorder: '#dbe4ff',
    text: '#0f172a',
    subtle: '#475569',
    accent: '#2563eb',
    accentPressed: '#1d4ed8',
    accentMuted: '#94a3b8',
    inputBg: '#f8fafc',
    inputBorder: '#cbd5e1',
    answerBg: '#ecfeff',
    answerText: '#0f172a',
    answerAccent: '#0ea5e9',
    triangleFill: '#2563eb',
    triangleStroke: '#1d4ed8',
  },
  dark: {
    background: '#0b1224',
    surface: '#111827',
    surfaceBorder: '#1f2937',
    text: '#e5e7eb',
    subtle: '#9ca3af',
    accent: '#38bdf8',
    accentPressed: '#0ea5e9',
    accentMuted: '#334155',
    inputBg: '#0f172a',
    inputBorder: '#1f2937',
    answerBg: '#0b3646',
    answerText: '#e0f2fe',
    answerAccent: '#67e8f9',
    triangleFill: '#38bdf8',
    triangleStroke: '#0ea5e9',
  },
} as const;

export default function Magic8Ball() {
  const colorScheme = useColorScheme();
  const theme = palette[colorScheme ?? 'light'];
  const styles = useMemo(() => createStyles(theme), [theme]);

  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const hasQuestion = question.trim().length > 0;

  const askBall = () => {
    const cleanedQuestion = question.trim();
    if (!cleanedQuestion) {
      setAnswer('');
      return;
    }
    const idx = Math.floor(Math.random() * ANSWERS.length);
    setAnswer(ANSWERS[idx]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Magic 8 Ball 🎱</Text>
        <Text style={styles.subtitle}>Ask a yes/no question and let the ball guide you.</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Your question</Text>
        <TextInput
          style={styles.input}
          placeholder="Type a yes/no question..."
          placeholderTextColor={theme.subtle}
          value={question}
          onChangeText={setQuestion}
          returnKeyType="done"
          accessibilityLabel="Question input"
          accessibilityHint="Enter a yes or no question for the Magic 8 Ball"
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Ask the Magic 8 Ball"
          accessibilityState={{ disabled: !hasQuestion }}
          disabled={!hasQuestion}
          style={({ pressed }) => [
            styles.button,
            pressed && hasQuestion && styles.buttonPressed,
            !hasQuestion && styles.buttonDisabled,
          ]}
          onPress={askBall}>
          <Text style={styles.buttonText}>{hasQuestion ? 'Reveal my answer' : 'Ask the ball'}</Text>
        </Pressable>
        <Text style={styles.helper}>Try asking: “Will I finish my project on time?”</Text>
      </View>

      <View style={styles.ballSection}>
        <View style={styles.ballContainer}>
        <Svg width={260} height={260} viewBox="0 0 260 260">
          {/* Outer black ball */}
          <Defs>
            <RadialGradient id="grad" cx="50%" cy="50%" r="50%">
              <Stop offset="0%" stopColor="#444" stopOpacity="1" />
              <Stop offset="100%" stopColor="#111" stopOpacity="1" />
            </RadialGradient>
          </Defs>
          <Circle cx="130" cy="130" r="120" fill="url(#grad)" />
          {/* Shadow */}
          <Ellipse cx="130" cy="230" rx="80" ry="18" fill="#eee" opacity="0.5" />
          {/* Blue triangle */}
          <G>
            <Polygon
              points="130,80 90,170 170,170"
              fill={theme.triangleFill}
              stroke={theme.triangleStroke}
              strokeWidth="3"
              opacity="0.95"
            />
            {/* Answer text in triangle */}
            {answer !== '' && (
              <SvgText
                x="130"
                y="145"
                fontSize="18"
                fill="#fff"
                fontWeight="bold"
                textAnchor="middle"
                alignmentBaseline="middle"
                fontFamily="Arial"
              >
                {answer.length > 18 ? answer.slice(0, 18) + '...' : answer}
              </SvgText>
            )}
          </G>
        </Svg>
      </View>
        {answer === '' ? (
          <Text style={styles.answerHint}>Waiting for your question...</Text>
        ) : (
          <View style={styles.answerBox} accessibilityLiveRegion="polite">
            <Text style={styles.answerLabel}>The ball says:</Text>
            <Text style={styles.answerText}>{answer}</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const createStyles = (theme: (typeof palette)['light']) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
      paddingHorizontal: 24,
      paddingTop: 32,
      paddingBottom: 40,
      alignItems: 'center',
    },
    header: {
      alignItems: 'center',
      gap: 8,
      marginBottom: 12,
    },
    title: {
      fontSize: 34,
      fontWeight: '800',
      color: theme.text,
      textAlign: 'center',
    },
    subtitle: {
      fontSize: 16,
      color: theme.subtle,
      textAlign: 'center',
      maxWidth: 320,
    },
    card: {
      width: '100%',
      maxWidth: 520,
      backgroundColor: theme.surface,
      borderRadius: 20,
      padding: 20,
      borderWidth: 1,
      borderColor: theme.surfaceBorder,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.1,
      shadowRadius: 12,
      elevation: 6,
      gap: 12,
    },
    label: {
      fontSize: 14,
      letterSpacing: 0.6,
      textTransform: 'uppercase',
      color: theme.subtle,
      fontWeight: '700',
    },
    input: {
      width: '100%',
      borderWidth: 1,
      borderColor: theme.inputBorder,
      borderRadius: 14,
      padding: 16,
      fontSize: 18,
      backgroundColor: theme.inputBg,
      color: theme.text,
    },
    button: {
      backgroundColor: theme.accent,
      borderRadius: 16,
      paddingVertical: 14,
      paddingHorizontal: 18,
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.2,
      shadowRadius: 6,
      elevation: 3,
    },
    buttonPressed: {
      backgroundColor: theme.accentPressed,
    },
    buttonDisabled: {
      backgroundColor: theme.accentMuted,
      shadowOpacity: 0.05,
    },
    buttonText: {
      color: '#fff',
      fontSize: 18,
      fontWeight: '700',
    },
    helper: {
      fontSize: 14,
      color: theme.subtle,
      textAlign: 'center',
      marginTop: 4,
    },
    ballSection: {
      marginTop: 24,
      alignItems: 'center',
      gap: 12,
    },
    ballContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#0b0b0b',
      padding: 16,
      borderRadius: 140,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.35,
      shadowRadius: 18,
      elevation: 8,
    },
    answerBox: {
      marginTop: 4,
      backgroundColor: theme.answerBg,
      borderRadius: 16,
      paddingVertical: 14,
      paddingHorizontal: 18,
      borderWidth: 1,
      borderColor: theme.answerAccent,
      minWidth: 200,
      alignItems: 'center',
      gap: 4,
    },
    answerLabel: {
      color: theme.subtle,
      fontSize: 13,
      letterSpacing: 0.4,
      textTransform: 'uppercase',
      fontWeight: '700',
    },
    answerText: {
      fontSize: 22,
      color: theme.answerText,
      textAlign: 'center',
      fontWeight: '800',
    },
    answerHint: {
      fontSize: 16,
      color: theme.subtle,
      textAlign: 'center',
      marginTop: 4,
    },
  });
