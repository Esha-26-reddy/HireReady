import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import GlassCard from "@/components/GlassCard";
import GradientButton from "@/components/GradientButton";
import SectionContainer from "@/components/SectionContainer";
import { Brain, Calculator, MessageSquare, ArrowLeft } from "lucide-react";

const categories = [
  {
    name: "Quantitative Aptitude",
    icon: Calculator,
    topics: [
      { name: "Profit and Loss", link: "https://www.indiabix.com/aptitude/profit-and-loss/" },
      { name: "Time and Work", link: "https://www.indiabix.com/aptitude/time-and-work/" },
      { name: "Algebra", link: "https://www.indiabix.com/aptitude/algebra/" },
      { name: "Percentage", link: "https://www.indiabix.com/aptitude/percentage/" },
      { name: "Ratio and Proportion", link: "https://www.indiabix.com/aptitude/ratio-and-proportion/" },
      { name: "Averages", link: "https://www.indiabix.com/aptitude/averages/" },
      { name: "Mixtures and Alligations", link: "https://www.indiabix.com/aptitude/mixtures-and-alligations/" },
      { name: "Time, Speed and Distance", link: "https://www.indiabix.com/aptitude/time-speed-and-distance/" },
      { name: "Boats and Streams", link: "https://www.indiabix.com/aptitude/boats-and-streams/" },
      { name: "Pipes and Cisterns", link: "https://www.indiabix.com/aptitude/pipes-and-cisterns/" },
    ],
  },
  {
    name: "Logical Reasoning",
    icon: Brain,
    topics: [
      { name: "Puzzles", link: "https://www.indiabix.com/logical-reasoning/puzzles/" },
      { name: "Number Series", link: "https://www.indiabix.com/logical-reasoning/number-series/" },
      { name: "Blood Relations", link: "https://www.indiabix.com/logical-reasoning/blood-relation/" },
      { name: "Direction Sense", link: "https://www.indiabix.com/logical-reasoning/direction-sense/" },
      { name: "Seating Arrangement", link: "https://www.indiabix.com/logical-reasoning/seating-arrangement/" },
      { name: "Syllogism", link: "https://www.indiabix.com/logical-reasoning/syllogism/" },
      { name: "Coding-Decoding", link: "https://www.indiabix.com/logical-reasoning/coding-decoding/" },
      { name: "Data Sufficiency", link: "https://www.indiabix.com/logical-reasoning/data-sufficiency/" },
      { name: "Logical Deductions", link: "https://www.indiabix.com/logical-reasoning/logical-deductions/" },
      { name: "Analogy", link: "https://www.indiabix.com/logical-reasoning/analogy/" },
    ],
  },
  {
    name: "Verbal Ability",
    icon: MessageSquare,
    topics: [
      { name: "Reading Comprehension", link: "https://www.indiabix.com/verbal-ability/reading-comprehension/" },
      { name: "Sentence Correction", link: "https://www.indiabix.com/verbal-ability/sentence-correction/" },
      { name: "Synonyms", link: "https://www.indiabix.com/verbal-ability/synonyms/" },
      { name: "Antonyms", link: "https://www.indiabix.com/verbal-ability/antonyms/" },
      { name: "Idioms and Phrases", link: "https://www.indiabix.com/verbal-ability/idioms-and-phrases/" },
      { name: "One Word Substitution", link: "https://www.indiabix.com/verbal-ability/one-word-substitution/" },
      { name: "Sentence Completion", link: "https://www.indiabix.com/verbal-ability/sentence-completion/" },
      { name: "Para Jumbles", link: "https://www.indiabix.com/verbal-ability/para-jumbles/" },
      { name: "Cloze Test", link: "https://www.indiabix.com/verbal-ability/cloze-test/" },
      { name: "Spotting Errors", link: "https://www.indiabix.com/verbal-ability/spotting-errors/" },
      { name: "Sentence Arrangement", link: "https://www.indiabix.com/verbal-ability/sentence-arrangement/" },
      { name: "Fill in the Blanks", link: "https://www.indiabix.com/verbal-ability/fill-in-the-blanks/" },
    ],
  },
];

