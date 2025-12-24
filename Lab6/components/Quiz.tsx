import { MaterialIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';

interface Question {
  question: string;
  answer: boolean;
}

const questions: Question[] = [
  { question: 'Dolphins are mammals.', answer: true },
  { question: 'Penguins can fly in short bursts.', answer: false },
  { question: 'Elephants are the longest-living animals.', answer: false },
  { question: 'Sea turtles can live for more than 100 years.', answer: true },
  { question: 'An octopus eye is shaped like the letter W.', answer: false },
  { question: 'Lions usually live in social prides.', answer: true },
  { question: 'Giraffes are strong swimmers.', answer: false },
  { question: 'Sharks must keep moving to breathe.', answer: true },
  { question: 'Frogs can absorb water through their skin.', answer: true },
  { question: 'Giant pandas only eat bamboo.', answer: false },
];

const Quiz: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [showIcon, setShowIcon] = useState<null | boolean>(null);

  const handleAnswer = (userAnswer: boolean) => {
    if (showIcon !== null) return;

    const correct = questions[current].answer === userAnswer;
    setShowIcon(correct);
    if (correct) setScore((prev) => prev + 1);

    setTimeout(() => {
      setShowIcon(null);
      if (current + 1 < questions.length) {
        setCurrent((prev) => prev + 1);
      } else {
        setShowResult(true);
      }
    }, 750);
  };

  const restart = () => {
    setCurrent(0);
    setScore(0);
    setShowResult(false);
    setShowIcon(null);
  };

  const totalQuestions = questions.length;
  const progressRatio = showResult ? 1 : current / totalQuestions;
  const accuracy = Math.round((score / totalQuestions) * 100);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.backgroundHalo} />
      <View style={styles.backgroundHaloSecondary} />

      <View style={styles.container}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.kicker}>Animal Facts</Text>
            <Text style={styles.title}>True or False</Text>
            <Text style={styles.subtitle}>Quick, friendly, and screen-reader ready.</Text>
          </View>
          <View
            style={styles.scorePill}
            accessible
            accessibilityLabel={`Current score is ${score} out of ${totalQuestions}`}
          >
            <MaterialIcons name="emoji-events" size={22} color="#0F172A" />
            <Text style={styles.scoreValue}>{score}</Text>
          </View>
        </View>

        <View
          style={styles.progressWrap}
          accessible
          accessibilityLabel={`Question ${current + 1} of ${totalQuestions}`}
        >
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${Math.min(progressRatio * 100, 100)}%` }]} />
          </View>
          <Text style={styles.progressLabel}>
            Question {current + 1} of {totalQuestions}
          </Text>
        </View>

        <View style={styles.card}>
          {!showResult ? (
            <>
              <Text style={styles.question}>{questions[current].question}</Text>
              <Text style={styles.helper}>Choose True or False to check your knowledge.</Text>

              <View style={styles.buttonColumn}>
                <Pressable
                  style={({ pressed }) => [
                    styles.button,
                    styles.trueButton,
                    pressed && styles.pressed,
                    showIcon !== null && styles.disabledButton,
                  ]}
                  onPress={() => handleAnswer(true)}
                  disabled={showIcon !== null}
                  accessibilityRole="button"
                  accessibilityLabel="Answer True"
                  accessibilityHint="Marks the statement as true"
                  accessibilityState={{ disabled: showIcon !== null }}
                >
                  <MaterialIcons name="check-circle" size={22} color="#0F172A" />
                  <Text style={styles.buttonText}>True</Text>
                </Pressable>

                <Pressable
                  style={({ pressed }) => [
                    styles.button,
                    styles.falseButton,
                    pressed && styles.pressed,
                    showIcon !== null && styles.disabledButton,
                  ]}
                  onPress={() => handleAnswer(false)}
                  disabled={showIcon !== null}
                  accessibilityRole="button"
                  accessibilityLabel="Answer False"
                  accessibilityHint="Marks the statement as false"
                  accessibilityState={{ disabled: showIcon !== null }}
                >
                  <MaterialIcons name="cancel" size={22} color="#0F172A" />
                  <Text style={styles.buttonText}>False</Text>
                </Pressable>
              </View>

              {showIcon !== null && (
                <View style={styles.feedback} accessibilityLiveRegion="polite">
                  <MaterialIcons
                    name={showIcon ? 'thumb-up' : 'error-outline'}
                    size={22}
                    color={showIcon ? '#15803D' : '#B91C1C'}
                  />
                  <Text
                    style={[
                      styles.feedbackText,
                      showIcon ? styles.feedbackPositive : styles.feedbackNegative,
                    ]}
                  >
                    {showIcon ? 'Nice! That is correct.' : 'Not this time. Try the next one.'}
                  </Text>
                </View>
              )}
            </>
          ) : (
            <View style={styles.resultBox} accessibilityLiveRegion="polite">
              <MaterialIcons name="celebration" size={60} color="#0EA5E9" />
              <Text style={styles.resultTitle}>All done!</Text>
              <Text style={styles.resultSubtitle}>
                You scored {score} of {totalQuestions} ({accuracy}% accuracy).
              </Text>
              <Pressable
                style={({ pressed }) => [styles.restartBtn, pressed && styles.pressed]}
                onPress={restart}
                accessibilityRole="button"
                accessibilityLabel="Play again"
                accessibilityHint="Resets the quiz and starts over"
              >
                <Text style={styles.restartText}>Play again</Text>
              </Pressable>
            </View>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0B1224',
  },
  backgroundHalo: {
    position: 'absolute',
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: '#38BDF8',
    opacity: 0.18,
    top: -60,
    right: -60,
  },
  backgroundHaloSecondary: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#22C55E',
    opacity: 0.12,
    bottom: -50,
    left: -50,
  },
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    gap: 18,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  kicker: {
    color: '#A5F3FC',
    letterSpacing: 1,
    fontSize: 14,
    fontWeight: '600',
  },
  title: {
    color: '#E2E8F0',
    fontSize: 28,
    fontWeight: '800',
    marginTop: 2,
  },
  subtitle: {
    color: '#C7D2FE',
    fontSize: 14,
    marginTop: 4,
  },
  scorePill: {
    backgroundColor: '#FBBF24',
    borderRadius: 18,
    paddingVertical: 8,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  scoreValue: {
    color: '#0F172A',
    fontWeight: '800',
    fontSize: 16,
  },
  progressWrap: {
    gap: 8,
  },
  progressTrack: {
    width: '100%',
    height: 12,
    backgroundColor: '#1F2937',
    borderRadius: 999,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#38BDF8',
    borderRadius: 999,
  },
  progressLabel: {
    color: '#E2E8F0',
    fontWeight: '600',
    fontSize: 14,
  },
  card: {
    backgroundColor: '#0F172A',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
    gap: 14,
  },
  question: {
    fontSize: 22,
    color: '#F8FAFC',
    fontWeight: '700',
    textAlign: 'center',
  },
  helper: {
    color: '#CBD5E1',
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 10,
  },
  buttonColumn: {
    gap: 12,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 14,
    borderWidth: 1.5,
    gap: 10,
  },
  trueButton: {
    backgroundColor: '#DCFCE7',
    borderColor: '#16A34A',
  },
  falseButton: {
    backgroundColor: '#FFE4E6',
    borderColor: '#E11D48',
  },
  buttonText: {
    color: '#0F172A',
    fontSize: 18,
    fontWeight: '700',
  },
  pressed: {
    transform: [{ translateY: 1 }],
    opacity: 0.9,
  },
  disabledButton: {
    opacity: 0.7,
  },
  feedback: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 6,
    marginTop: 6,
  },
  feedbackText: {
    fontWeight: '700',
    fontSize: 15,
  },
  feedbackPositive: {
    color: '#BBF7D0',
  },
  feedbackNegative: {
    color: '#FECACA',
  },
  resultBox: {
    alignItems: 'center',
    gap: 10,
    paddingVertical: 6,
  },
  resultTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#E2E8F0',
    textAlign: 'center',
  },
  resultSubtitle: {
    fontSize: 16,
    color: '#CBD5E1',
    textAlign: 'center',
  },
  restartBtn: {
    marginTop: 8,
    backgroundColor: '#38BDF8',
    paddingHorizontal: 26,
    paddingVertical: 12,
    borderRadius: 14,
  },
  restartText: {
    color: '#0B1224',
    fontSize: 16,
    fontWeight: '800',
  },
});

export default Quiz;
