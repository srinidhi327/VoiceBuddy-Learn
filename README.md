# 🎓 VoiceBuddy Learn

### Inclusive Education Through AI-Powered Voice Learning

VoiceBuddy Learn is an AI-powered learning assistant designed to make education more accessible, interactive, and enjoyable. Students can ask questions by typing or speaking, receive simple explanations, listen to answers, and practise what they learn through interactive quizzes.

---

## 🌟 The Problem

Every student learns differently. Some students find traditional text-based learning difficult, while others benefit from hearing explanations or learning at their own pace.

Traditional learning methods may not always support different learning preferences and accessibility needs.

VoiceBuddy Learn aims to make learning more inclusive by combining AI-powered explanations, voice interaction, and interactive practice in one platform.

## 💡 Our Solution

VoiceBuddy Learn provides a friendly AI tutor that helps students understand topics using simple, student-friendly language.

It combines AI-generated explanations, voice-based interaction, text-to-speech, quizzes, and learning progress tracking to create an engaging learning experience.

## ✨ Key Features

- **AI Learning Assistant:** Ask questions and receive simple, student-friendly explanations.
- **Voice Input:** Speak questions instead of typing.
- **Text-to-Speech:** Listen to AI-generated explanations.
- **Multiple Subjects:** Explore subjects such as Science and Mathematics.
- **Interactive Quizzes:** Test your understanding with short quizzes.
- **Learning Dashboard:** Track quiz attempts, average scores, and best scores.
- **Quiz History:** Review previous quiz results.
- **Accessible Learning Experience:** Supports different learning preferences through text and voice interaction.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend user interface |
| Vite | Development and build tool |
| CSS | Styling and responsive design |
| Node.js | Backend runtime |
| Express.js | Backend API |
| Ollama | Runs the local AI model |
| Llama 3.2 (3B) | Generates AI explanations |
| Web Speech API | Voice input and spoken answers |
| Local Storage | Saves quiz history and learning activity |

## 🏗️ Project Structure

```text
VoiceBuddy-Learn/
│
├── public/
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── server/
│   ├── server.js
│   ├── package.json
│   └── Dockerfile
│
├── Dockerfile
├── docker-compose.yml
├── package.json
├── README.md
└── .gitignore
```

## 🚀 Getting Started

### Prerequisites

Install the following software:

- Node.js (version 22 recommended)
- npm
- Ollama
- Git (optional)

### 1. Clone the repository

```bash
git clone https://github.com/srinidhi327/VoiceBuddy-Learn.git
cd VoiceBuddy-Learn
```

### 2. Install frontend dependencies

From the main project folder, run:

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd server
npm install
```

Return to the main project folder after installation:

```bash
cd ..
```

### 4. Download the AI model

Make sure Ollama is installed and running.

Download the Llama 3.2 model:

```bash
ollama pull llama3.2:3b
```

### 5. Start the backend

Open a terminal in the `server` folder and run:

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

On Windows PowerShell, if npm commands are blocked, use:

```powershell
npm.cmd run dev
```

Open the application in your browser:

`http://localhost:5173`

## 🐳 Running with Docker

Make sure Docker Desktop is installed and running.

From the main project folder, run:

```bash
docker compose up --build
```

The application services use these ports:

- **Frontend:** `http://localhost:5174`
- **Backend:** `http://localhost:5000`

To stop the containers, run:

```bash
docker compose down
```

**AI model requirement:** VoiceBuddy Learn uses Ollama and the `llama3.2:3b` model to generate AI responses. For Docker-based use, Ollama must be installed and running on the host computer, and the backend container must be configured to reach the host Ollama service. The frontend and backend containers starting successfully does not by itself confirm that AI responses are working.

## 📚 How to Use

1. Open VoiceBuddy Learn in your browser.
2. Select your preferred subject.
3. Type a question or use the microphone.
4. Receive a simple explanation from the AI tutor.
5. Listen to the explanation using the audio feature.
6. Complete a quiz to test your understanding.
7. Track your performance in the learning dashboard.
8. Review previous attempts through quiz history.

## 🎯 Inclusive Education

VoiceBuddy Learn focuses on making education more accessible through:

- Voice-based question input.
- Spoken explanations.
- Simple and understandable learning content.
- Interactive quizzes for practice.
- Self-paced learning support.

The goal is to support different learning preferences and encourage students to learn with confidence.

## 🔮 Future Enhancements

- Support for more regional languages.
- Additional subjects and learning levels.
- Personalised learning recommendations.
- Improved accessibility features.
- Teacher and student progress reports.
- Online deployment for wider access.

## 👩‍💻 Project Status

VoiceBuddy Learn is a functional AI-powered learning assistant prototype.

It currently uses a locally running Ollama model for AI-generated responses and provides voice interaction, quizzes, and learning progress tracking.

## ❤️ Acknowledgements

Built with React, Node.js, Express, Ollama, and modern web technologies.

**Made with ❤️ to make learning more inclusive.**