import React, { useMemo, useState } from "react";
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const storyData = {
  start: "t1",
  nodes: {
    t1: {
      id: "t1",
      text: "You wake up in a misty jungle, surrounded by calls of birds and insects. Two paths await: one dives deeper into the glowing forest canopy, the other climbs a hill where a thin column of smoke curls in the distance.",
      choices: [
        { text: "Enter the deep forest", next: "t2" },
        { text: "Climb toward the smoky hill", next: "t3" },
      ],
    },
    t2: {
      id: "t2",
      text: "Inside the forest you discover an ancient giant tree. At its roots sits a small wooden door, as if it leads to another world. The air hums with its own quiet heartbeat.",
      choices: [
        { text: "Open the small wooden door", next: "t4" },
        { text: "Ignore the tree and keep going", next: "t5" },
      ],
    },
    t3: {
      id: "t3",
      text: "At the hilltop, the smoke comes from an old wooden cabin. Warm light spills from the windows. You hear a gentle whisper calling your name, inviting you closer.",
      choices: [
        { text: "Knock on the cabin door", next: "t6" },
        { text: "Scout the area before approaching", next: "t7" },
      ],
    },
    t4: {
      id: "t4",
      text: "The door opens into an emerald-lit cave. In its center, a crystal lake shimmers with soft light. A mysterious being smiles and offers you a radiant gem—the forest’s gift of wisdom and courage. You leave lighter, stronger, and newly resolved. 🌿✨ (Long Ending)",
      choices: [],
    },
    t5: {
      id: "t5",
      text: "You press deeper through a maze of trees. Eventually, a wide river blocks your way with no bridge in sight. As dusk settles, you rest on a boulder, realizing the journey itself teaches patience and awareness. The way out is unclear, but you’ve learned to see differently. 🌌 (Long Ending)",
      choices: [],
    },
    t6: {
      id: "t6",
      text: "The door creaks open. A stranger in a silver cloak welcomes you inside. A round table holds maps, ancient books, and a lantern. Together you seek a forgotten treasure, mastering old magic and becoming guardian of the hidden forest. 🏡✨ (Long Ending)",
      choices: [],
    },
    t7: {
      id: "t7",
      text: "You survey the hill and notice clever traps protecting the cabin. Sensing danger, you retreat to the forest and spot a hidden path that leads you safely out. You carry forward the lesson of caution and wisdom in every journey. 🌄 (Long Ending)",
      choices: [],
    },
  },
};

export default function App() {
  const [currentId, setCurrentId] = useState(storyData.start);

  const node = storyData.nodes[currentId];
  const isEnding = node.choices.length === 0;

  const statusLabel = useMemo(
    () => (isEnding ? "Ending reached" : "Adventure in progress"),
    [isEnding]
  );

  const restart = () => setCurrentId(storyData.start);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.backgroundGlow} />

      <View style={styles.header}>
        <Text style={styles.eyebrow}>Interactive Story</Text>
        <Text style={styles.title}>Choose Your Destiny</Text>
        <Text style={styles.subtitle}>
          Every decision shifts the path ahead. Pick carefully.
        </Text>
      </View>

      <View style={styles.card}>
        <View
          style={[
            styles.badge,
            isEnding ? styles.badgeEnding : styles.badgeActive,
          ]}
        >
          <Text style={styles.badgeText}>{statusLabel}</Text>
        </View>
        <Text style={styles.storyText}>{node.text}</Text>
      </View>

      <View
        style={styles.choices}
        accessible
        accessibilityLabel="Story choices"
      >
        {isEnding ? (
          <TouchableOpacity
            style={[styles.button, styles.primaryButton]}
            onPress={restart}
            accessibilityRole="button"
            accessibilityLabel="Restart the story"
          >
            <Text style={styles.buttonText}>🔄 Restart and explore again</Text>
          </TouchableOpacity>
        ) : (
          node.choices.map((choice, i) => (
            <TouchableOpacity
              key={choice.next}
              style={[
                styles.button,
                i % 2 === 0 ? styles.primaryButton : styles.secondaryButton,
              ]}
              onPress={() => setCurrentId(choice.next)}
              accessibilityRole="button"
              accessibilityLabel={choice.text}
            >
              <Text style={styles.buttonText}>{choice.text}</Text>
            </TouchableOpacity>
          ))
        )}
      </View>

      <Text style={styles.helper}>
        {isEnding
          ? "Tap restart to uncover different endings."
          : "Select a path to see how the story unfolds."}
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0b1224",
    paddingHorizontal: 20,
    paddingVertical: 16,
    justifyContent: "center",
  },
  backgroundGlow: {
    position: "absolute",
    top: -120,
    left: -60,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: "#1c2f4a",
    opacity: 0.6,
  },
  header: {
    marginBottom: 18,
  },
  eyebrow: {
    color: "#7ed8ff",
    letterSpacing: 2,
    fontSize: 12,
    textTransform: "uppercase",
    fontWeight: "700",
  },
  title: {
    color: "#e7f0ff",
    fontSize: 28,
    fontWeight: "800",
    marginTop: 6,
    letterSpacing: 0.3,
  },
  subtitle: {
    color: "#b9c7e2",
    fontSize: 16,
    marginTop: 6,
    lineHeight: 22,
  },
  card: {
    backgroundColor: "rgba(23, 31, 53, 0.9)",
    padding: 20,
    borderRadius: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "rgba(126, 216, 255, 0.2)",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 12 },
  },
  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    marginBottom: 12,
  },
  badgeActive: {
    backgroundColor: "rgba(86, 195, 255, 0.2)",
  },
  badgeEnding: {
    backgroundColor: "rgba(125, 255, 195, 0.2)",
  },
  badgeText: {
    color: "#dff3ff",
    fontWeight: "700",
    fontSize: 13,
    letterSpacing: 0.5,
  },
  storyText: {
    color: "#e9f3ff",
    fontSize: 18,
    lineHeight: 28,
    textAlign: "left",
  },
  choices: {
    marginTop: 4,
    gap: 10,
  },
  button: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.22,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 6 },
  },
  primaryButton: {
    backgroundColor: "#0ea5e9",
  },
  secondaryButton: {
    backgroundColor: "#7c3aed",
  },
  buttonText: {
    color: "#f7fbff",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  helper: {
    marginTop: 12,
    color: "#a7b8d6",
    textAlign: "center",
    fontSize: 14,
    lineHeight: 20,
  },
});
