import { ResizeMode, Video } from "expo-av";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { fetchQuizTopics } from "../services/api";


export default function QuizzesScreen() {
  const [topics, setTopics] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  fetchQuizTopics()
    .then(data => {
      setTopics(data);
      setLoading(false);
    })
    .catch(err => {
      console.error("Quiz topic error:", err);
      setLoading(false);
    });
}, []);


  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.container}>
        <Video
          source={require("../../assets/videos/video1.mp4")}
          style={StyleSheet.absoluteFill}
          resizeMode={ResizeMode.COVER}
          isLooping
          shouldPlay
          isMuted
        />

        <View style={styles.overlay}>
          <Text style={styles.title}>
            Select the topic on which you wish to take the quiz
          </Text>

          {loading && (
            <ActivityIndicator size="large" color="#ffffff" />
          )}

          {!loading && (
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 120 }}
            >
              {topics.map((topic, index) => (
                <AnimatedCard key={index} title={topic} />
              ))}
            </ScrollView>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

function AnimatedCard({ title }: { title: string }) {
  const scale = useRef(new Animated.Value(1)).current;
  const router = useRouter();

  const onPressIn = () => {
    Animated.spring(scale, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    }).start();
  };

  const onPress = () => {
    router.push({
      pathname: "/quiz-loading",
      params: { topic: title },
    });
  };

  return (
    <Pressable
      onPress={onPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
    >
      <Animated.View style={[styles.card, { transform: [{ scale }] }]}>
        <Text style={styles.cardText}>{title}</Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 18,
    color: "#ffffff",
    textAlign: "center",
    marginBottom: 30,
    fontWeight: "600",
  },
  card: {
    backgroundColor: "#2c3b3aff",
    paddingVertical: 18,
    borderRadius: 14,
    marginVertical: 8,
    elevation: 4,
  },
  cardText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "500",
    textAlign: "center",
    letterSpacing: 0.5,
  },
});
