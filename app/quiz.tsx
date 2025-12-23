import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Animated,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { fetchQuizByTopic } from "./services/api";

const TIME_LIMIT = 15;

export default function QuizScreen() {
  const { topic } = useLocalSearchParams<{ topic?: string }>();
  const router = useRouter();

  /* ================= STATE ================= */
  const [questions, setQuestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);

  /* ================= FETCH QUIZ ================= */
  useEffect(() => {
    if (!topic) return;

    setLoading(true);

    fetchQuizByTopic(topic)
      .then(res => {
        setQuestions(res.questions);
        setSelected(Array(res.questions.length).fill(-1));
        setCurrent(0);
        setLoading(false);
      })
      .catch(err => {
        console.error("Quiz fetch error:", err);
        setLoading(false);
      });
  }, [topic]);

  /* ================= ANIMATIONS ================= */
  const questionX = useRef(new Animated.Value(-300)).current;
  const optionAnims = useRef(
    Array(4)
      .fill(0)
      .map(() => ({
        opacity: new Animated.Value(0),
        translateX: new Animated.Value(-200),
      }))
  ).current;

  const resultOpacity = useRef(new Animated.Value(0)).current;
  const resultScale = useRef(new Animated.Value(0.85)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  /* ================= TIMER ================= */
  useEffect(() => {
    if (loading || showResult) return;
    if (timeLeft === 0) goNext();

    const t = setTimeout(() => setTimeLeft(v => v - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, showResult, loading]);

  /* ================= QUESTION ANIMATION ================= */
  useEffect(() => {
    if (loading || !questions[current]) return;

    setTimeLeft(TIME_LIMIT);
    questionX.setValue(-300);

    optionAnims.forEach(o => {
      o.opacity.setValue(0);
      o.translateX.setValue(-200);
    });

    Animated.timing(progressAnim, {
      toValue: (current + 1) / questions.length,
      duration: 400,
      useNativeDriver: false,
    }).start();

    Animated.timing(questionX, {
      toValue: 0,
      duration: 600,
      useNativeDriver: true,
    }).start(() => {
      optionAnims.forEach((o, i) => {
        Animated.parallel([
          Animated.timing(o.opacity, {
            toValue: 1,
            duration: 400,
            delay: i * 300,
            useNativeDriver: true,
          }),
          Animated.timing(o.translateX, {
            toValue: 0,
            duration: 400,
            delay: i * 300,
            useNativeDriver: true,
          }),
        ]).start();
      });
    });
  }, [current, loading]);

  /* ================= RESULT ANIMATION ================= */
  useEffect(() => {
    if (showResult) {
      Animated.parallel([
        Animated.timing(resultOpacity, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.spring(resultScale, {
          toValue: 1,
          friction: 6,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [showResult]);

  /* ================= LOADING / SAFETY ================= */
  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={{ color: "#fff" }}>Loading quiz...</Text>
      </View>
    );
  }

  if (!questions.length) {
    return (
      <View style={styles.container}>
        <Text style={{ color: "#fff" }}>
          Quiz data not available
        </Text>
        <Pressable
          style={styles.backBtn}
          onPress={() => router.replace("/")}
        >
          <Text style={styles.backText}>Back to Home</Text>
        </Pressable>
      </View>
    );
  }

  const q = questions[current];

  const selectOption = (i: number) => {
    if (selected[current] !== -1) return;
    const copy = [...selected];
    copy[current] = i;
    setSelected(copy);
  };

  const goNext = () => {
    if (current === questions.length - 1) {
      setShowResult(true);
    } else {
      setCurrent(c => c + 1);
    }
  };

  /* ================= RESULT SCREEN ================= */
  if (showResult) {
    const score = selected.reduce(
      (acc, ans, i) =>
        ans === questions[i].answer ? acc + 1 : acc,
      0
    );

    return (
      <View style={styles.resultContainer}>
        <Animated.View
          style={[
            styles.scoreCard,
            {
              opacity: resultOpacity,
              transform: [{ scale: resultScale }],
            },
          ]}
        >
          <Text style={styles.resultTitle}>QUIZ SUMMARY</Text>
          <Text style={styles.scoreText}>
            {score} / {questions.length}
          </Text>
          <Text style={styles.resultMessage}>
            {score >= 4
              ? "Excellent work!"
              : score >= 2
              ? "Good attempt!"
              : "Keep practicing!"}
          </Text>
        </Animated.View>

        <Pressable
          style={styles.backBtn}
          onPress={() => router.replace("/")}
        >
          <Text style={styles.backText}>Back to Home</Text>
        </Pressable>
      </View>
    );
  }

  /* ================= QUIZ UI ================= */
  return (
    <View style={styles.container}>
      <View style={styles.progressBar}>
        <Animated.View
          style={[
            styles.progressFill,
            {
              width: progressAnim.interpolate({
                inputRange: [0, 1],
                outputRange: ["0%", "100%"],
              }),
            },
          ]}
        />
      </View>

      <Text style={styles.topic}>{topic?.toUpperCase()}</Text>
      <Text style={styles.timer}>{timeLeft}s</Text>

      <View style={styles.card}>
        <Animated.Text
          style={[
            styles.question,
            { transform: [{ translateX: questionX }] },
          ]}
        >
          Q{current + 1}. {q.question}
        </Animated.Text>

        {q.options.map((opt: string, i: number) => (
          <Animated.View
            key={i}
            style={{
              opacity: optionAnims[i].opacity,
              transform: [{ translateX: optionAnims[i].translateX }],
            }}
          >
            <Pressable
              style={[
                styles.option,
                selected[current] !== -1 &&
                  i === q.answer &&
                  styles.correct,
                selected[current] === i &&
                  i !== q.answer &&
                  styles.wrong,
              ]}
              onPress={() => selectOption(i)}
            >
              <Text style={styles.optionText}>
                {String.fromCharCode(65 + i)}. {opt}
              </Text>
            </Pressable>
          </Animated.View>
        ))}
      </View>

      <Pressable style={styles.nextBtn} onPress={goNext}>
        <Text style={styles.nextText}>
          {current === questions.length - 1
            ? "Finish"
            : "Next"}
        </Text>
      </Pressable>
    </View>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 20,
    justifyContent: "center",
  },
  progressBar: {
    height: 4,
    backgroundColor: "#1e293b",
    borderRadius: 4,
    marginBottom: 12,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#96acb7ff",
  },
  topic: {
    color: "#94a3b8",
    textAlign: "center",
    marginBottom: 6,
  },
  timer: {
    color: "#38bdf8",
    textAlign: "center",
    marginBottom: 12,
  },
  card: {
    backgroundColor: "#0f172a",
    borderRadius: 24,
    padding: 22,
  },
  question: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 24,
    textAlign: "center",
  },
  option: {
    backgroundColor: "#1e293b",
    borderRadius: 14,
    padding: 16,
    marginVertical: 8,
  },
  correct: {
    borderWidth: 2,
    borderColor: "#22c55e",
  },
  wrong: {
    borderWidth: 2,
    borderColor: "#ef4444",
  },
  optionText: {
    color: "#e5e7eb",
    textAlign: "center",
  },
  nextBtn: {
    marginTop: 28,
    backgroundColor: "#96acb7ff",
    paddingVertical: 14,
    borderRadius: 12,
  },
  nextText: {
    color: "#ffffff",
    textAlign: "center",
    fontWeight: "600",
  },
  resultContainer: {
    flex: 1,
    backgroundColor: "#020617",
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
  },
  scoreCard: {
    backgroundColor: "#0f172a",
    borderRadius: 22,
    padding: 30,
    width: "100%",
    alignItems: "center",
  },
  resultTitle: {
    color: "#94a3b8",
    marginBottom: 10,
  },
  scoreText: {
    color: "#ffffff",
    fontSize: 40,
    fontWeight: "700",
  },
  resultMessage: {
    color: "#e5e7eb",
    textAlign: "center",
  },
  backBtn: {
    marginTop: 30,
    borderWidth: 1,
    borderColor: "#334155",
    paddingVertical: 14,
    paddingHorizontal: 36,
    borderRadius: 12,
  },
  backText: {
    color: "#e5e7eb",
  },
});
