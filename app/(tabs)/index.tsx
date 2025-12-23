import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  Dimensions,
  Animated,
} from "react-native";
import { useRouter } from "expo-router";
import { useEffect, useRef } from "react";

const { width } = Dimensions.get("window");

export default function HomeScreen() {
  const router = useRouter();
  const isLargeScreen = width > 768;

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  /* ================= UI ANIMATIONS ================= */
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 700,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <ImageBackground
      source={{
        uri: "https://media.istockphoto.com/id/1353027787/photo/question-marks-background.jpg?b=1&s=612x612&w=0&k=20&c=jxUhxPpj8gj3UWTSmMhIzcHs3gvbDRDQvLKF0DFsA3I=",
      }}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <Animated.View
          style={[
            styles.glassBox,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
              paddingVertical: isLargeScreen ? 60 : 40,
              paddingHorizontal: isLargeScreen ? 60 : 30,
              width: isLargeScreen ? "70%" : "90%",
              maxWidth: isLargeScreen ? 680 : 420,
            },
          ]}
        >
          <Text style={[styles.title, { fontSize: isLargeScreen ? 34 : 26 }]}>
            QUIZ & FLASHCARD GAME
          </Text>

          <Text
            style={[styles.question, { fontSize: isLargeScreen ? 22 : 18 }]}
          >
            What do you wish to play?
          </Text>

          <Text style={styles.helperText}>
            Click any option below to begin playing
          </Text>

          <View style={styles.cardRow}>
            <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
              <TouchableOpacity
                style={[
                  styles.card,
                  {
                    width: isLargeScreen ? 190 : 150,
                    height: isLargeScreen ? 120 : 100,
                  },
                ]}
                onPress={() => router.push("/quizzes")}
              >
                <Text
                  style={[
                    styles.cardText,
                    { fontSize: isLargeScreen ? 20 : 17 },
                  ]}
                >
                  QUIZ
                </Text>
              </TouchableOpacity>
            </Animated.View>

            <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
              <TouchableOpacity
                style={[
                  styles.card,
                  {
                    width: isLargeScreen ? 190 : 150,
                    height: isLargeScreen ? 120 : 100,
                  },
                ]}
                onPress={() => router.push("/flashcards")}
              >
                <Text
                  style={[
                    styles.cardText,
                    { fontSize: isLargeScreen ? 20 : 17 },
                  ]}
                >
                  FLASHCARD
                </Text>
              </TouchableOpacity>
            </Animated.View>
          </View>

          <TouchableOpacity
            style={styles.progressCard}
            onPress={() => router.push("/progress")}
          >
            <Text style={styles.progressTitle}>SEE YOUR PROGRESS</Text>
            <Text style={styles.progressSub}>
              Track your learning journey
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </ImageBackground>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  background: { flex: 1 },
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  glassBox: {
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 28,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  title: {
    fontStyle: "italic",
    fontWeight: "700",
    color: "#ffffff",
    marginBottom: 22,
    letterSpacing: 2,
    textAlign: "center",
  },
  question: {
    color: "#f1f5f9",
    marginBottom: 10,
    fontWeight: "500",
    textAlign: "center",
  },
  helperText: {
    color: "#cbd5f5",
    fontSize: 13,
    marginBottom: 34,
    letterSpacing: 0.5,
    textAlign: "center",
  },
  cardRow: {
    flexDirection: "row",
    gap: 24,
    marginBottom: 30,
  },
  card: {
    backgroundColor: "rgba(120, 147, 145, 0.85)",
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    elevation: 6,
  },
  cardText: {
    color: "#ffffff",
    fontWeight: "700",
    letterSpacing: 1.5,
  },
  progressCard: {
    width: "100%",
    backgroundColor: "rgba(255,255,255,0.18)",
    borderRadius: 18,
    paddingVertical: 18,
    alignItems: "center",
  },
  progressTitle: {
    color: "#ffffff",
    fontWeight: "700",
    letterSpacing: 1.2,
  },
  progressSub: {
    color: "#e5e7eb",
    fontSize: 13,
    marginTop: 6,
  },
});
