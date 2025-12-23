import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
} from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";

export default function CreateScreen() {
  const router = useRouter();
  const [showTopics, setShowTopics] = useState(false);

  const topics = [
    "Computer Science",
    "General Knowledge",
    "Logical Reasoning",
  ];

  return (
    <ImageBackground
      source={{
        uri: "https://media.istockphoto.com/id/1353027787/photo/question-marks-background.jpg?b=1&s=612x612&w=0&k=20&c=jxUhxPpj8gj3UWTSmMhIzcHs3gvbDRDQvLKF0DFsA3I=",
      }}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>CREATE YOUR OWN QUIZ</Text>

          <Text style={styles.description}>
            We also provide you the opportunity to create your own quiz.
            Select a topic and start building questions your way.
          </Text>

          {!showTopics && (
            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={() => setShowTopics(true)}
            >
              <Text style={styles.primaryText}>Create Quiz</Text>
            </TouchableOpacity>
          )}

          {showTopics && (
            <>
              <Text style={styles.subTitle}>
                Choose a topic to create your quiz
              </Text>

              {topics.map(topic => (
                <TouchableOpacity
                  key={topic}
                  style={styles.topicBtn}
                  onPress={() =>
                    router.push({
                      pathname: "/create-loading",
                      params: { topic },
                    })
                  }
                >
                  <Text style={styles.topicText}>{topic}</Text>
                </TouchableOpacity>
              ))}
            </>
          )}

          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => router.replace("/")}
          >
            <Text style={styles.backText}>Back to Home</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(2,6,23,0.75)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  container: {
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 28,
    paddingVertical: 44,
    paddingHorizontal: 32,
    width: "90%",
    maxWidth: 540,
    alignItems: "center",
    elevation: 10,
  },
  title: {
    color: "#ffffff",
    fontSize: 26,
    fontWeight: "700",
    letterSpacing: 2,
    marginBottom: 14,
    textAlign: "center",
  },
  description: {
    color: "#e5e7eb",
    fontSize: 15,
    textAlign: "center",
    marginBottom: 32,
    lineHeight: 22,
  },
  primaryBtn: {
    backgroundColor: "#1f2933",
    paddingVertical: 16,
    paddingHorizontal: 42,
    borderRadius: 14,
    marginBottom: 10,
  },
  primaryText: {
    color: "#ffffff",
    fontWeight: "700",
    letterSpacing: 1.2,
  },
  subTitle: {
    color: "#f1f5f9",
    fontSize: 16,
    marginBottom: 22,
    fontWeight: "500",
    textAlign: "center",
  },
  topicBtn: {
    width: "100%",
    backgroundColor: "rgba(44,59,58,0.85)",
    paddingVertical: 14,
    borderRadius: 14,
    marginBottom: 14,
    alignItems: "center",
  },
  topicText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "600",
    letterSpacing: 1,
  },
  backBtn: {
    borderWidth: 1,
    borderColor: "#334155",
    paddingVertical: 14,
    paddingHorizontal: 36,
    borderRadius: 14,
    marginTop: 18,
  },
  backText: {
    color: "#e5e7eb",
    fontWeight: "600",
    letterSpacing: 1,
  },
});
