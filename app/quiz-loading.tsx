import { View, Text, StyleSheet } from "react-native";
import { Video, Audio, ResizeMode } from "expo-av";
import { useEffect, useRef, useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function QuizLoadingScreen() {
  const { topic } = useLocalSearchParams<{ topic: string }>();
  const router = useRouter();

  const soundRef = useRef<Audio.Sound | null>(null);
  const [dots, setDots] = useState("");

  /* ================= LOADING DOTS ================= */
  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => (prev.length >= 3 ? "" : prev + "."));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  /* ================= SOUND ================= */
  useEffect(() => {
    const loadSound = async () => {
      const { sound } = await Audio.Sound.createAsync(
        require("../assets/sounds/game-loading-sound-effect-380367.mp3"),
        { isLooping: true, volume: 0.4 }
      );
      soundRef.current = sound;
      await sound.playAsync();
    };

    loadSound();

    return () => {
      soundRef.current?.stopAsync();
      soundRef.current?.unloadAsync();
    };
  }, []);

  /* ================= NAVIGATION ================= */
  useEffect(() => {
    const timer = setTimeout(() => {
      soundRef.current?.stopAsync();
      router.replace({
        pathname: "/quiz",
        params: { topic },
      });
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Video
        source={require("../assets/videos/loading.mp4")}
        style={styles.video}
        resizeMode={ResizeMode.CONTAIN}
        shouldPlay
        isLooping
        isMuted
      />

      <Text style={styles.title}>ALL THE BEST</Text>

      <Text style={styles.text}>
        Preparing your quiz{dots}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  video: {
    width: 140,
    height: 140,
    aspectRatio: 1,
    marginBottom: 24,
  },

  title: {
    color: "#89a0a9ff",
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 2,
    marginBottom: 8,
  },

  text: {
    color: "#e5e7eb",
    fontSize: 14,
    letterSpacing: 1,
  },
});
