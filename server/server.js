
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("VoiceBuddy Learn server is running!");
});

app.post("/api/ask", async (req, res) => {
  try {
    const { subject, question } = req.body;

    if (!question) {
      return res.status(400).json({
        error: "Please enter a question."
      });
    }

    const response = await fetch(
      "http://127.0.0.1:11434/api/generate",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "llama3.2:3b",
          prompt: `You are VoiceBuddy, a friendly and patient teacher.
Teach the subject ${subject} in simple words.
Explain clearly with examples suitable for school students.

Student's question: ${question}`,
          stream: false
        })
      }
    );

    if (!response.ok) {
      throw new Error("Ollama could not generate an answer.");
    }

    const data = await response.json();

    res.json({
      answer: data.response
    });

  } catch (error) {
    console.error("VoiceBuddy error:", error.message);

    res.status(500).json({
      error: "Sorry, VoiceBuddy could not answer. Please check that Ollama is running."
    });
  }
});

app.listen(5000, () => {
  console.log("VoiceBuddy server running at http://localhost:5000");
});