const Aptitude = () => {
  const [selectedCategory, setSelectedCategory] = useState<any>(null);
  const [scores, setScores] = useState<any[]>([]);
  const navigate = useNavigate();
  const { user } = useAuth();

  // Load saved aptitude scores for this user
  useEffect(() => {
    if (!user) return;
    const key = `aptitude_scores_${user.uid}`;
    const saved = localStorage.getItem(key);
    if (saved) setScores(JSON.parse(saved));
  }, [user]);

  // Get best score for a specific topic
  const getBestScore = (topicName: string) => {
    const topicScores = scores.filter((s) => s.topic === topicName);
    if (topicScores.length === 0) return null;
    return topicScores.reduce((best, s) =>
      s.percentage > best.percentage ? s : best
    );
  };

  // Count how many topics in a category have been attempted
  const getAttemptedCount = (cat: any) => {
    return cat.topics.filter((t: any) => getBestScore(t.name) !== null).length;
  };

  return (
    <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-foreground">Aptitude</h1>
        <p className="text-sm text-muted-foreground mt-2">
          Practice quantitative, reasoning and verbal skills
        </p>
      </div>

      {/* CATEGORY VIEW */}
      {!selectedCategory && (
        <SectionContainer title="Categories" description="Choose a section to practice">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {categories.map((cat) => {
              const attempted = getAttemptedCount(cat);
              return (
                <GlassCard key={cat.name} hover>
                  <cat.icon size={28} className="text-primary mb-3" />
                  <h3 className="font-semibold text-foreground mb-1">{cat.name}</h3>
                  <p className="text-xs text-muted-foreground mb-1">
                    {cat.topics.length} topics
                  </p>
                  {/* Show attempted count if user has taken tests */}
                  {user && attempted > 0 && (
                    <p className="text-xs text-purple-400 mb-3">
                      ✅ {attempted}/{cat.topics.length} topics attempted
                    </p>
                  )}
                  {!user || attempted === 0 ? <div className="mb-3" /> : null}
                  <GradientButton size="sm" onClick={() => setSelectedCategory(cat)}>
                    Explore
                  </GradientButton>
                </GlassCard>
              );
            })}
          </div>
        </SectionContainer>
      )}

      {/* TOPICS VIEW */}
      {selectedCategory && (
        <SectionContainer
          title={selectedCategory.name}
          description="Select a topic to practice or take a test"
        >
          {/* Back Button */}
          <div className="mb-6">
            <GradientButton
              size="sm"
              variant="secondary"
              onClick={() => setSelectedCategory(null)}
            >
              <ArrowLeft size={16} className="mr-2" />
              Back
            </GradientButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {selectedCategory.topics.map((topic: any) => {
              const best = getBestScore(topic.name);
              return (
                <GlassCard key={topic.name} hover>

                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-lg">{topic.name}</h3>
                    {/* Best score badge */}
                    {best && (
                      <span
                        className={`text-xs px-2 py-1 rounded-full font-semibold flex-shrink-0 ml-2 ${
                          best.percentage >= 80
                            ? "bg-green-500/20 text-green-400"
                            : best.percentage >= 50
                            ? "bg-yellow-500/20 text-yellow-400"
                            : "bg-red-500/20 text-red-400"
                        }`}
                      >
                        Best: {best.percentage}%
                      </span>
                    )}
                  </div>

                  {/* Show last attempted date */}
                  {best && (
                    <p className="text-xs text-muted-foreground mb-3">
                      Last attempted: {best.date} • Score: {best.score}/{best.total}
                    </p>
                  )}

                  {/* Not attempted yet */}
                  {!best && user && (
                    <p className="text-xs text-muted-foreground mb-3">
                      Not attempted yet
                    </p>
                  )}

                  <div className="flex gap-3 mt-2">
                    <GradientButton
                      size="sm"
                      onClick={() => window.open(topic.link, "_blank")}
                    >
                      Practice
                    </GradientButton>
                    <GradientButton
                      size="sm"
                      variant="secondary"
                      onClick={() => navigate(`/aptitude-test/${topic.name}`)}
                    >
                      {best ? "Retake Test" : "Take Test"}
                    </GradientButton>
                  </div>

                </GlassCard>
              );
            })}
          </div>

        </SectionContainer>
      )}

    </div>
  );
};

export default Aptitude;