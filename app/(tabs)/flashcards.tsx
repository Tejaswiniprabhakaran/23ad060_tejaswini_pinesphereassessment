import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function FlashcardIntro() {
  const router = useRouter();
  const [timer, setTimer] = useState<"on" | "off">("on");
  const [level, setLevel] = useState<"EASY" | "MEDIUM" | "HARD">("EASY");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>FLASHCARD MEMORY GAME</Text>

      {/* Instructions */}
      <Text style={styles.text}>• All cards will appear face-down.</Text>
      <Text style={styles.text}>• Tap cards to flip and find matching pairs.</Text>
      <Text style={styles.text}>• Matched pairs will disappear from the grid.</Text>
      <Text style={styles.text}>• Complete all pairs to finish the game.</Text>
      <Text style={styles.text}>• Timer mode adds challenge.</Text>
      <Text style={styles.text}>• Choose difficulty based on comfort.</Text>

      {/* Timer Mode */}
      <Text style={styles.label}>Game Mode</Text>
      <View style={styles.row}>
        <Pressable
          style={[styles.optionBtn, timer === "on" && styles.active]}
          onPress={() => setTimer("on")}
        >
          <Text style={styles.btnText}>With Timer</Text>
        </Pressable>

        <Pressable
          style={[styles.optionBtn, timer === "off" && styles.active]}
          onPress={() => setTimer("off")}
        >
          <Text style={styles.btnText}>Without Timer</Text>
        </Pressable>
      </View>

      {/* Difficulty */}
      <Text style={styles.label}>Difficulty Level</Text>
      <View style={styles.row}>
        {(["EASY", "MEDIUM", "HARD"] as const).map(lvl => (
          <Pressable
            key={lvl}
            style={[
              styles.levelBtn,
              level === lvl && styles.levelActive,
            ]}
            onPress={() => setLevel(lvl)}
          >
            <Text style={styles.btnText}>{lvl}</Text>
          </Pressable>
        ))}
      </View>

      {/* Start */}
      <Pressable
        style={styles.startBtn}
        onPress={() =>
          router.push({
            pathname: "/flashcard-play",
            params: { timer, level },
          })
        }
      >
        <Text style={styles.startText}>Start Game</Text>
      </Pressable>
    </View>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 24,
    justifyContent: "center",
  },

  title: {
    color: "#ffffff",
    fontSize: 22,
    textAlign: "center",
    marginBottom: 30,
    letterSpacing: 1.5,
  },

  text: {
    color: "#e5e7eb",
    fontSize: 14,
    marginBottom: 6,
  },

  label: {
    color: "#94a3b8",
    marginTop: 22,
    marginBottom: 10,
    fontSize: 14,
    letterSpacing: 1,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  optionBtn: {
    width: "48%",
    borderWidth: 1,
    borderColor: "#334155",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  levelBtn: {
    width: "30%",
    borderWidth: 1,
    borderColor: "#334155",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  active: {
    backgroundColor: "rgba(44,59,58,0.85)",
    borderColor: "#0284c7",
  },

  levelActive: {
    backgroundColor: "#0f172a",
    borderColor: "#38bdf8",
  },

  btnText: {
    color: "#ffffff",
    fontWeight: "600",
  },

  startBtn: {
    marginTop: 30,
    backgroundColor: "#779aabff",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },

  startText: {
    color: "#ffffff",
    fontWeight: "700",
    letterSpacing: 1,
  },
});
