import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

import GlassCard from "@/components/GlassCard";
import ProgressBar from "@/components/ProgressBar";
import GradientButton from "@/components/GradientButton";
import SectionContainer from "@/components/SectionContainer";

import { Building2, Code2 } from "lucide-react";

interface Topic {
  _id: string;
  name: string;
  difficulty: "easy" | "medium" | "hard";
  totalQuestions: number;
  progress: number;
}

interface Company {
  _id: string;
  name: string;
  type: "product" | "service";
  questions: number;
}

const Index = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();

  const [topics, setTopics] = useState<Topic[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    if (loading) return;
    fetchTopics();
    fetchCompanies();
  }, [user, loading]);

  const fetchTopics = async () => {
    try {
      setFetching(true);
      const res = await fetch("http://localhost:5000/api/topics");
      const data = await res.json();

      const updatedTopics = data.map((topic: any) => {
        if (!user) return { ...topic, progress: 0 };

        const key = `progress-${user.uid}-${topic.name}`;
        const saved = localStorage.getItem(key);

        if (!saved) return { ...topic, progress: 0 };

        const checked = JSON.parse(saved);
        const solved = Object.values(checked).filter(Boolean).length;
        const progress = topic.totalQuestions
          ? Math.round((solved / topic.totalQuestions) * 100)
          : 0;

        return { ...topic, progress };
      });

      setTopics(updatedTopics);
    } catch (error) {
      console.error("Error fetching topics:", error);
    } finally {
      setFetching(false);
    }
  };

  const fetchCompanies = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/companies");
      const data = await res.json();
      setCompanies(data);
    } catch (error) {
      console.error("Error fetching companies:", error);
    }
  };

  // ── Loading State ──
  if (loading || fetching) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-muted-foreground text-sm">Loading DSA Sheet...</p>
        </div>
      </div>
    );
  }

  // ── Error State ──
  if (!fetching && topics.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <p className="text-2xl mb-2">⚠️</p>
          <p className="text-foreground font-semibold">Could not load topics</p>
          <p className="text-muted-foreground text-sm mt-1 mb-4">
            Make sure your backend is running on{" "}
            <code className="text-purple-400">http://localhost:5000</code>
          </p>
          <button
            onClick={() => { fetchTopics(); fetchCompanies(); }}
            className="px-4 py-2 rounded-lg text-sm font-semibold text-white"
            style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-foreground">DSA Sheet</h1>
        <p className="text-sm text-muted-foreground mt-2">
          Master Data Structures & Algorithms with structured practice
        </p>
      </div>

      {/* Product-Based Topics */}
      <SectionContainer
        title="Product-Based Companies DSA Sheet"
        description="Curated topics for top product companies"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {topics.map((topic) => (
            <GlassCard key={topic._id} hover>

              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Code2 size={18} className="text-primary" />
                  <h3 className="font-semibold text-foreground">{topic.name}</h3>
                </div>
              </div>

              <p className="text-xs text-muted-foreground mb-3">
                {topic.totalQuestions} questions
              </p>

              <ProgressBar value={topic.progress} className="mb-3" size="sm" />

              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  {topic.progress}% complete
                </span>
                <GradientButton
                  size="sm"
                  onClick={() => navigate(`/topic/${topic.name}`)}
                >
                  Start Practice
                </GradientButton>
              </div>

            </GlassCard>
          ))}
        </div>
      </SectionContainer>

      {/* Service-Based Companies */}
      <SectionContainer
        title="Service-Based Companies Sheet"
        description="Important questions for service-based companies"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {companies
            .filter((company) => company.type === "service")
            .map((company) => (
              <GlassCard key={company._id} hover glow>

                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
                    <Building2 size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold">{company.name}</h3>
                    <p className="text-xs text-muted-foreground">
                      {company.questions} important questions
                    </p>
                  </div>
                </div>

                <GradientButton
                  size="sm"
                  className="w-full"
                  onClick={() => navigate(`/company/${company.name}`)}
                >
                  Start Practice
                </GradientButton>

              </GlassCard>
            ))}
        </div>
      </SectionContainer>

    </div>
  );
};

export default Index;