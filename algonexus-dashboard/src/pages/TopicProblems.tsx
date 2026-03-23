import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

import ProgressBar from "@/components/ProgressBar";
import SectionContainer from "@/components/SectionContainer";
import GradientButton from "@/components/GradientButton";

interface Problem {
  _id: string;
  title: string;
  difficulty: "easy" | "medium" | "hard";
  link: string;
  subtopic: string;
}

const TopicProblems = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [problems, setProblems] = useState<Problem[]>([]);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [openSubtopic, setOpenSubtopic] = useState<Record<string, boolean>>({});

  // Unique key per user per topic
  const storageKey = user ? `progress-${user.uid}-${id}` : null;

  useEffect(() => {
    fetchProblems();
  }, [id, user]);

  const fetchProblems = async () => {
    try {
      const serviceCompanies = ["TCS", "Infosys", "Wipro", "Cognizant", "Tech Mahindra", "Accenture"];
      const res = await fetch(
        serviceCompanies.includes(id || "")
          ? `http://localhost:5000/api/problems/company/${id}`
          : `http://localhost:5000/api/problems/topic/${id}`
      );
      const data = await res.json();
      setProblems(data);

      // Load progress for this specific user
      if (storageKey) {
        const saved = localStorage.getItem(storageKey);
        setChecked(saved ? JSON.parse(saved) : {});
      } else {
        setChecked({}); // New/logged-out user → 0% progress
      }
    } catch (error) {
      console.error("Error fetching problems", error);
    }
  };

  const toggleCheck = (problemId: string) => {
    // Require login to mark problems
    if (!user) {
      navigate("/login");
      return;
    }

    const updated = { ...checked, [problemId]: !checked[problemId] };
    setChecked(updated);

    if (storageKey) {
      localStorage.setItem(storageKey, JSON.stringify(updated));
    }
  };

  const toggleSubtopic = (subtopic: string) => {
    setOpenSubtopic({ ...openSubtopic, [subtopic]: !openSubtopic[subtopic] });
  };

  const solvedCount = Object.values(checked).filter(Boolean).length;
  const progress = problems.length ? (solvedCount / problems.length) * 100 : 0;

  const grouped: Record<string, Problem[]> = {};
  problems.forEach((p) => {
    if (!grouped[p.subtopic]) grouped[p.subtopic] = [];
    grouped[p.subtopic].push(p);
  });

  return (
    <div className="pt-24 pb-12 px-4 max-w-6xl mx-auto">

      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition mb-6"
      >
        <span className="text-lg">←</span>
        <span>Back</span>
      </button>

      <SectionContainer
        title={`${id} Problems`}
        description="Practice problems by subtopic"
      >
        {/* Overall Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-muted-foreground">
              Progress: {solvedCount} / {problems.length} solved
            </p>
            {!user && (
              <span className="text-xs text-yellow-400 bg-yellow-400/10 px-2 py-1 rounded-full">
                🔒 Login to save progress
              </span>
            )}
          </div>
          <ProgressBar value={progress} />
        </div>

        {Object.entries(grouped).map(([subtopic, probs]) => {
          const solved = probs.filter((p) => checked[p._id]).length;
          const percent = probs.length ? (solved / probs.length) * 100 : 0;

          return (
            <div key={subtopic} className="border-b border-muted py-4">
              {/* Subtopic Header */}
              <button
                onClick={() => toggleSubtopic(subtopic)}
                className="w-full flex items-center gap-4 text-left hover:bg-muted/20 p-2 rounded-md transition"
              >
                <span className="text-sm">{openSubtopic[subtopic] ? "▼" : "▶"}</span>
                <span className="font-medium flex-1">{subtopic}</span>
                <div className="w-48">
                  <ProgressBar value={percent} />
                </div>
                <span className="text-sm text-muted-foreground w-14 text-right">
                  {solved} / {probs.length}
                </span>
              </button>

              {/* Problems List */}
              {openSubtopic[subtopic] && (
                <ul className="mt-3 ml-6 space-y-2">
                  {probs.map((problem) => (
                    <li
                      key={problem._id}
                      className="flex items-center justify-between bg-muted/20 px-4 py-3 rounded-lg"
                    >
                      {/* Left Side */}
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={!!checked[problem._id]}
                          onChange={() => toggleCheck(problem._id)}
                          className="cursor-pointer accent-purple-500 w-4 h-4"
                        />
                        <span
                          className={`font-medium text-sm ${
                            checked[problem._id]
                              ? "line-through text-muted-foreground"
                              : ""
                          }`}
                        >
                          {problem.title}
                        </span>
                      </div>

                      {/* Right Side */}
                      <div className="flex items-center gap-3">
                        <span
                          className={`text-xs px-2 py-1 rounded ${
                            problem.difficulty === "easy"
                              ? "bg-green-500/20 text-green-400"
                              : problem.difficulty === "medium"
                              ? "bg-yellow-500/20 text-yellow-400"
                              : "bg-red-500/20 text-red-400"
                          }`}
                        >
                          {problem.difficulty}
                        </span>
                        <GradientButton
                          size="sm"
                          onClick={() => window.open(problem.link, "_blank")}
                        >
                          Solve
                        </GradientButton>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </SectionContainer>
    </div>
  );
};

export default TopicProblems;