import express from "express";
import AptitudeQuestion from "../models/AptitudeQuestion";
import Groq from "groq-sdk";

const router = express.Router();

/*
----------------------------------------
GET TEST QUESTIONS BY TOPIC
----------------------------------------
*/
router.get("/test", async (req, res) => {
  try {
    const { topic, category } = req.query;

    const filter: any = {};

    if (category) filter.category = category;
    if (topic) filter.topic = topic;

    // Just fetch all questions for that topic (you store exactly 25)
    const questions = await AptitudeQuestion.find(filter);

    if (questions.length === 0) {
      return res.status(404).json({
        message: `No questions found for topic: ${topic}`
      });
    }

    res.json(questions);

  } catch (err) {
    console.error("Error fetching questions:", err);
    res.status(500).json({ message: "Error fetching questions" });
  }
});

/*
----------------------------------------
GET TOPIC PROGRESS
----------------------------------------
*/
router.get("/progress", async (req, res) => {
  try {
    const result = await AptitudeQuestion.aggregate([
      {
        $group: {
          _id: {
            category: "$category",
            topic: "$topic"
          },
          total: { $sum: 1 }
        }
      }
    ]);

    const formatted: any = {};

    result.forEach((item: any) => {
      const category = item._id.category;
      const topic = item._id.topic;

      if (!formatted[category]) formatted[category] = {};

      formatted[category][topic] = {
        total: item.total,
        solved: 0
      };
    });

    res.json(formatted);

  } catch (err) {
    console.error("Error fetching progress:", err);
    res.status(500).json({ message: "Error fetching progress" });
  }
});

/*
----------------------------------------
AI EXPLANATION USING GROQ
----------------------------------------
*/
router.post("/explanation", async (req, res) => {
  try {
    const { question, options, answer } = req.body;

    if (!question || !options || answer === undefined) {
      return res.status(400).json({ message: "Invalid question payload" });
    }

    if (!Array.isArray(options)) {
      return res.status(400).json({ message: "Options must be an array" });
    }

    const apiKey = process.env.VITE_GROQ_API_KEY;

    if (!apiKey) throw new Error("VITE_GROQ_API_KEY not found in .env");

    const groq = new Groq({ apiKey });

    const prompt = `
Explain this aptitude question step by step.

Question:
${question}

Options:
${options.join("\n")}

Correct Answer:
${options[answer]}
`;

    const result = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 512,
      temperature: 0.5
    });

    const explanation =
      result.choices[0]?.message?.content || "No explanation available.";

    res.json({ explanation });

  } catch (error: any) {
    console.error("EXPLANATION ERROR:", error);
    res.status(500).json({
      message: "Explanation generation failed",
      error: error.message
    });
  }
});

export default router;