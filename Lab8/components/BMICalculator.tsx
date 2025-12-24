

import RNSlider from '@react-native-community/slider';
import React, { useMemo, useState } from 'react';
import { Modal, Platform, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const GENDERS = [
  { key: 'male', label: 'Male', icon: '♂' },
  { key: 'female', label: 'Female', icon: '♀' },
];

const getBMICategory = (bmi: number) => {
  if (bmi < 18.5) return { label: 'Underweight', color: '#fbbf24' };
  if (bmi < 25) return { label: 'Healthy', color: '#34d399' };
  if (bmi < 30) return { label: 'Overweight', color: '#fb923c' };
  return { label: 'Obese', color: '#f87171' };
};

const getBMIDescription = (bmi: number) => {
  if (bmi < 18.5) return 'You may need more balanced calories and strength training.';
  if (bmi < 25) return 'Great job! Keep up balanced meals and regular activity.';
  if (bmi < 30) return 'Consider adding more daily movement and mindful portions.';
  return 'Speak with a professional about a tailored nutrition and activity plan.';
};

const Slider = Platform.OS === 'web'
  ? (props: any) => (
      <input
        type="range"
        min={props.minimumValue}
        max={props.maximumValue}
        value={props.value}
        step={props.step}
        onChange={e => props.onValueChange(Number(e.target.value))}
        aria-label={props.accessibilityLabel}
        style={{ width: '100%', accentColor: '#22c55e', marginTop: 12, marginBottom: 4 }}
      />
    )
  : (props: any) => (
      <RNSlider
        minimumValue={props.minimumValue}
        maximumValue={props.maximumValue}
        value={props.value}
        step={props.step}
        onValueChange={props.onValueChange}
        minimumTrackTintColor="#22c55e"
        maximumTrackTintColor="#0b1221"
        thumbTintColor="#22c55e"
        accessibilityLabel={props.accessibilityLabel}
        style={{ width: '100%', marginTop: 12, marginBottom: 4 }}
      />
    );

export default function BMICalculator() {
  const [gender, setGender] = useState<'male' | 'female' | null>(null);
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(60);
  const [age, setAge] = useState(20);
  const [showResult, setShowResult] = useState(false);
  const [bmi, setBmi] = useState(0);
  const [category, setCategory] = useState<{ label: string; color: string } | null>(null);
  const [error, setError] = useState('');

  const rangeLabel = useMemo(() => 'Healthy BMI is 18.5 - 24.9', []);

  const handleCalculate = () => {
    setError('');
    if (!gender) {
      setError('Please select a gender to continue.');
      return;
    }
    if (height < 100 || height > 250 || weight < 20 || weight > 250 || age < 5 || age > 120) {
      setError('Please use realistic values for height, weight, and age.');
      return;
    }
    const bmiValue = weight / Math.pow(height / 100, 2);
    setBmi(bmiValue);
    setCategory(getBMICategory(bmiValue));
    setShowResult(true);
  };

  return (
    <View style={styles.root}>
      <View style={styles.hero}>
        <Text style={styles.badge}>Personal health check</Text>
        <Text style={styles.header}>BMI Calculator</Text>
        <Text style={styles.subtitle}>Adjust your details and get a quick, clear result.</Text>
        <View style={styles.rangePill}>
          <Text style={styles.rangePillText}>{rangeLabel}</Text>
        </View>
      </View>
      <View style={styles.row}>
        {GENDERS.map(g => (
          <Pressable
            key={g.key}
            style={[styles.card, styles.genderCard, gender === g.key && styles.cardActive]}
            onPress={() => setGender(g.key as 'male' | 'female')}
            accessibilityRole="button"
            accessibilityLabel={`Select ${g.label}`}
          >
            <Text style={styles.genderIcon}>{g.icon}</Text>
            <Text style={styles.genderLabel}>{g.label}</Text>
            <Text style={styles.helperText}>{g.key === 'male' ? 'He/Him' : 'She/Her'}</Text>
          </Pressable>
        ))}
      </View>
      <View style={[styles.card, styles.heightCard]}>
        <View style={styles.sectionHeader}>
          <Text style={styles.label}>Height</Text>
          <Text style={styles.sectionHint}>Slide to set</Text>
        </View>
        <Text style={styles.heightValue}>
          {height} <Text style={styles.unit}>cm</Text>
        </Text>
        <Slider
          minimumValue={100}
          maximumValue={220}
          value={height}
          step={1}
          onValueChange={setHeight}
          accessibilityLabel="Height in centimeters"
        />
      </View>
      <View style={styles.row}>
        <View style={[styles.card, styles.valueCard]}>
          <View style={styles.sectionHeader}>
            <Text style={styles.label}>Weight</Text>
            <Text style={styles.sectionHint}>kg</Text>
          </View>
          <Text style={styles.value}>{weight}</Text>
          <View style={styles.valueRow}>
            <TouchableOpacity
              style={styles.circleBtn}
              onPress={() => setWeight(w => Math.max(20, w - 1))}
              accessibilityRole="button"
              accessibilityLabel="Decrease weight by one kilogram"
            >
              <Text style={styles.circleBtnText}>-</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.circleBtn}
              onPress={() => setWeight(w => Math.min(250, w + 1))}
              accessibilityRole="button"
              accessibilityLabel="Increase weight by one kilogram"
            >
              <Text style={styles.circleBtnText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={[styles.card, styles.valueCard]}>
          <View style={styles.sectionHeader}>
            <Text style={styles.label}>Age</Text>
            <Text style={styles.sectionHint}>years</Text>
          </View>
          <Text style={styles.value}>{age}</Text>
          <View style={styles.valueRow}>
            <TouchableOpacity
              style={styles.circleBtn}
              onPress={() => setAge(a => Math.max(5, a - 1))}
              accessibilityRole="button"
              accessibilityLabel="Decrease age by one year"
            >
              <Text style={styles.circleBtnText}>-</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.circleBtn}
              onPress={() => setAge(a => Math.min(120, a + 1))}
              accessibilityRole="button"
              accessibilityLabel="Increase age by one year"
            >
              <Text style={styles.circleBtnText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <TouchableOpacity
        style={styles.calcBtn}
        onPress={handleCalculate}
        activeOpacity={0.85}
        accessibilityRole="button"
        accessibilityLabel="Calculate Body Mass Index"
      >
        <Text style={styles.calcBtnText}>Calculate</Text>
      </TouchableOpacity>

      <Modal visible={showResult} animationType="slide" transparent>
        <View style={styles.modalBg}>
          <View style={styles.resultCard}>
            <Text style={styles.resultTitle}>Your BMI</Text>
            <Text style={[styles.bmiValue, { color: category?.color }]}>{bmi.toFixed(2)}</Text>
            <Text style={[styles.bmiCategory, { color: category?.color }]}>{category?.label}</Text>
            <Text style={styles.resultSummary}>{getBMIDescription(bmi)}</Text>
            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setShowResult(false)}
              accessibilityRole="button"
              accessibilityLabel="Close result"
            >
              <Text style={styles.closeBtnText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0c1326',
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 12,
    alignItems: 'stretch',
    justifyContent: 'flex-start',
  },
  hero: {
    alignItems: 'center',
    gap: 6,
    marginBottom: 12,
  },
  badge: {
    backgroundColor: '#13213b',
    color: '#9dd7ff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    fontSize: 13,
    letterSpacing: 0.5,
  },
  header: {
    color: '#e9f4ff',
    fontSize: 30,
    fontWeight: 'bold',
    letterSpacing: 1,
    textAlign: 'center',
    marginBottom: 4,
  },
  subtitle: {
    color: '#9fb4d6',
    fontSize: 16,
    textAlign: 'center',
    paddingHorizontal: 12,
  },
  rangePill: {
    marginTop: 6,
    backgroundColor: '#13213b',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  rangePillText: {
    color: '#b7d5ff',
    fontWeight: '600',
    letterSpacing: 0.4,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
    marginBottom: 14,
  },
  card: {
    backgroundColor: '#101a30',
    borderRadius: 20,
    padding: 20,
    flex: 1,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.16,
    shadowRadius: 14,
    elevation: 6,
    marginHorizontal: 2,
    borderWidth: 1,
    borderColor: '#142447',
  },
  genderCard: {
    flexDirection: 'column',
    gap: 8,
    minWidth: 120,
  },
  cardActive: {
    borderWidth: 2,
    borderColor: '#22c55e',
    backgroundColor: '#0f233f',
  },
  genderIcon: {
    fontSize: 40,
    color: '#e9f4ff',
    marginBottom: 2,
  },
  genderLabel: {
    color: '#e9f4ff',
    fontSize: 18,
    fontWeight: '600',
  },
  helperText: {
    color: '#8da4c6',
    fontSize: 13,
  },
  heightCard: {
    marginBottom: 14,
    paddingBottom: 12,
  },
  sectionHeader: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    color: '#9dd7ff',
    fontSize: 16,
    marginBottom: 6,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  sectionHint: {
    color: '#6b7b98',
    fontSize: 14,
  },
  heightValue: {
    color: '#e9f4ff',
    fontSize: 40,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  unit: {
    fontSize: 18,
    color: '#9dd7ff',
  },
  valueCard: {
    marginHorizontal: 2,
    gap: 8,
  },
  value: {
    color: '#e9f4ff',
    fontSize: 34,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  valueRow: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 4,
  },
  circleBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#122442',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#22c55e',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
    elevation: 3,
  },
  circleBtnText: {
    color: '#22c55e',
    fontSize: 26,
    fontWeight: 'bold',
    marginTop: -2,
  },
  calcBtn: {
    marginTop: 16,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#22c55e',
    paddingVertical: 18,
    alignItems: 'center',
    alignSelf: 'center',
    minWidth: '92%',
    shadowColor: '#22c55e',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 4,
  },
  calcBtnText: {
    color: '#0b1221',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  error: {
    color: '#f87171',
    fontSize: 15,
    marginTop: 6,
    textAlign: 'center',
    fontWeight: '700',
  },
  modalBg: {
    flex: 1,
    backgroundColor: 'rgba(12,19,38,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  resultCard: {
    backgroundColor: '#0f1b33',
    borderRadius: 22,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 10,
    minWidth: 280,
    maxWidth: 360,
    borderWidth: 1,
    borderColor: '#1b2d52',
  },
  resultTitle: {
    color: '#9dd7ff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    letterSpacing: 0.8,
  },
  bmiValue: {
    fontSize: 48,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#22c55e',
  },
  bmiCategory: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 12,
    letterSpacing: 0.6,
  },
  resultSummary: {
    color: '#b7c7e4',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 18,
  },
  closeBtn: {
    marginTop: 8,
    backgroundColor: '#22c55e',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 32,
    alignItems: 'center',
  },
  closeBtnText: {
    color: '#0b1221',
    fontSize: 17,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});
