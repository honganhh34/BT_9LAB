
import { SafeAreaView, StyleSheet, View } from 'react-native';
import BMICalculator from '@/components/BMICalculator';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <BMICalculator />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#0c1326',
  },
});
