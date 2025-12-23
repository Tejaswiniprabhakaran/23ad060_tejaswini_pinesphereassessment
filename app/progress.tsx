import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";

const BG_IMAGE =
  "https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=1350&q=80";

export default function ProgressScreen() {
  const router = useRouter();

  // Static demo values (UI only)
  const quizPercent = 0.75; // 75%
  const flashPercent = 0.6; // 60%

  return (
    <ImageBackground source={{ uri: BG_IMAGE }} style={styles.bg}>
      <View style={styles.overlay}>
        <Text style={styles.title}>YOUR PROGRESS</Text>
        <Text style={styles.subtitle}>
          A simple snapshot of your learning activity
        </Text>

        <View style={styles.card}>
          <ProgressBar label="Quiz Activity" percent={quizPercent} />
          <ProgressBar
            label="Flashcard Activity"
            percent={flashPercent}
          />
        </View>

        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => router.replace("/")}
        >
          <Text style={styles.backText}>Back to Home</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

function ProgressBar({
  label,
  percent,
}: {
  label: string;
  percent: number;
}) {
  return (
    <View style={styles.barBlock}>
      <Text style={styles.barLabel}>{label}</Text>

      <View style={styles.barBg}>
        <View
          style={[
            styles.barFill,
            { width: `${percent * 100}%` },
          ]}
        />
      </View>

      <Text style={styles.barPercent}>
        {Math.round(percent * 100)}%
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(2,6,23,0.85)",
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    color: "#ffffff",
    fontSize: 26,
    fontWeight: "700",
    letterSpacing: 2,
    marginBottom: 6,
  },
  subtitle: {
    color: "#94a3b8",
    fontSize: 14,
    marginBottom: 30,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#0f172a",
    width: "100%",
    maxWidth: 520,
    borderRadius: 24,
    padding: 26,
    marginBottom: 40,
  },
  barBlock: {
    marginBottom: 26,
  },
  barLabel: {
    color: "#e5e7eb",
    fontSize: 14,
    marginBottom: 8,
    letterSpacing: 0.8,
  },
  barBg: {
    height: 10,
    backgroundColor: "#1e293b",
    borderRadius: 10,
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    backgroundColor: "#7aa6b8",
    borderRadius: 10,
  },
  barPercent: {
    color: "#94a3b8",
    fontSize: 12,
    marginTop: 6,
    textAlign: "right",
  },
  backBtn: {
    borderWidth: 1,
    borderColor: "#334155",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 14,
  },
  backText: {
    color: "#e5e7eb",
    fontWeight: "600",
    letterSpacing: 1,
  },
});
