import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

const AptitudeTest = () => {
  const navigate = useNavigate();
  const { topic } = useParams();
  const { user } = useAuth();
  const decodedTopic = decodeURIComponent(topic || "");

  const [questions, setQuestions] = useState<any[]>([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<any>({});
  const [review, setReview] = useState<any>({});
  const [timeLeft, setTimeLeft] = useState(900); // ✅ 15 minutes
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [start, setStart] = useState(false);
  const [loading, setLoading] = useState(true);

  const [explanations, setExplanations] = useState<{ [key: number]: string }>({});
  const [loadingExplain, setLoadingExplain] = useState<{ [key: number]: boolean }>({});

  /* FETCH QUESTIONS */
  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/aptitude/test?topic=${decodedTopic}`)
      .then(res => {
        setQuestions(res.data || []);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [decodedTopic]);

  /* TIMER */
  useEffect(() => {
    if (!start) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          submitTest();
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [start]);

  /* SELECT OPTION */
  const selectOption = (index: number) => {
    setAnswers({ ...answers, [current]: index });
  };

  /* MARK FOR REVIEW */
  const markReview = () => {
    setReview({ ...review, [current]: !review[current] });
  };

  /* NAVIGATION */
  const next = () => {
    if (current < questions.length - 1) setCurrent(current + 1);
  };

  const prev = () => {
    if (current > 0) setCurrent(current - 1);
  };

  /* SUBMIT TEST + SAVE SCORE */
  const submitTest = () => {
    let correct = 0;
    questions.forEach((q, i) => {
      if (answers[i] === q.answer) correct++;
    });

    setScore(correct);
    setSubmitted(true);

    // ── Save score to localStorage ──
    if (user) {
      const key = `aptitude_scores_${user.uid}`;
      const existing = localStorage.getItem(key);
      const scores = existing ? JSON.parse(existing) : [];

      const newEntry = {
        topic: decodedTopic,
        score: correct,
        total: questions.length,
        percentage: Math.round((correct / questions.length) * 100),
        date: new Date().toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
        timestamp: Date.now(),
      };

      const updated = [newEntry, ...scores].slice(0, 20);
      localStorage.setItem(key, JSON.stringify(updated));
    }
  };

  /* EXPLANATION */
  const getExplanation = async (index: number) => {
    const q = questions[index];
    setLoadingExplain(prev => ({ ...prev, [index]: true }));
    try {
      const res = await axios.post(
        "http://localhost:5000/api/aptitude/explanation",
        {
          question: q.question,
          options: q.options,
          answer: q.answer,
        }
      );
      setExplanations(prev => ({ ...prev, [index]: res.data.explanation }));
    } catch (err) {
      console.error(err);
      setExplanations(prev => ({ ...prev, [index]: "Failed to get explanation." }));
    }
    setLoadingExplain(prev => ({ ...prev, [index]: false }));
  };

  // ── Timer color — red when less than 2 mins left ──
  const timerColor = timeLeft <= 120 ? "text-red-400" : "text-green-400";

  if (loading) {
    return (
      <div className="pt-28 p-10 flex items-center gap-3">
        <div className="w-6 h-6 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />
        Loading Test...
      </div>
    );
  }

  /* START SCREEN */
  if (!start) {
    return (
      <div className="pt-28 p-10 max-w-xl mx-auto">
        <div
          className="rounded-2xl p-8"
          style={{
            background: "#13151f",
            border: "1px solid rgba(139,92,246,0.3)",
          }}
        >
          <h1 className="text-2xl font-bold mb-2">Aptitude Test</h1>
          <p className="text-muted-foreground mb-6">
            Topic: <span className="text-purple-400 font-semibold">{decodedTopic}</span>
          </p>

          <ul className="space-y-3 mb-8">
            <li className="flex items-center gap-3 text-sm">
              <span className="text-purple-400">📝</span>
              Total Questions: <span className="font-semibold ml-1">{questions.length}</span>
            </li>
            <li className="flex items-center gap-3 text-sm">
              <span className="text-purple-400">⏱</span>
              {/* ✅ Updated to 15 Minutes */}
              Total Time: <span className="font-semibold ml-1">15 Minutes</span>
            </li>
            <li className="flex items-center gap-3 text-sm">
              <span className="text-green-400">✅</span>
              No negative marking
            </li>
            <li className="flex items-center gap-3 text-sm">
              <span className="text-yellow-400">⚠️</span>
              Do not refresh during test
            </li>
          </ul>

          <div className="flex gap-4">
            <button
              className="px-6 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-white text-sm transition"
              onClick={() => navigate(-1)}
            >
              Back
            </button>
            <button
              className="px-6 py-2 rounded-lg text-white text-sm transition"
              style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
              onClick={() => setStart(true)}
            >
              Start Test
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* RESULT SCREEN */
  if (submitted) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="pt-28 p-10 max-w-3xl mx-auto">

        {/* Score Summary */}
        <div
          className="rounded-2xl p-6 mb-8 text-center"
          style={{
            background: "#13151f",
            border: "1px solid rgba(139,92,246,0.3)",
          }}
        >
          <h1 className="text-2xl font-bold mb-2">Test Completed! 🎉</h1>
          <p className="text-muted-foreground mb-4">Topic: {decodedTopic}</p>

          <div className="text-5xl font-bold text-purple-400 mb-2">
            {score}/{questions.length}
          </div>
          <div className="text-lg text-muted-foreground mb-4">
            {percentage}% Score
          </div>

          <div
            className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${
              percentage >= 80
                ? "bg-green-500/20 text-green-400"
                : percentage >= 50
                ? "bg-yellow-500/20 text-yellow-400"
                : "bg-red-500/20 text-red-400"
            }`}
          >
            {percentage >= 80
              ? "🌟 Excellent!"
              : percentage >= 50
              ? "👍 Good effort!"
              : "📚 Keep practicing!"}
          </div>

          {user && (
            <p className="text-xs text-green-400 mt-3">
              ✅ Score saved to your dashboard
            </p>
          )}

          <div className="flex gap-3 justify-center mt-6">
            <button
              onClick={() => navigate("/aptitude")}
              className="px-5 py-2 rounded-lg bg-gray-700 text-white text-sm hover:bg-gray-600 transition"
            >
              Back to Aptitude
            </button>
            <button
              onClick={() => navigate("/dashboard")}
              className="px-5 py-2 rounded-lg text-white text-sm transition"
              style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
            >
              View Dashboard
            </button>
          </div>
        </div>

        {/* Question Review */}
        <h2 className="text-xl font-bold mb-4">Question Review</h2>
        {questions.map((q, i) => {
          const userAnswer = answers[i];
          const correct = q.answer;
          const isCorrect = userAnswer === correct;

          return (
            <div
              key={i}
              className="border rounded-xl p-4 mb-4"
              style={{
                borderColor: isCorrect
                  ? "rgba(34,197,94,0.3)"
                  : "rgba(239,68,68,0.3)",
                background: isCorrect
                  ? "rgba(34,197,94,0.05)"
                  : "rgba(239,68,68,0.05)",
              }}
            >
              <p className="font-semibold mb-2">
                Q{i + 1}. {q.question}
              </p>

              <p className={isCorrect ? "text-green-400" : "text-red-400"}>
                Your Answer:{" "}
                {q.options?.[userAnswer] ?? (
                  <span className="text-gray-400">Not Answered</span>
                )}
                {isCorrect ? " ✅" : " ❌"}
              </p>

              {!isCorrect && (
                <p className="text-green-400">
                  Correct Answer: {q.options?.[correct]}
                </p>
              )}

              <button
                className="mt-3 text-sm text-blue-400 hover:text-blue-300 underline transition"
                onClick={() => getExplanation(i)}
                disabled={loadingExplain[i]}
              >
                {loadingExplain[i] ? "Generating..." : "Get AI Explanation"}
              </button>

              {explanations[i] && (
                <p className="mt-2 text-gray-300 text-sm whitespace-pre-line bg-white/5 rounded-lg p-3">
                  {explanations[i]}
                </p>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  const q = questions[current];

  /* TEST SCREEN */
  return (
    <div className="pt-28 px-6 flex gap-8">

      {/* LEFT SIDE */}
      <div className="flex-1">
        <h2 className="text-xl font-bold">
          Question {current + 1} / {questions.length}
        </h2>

        <p className="mt-4">{q.question}</p>

        <div className="mt-6 space-y-3">
          {q.options?.map((opt: string, i: number) => (
            <button
              key={i}
              className={`block border p-3 w-full text-left rounded-lg transition ${
                answers[current] === i
                  ? "bg-purple-600/30 border-purple-500 text-white"
                  : "hover:bg-white/5"
              }`}
              onClick={() => selectOption(i)}
            >
              {opt}
            </button>
          ))}
        </div>

        <div className="flex gap-4 mt-6 flex-wrap">
          <button
            className="px-4 py-2 border rounded-lg hover:bg-white/5 transition"
            onClick={prev}
          >
            Previous
          </button>
          <button
            className="px-4 py-2 border rounded-lg hover:bg-white/5 transition"
            onClick={next}
          >
            Next
          </button>
          <button
            className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg transition"
            onClick={markReview}
          >
            Mark for Review
          </button>
          <button
            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition"
            onClick={submitTest}
          >
            Submit Test
          </button>
        </div>

        {/* ✅ Timer turns red when less than 2 minutes left */}
        <p className={`mt-6 text-lg font-mono font-bold ${timerColor}`}>
          ⏱ {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, "0")}
        </p>
      </div>

      {/* RIGHT PANEL */}
      <div className="w-64 border rounded-xl p-4 h-fit sticky top-28">
        <h3 className="font-bold mb-3">Question Palette</h3>

        <div className="grid grid-cols-5 gap-2 mb-4">
          {questions.map((_, i) => {
            let color = "bg-gray-600";
            if (answers[i] !== undefined) color = "bg-green-500";
            if (review[i]) color = "bg-yellow-500";
            if (i === current) color = "bg-blue-500";

            return (
              <button
                key={i}
                className={`${color} text-white p-2 rounded-lg text-sm font-medium transition`}
                onClick={() => setCurrent(i)}
              >
                {i + 1}
              </button>
            );
          })}
        </div>

        <div className="text-xs space-y-1.5 text-muted-foreground">
          <p><span className="inline-block w-3 h-3 bg-gray-600 mr-2 rounded-sm"></span>Not Visited</p>
          <p><span className="inline-block w-3 h-3 bg-green-500 mr-2 rounded-sm"></span>Answered</p>
          <p><span className="inline-block w-3 h-3 bg-yellow-500 mr-2 rounded-sm"></span>Marked Review</p>
          <p><span className="inline-block w-3 h-3 bg-blue-500 mr-2 rounded-sm"></span>Current</p>
        </div>

        {/* ✅ Timer also shown in right panel */}
        <div className="mt-4 pt-4 border-t border-white/10 text-center">
          <p className="text-xs text-muted-foreground mb-1">Time Remaining</p>
          <p className={`text-xl font-mono font-bold ${timerColor}`}>
            {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, "0")}
          </p>
        </div>
      </div>

    </div>
  );
};

export default AptitudeTest;