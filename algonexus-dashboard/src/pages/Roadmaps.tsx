import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import GlassCard from "@/components/GlassCard";
import ProgressBar from "@/components/ProgressBar";
import GradientButton from "@/components/GradientButton";
import { ArrowLeft } from "lucide-react";

const roadmaps = [
  {
    id: "ai-ml",
    name: "AI / ML",
    emoji: "🧠",
    color: "#60a5fa",
    accent: "#2563eb",
    glow: "rgba(96,165,250,0.25)",
    timeline: "6 months",
    level: "Advanced",
    milestones: [
      {
        phase: "Foundation",
        topics: [
          { id: "py-basics", label: "Python Fundamentals", desc: "Variables, loops, functions, OOP basics" },
          { id: "py-advanced", label: "Advanced Python", desc: "Decorators, generators, context managers" },
          { id: "math-linear", label: "Linear Algebra", desc: "Vectors, matrices, eigenvalues, SVD" },
          { id: "math-calc", label: "Calculus & Probability", desc: "Derivatives, integrals, Bayes theorem" },
        ],
      },
      {
        phase: "Core ML",
        topics: [
          { id: "numpy-pandas", label: "NumPy & Pandas", desc: "Array operations, DataFrames, data manipulation" },
          { id: "sklearn", label: "Scikit-learn", desc: "Regression, classification, clustering, pipelines" },
          { id: "data-prep", label: "Data Preprocessing", desc: "Feature engineering, scaling, encoding" },
          { id: "eval-metrics", label: "Model Evaluation", desc: "Cross-validation, precision, recall, ROC" },
        ],
      },
      {
        phase: "Deep Learning",
        topics: [
          { id: "nn-basics", label: "Neural Network Basics", desc: "Perceptrons, backprop, activation functions" },
          { id: "tensorflow", label: "TensorFlow / Keras", desc: "Model building, training, callbacks" },
          { id: "pytorch", label: "PyTorch", desc: "Tensors, autograd, custom datasets" },
          { id: "cnn", label: "CNNs & Vision", desc: "Convolutions, pooling, image classification" },
          { id: "rnn-transformers", label: "RNNs & Transformers", desc: "LSTM, attention mechanism, BERT, GPT" },
        ],
      },
      {
        phase: "Deployment",
        topics: [
          { id: "mlflow", label: "MLflow & Experiment Tracking", desc: "Logging, model registry, versioning" },
          { id: "fastapi-ml", label: "Model Serving with FastAPI", desc: "REST endpoints, async inference" },
          { id: "docker-ml", label: "Docker for ML", desc: "Containerizing models, reproducible envs" },
          { id: "cloud-ml", label: "Cloud ML Platforms", desc: "AWS SageMaker / GCP Vertex AI basics" },
        ],
      },
    ],
    skills: ["Python", "TensorFlow", "PyTorch", "Scikit-learn", "Pandas", "NumPy", "MLflow"],
  },
  {
    id: "mern",
    name: "MERN Stack",
    emoji: "🌐",
    color: "#7dd3fc",
    accent: "#0369a1",
    glow: "rgba(125,211,252,0.25)",
    timeline: "4 months",
    level: "Intermediate",
    milestones: [
      {
        phase: "Frontend",
        topics: [
          { id: "html-css", label: "HTML & CSS Mastery", desc: "Semantic HTML, Flexbox, Grid, responsive design" },
          { id: "js-es6", label: "JavaScript ES6+", desc: "Promises, async/await, destructuring, modules" },
          { id: "react-basics", label: "React Fundamentals", desc: "Components, props, useState, useEffect" },
          { id: "react-advanced", label: "Advanced React", desc: "Context API, custom hooks, performance" },
          { id: "react-router", label: "React Router & State", desc: "Routing, Redux/Zustand, React Query" },
        ],
      },
      {
        phase: "Backend",
        topics: [
          { id: "nodejs", label: "Node.js Basics", desc: "Event loop, modules, npm ecosystem" },
          { id: "express", label: "Express.js", desc: "Routing, middleware, error handling" },
          { id: "rest-api", label: "REST API Design", desc: "CRUD, status codes, validation, pagination" },
          { id: "auth", label: "Authentication & JWT", desc: "bcrypt, JWT tokens, refresh tokens, OAuth" },
        ],
      },
      {
        phase: "Database",
        topics: [
          { id: "mongodb-basics", label: "MongoDB Basics", desc: "Documents, collections, queries" },
          { id: "mongoose", label: "Mongoose ODM", desc: "Schemas, models, validation, populate" },
          { id: "aggregation", label: "Aggregation Pipeline", desc: "Group, match, lookup, project stages" },
        ],
      },
      {
        phase: "DevOps & Deploy",
        topics: [
          { id: "git-mern", label: "Git & GitHub", desc: "Branching, PRs, GitHub Actions CI" },
          { id: "docker-mern", label: "Docker Basics", desc: "Dockerfiles, docker-compose for MERN" },
          { id: "deploy-mern", label: "Deployment", desc: "Render, Railway, Vercel, Netlify, VPS" },
        ],
      },
    ],
    skills: ["MongoDB", "Express.js", "React", "Node.js", "TypeScript", "Redux", "JWT"],
  },
  {
    id: "cybersec",
    name: "Cybersecurity",
    emoji: "🛡️",
    color: "#93c5fd",
    accent: "#1d4ed8",
    glow: "rgba(147,197,253,0.25)",
    timeline: "8 months",
    level: "Advanced",
    milestones: [
      {
        phase: "Foundations",
        topics: [
          { id: "net-basics", label: "Networking Fundamentals", desc: "TCP/IP, OSI model, DNS, DHCP, subnetting" },
          { id: "linux-admin", label: "Linux Administration", desc: "CLI, permissions, cron, bash scripting" },
          { id: "windows-sec", label: "Windows Security", desc: "Active Directory, Group Policy, registry" },
          { id: "py-cyber", label: "Python for Security", desc: "Scripting attacks, automating recon" },
        ],
      },
      {
        phase: "Offensive Security",
        topics: [
          { id: "recon", label: "Reconnaissance", desc: "OSINT, nmap, Shodan, theHarvester" },
          { id: "pentest", label: "Penetration Testing", desc: "Methodology, scoping, reporting" },
          { id: "metasploit", label: "Metasploit Framework", desc: "Modules, payloads, post-exploitation" },
          { id: "web-vulns", label: "Web Vulnerabilities", desc: "OWASP Top 10: SQLi, XSS, CSRF, IDOR" },
          { id: "burpsuite", label: "Burp Suite", desc: "Intercepting, scanning, fuzzing web apps" },
        ],
      },
      {
        phase: "Defensive Security",
        topics: [
          { id: "crypto", label: "Cryptography", desc: "Symmetric/asymmetric, hashing, PKI, TLS" },
          { id: "siem", label: "SIEM & Log Analysis", desc: "Splunk, ELK stack, threat hunting" },
          { id: "incident", label: "Incident Response", desc: "IR lifecycle, forensics, containment" },
          { id: "firewall", label: "Firewalls & IDS/IPS", desc: "pfSense, Snort, Suricata setup & tuning" },
        ],
      },
      {
        phase: "Certifications",
        topics: [
          { id: "comptia", label: "CompTIA Security+", desc: "Core concepts, practice exams, labs" },
          { id: "ceh", label: "CEH / OSCP Prep", desc: "Hands-on labs, TryHackMe, HackTheBox" },
        ],
      },
    ],
    skills: ["Kali Linux", "Wireshark", "Metasploit", "Burp Suite", "Python", "Nmap"],
  },
  {
    id: "datascience",
    name: "Data Science",
    emoji: "📊",
    color: "#38bdf8",
    accent: "#0284c7",
    glow: "rgba(56,189,248,0.25)",
    timeline: "5 months",
    level: "Intermediate",
    milestones: [
      {
        phase: "Math & Stats",
        topics: [
          { id: "stats", label: "Statistics & Probability", desc: "Descriptive stats, distributions, CLT" },
          { id: "hypothesis", label: "Hypothesis Testing", desc: "t-test, chi-square, ANOVA, p-values" },
          { id: "sql-ds", label: "SQL for Data Science", desc: "Joins, window functions, CTEs" },
        ],
      },
      {
        phase: "Data Engineering",
        topics: [
          { id: "pandas-adv", label: "Pandas Mastery", desc: "MultiIndex, merge, resample, pipe" },
          { id: "data-cleaning", label: "Data Cleaning", desc: "Missing values, outliers, duplicates" },
          { id: "feature-eng", label: "Feature Engineering", desc: "Encoding, scaling, transformation, selection" },
        ],
      },
      {
        phase: "Visualization",
        topics: [
          { id: "matplotlib", label: "Matplotlib & Seaborn", desc: "Plots, subplots, styling, annotations" },
          { id: "plotly", label: "Plotly & Dash", desc: "Interactive charts, dashboards" },
          { id: "tableau", label: "Tableau / Power BI", desc: "BI tools, calculated fields, publishing" },
        ],
      },
      {
        phase: "ML & Big Data",
        topics: [
          { id: "ml-ds", label: "Machine Learning", desc: "Supervised, unsupervised, ensemble methods" },
          { id: "time-series", label: "Time Series Analysis", desc: "ARIMA, Prophet, seasonality decomposition" },
          { id: "spark", label: "Apache Spark Basics", desc: "RDDs, DataFrames, PySpark, SparkSQL" },
          { id: "hadoop", label: "Hadoop Ecosystem", desc: "HDFS, MapReduce, Hive, HBase overview" },
        ],
      },
    ],
    skills: ["Python", "SQL", "Tableau", "Power BI", "Spark", "Seaborn", "Plotly"],
  },
  {
    id: "devops",
    name: "DevOps",
    emoji: "⚙️",
    color: "#818cf8",
    accent: "#4338ca",
    glow: "rgba(129,140,248,0.25)",
    timeline: "6 months",
    level: "Intermediate",
    milestones: [
      {
        phase: "Linux & Scripting",
        topics: [
          { id: "linux-devops", label: "Linux Administration", desc: "Filesystem, processes, networking, cron" },
          { id: "bash", label: "Bash Scripting", desc: "Variables, loops, functions, automation" },
          { id: "python-devops", label: "Python Automation", desc: "File ops, API calls, infra scripts" },
        ],
      },
      {
        phase: "Version Control & CI/CD",
        topics: [
          { id: "git-devops", label: "Git Advanced", desc: "Rebasing, cherry-pick, monorepo strategies" },
          { id: "github-actions", label: "GitHub Actions", desc: "Workflows, secrets, matrix builds" },
          { id: "jenkins", label: "Jenkins", desc: "Pipelines, agents, shared libraries" },
          { id: "sonarqube", label: "Code Quality Gates", desc: "SonarQube, coverage reports, linting" },
        ],
      },
      {
        phase: "Containers & Orchestration",
        topics: [
          { id: "docker", label: "Docker Mastery", desc: "Images, containers, volumes, networking" },
          { id: "docker-compose", label: "Docker Compose", desc: "Multi-service apps, env management" },
          { id: "kubernetes", label: "Kubernetes", desc: "Pods, deployments, services, ingress, Helm" },
          { id: "monitoring", label: "Monitoring Stack", desc: "Prometheus, Grafana, alerting rules" },
        ],
      },
      {
        phase: "Cloud & IaC",
        topics: [
          { id: "aws", label: "AWS Core Services", desc: "EC2, S3, RDS, Lambda, IAM, VPC" },
          { id: "terraform", label: "Terraform", desc: "Resources, state, modules, remote backends" },
          { id: "ansible", label: "Ansible", desc: "Playbooks, roles, inventory, vault" },
        ],
      },
    ],
    skills: ["Docker", "Kubernetes", "AWS", "Terraform", "Jenkins", "Ansible", "Prometheus"],
  },
];

