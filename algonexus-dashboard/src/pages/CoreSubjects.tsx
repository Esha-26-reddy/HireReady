import { useState } from "react";
import GlassCard from "@/components/GlassCard";
import GradientButton from "@/components/GradientButton";
import { Database, Code, Network, Monitor, Layers, ArrowLeft, BookOpen } from "lucide-react";

const subjects = [
  { name: "DBMS", icon: Database },
  { name: "OOP", icon: Code },
  { name: "Computer Networks", icon: Network },
  { name: "Operating Systems", icon: Monitor },
  { name: "System Design", icon: Layers }
];

const subjectTopics: Record<string, { title: string; link: string }[]> = {

  DBMS: [
    { title: "Normalization", link: "" },
    { title: "SQL Joins", link: "" },
    { title: "ACID Properties", link: "" },
    { title: "Transactions", link: "" },
    { title: "Indexing", link: "" },
    { title: "ER Diagrams", link: "" }
  ],

  OOP: [
    { title: "Classes & Objects", link: "" },
    { title: "Encapsulation", link: "" },
    { title: "Inheritance", link: "" },
    { title: "Polymorphism", link: "" },
    { title: "Abstraction", link: "" },
    { title: "SOLID Principles", link: "" }
  ],

  "Computer Networks": [
    { title: "OSI Model", link: "" },
    { title: "TCP vs UDP", link: "" },
    { title: "DNS", link: "" },
    { title: "HTTP vs HTTPS", link: "" },
    { title: "Subnetting", link: "" }
  ],

  "Operating Systems": [
    { title: "Process vs Thread", link: "" },
    { title: "Process Scheduling", link: "" },
    { title: "Deadlocks", link: "" },
    { title: "Memory Management", link: "" },
    { title: "Paging vs Segmentation", link: "" }
  ],

  "System Design": [
    { title: "Load Balancing", link: "" },
    { title: "Caching", link: "" },
    { title: "Database Sharding", link: "" },
    { title: "Microservices", link: "" },
    { title: "CAP Theorem", link: "" }
  ]
};

const CoreSubjects = () => {

  const [activeSubject, setActiveSubject] = useState<string | null>(null);

  const topics = activeSubject ? subjectTopics[activeSubject] : [];

  /* SUBJECT PAGE */

  if (activeSubject) {

    return (

      <div className="pt-24 pb-12 px-4 max-w-6xl mx-auto">

        <button
          onClick={() => setActiveSubject(null)}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
        >
          <ArrowLeft size={16} />
          Back
        </button>

        <h1 className="text-3xl font-bold mb-8">{activeSubject}</h1>

        <div className="space-y-4">

          {topics.map((topic) => (

            <GlassCard
              key={topic.title}
              className="flex items-center justify-between"
            >

              <div className="flex items-center gap-3">
                <BookOpen size={18} className="text-primary" />
                <span className="font-medium">{topic.title}</span>
              </div>

              <GradientButton
                size="sm"
                onClick={() => window.open(topic.link, "_blank")}
              >
                View Notes
              </GradientButton>

            </GlassCard>

          ))}

        </div>

      </div>

    );

  }

  /* MAIN SUBJECT LIST */

  return (

    <div className="pt-24 pb-12 px-4 max-w-6xl mx-auto">

      <h1 className="text-3xl font-bold mb-2">Core Subjects</h1>
      <p className="text-sm text-muted-foreground mb-10">
        Master CS fundamentals for technical interviews
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

        {subjects.map((sub) => (

          <GlassCard
            key={sub.name}
            hover
            onClick={() => setActiveSubject(sub.name)}
          >

            <sub.icon size={28} className="text-primary mb-3" />

            <h3 className="font-semibold mb-1">{sub.name}</h3>

            <p className="text-xs text-muted-foreground">
              Click to view important topics
            </p>

          </GlassCard>

        ))}

      </div>

    </div>

  );

};

export default CoreSubjects;