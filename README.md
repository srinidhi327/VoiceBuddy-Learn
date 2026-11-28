# 🎓 VoiceBuddy Learn

### Inclusive Education Through AI-Powered Voice Learning

VoiceBuddy Learn is an AI-powered learning assistant designed to make education more accessible, interactive, and enjoyable. Students can ask questions by typing or speaking, receive simple explanations, listen to answers, and practise what they learn through quizzes.

## 🌟 Problem Statement

Every student learns differently. Some students find traditional text-based learning difficult, while others benefit from hearing explanations or learning at their own pace.

VoiceBuddy Learn aims to make learning more inclusive by providing an interactive AI tutor with voice-based learning support.

## 💡 Our Solution

VoiceBuddy Learn provides a friendly AI tutor that helps students understand topics in simple language. It combines AI-generated explanations, voice interaction, and quizzes in one learning platform.

## ✨ Key Features

- **AI Learning Assistant:** Ask questions and receive simple, student-friendly explanations.
- **Voice Input:** Speak questions instead of typing.
- **Text-to-Speech:** Listen to AI-generated explanations.
- **Multiple Subjects:** Learn subjects such as Science and Mathematics.
- **Interactive Quizzes:** Test your understanding with short quizzes.
- **Learning Dashboard:** Track quiz attempts, average scores, and best scores.
- **Quiz History:** Review previous quiz results.
- **Accessible Learning Experience:** Designed to support different learning preferences.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend user interface |
| Vite | Development and build tool |
| CSS | Styling and responsive design |
| Node.js | Backend runtime |
| Express.js | Backend API |
| Ollama | Runs the local AI model |
| Llama 3.2 (3B) | AI-generated explanations |
| Web Speech API | Voice input and spoken answers |
| Local Storage | Saves quiz history |

## 🚀 Getting Started

### Prerequisites

Install the following:

- Node.js and npm
- Ollama
- Git (optional, for repository management)

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd VoiceBuddy-Learn
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd server
npm install
```

### 4. Download the AI model

Make sure Ollama is installed and running. Download the model:

```bash
ollama pull llama3.2:3b
```

### 5. Start the backend

From the `server` folder, run:

```bash
node server.js
```

The backend runs at:

`http://localhost:5000`

### 6. Start the frontend

Open a second terminal in the main project folder and run:

```bash
npm run dev
```

Open the local URL shown in your terminal, usually:

`http://localhost:5173`

## 📚 How to Use

1. Open VoiceBuddy Learn in your browser.
2. Select your preferred learning language and subject.
3. Type a question or use the microphone.
4. Receive an explanation from the AI tutor.
5. Listen to the explanation using the audio button.
6. Complete a quiz to test your understanding.
7. Track your progress in the learning dashboard.

## 🎯 Hackathon Theme

**Inclusive Education**

VoiceBuddy Learn explores how AI and voice-based interaction can make learning more accessible, personalised, and engaging for students.

## 🔮 Future Enhancements

- More regional language support.
- More subjects and learning levels.
- Personalised learning recommendations.
- Improved accessibility features.
- Teacher and student progress reports.
- Online deployment for wider access.

## 👩‍💻 Project Status

VoiceBuddy Learn is a working hackathon prototype. It currently uses a locally running Ollama model for AI responses.

## 📌 Acknowledgements

Built as a prototype for the Wispr x Scaler Hackathon – Round 2.

**Made with ❤️ to make learning more inclusive.**