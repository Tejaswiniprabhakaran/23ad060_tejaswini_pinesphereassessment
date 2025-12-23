const BASE_URL = "http://127.0.0.1:8000";

/* ================= HEALTH ================= */

export async function healthCheck() {
  const res = await fetch(`${BASE_URL}/health`);
  return res.json();
}

/* ================= FLASHCARDS ================= */

export async function fetchFlashcardCategories() {
  const res = await fetch(`${BASE_URL}/flashcards/categories`);
  return res.json();
}

export async function fetchFlashcardsByCategory(category: string) {
  const res = await fetch(
    `${BASE_URL}/flashcards/${encodeURIComponent(category)}`
  );
  return res.json();
}

export async function submitFlashcardResult(won: boolean) {
  const res = await fetch(`${BASE_URL}/flashcards/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ won }),
  });

  return res.json();
}


/* ================= QUIZ ================= */

export async function fetchQuizTopics(): Promise<string[]> {
  const res = await fetch(`${BASE_URL}/quiz/topics`);
  if (!res.ok) throw new Error("Failed to fetch quiz topics");
  return res.json();
}

export async function fetchQuizByTopic(topic: string): Promise<{
  topic: string;
  questions: any[];
}> {
  const res = await fetch(
    `${BASE_URL}/quiz/${encodeURIComponent(topic)}`
  );
  if (!res.ok) throw new Error("Failed to fetch quiz questions");
  return res.json();
}
