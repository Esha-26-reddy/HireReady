import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import GlassCard from "@/components/GlassCard";
import ProgressBar from "@/components/ProgressBar";
import SectionContainer from "@/components/SectionContainer";
import {
  Target,
  CheckCircle2,
  Percent,
  Flame,
  ChevronDown,
  ChevronUp,
  Trophy,
  Star,
  Zap,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";

// ── Helpers ───────────────────────────────────────────────────────────────────

const getBadgeLevel = (pct: number) => {
  if (pct >= 75) return { label: "Advanced", icon: Trophy, cls: "text-amber-400" };
  if (pct >= 40) return { label: "Intermediate", icon: Star, cls: "text-primary" };
  return { label: "Beginner", icon: Zap, cls: "text-emerald-400" };
};

const motivationalMessages = [
  "Great momentum! Keep solving daily to build your streak.",
  "You're doing amazing — consistency is the key to cracking placements!",
  "One problem at a time. You've got this!",
];

const CustomTooltipStyle = {
  backgroundColor: "hsl(240 8% 10%)",
  border: "1px solid hsl(240 6% 18%)",
  borderRadius: "0.5rem",
  color: "hsl(0 0% 95%)",
  fontSize: "0.75rem",
};

const DSA_TOPICS = [
  "Arrays", "Strings", "Linked List", "Trees", "Graphs", "Dynamic Programming"
];

// ── Component ─────────────────────────────────────────────────────────────────
const Dashboard = () => {
  const { user } = useAuth();
  const [openTopics, setOpenTopics] = useState<Record<string, boolean>>({});

  // ── State ──
  const [dsaTopics, setDsaTopics] = useState<any[]>([]);
  const [totalSolved, setTotalSolved] = useState(0);
  const [totalProblems, setTotalProblems] = useState(0);
  const [roadmapProgress, setRoadmapProgress] = useState(0);
  const [aptitudeScores, setAptitudeScores] = useState<any[]>([]);

  const toggle = (topic: string) =>
    setOpenTopics((prev) => ({ ...prev, [topic]: !prev[topic] }));

  // ── Load all data from localStorage ──
  useEffect(() => {
    if (!user) return;

    // 1. DSA topic progress
    const topicData = DSA_TOPICS.map((topicName) => {
      const key = `progress-${user.uid}-${topicName}`;
      const saved = localStorage.getItem(key);
      const checked = saved ? JSON.parse(saved) : {};
      const solved = Object.values(checked).filter(Boolean).length;
      const total = Object.keys(checked).length || 0;
      return { topic: topicName, solved, total };
    });

    setDsaTopics(topicData);
    setTotalSolved(topicData.reduce((a, t) => a + t.solved, 0));
    setTotalProblems(topicData.reduce((a, t) => a + t.total, 0));

    // 2. Roadmap progress
    const roadmapKey = `roadmap_progress_${user.uid}`;
    const roadmapSaved = localStorage.getItem(roadmapKey);
    if (roadmapSaved) {
      const roadmapChecked = JSON.parse(roadmapSaved);
      let totalTopics = 0;
      let doneTopics = 0;
      Object.values(roadmapChecked).forEach((roadmap: any) => {
        Object.values(roadmap).forEach((val) => {
          totalTopics++;
          if (val) doneTopics++;
        });
      });
      setRoadmapProgress(totalTopics ? Math.round((doneTopics / totalTopics) * 100) : 0);
    }

    // 3. Aptitude scores
    const scoresKey = `aptitude_scores_${user.uid}`;
    const scoresSaved = localStorage.getItem(scoresKey);
    if (scoresSaved) setAptitudeScores(JSON.parse(scoresSaved));

  }, [user]);

  // ── Fetch topics from backend for accurate totals ──
  useEffect(() => {
    if (!user) return;
    fetch("http://localhost:5000/api/topics")
      .then((res) => res.json())
      .then((data) => {
        const updated = DSA_TOPICS.map((topicName) => {
          const backendTopic = data.find((t: any) => t.name === topicName);
          const key = `progress-${user.uid}-${topicName}`;
          const saved = localStorage.getItem(key);
          const checked = saved ? JSON.parse(saved) : {};
          const solved = Object.values(checked).filter(Boolean).length;
          return {
            topic: topicName,
            solved,
            total: backendTopic?.totalQuestions || 0,
          };
        });
        setDsaTopics(updated);
        setTotalSolved(updated.reduce((a, t) => a + t.solved, 0));
        setTotalProblems(updated.reduce((a, t) => a + t.total, 0));
      })
      .catch(() => {});
  }, [user]);

  // ── Derived stats ──
  const completionPct = totalProblems
    ? Math.round((totalSolved / totalProblems) * 100)
    : 0;

  const badge = getBadgeLevel(completionPct);

  // Aptitude stats
  const avgAptitudeScore = aptitudeScores.length
    ? Math.round(
        aptitudeScores.reduce((a, s) => a + s.percentage, 0) /
          aptitudeScores.length
      )
    : 0;

  const bestAptitudeScore = aptitudeScores.length
    ? Math.max(...aptitudeScores.map((s) => s.percentage))
    : 0;

  const overviewCards = [
    { label: "Problems Attempted", value: totalProblems, icon: Target, color: "text-primary" },
    { label: "Problems Solved", value: totalSolved, icon: CheckCircle2, color: "text-emerald-400" },
    { label: "DSA Completion", value: `${completionPct}%`, icon: Percent, color: "text-amber-400" },
    { label: "Roadmap Progress", value: `${roadmapProgress}%`, icon: Flame, color: "text-purple-400" },
    { label: "Tests Taken", value: aptitudeScores.length, icon: Star, color: "text-blue-400" },
    { label: "Best Test Score", value: aptitudeScores.length ? `${bestAptitudeScore}%` : "—", icon: Trophy, color: "text-yellow-400" },
  ];

  const categoryProgress = [
    { name: "DSA Sheet", total: totalProblems || 0, solved: totalSolved || 0 },
    { name: "Roadmaps", total: 100, solved: roadmapProgress },
    { name: "Aptitude Tests", total: 100, solved: avgAptitudeScore },
  ];

  const barData = dsaTopics
    .filter((t) => t.total > 0)
    .map((t) => ({ category: t.topic.split(" ")[0], solved: t.solved }));

  const lineData = dsaTopics.slice(0, 7).map((t) => ({
    date: t.topic.split(" ")[0],
    solved: t.solved,
  }));

  // Aptitude bar chart — scores per test
  const aptitudeChartData = aptitudeScores.slice(0, 10).reverse().map((s, i) => ({
    test: `T${i + 1}`,
    score: s.percentage,
    topic: s.topic,
  }));

  // ── Not logged in ──
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl mb-2">🔒</p>
          <p className="text-foreground font-semibold">
            Please login to view your dashboard
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Track your progress and stay consistent
        </p>
        <div className="flex items-center gap-3 mt-3">
          {user.photoURL && (
            <img
              src={user.photoURL}
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded-full ring-2 ring-purple-500"
              alt="profile"
            />
          )}
          <div>
            <p className="text-sm font-semibold text-foreground">
              {user.displayName || "User"}
            </p>
            <p className="text-xs text-muted-foreground">{user.email}</p>
          </div>
        </div>
      </div>

      {/* Motivational + Badge */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <p className="text-sm text-muted-foreground italic">
          💡{" "}
          {motivationalMessages[
            Math.floor(Math.random() * motivationalMessages.length)
          ]}
        </p>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
          <badge.icon size={14} className={badge.cls} />
          <span className={`text-xs font-semibold ${badge.cls}`}>
            {badge.label}
          </span>
        </div>
      </div>

      {/* ── 1. Overview Cards ── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
        {overviewCards.map((card) => (
          <GlassCard
            key={card.label}
            hover
            className="flex flex-col items-center text-center"
          >
            <card.icon size={24} className={`${card.color} mb-2`} />
            <span className="text-2xl font-bold text-foreground">
              {card.value}
            </span>
            <span className="text-xs text-muted-foreground mt-1">
              {card.label}
            </span>
          </GlassCard>
        ))}
      </div>

      {/* ── 2. Category Progress ── */}
      <SectionContainer
        title="Category-wise Progress"
        description="Your completion across all sections"
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {categoryProgress.map((cat) => {
            const pct = cat.total
              ? Math.round((cat.solved / cat.total) * 100)
              : 0;
            return (
              <GlassCard key={cat.name} hover>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">
                    {cat.name}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {cat.solved}/{cat.total}
                  </span>
                </div>
                <ProgressBar value={pct} className="mb-1" />
                <span className="text-xs text-muted-foreground">
                  {pct}% complete
                </span>
              </GlassCard>
            );
          })}
        </div>
      </SectionContainer>

      {/* ── 3. Performance Charts ── */}
      <SectionContainer
        title="Performance Analytics"
        description="Visualise your topic-wise solving progress"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* DSA Line Chart */}
          <GlassCard>
            <h3 className="text-sm font-semibold text-foreground mb-4">
              DSA Topic Progress
            </h3>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(240 6% 18%)" />
                <XAxis dataKey="date" tick={{ fill: "hsl(240 5% 55%)", fontSize: 11 }} />
                <YAxis tick={{ fill: "hsl(240 5% 55%)", fontSize: 11 }} />
                <Tooltip contentStyle={CustomTooltipStyle} />
                <Line
                  type="monotone"
                  dataKey="solved"
                  stroke="hsl(225 73% 57%)"
                  strokeWidth={2}
                  dot={{ r: 4, fill: "hsl(225 73% 57%)" }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </GlassCard>

          {/* DSA Bar Chart */}
          <GlassCard>
            <h3 className="text-sm font-semibold text-foreground mb-4">
              Topic Comparison
            </h3>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(240 6% 18%)" />
                <XAxis dataKey="category" tick={{ fill: "hsl(240 5% 55%)", fontSize: 11 }} />
                <YAxis tick={{ fill: "hsl(240 5% 55%)", fontSize: 11 }} />
                <Tooltip contentStyle={CustomTooltipStyle} />
                <Bar dataKey="solved" fill="hsl(270 60% 55%)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </GlassCard>

          {/* Aptitude Score Chart — only show if tests taken */}
          {aptitudeChartData.length > 0 && (
            <GlassCard className="lg:col-span-2">
              <h3 className="text-sm font-semibold text-foreground mb-4">
                Aptitude Test Score Trend
              </h3>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={aptitudeChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(240 6% 18%)" />
                  <XAxis dataKey="test" tick={{ fill: "hsl(240 5% 55%)", fontSize: 11 }} />
                  <YAxis domain={[0, 100]} tick={{ fill: "hsl(240 5% 55%)", fontSize: 11 }} />
                  <Tooltip
                    contentStyle={CustomTooltipStyle}
                    formatter={(value: any, name: any, props: any) => [
                      `${value}%`,
                      props.payload.topic,
                    ]}
                  />
                  <Bar
                    dataKey="score"
                    radius={[6, 6, 0, 0]}
                    fill="hsl(225 73% 57%)"
                  />
                </BarChart>
              </ResponsiveContainer>
            </GlassCard>
          )}
        </div>
      </SectionContainer>

      {/* ── 4. DSA Topic Breakdown ── */}
      <SectionContainer
        title="DSA Topic-wise Breakdown"
        description="Your solved problems per topic"
      >
        <div className="space-y-3">
          {dsaTopics.map((t) => {
            const pct = t.total ? Math.round((t.solved / t.total) * 100) : 0;
            return (
              <Collapsible
                key={t.topic}
                open={!!openTopics[t.topic]}
                onOpenChange={() => toggle(t.topic)}
              >
                <GlassCard className="!p-0">
                  <CollapsibleTrigger className="w-full flex items-center justify-between px-5 py-4 cursor-pointer">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-foreground">
                        {t.topic}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {t.solved}/{t.total}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-24">
                        <ProgressBar value={pct} size="sm" />
                      </div>
                      {openTopics[t.topic] ? (
                        <ChevronUp size={16} className="text-muted-foreground" />
                      ) : (
                        <ChevronDown size={16} className="text-muted-foreground" />
                      )}
                    </div>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <div className="px-5 pb-4">
                      <p className="text-xs text-muted-foreground">
                        {t.solved === 0
                          ? "No problems solved yet in this topic."
                          : `${t.solved} out of ${t.total} problems solved (${pct}% complete)`}
                      </p>
                    </div>
                  </CollapsibleContent>
                </GlassCard>
              </Collapsible>
            );
          })}
        </div>
      </SectionContainer>

      {/* ── 5. Aptitude Test History ── */}
      {aptitudeScores.length > 0 && (
        <SectionContainer
          title="Aptitude Test History"
          description="Your recent test scores"
        >
          <GlassCard className="overflow-hidden !p-0">
            <Table>
              <TableHeader>
                <TableRow className="border-white/10">
                  <TableHead>#</TableHead>
                  <TableHead>Topic</TableHead>
                  <TableHead>Score</TableHead>
                  <TableHead>Percentage</TableHead>
                  <TableHead className="text-right">Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {aptitudeScores.map((s, i) => (
                  <TableRow key={i} className="border-white/5">
                    <TableCell className="text-muted-foreground">
                      {i + 1}
                    </TableCell>
                    <TableCell className="font-medium text-foreground">
                      {s.topic}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {s.score}/{s.total}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`text-xs font-semibold px-2 py-1 rounded-full ${
                          s.percentage >= 80
                            ? "bg-green-500/20 text-green-400"
                            : s.percentage >= 50
                            ? "bg-yellow-500/20 text-yellow-400"
                            : "bg-red-500/20 text-red-400"
                        }`}
                      >
                        {s.percentage}%
                      </span>
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground">
                      {s.date}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </GlassCard>
        </SectionContainer>
      )}

      {/* ── 6. Summary Card ── */}
      <GlassCard className="text-center mt-6">
        <h3 className="text-sm font-semibold text-foreground mb-1">
          📅 Your Progress Summary
        </h3>
        <p className="text-xs text-muted-foreground">
          You have solved{" "}
          <span className="text-primary font-semibold">{totalSolved} problems</span>{" "}
          out of{" "}
          <span className="text-primary font-semibold">{totalProblems}</span> total
          {aptitudeScores.length > 0 && (
            <>
              {" "}and completed{" "}
              <span className="text-primary font-semibold">
                {aptitudeScores.length} aptitude tests
              </span>{" "}
              with an average score of{" "}
              <span className="text-primary font-semibold">{avgAptitudeScore}%</span>
            </>
          )}
          .{" "}
          {completionPct >= 75
            ? "Outstanding work! You're almost there! 🚀"
            : completionPct >= 40
            ? "Great progress! Keep pushing! 💪"
            : "Every problem solved is a step forward! 🌱"}
        </p>
      </GlassCard>

    </div>
  );
};

export default Dashboard;