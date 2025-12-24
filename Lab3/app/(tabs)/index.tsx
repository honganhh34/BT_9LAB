import { Image } from 'expo-image';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import React from 'react';

export default function HomeScreen() {
  const diceImages: { [key: number]: any } = {
    1: require('@/assets/images/Dice1.png'),
    2: require('@/assets/images/Dice2.png'),
    3: require('@/assets/images/Dice3.png'),
    4: require('@/assets/images/Dice4.png'),
    5: require('@/assets/images/Dice5.png'),
    6: require('@/assets/images/Dice6.png'),
  };

  const [dice1, setDice1] = React.useState(1);
  const [dice2, setDice2] = React.useState(1);

  const rollDice = () => {
    setDice1(Math.floor(Math.random() * 6) + 1);
    setDice2(Math.floor(Math.random() * 6) + 1);
  };

  const total = dice1 + dice2;

  return (
    <View style={styles.container}>
      <Text style={styles.eyebrow}>Game</Text>
      <Text style={styles.title}>Dice Roller</Text>
      <Text style={styles.subtitle}>
        Roll two dice and see your total instantly.
      </Text>

      <View
        style={styles.card}
        accessible
        accessibilityLabel={`Dice results. Left die shows ${dice1}. Right die shows ${dice2}. Total is ${total}.`}
      >
        <View style={styles.diceRow}>
          <Image source={diceImages[dice1]} style={styles.dice} />
          <Image source={diceImages[dice2]} style={styles.dice} />
        </View>

        <View style={styles.resultRow}>
          <View>
            <Text style={styles.resultLabel}>Current roll</Text>
            <Text style={styles.resultDetail}>
              You rolled a {dice1} and a {dice2}
            </Text>
          </View>
          <View style={styles.totalPill}>
            <Text style={styles.totalText}>{total}</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={rollDice}
        accessibilityRole="button"
        accessibilityLabel="Roll the dice"
        accessibilityHint="Randomizes both dice and updates the total"
      >
        <Text style={styles.buttonText}>Roll Dice</Text>
      </TouchableOpacity>
      <Text style={styles.helperText}>
        Tap the button to roll again. All text and labels are in English for
        clarity.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fb',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  eyebrow: {
    textTransform: 'uppercase',
    letterSpacing: 1,
    color: '#0a7ea4',
    fontWeight: '700',
    fontSize: 12,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#0f172a',
    marginTop: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#334155',
    marginTop: 6,
    marginBottom: 20,
    textAlign: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 24,
    shadowColor: '#0f172a',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
    alignItems: 'center',
  },
  diceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 16,
  },
  dice: {
    width: 110,
    height: 110,
  },
  resultRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },
  resultLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0f172a',
  },
  resultDetail: {
    fontSize: 14,
    color: '#475569',
    marginTop: 2,
  },
  totalPill: {
    minWidth: 64,
    paddingVertical: 10,
    paddingHorizontal: 14,
    backgroundColor: '#0a7ea4',
    borderRadius: 999,
    alignItems: 'center',
  },
  totalText: {
    color: '#f8fafc',
    fontSize: 18,
    fontWeight: '800',
  },
  button: {
    marginTop: 24,
    paddingVertical: 14,
    paddingHorizontal: 24,
    backgroundColor: '#0a7ea4',
    borderRadius: 14,
    minWidth: 200,
    alignItems: 'center',
    shadowColor: '#0f172a',
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 10 },
    elevation: 4,
  },
  buttonText: {
    color: '#f8fafc',
    fontSize: 18,
    fontWeight: '800',
  },
  helperText: {
    marginTop: 12,
    color: '#475569',
    fontSize: 13,
    textAlign: 'center',
    paddingHorizontal: 16,
  },
});