// ── Per-user storage helpers ──────────────────────────────────────────────────
function storageKey(uid: string) {
  return `roadmap_progress_${uid}`;
}

function loadProgress(uid: string | undefined) {
  if (!uid) return {};
  try {
    const raw = localStorage.getItem(storageKey(uid));
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveProgress(uid: string, data: any) {
  localStorage.setItem(storageKey(uid), JSON.stringify(data));
}

function calcProgress(roadmap: any, checked: any) {
  const all = roadmap.milestones.flatMap((m: any) => m.topics);
  const done = all.filter((t: any) => checked[roadmap.id]?.[t.id]).length;
  return all.length ? Math.round((done / all.length) * 100) : 0;
}

// ── Component ─────────────────────────────────────────────────────────────────
export default function RoadmapTracker() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [checked, setChecked] = useState<any>({});
  const [active, setActive] = useState<string | null>(null);

  // Load correct progress when user changes (login/logout/switch)
  useEffect(() => {
    setChecked(loadProgress(user?.uid));
  }, [user]);

  // Save progress whenever it changes
  useEffect(() => {
    if (user?.uid) {
      saveProgress(user.uid, checked);
    }
  }, [checked, user]);

  const toggle = (roadmapId: string, topicId: string) => {
    if (!user) {
      navigate("/login");
      return;
    }
    setChecked((prev: any) => ({
      ...prev,
      [roadmapId]: {
        ...prev[roadmapId],
        [topicId]: !prev[roadmapId]?.[topicId],
      },
    }));
  };

  const resetRoadmap = (roadmapId: string) => {
    setChecked((prev: any) => ({ ...prev, [roadmapId]: {} }));
  };

  const roadmap = roadmaps.find((r) => r.id === active);

  // ── DETAIL PAGE ──
  if (active && roadmap) {
    const progress = calcProgress(roadmap, checked);
    const allTopics = roadmap.milestones.flatMap((m: any) => m.topics);
    const doneCount = allTopics.filter((t: any) => checked[roadmap.id]?.[t.id]).length;

    return (
      <div className="pt-24 pb-12 max-w-7xl mx-auto px-4">
        <button
          onClick={() => setActive(null)}
          className="flex items-center gap-2 mb-6 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft size={16} /> Back
        </button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold">{roadmap.name}</h1>
          <p className="text-sm text-muted-foreground">
            {roadmap.timeline} • {doneCount}/{allTopics.length} topics completed
          </p>
          {!user && (
            <p className="text-xs text-yellow-400 mt-1">
              🔒 Login to save your progress
            </p>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* LEFT — Milestones */}
          <div className="lg:col-span-2 space-y-4">
            {roadmap.milestones.map((phase: any) => {
              const phaseDone = phase.topics.filter(
                (t: any) => checked[roadmap.id]?.[t.id]
              ).length;

              return (
                <GlassCard key={phase.phase}>
                  <div className="flex justify-between mb-4">
                    <h3 className="font-semibold">{phase.phase}</h3>
                    <span className="text-xs text-muted-foreground">
                      {phaseDone}/{phase.topics.length}
                    </span>
                  </div>

                  {phase.topics.map((topic: any) => {
                    const done = checked[roadmap.id]?.[topic.id];
                    return (
                      <div
                        key={topic.id}
                        className="flex gap-3 mb-3 cursor-pointer hover:bg-muted/10 rounded-lg p-1 transition"
                        onClick={() => toggle(roadmap.id, topic.id)}
                      >
                        <input
                          type="checkbox"
                          checked={!!done}
                          readOnly
                          className="accent-primary mt-1"
                        />
                        <div>
                          <p className={done ? "line-through opacity-50" : ""}>
                            {topic.label}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {topic.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </GlassCard>
              );
            })}
          </div>

          {/* RIGHT — Progress & Skills */}
          <div className="space-y-4">
            <GlassCard>
              <h3 className="mb-2 font-semibold">Progress</h3>
              <ProgressBar value={progress} />
              <p className="text-xs mt-1">{progress}% complete</p>
              {user && (
                <p className="text-xs text-purple-400 mt-2 truncate">
                  {user.displayName || user.email}
                </p>
              )}
            </GlassCard>

            <GlassCard>
              <h3 className="mb-2 font-semibold">Skills</h3>
              <div className="flex flex-wrap gap-2">
                {roadmap.skills.map((s: string) => (
                  <span
                    key={s}
                    className="px-2 py-1 text-xs bg-primary/10 text-primary rounded"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </GlassCard>

            <GradientButton onClick={() => resetRoadmap(roadmap.id)}>
              Reset Progress
            </GradientButton>
          </div>
        </div>
      </div>
    );
  }

  // ── MAIN PAGE ──
  return (
    <div className="pt-24 pb-12 max-w-7xl mx-auto px-4">
      <h1 className="text-3xl font-bold mb-2">Roadmaps</h1>
      <p className="text-muted-foreground mb-8">Follow structured learning paths</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {roadmaps.map((rm) => {
          const progress = calcProgress(rm, checked);
          const allTopics = rm.milestones.flatMap((m: any) => m.topics);
          const doneCount = allTopics.filter(
            (t: any) => checked[rm.id]?.[t.id]
          ).length;

          return (
            <GlassCard key={rm.id} hover>
              <div className="text-2xl mb-2">{rm.emoji}</div>
              <h3 className="font-semibold">{rm.name}</h3>
              <p className="text-xs text-muted-foreground mb-3">{rm.timeline}</p>

              <ProgressBar value={progress} />

              <div className="flex justify-between mt-2 items-center">
                <span className="text-xs">
                  {doneCount}/{allTopics.length}
                </span>
                <GradientButton onClick={() => setActive(rm.id)}>
                  View Roadmap
                </GradientButton>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}