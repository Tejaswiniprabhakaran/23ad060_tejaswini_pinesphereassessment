import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Animated,
  Dimensions,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Audio } from "expo-av";
import * as Haptics from "expo-haptics";

import {
  fetchFlashcardsByCategory,
  submitFlashcardResult,
} from "./services/api";

const { width } = Dimensions.get("window");

type GameLevel = "EASY" | "MEDIUM" | "HARD";

type Card = {
  id: number;
  value: string;
  flipped: boolean;
  matched: boolean;
  rotate: Animated.Value;
  opacity: Animated.Value;
};

export default function FlashcardPlay() {
  const { timer, level } = useLocalSearchParams<{
    timer?: string;
    level?: string;
  }>();

  const router = useRouter();

  const rawLevel = Array.isArray(level) ? level[0] : level;
  const gameLevel: GameLevel = (rawLevel ?? "EASY") as GameLevel;

  /* ================= GAME CONFIG ================= */
  const categoryMap: Record<GameLevel, string> = {
    EASY: "Animals",
    MEDIUM: "Birds",
    HARD: "Instruments",
  };

  const pairsMap: Record<GameLevel, number> = {
    EASY: 6,
    MEDIUM: 8,
    HARD: 10,
  };

  const category = categoryMap[gameLevel];
  const [symbols, setSymbols] = useState<string[]>([]);

  const cardSize = Math.min(width / 4 - 28, 110);

  /* ================= STATE ================= */
  const [cards, setCards] = useState<Card[]>([]);
  const [selected, setSelected] = useState<Card[]>([]);
  const [moves, setMoves] = useState(0);
  const [timeLeft, setTimeLeft] = useState(90);
  const [won, setWon] = useState(false);

  /* ================= SOUNDS ================= */
  const flipSound = useRef<Audio.Sound | null>(null);
  const matchSound = useRef<Audio.Sound | null>(null);
  const winSound = useRef<Audio.Sound | null>(null);

  useEffect(() => {
    (async () => {
      flipSound.current = (
        await Audio.Sound.createAsync(
          require("../assets/sounds/page-flip-47177.mp3")
        )
      ).sound;

      matchSound.current = (
        await Audio.Sound.createAsync(
          require("../assets/sounds/light-switch-flip-272436.mp3")
        )
      ).sound;

      winSound.current = (
        await Audio.Sound.createAsync(
          require("../assets/sounds/badass-victory-85546.mp3")
        )
      ).sound;
    })();

    return () => {
      flipSound.current?.unloadAsync();
      matchSound.current?.unloadAsync();
      winSound.current?.unloadAsync();
    };
  }, []);

  /* ================= FETCH FLASHCARDS ================= */
  useEffect(() => {
    fetchFlashcardsByCategory(category)
      .then(res => {
        setSymbols(res.cards.slice(0, pairsMap[gameLevel]));
      })
      .catch(err => {
        console.error("Flashcard fetch error:", err);
      });
  }, [category]);

  /* ================= INIT GAME ================= */
  useEffect(() => {
    if (symbols.length === 0) return;

    const doubled = [...symbols, ...symbols];
    const shuffled = doubled
      .sort(() => Math.random() - 0.5)
      .map((v, i) => ({
        id: i,
        value: v,
        flipped: false,
        matched: false,
        rotate: new Animated.Value(0),
        opacity: new Animated.Value(1),
      }));

    setCards(shuffled);
  }, [symbols]);

  /* ================= TIMER ================= */
  useEffect(() => {
    if (timer === "off" || won || timeLeft === 0) return;
    const t = setTimeout(() => setTimeLeft(t => t - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, won]);

  /* ================= MATCH LOGIC ================= */
  useEffect(() => {
    if (selected.length !== 2) return;

    setMoves(m => m + 1);
    const [a, b] = selected;

    if (a.value === b.value) {
      matchSound.current?.replayAsync();
      Haptics.notificationAsync(
        Haptics.NotificationFeedbackType.Success
      );

      Animated.parallel([
        Animated.timing(a.opacity, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(b.opacity, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
      ]).start();

      setCards(prev =>
        prev.map(c =>
          c.value === a.value ? { ...c, matched: true } : c
        )
      );

      setSelected([]);
    } else {
      setTimeout(() => {
        flipBack(a.id);
        flipBack(b.id);
        setSelected([]);
      }, 600);
    }
  }, [selected]);

  /* ================= WIN CHECK ================= */
  useEffect(() => {
    if (cards.length && cards.every(c => c.matched)) {
      winSound.current?.replayAsync();

      submitFlashcardResult(true).catch(err =>
        console.error("Flashcard submit error:", err)
      );

      setTimeout(() => setWon(true), 600);
    }
  }, [cards]);

  const flipCard = (card: Card) => {
    if (card.flipped || card.matched || selected.length === 2) return;

    flipSound.current?.replayAsync();
    Haptics.selectionAsync();

    Animated.spring(card.rotate, {
      toValue: 1,
      useNativeDriver: true,
    }).start();

    setCards(prev =>
      prev.map(c =>
        c.id === card.id ? { ...c, flipped: true } : c
      )
    );

    setSelected(prev => [...prev, card]);
  };

  const flipBack = (id: number) => {
    const card = cards.find(c => c.id === id);
    if (!card) return;

    Animated.spring(card.rotate, {
      toValue: 0,
      useNativeDriver: true,
    }).start();

    setCards(prev =>
      prev.map(c =>
        c.id === id ? { ...c, flipped: false } : c
      )
    );
  };

  /* ================= WIN SCREEN ================= */
  if (won) {
    return (
      <View style={styles.winContainer}>
        <Text style={styles.winTitle}>GAME COMPLETED</Text>

        <View style={styles.scoreCard}>
          <Text style={styles.winText}>Category: {category}</Text>
          <Text style={styles.winText}>Difficulty: {gameLevel}</Text>
          <Text style={styles.winText}>Moves: {moves}</Text>
          {timer === "on" && (
            <Text style={styles.winText}>
              Time Left: {timeLeft}s
            </Text>
          )}
        </View>

        <Pressable
          style={styles.backBtn}
          onPress={() => router.replace("/")}
        >
          <Text style={styles.backText}>Back to Home</Text>
        </Pressable>
      </View>
    );
  }

  /* ================= GAME UI ================= */
  return (
    <View style={styles.container}>
      <Text style={styles.header}>
        {category.toUpperCase()} • {gameLevel} • Moves {moves}
      </Text>

      {timer === "on" && (
        <Text style={styles.timer}>{timeLeft}s</Text>
      )}

      <View style={styles.grid}>
        {cards.map(card => {
          const rotateY = card.rotate.interpolate({
            inputRange: [0, 1],
            outputRange: ["0deg", "180deg"],
          });

          return (
            <Pressable key={card.id} onPress={() => flipCard(card)}>
              <Animated.View
                style={[
                  styles.card,
                  {
                    width: cardSize,
                    height: cardSize,
                    opacity: card.opacity,
                    transform: [{ rotateY }],
                  },
                ]}
              >
                <Text style={styles.cardText}>
                  {card.flipped || card.matched
                    ? card.value
                    : "❔"}
                </Text>
              </Animated.View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 20,
    alignItems: "center",
  },
  header: {
    color: "#94a3b8",
    marginBottom: 8,
    letterSpacing: 1,
  },
  timer: {
    color: "#38bdf8",
    marginBottom: 14,
    fontWeight: "600",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  card: {
    margin: 8,
    backgroundColor: "#0f172a",
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  cardText: {
    fontSize: 30,
  },
  winContainer: {
    flex: 1,
    backgroundColor: "#020617",
    justifyContent: "center",
    alignItems: "center",
  },
  winTitle: {
    color: "#ffffff",
    fontSize: 24,
    marginBottom: 20,
  },
  scoreCard: {
    backgroundColor: "#0f172a",
    padding: 26,
    borderRadius: 22,
    alignItems: "center",
  },
  winText: {
    color: "#e5e7eb",
    marginVertical: 4,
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
    fontWeight: "600",
  },
});
