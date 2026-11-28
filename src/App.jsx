
import { useEffect, useRef, useState } from "react";
import "./App.css";

const LANGUAGES = {
  English: "en-IN",
  Hindi: "hi-IN",
  Telugu: "te-IN",
  Tamil: "ta-IN",
};

const QUIZZES = {
  Science: [
    ["What do plants absorb from sunlight?", ["Energy", "Sound", "Plastic", "Dust"], "Energy"],
    ["Which organ pumps blood?", ["Brain", "Heart", "Lungs", "Stomach"], "Heart"],
    ["What force pulls objects towards Earth?", ["Friction", "Gravity", "Magnetism", "Sound"], "Gravity"],
    ["What is water changing into vapour called?", ["Freezing", "Melting", "Evaporation", "Condensation"], "Evaporation"],
    ["Which gas do plants release during photosynthesis?", ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], "Oxygen"],
  ],
  Mathematics: [
    ["What is 5 + 3?", ["6", "7", "8", "9"], "8"],
    ["What is half of 10?", ["2", "5", "8", "10"], "5"],
    ["What is 3 × 4?", ["7", "10", "12", "14"], "12"],
    ["What is 15 - 6?", ["7", "8", "9", "10"], "9"],
    ["Which number is even?", ["3", "5", "7", "8"], "8"],
  ],
  ComputerScience: [
    ["What does CPU stand for?", ["Central Processing Unit", "Computer Personal Unit", "Central Power Utility", "Control Program Unit"], "Central Processing Unit"],
    ["Which device is used for typing?", ["Monitor", "Keyboard", "Speaker", "Printer"], "Keyboard"],
    ["Which of these is a programming language?", ["HTML", "Python", "Both", "None"], "Both"],
    ["What does the internet connect?", ["Only TVs", "Computers and devices", "Only books", "Only cars"], "Computers and devices"],
    ["Which device displays information?", ["Mouse", "Keyboard", "Monitor", "Microphone"], "Monitor"],
  ],
  "General Knowledge": [
    ["What is the capital of India?", ["Mumbai", "Chennai", "New Delhi", "Hyderabad"], "New Delhi"],
    ["How many planets are in our solar system?", ["7", "8", "9", "10"], "8"],
    ["Which is the largest ocean?", ["Indian", "Atlantic", "Arctic", "Pacific"], "Pacific"],
    ["Which planet do we live on?", ["Mars", "Venus", "Earth", "Jupiter"], "Earth"],
    ["What is the national animal of India?", ["Lion", "Tiger", "Elephant", "Peacock"], "Tiger"],
  ],
};

