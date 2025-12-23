import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "APP_PROGRESS";

export type ProgressData = {
  quizzesPlayed: number;
  quizScore: number;
  flashcardsPlayed: number;
};

export const getProgress = async (): Promise<ProgressData> => {
  const data = await AsyncStorage.getItem(KEY);
  return data
    ? JSON.parse(data)
    : { quizzesPlayed: 0, quizScore: 0, flashcardsPlayed: 0 };
};

export const saveQuizResult = async (score: number) => {
  const progress = await getProgress();
  progress.quizzesPlayed += 1;
  progress.quizScore += score;
  await AsyncStorage.setItem(KEY, JSON.stringify(progress));
};

export const saveFlashcardWin = async () => {
  const progress = await getProgress();
  progress.flashcardsPlayed += 1;
  await AsyncStorage.setItem(KEY, JSON.stringify(progress));
};
