import { StatusBar } from "expo-status-bar";
import { Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <StatusBar style="light" />
      <View style={styles.content}>
        <View style={styles.titleWrap}>
          <View />
          <Text accessibilityRole="header" style={styles.title}>
            I Am Rich
          </Text>
          <View style={styles.underline} />
        </View>

    

          <View style={styles.imageWrap}>
            <View style={styles.ringOuter} />
            <View style={styles.ringInner} />
            <Image
              source={require('@/assets/images/bitcoin.jpg')}
              style={styles.cardImage}
              accessibilityLabel="Golden bitcoin coin on a dark background"
            />
          </View>
        
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#0b1224",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  titleWrap: {
    alignItems: "center",
    marginBottom: 24,
    gap: 10,
  },
  
  title: {
    fontSize: 34,
    fontWeight: "800",
    color: "#f8fafc",
    letterSpacing: 0.6,
  },
  underline: {
    width: 80,
    height: 4,
    borderRadius: 999,
    backgroundColor: "rgba(255, 255, 255, 0.15)",
  },
  card: {
    width: "100%",
    maxWidth: 360,
    borderRadius: 26,
    padding: 18,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.07)",
    backgroundColor: "rgba(17, 24, 39, 0.65)",
    overflow: "hidden",
  },
  glow: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.7,
  },
  imageWrap: {
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
  },
  ringOuter: {
    position: "absolute",
    width: 240,
    height: 240,
    borderRadius: 120,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
  },
  ringInner: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 1,
    borderColor: "rgba(34, 211, 238, 0.25)",
  },
  cardImage: {
    width: 220,
    height: 220,
    borderRadius: 24,
  },
});