function App() {
  const [question, setQuestion] = useState("");
  const [language, setLanguage] = useState("English");
  const [subject, setSubject] = useState("Science");
  const [answer, setAnswer] = useState("");
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [loading, setLoading] = useState(false);

  const [quizStarted, setQuizStarted] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [quizScore, setQuizScore] = useState(0);

  const recognitionRef = useRef(null);
  const quiz = QUIZZES[subject] || [];

  const [quizHistory, setQuizHistory] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("voicebuddyQuizHistory") || "[]"
      );
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        "voicebuddyQuizHistory",
        JSON.stringify(quizHistory)
      );
    } catch {
      console.error("Could not save quiz history.");
    }
  }, [quizHistory]);

  const totalQuizzes = quizHistory.length;

  const averageScore = totalQuizzes
    ? Math.round(
        quizHistory.reduce((sum, item) => sum + item.percentage, 0) /
          totalQuizzes
      )
    : 0;

  const bestScore = totalQuizzes
    ? Math.max(...quizHistory.map((item) => item.percentage))
    : 0;

  function startListening() {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      return window.alert("Please use Google Chrome for voice input.");
    }

    const recognition = new SpeechRecognition();
    recognition.lang = LANGUAGES[language];
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setListening(true);

    recognition.onresult = (event) => {
      setQuestion(event.results[0][0].transcript);
    };

    recognition.onerror = () => {
      setListening(false);
      window.alert("Voice recognition failed. Please try again.");
    };

    recognition.onend = () => setListening(false);

    recognitionRef.current = recognition;

    try {
      recognition.start();
    } catch {
      setListening(false);
      window.alert("Microphone could not start. Please try again.");
    }
  }

  function stopListening() {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setListening(false);
  }

  async function askQuestion() {
    if (!question.trim()) {
      return window.alert("Please enter or speak a question first.");
    }

    window.speechSynthesis.cancel();
    setSpeaking(false);
    setLoading(true);
    setAnswer("");

    try {
      const response = await fetch("http://localhost:5000/api/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          subject,
          question: question.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not get an AI answer.");
      }

      setAnswer(
        data.answer || "I couldn't create an answer. Please try again."
      );
    } catch (error) {
      console.error("VoiceBuddy error:", error);
      setAnswer(
        error.message ||
          "Could not connect to VoiceBuddy AI. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  function speakAnswer() {
    if (!answer || loading) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(answer);
    utterance.lang = LANGUAGES[language];
    utterance.rate = 0.9;

    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    window.speechSynthesis.speak(utterance);
  }

  function stopSpeaking() {
    window.speechSynthesis.cancel();
    setSpeaking(false);
  }

  function clearQuestion() {
    stopSpeaking();
    stopListening();
    setQuestion("");
    setAnswer("");
    setLoading(false);
  }

  function startQuiz() {
    stopSpeaking();
    stopListening();

    setQuizStarted(true);
    setQuizCompleted(false);
    setCurrentQuestion(0);
    setSelectedOption(null);
    setScore(0);
    setQuizScore(0);
  }

  function nextQuestion() {
    if (selectedOption === null) return;

    const options = quiz[currentQuestion][1];
    const correctAnswer = quiz[currentQuestion][2];

    const newScore =
      score + (options[selectedOption] === correctAnswer ? 1 : 0);

    setScore(newScore);

    if (currentQuestion + 1 < quiz.length) {
      setCurrentQuestion((n) => n + 1);
      setSelectedOption(null);
      return;
    }

    const result = {
      id: Date.now(),
      subject,
      score: newScore,
      total: quiz.length,
      percentage: Math.round((newScore / quiz.length) * 100),
      date: new Date().toLocaleString(),
    };

    setQuizHistory((history) => [...history, result]);
    setQuizScore(newScore);
    setQuizCompleted(true);
    setQuizStarted(false);
  }

  function closeQuiz() {
    setQuizStarted(false);
    setQuizCompleted(false);
    setSelectedOption(null);
    setCurrentQuestion(0);
    setScore(0);
  }

  function clearHistory() {
    if (
      window.confirm("Are you sure you want to delete all quiz history?")
    ) {
      setQuizHistory([]);
    }
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <a className="brand" href="#home">
          <span className="brand-icon">✦</span>
          <span>
            VoiceBuddy <strong>Learn</strong>
          </span>
        </a>

        <div className="header-note">
          <span className="status-dot" />
          A friendly space to learn
        </div>
      </header>

      <main className="page-content" id="home">
        <section className="hero-section">
          <div className="hero-copy">
            <span className="eyebrow">
              INCLUSIVE LEARNING, YOUR WAY
            </span>

            <h1>
              Big questions.
              <br />
              <span>Simple answers.</span>
            </h1>

            <p>
              Learn at your own pace with a patient AI tutor.
              Ask by typing or speaking, then listen to the explanation.
            </p>

            <a className="hero-link" href="#learning">
              Start learning ↓
            </a>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="hero-orb">✦</div>
            <span className="floating-note note-one">Listen</span>
            <span className="floating-note note-two">Learn</span>
            <span className="floating-spark spark-one">✧</span>
            <span className="floating-spark spark-two">✦</span>
          </div>
        </section>

        <section className="learning-section panel" id="learning">
          <div className="section-heading">
            <div>
              <span className="eyebrow">YOUR PERSONAL AI TUTOR</span>
              <h2>What would you like to learn?</h2>
              <p>
                Choose a language and subject, then ask VoiceBuddy anything.
              </p>
            </div>
            <span className="heading-icon">✎</span>
          </div>

          <div className="settings-row">
            <label>
              Learning language
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option>English</option>
                <option>Hindi</option>
                <option>Telugu</option>
                <option>Tamil</option>
              </select>
            </label>

            <label>
              Subject
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              >
                <option value="Science">Science</option>
                <option value="Mathematics">Mathematics</option>
                <option value="ComputerScience">Computer Science</option>
                <option>General Knowledge</option>
              </select>
            </label>
          </div>

          <div className="voice-card">
            <div className={`voice-orb ${listening ? "is-listening" : ""}`}>
              🎙
            </div>

            <h3>{listening ? "I'm listening..." : "Speak your question"}</h3>
            <p>Tap the microphone and say what's on your mind.</p>

            <div className="voice-controls">
              <button
                className="button button-primary"
                onClick={startListening}
                disabled={listening}
              >
                {listening ? "Listening…" : "🎤 Start speaking"}
              </button>

              <button
                className="button button-secondary"
                onClick={stopListening}
                disabled={!listening}
              >
                Stop listening
              </button>
            </div>
          </div>

          <label className="question-label" htmlFor="student-question">
            Or type your question
          </label>

          <textarea
            id="student-question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="For example: Can you explain photosynthesis in simple words?"
            rows="4"
          />

          <div className="action-buttons">
            <button
              className="button button-primary"
              onClick={askQuestion}
              disabled={loading}
            >
              {loading ? "Thinking…" : "Ask VoiceBuddy →"}
            </button>

            <button
              className="button button-ghost"
              onClick={clearQuestion}
            >
              Clear question
            </button>
          </div>

          {loading && (
            <div className="answer-box loading-box" role="status">
              <span className="loading-dot" />
              VoiceBuddy is preparing a simple explanation…
            </div>
          )}

          {answer && !loading && (
            <div className="answer-box" aria-live="polite">
              <div className="answer-heading">
                <span className="answer-icon">✦</span>
                <div>
                  <span className="eyebrow">YOUR EXPLANATION</span>
                  <h3>VoiceBuddy says</h3>
                </div>
              </div>

             
<div className="answer-text">
  {answer.split("\n").map((line, index) => (
    <p key={index}>
      {line.split(/(\*\*.*?\*\*)/g).map((part, partIndex) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={partIndex}>{part.slice(2, -2)}</strong>
        ) : (
          part
        )
      )}
    </p>
  ))}
</div>


              <div className="answer-actions">
                <button
                  className="button button-primary"
                  onClick={speakAnswer}
                  disabled={speaking}
                >
                  {speaking ? "Speaking…" : "🔊 Listen to answer"}
                </button>

                <button
                  className="button button-secondary"
                  onClick={stopSpeaking}
                  disabled={!speaking}
                >
                  Stop audio
                </button>
              </div>
            </div>
          )}
        </section>

        <section className="quiz-section panel">
          <div className="section-heading">
            <div>
              <span className="eyebrow">PRACTISE WHAT YOU KNOW</span>
              <h2>Knowledge check</h2>
              <p>
                A few friendly questions help you remember what you've learned.
              </p>
            </div>
            <span className="heading-icon">✧</span>
          </div>

          {!quizStarted && !quizCompleted && (
            <div className="quiz-intro">
              <div className="quiz-intro-icon">✎</div>
              <div>
                <strong>{subject} quiz</strong>
                <p>{quiz.length} short questions · No pressure, just practice.</p>
              </div>
              <button
                className="button button-primary"
                onClick={startQuiz}
              >
                Start quiz →
              </button>
            </div>
          )}

          {quizStarted && quiz.length > 0 && (
            <div className="quiz-box">
              <div className="quiz-progress-row">
                <span>
                  Question {currentQuestion + 1} of {quiz.length}
                </span>
                <span>
                  {Math.round(
                    ((currentQuestion + 1) / quiz.length) * 100
                  )}%
                </span>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{
                    width: `${((currentQuestion + 1) / quiz.length) * 100}%`,
                  }}
                />
              </div>

              <h3>{quiz[currentQuestion][0]}</h3>

              <div className="quiz-options">
                {quiz[currentQuestion][1].map((option, index) => {
                  const correctIndex = quiz[currentQuestion][1].indexOf(
                    quiz[currentQuestion][2]
                  );

                  let cls = "";

                  if (selectedOption !== null && index === correctIndex) {
                    cls = "correct";
                  } else if (
                    selectedOption === index &&
                    index !== correctIndex
                  ) {
                    cls = "incorrect";
                  }

                  return (
                    <button
                      key={option}
                      className={`quiz-option ${cls}`}
                      onClick={() => setSelectedOption(index)}
                      disabled={selectedOption !== null}
                    >
                      <span className="option-letter">
                        {String.fromCharCode(65 + index)}
                      </span>
                      {option}
                      {cls === "correct" && (
                        <span className="option-mark">✓</span>
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div className="quiz-feedback">
                  <p>
                    {quiz[currentQuestion][1][selectedOption] ===
                    quiz[currentQuestion][2]
                      ? "✓ Correct! Well done."
                      : `Not quite. The correct answer is ${quiz[currentQuestion][2]}.`}
                  </p>

                  <button
                    className="button button-primary"
                    onClick={nextQuestion}
                  >
                    {currentQuestion === quiz.length - 1
                      ? "See my result →"
                      : "Next question →"}
                  </button>
                </div>
              )}
            </div>
          )}

          {quizCompleted && (
            <div className="quiz-result" aria-live="polite">
              <span className="result-spark">✦</span>
              <h3>Quiz complete. Well done!</h3>
              <p>
                You scored <strong>{quizScore} out of {quiz.length}</strong>.
              </p>
              <p className="result-message">
                {quizScore === quiz.length
                  ? "Perfect score! Amazing work."
                  : "Every question is a chance to learn. Keep going!"}
              </p>

              <div className="result-actions">
                <button
                  className="button button-primary"
                  onClick={startQuiz}
                >
                  Try again
                </button>
                <button
                  className="button button-secondary"
                  onClick={closeQuiz}
                >
                  Close result
                </button>
              </div>
            </div>
          )}
        </section>

        <section className="dashboard-section panel">
          <div className="dashboard-heading">
            <div>
              <span className="eyebrow">
                A LITTLE PROGRESS GOES A LONG WAY
              </span>
              <h2>My learning progress</h2>
            </div>
            <span className="dashboard-spark">✦</span>
          </div>

          <div className="dashboard-stats">
            <div className="stat-card">
              <span className="stat-icon">📝</span>
              <strong>{totalQuizzes}</strong>
              <span>Quizzes taken</span>
            </div>

            <div className="stat-card">
              <span className="stat-icon">◎</span>
              <strong>{averageScore}%</strong>
              <span>Average score</span>
            </div>

            <div className="stat-card">
              <span className="stat-icon">☆</span>
              <strong>{bestScore}%</strong>
              <span>Best score</span>
            </div>
          </div>

          <div className="history-heading">
            <h3>Recent quiz activity</h3>
            {quizHistory.length > 0 && (
              <span>
                {quizHistory.length}{" "}
                {quizHistory.length === 1 ? "attempt" : "attempts"}
              </span>
            )}
          </div>

          {quizHistory.length === 0 ? (
            <p className="empty-history">
              Your quiz activity will appear here after your first quiz.
              You're ready when you are!
            </p>
          ) : (
            <>
              <ul className="history-list">
                {[...quizHistory].reverse().slice(0, 5).map((item) => (
                  <li key={item.id}>
                    <span className="history-details">
  <strong>{item.subject}</strong>
  <small>{item.date}</small>
</span>
                    <span className="history-score">
                      {item.score}/{item.total} · {item.percentage}%
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className="button button-ghost clear-history"
                onClick={clearHistory}
              >
                Clear quiz history
              </button>
            </>
          )}
        </section>
      </main>

      <footer className="app-footer">
        <span className="footer-brand">✦ VoiceBuddy Learn</span>
        <span>Inclusive education, one question at a time.</span>
      </footer>
    </div>
  );
}

export default App;

