# 📱 PineSphere Assessment – Quiz & Flashcard App

**Created by:** Tejaswini R P  
**Roll No:** 23AD060  

---

## 📌 Project Overview

This project is a full-stack mobile application built using Expo (React Native) for the frontend and FastAPI for the backend.  
It provides an interactive learning experience through quizzes and flashcards and is fully runnable as an Android app using Expo EAS.

---

## 🧩 Features

### Quiz Module
- Topic-based quizzes
- Multiple-choice questions
- Timer-based flow
- Animated transitions
- Result summary screen

### Flashcard Memory Game
- Categories: Animals, Birds, Instruments
- Difficulty levels: Easy, Medium, Hard
- Optional timer mode
- Sound effects and haptic feedback

### Progress Page
- UI-only progress visualization
- Graph-style progress bars
- Back navigation

---

## 🛠️ Tech Stack

### Frontend
- Expo (React Native)
- TypeScript
- Expo Router
- Expo AV (Video & Audio)
- React Native Animated API

### Backend
- FastAPI
- Python
- REST APIs
- In-memory data storage

### Build & Deployment
- Expo CLI
- EAS CLI
- Android Preview Build

---

## 📁 Project Structure

```
app/
 ├── (tabs)/
 │   ├── quizzes.tsx
 │   ├── quiz.tsx
 │   ├── flashcards.tsx
 │   ├── flashcard-play.tsx
 │   └── progress.tsx
 ├── services/
 │   └── api.ts
 ├── data/
 │   └── flashcardData.ts
assets/
backend/
 └── app.py
```

---

## ▶️ Running the Project

### Backend
```bash
cd backend
pip install fastapi uvicorn
uvicorn app:app --reload
```

### Frontend
```bash
npm install
npx expo start
```

---

## 📦 Android App Build (EAS)

```bash
npx expo login
eas build --platform android --profile preview
```

Scan the generated QR code to install the app on your Android device.

---

## 🎓 Learning Outcomes

- Full-stack development
- API integration
- Mobile app deployment
- Debugging platform-specific issues

---

## 👩‍💻 Author

**Tejaswini R P**  
**Roll No:** 23AD060  


