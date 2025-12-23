import { Audio, ResizeMode, Video } from "expo-av";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function CreateLoadingScreen() {
  const router = useRouter();
  const { topic } = useLocalSearchParams<{ topic: string }>();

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
    let mounted = true;

    const loadSound = async () => {
      const { sound } = await Audio.Sound.createAsync(
        require("../assets/sounds/game-loading-sound-effect-380367.mp3"),
        { isLooping: true, volume: 0.4 }
      );

      if (!mounted) return;
      soundRef.current = sound;
      await sound.playAsync();
    };

    loadSound();

    return () => {
      mounted = false;
      soundRef.current?.stopAsync();
      soundRef.current?.unloadAsync();
    };
  }, []);

  /* ================= NAVIGATION ================= */
  useEffect(() => {
    const timer = setTimeout(() => {
      soundRef.current?.stopAsync();
      router.replace({
        pathname: "/create-quiz",
        params: { topic },
      });
    }, 3000);

    return () => clearTimeout(timer);
  }, [topic]);

  return (
    <View style={styles.container}>
      <Video
        source={require("../assets/videos/loading.mp4")}
        style={StyleSheet.absoluteFill}
        resizeMode={ResizeMode.COVER}
        isLooping
        shouldPlay
        isMuted
      />

      <Text style={styles.text}>
        Creating and loading your quiz{dots}
      </Text>
    </View>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  text: {
    color: "#e5e7eb",
    fontSize: 15,
    letterSpacing: 1,
  },
});
