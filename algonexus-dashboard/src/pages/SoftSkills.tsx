import { useState, useRef, useEffect } from "react";
import GlassCard from "@/components/GlassCard";
import GradientButton from "@/components/GradientButton";
import SectionContainer from "@/components/SectionContainer";
import { ChevronDown, ChevronUp, Mic } from "lucide-react";

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;

const hrQuestions = [
{ q: "Tell me about yourself.", a: "Give a brief professional summary..." },
{ q: "Why do you want to work for our company?", a: "Show that you researched the company..." },
{ q:"Why should we hire you?", a:"Highlight your strengths, skills and how you add value to the company." },
{ q:"What are your strengths?", a:"Mention 2–3 strengths relevant to the role with examples." },
{ q:"What is your greatest weakness?", a:"Mention a real weakness and how you are improving it." },
{ q:"Where do you see yourself in 5 years?", a:"Talk about growth, responsibility and expertise." },
{ q:"Why did you choose your field of study?", a:"Explain your interest and what motivated your decision." },
{ q:"Describe a challenge you faced and how you solved it.", a:"Use the STAR method." },
{ q:"Describe a time when you worked in a team.", a:"Explain your role and collaboration." },
{ q:"Describe a conflict you had with a teammate.", a:"Explain calm communication and resolution." },
{ q:"How do you handle pressure?", a:"Prioritize tasks and stay solution focused." },
{ q:"How do you prioritize your work?", a:"Use deadlines, impact and planning." },
{ q:"What motivates you?", a:"Learning, growth and solving problems." },
{ q:"What are your career goals?", a:"Short term learning, long term leadership." },
{ q:"What do you know about our company?", a:"Mention products, values and achievements." },
{ q:"How do you handle failure?", a:"Treat it as a learning opportunity." },
{ q:"Describe a leadership experience.", a:"Explain guiding a team successfully." },
{ q:"What is your biggest achievement?", a:"Mention measurable impact." },
{ q:"How do you learn new technologies?", a:"Online learning, documentation and practice." },
{ q:"What makes you a good team player?", a:"Communication and collaboration." },
{ q:"Describe a time you showed initiative.", a:"Identify a problem and take action." },
{ q:"How do you manage time?", a:"Planning and prioritizing." },
{ q:"What work environment do you prefer?", a:"Collaborative and learning oriented." },
{ q:"How do you deal with criticism?", a:"Accept feedback and improve." },
{ q:"Are you comfortable with deadlines?", a:"Deadlines improve productivity." },
{ q:"What is your leadership style?", a:"Supportive and collaborative." },
{ q:"How do you stay organized?", a:"Use tools and structured planning." },
{ q:"How do you handle multiple tasks?", a:"Break tasks into priorities." },
{ q:"What are your hobbies?", a:"Mention meaningful hobbies." },
{ q:"How do you stay updated?", a:"Articles, courses and practice." },
{ q:"Tell me about a mistake you made.", a:"Explain learning from it." },
{ q:"How do you approach problem solving?", a:"Analyze, test solutions and improve." },
{ q:"Team or independent work?", a:"Comfortable with both." },
{ q:"How do you adapt to change?", a:"Stay flexible and learn quickly." },
{ q:"Describe a time you helped someone.", a:"Explain teamwork." },
{ q:"How do you stay motivated?", a:"Focus on goals." },
{ q:"What does success mean to you?", a:"Growth and impact." },
{ q:"How do you handle disagreement?", a:"Respectful discussion." },
{ q:"Preferred manager style?", a:"Supportive and communicative." },
{ q:"Work life balance?", a:"Good time management." },
{ q:"What inspires you?", a:"Innovation and learning." },
{ q:"Biggest professional challenge?", a:"Explain overcoming it." },
{ q:"How do you improve productivity?", a:"Planning and avoiding distractions." },
{ q:"Describe meeting a tight deadline.", a:"Explain teamwork and planning." },
{ q:"Learning style?", a:"Hands-on practice." },
{ q:"How do you handle responsibility?", a:"Deliver consistent results." },
{ q:"Handling ambiguity?", a:"Break down the problem." },
{ q:"Long term aspirations?", a:"Become an expert." },
{ q:"How do you stay positive?", a:"Focus on progress." },
{ q:"Questions for us?", a:"Ask about growth or culture." }
];

const starItems = [
  { letter: "S", word: "Situation", desc: "Set the scene and context", detail: "Describe the background..." },
  { letter: "T", word: "Task", desc: "Describe the challenge", detail: "Explain your responsibility..." },
  { letter: "A", word: "Action", desc: "Explain what you did", detail: "Focus on specific steps you took..." },
  { letter: "R", word: "Result", desc: "Share the outcome", detail: "Explain the final result and impact..." }
];

const SoftSkills = () => {
  const [openQ, setOpenQ] = useState<number | null>(null);
  const [hoveredStar, setHoveredStar] = useState<number | null>(null);

  const [mockMode, setMockMode] = useState(false);
  const [question, setQuestion] = useState("");
  const [recording, setRecording] = useState(false);
  const [time, setTime] = useState(60);
  const [transcript, setTranscript] = useState("");
  const [feedback, setFeedback] = useState("");
  const [loadingFeedback, setLoadingFeedback] = useState(false);

  const timerRef = useRef<any>(null);
  const recognitionRef = useRef<any>(null);
  const finalTranscriptRef = useRef("");
  const isRecordingRef = useRef(false);
  const questionRef = useRef("");

  const startMock = () => {
    const random = hrQuestions[Math.floor(Math.random() * hrQuestions.length)];
    setQuestion(random.q);
    questionRef.current = random.q;
    setMockMode(true);
    setTranscript("");
    setFeedback("");
    setTime(60);
    finalTranscriptRef.current = "";
  };

  // ✅ GROQ API FUNCTION
  const getFeedback = async (spokenText: string) => {
    if (!GROQ_API_KEY) {
      setFeedback("Groq API key missing. Add VITE_GROQ_API_KEY to your .env file.");
      return;
    }

    if (!spokenText || spokenText.trim().length < 5) {
      setFeedback("Response too short to evaluate.");
      return;
    }

    setLoadingFeedback(true);
    setFeedback("");

    const prompt = `
You are an expert interview coach.

Question: "${questionRef.current}"

Candidate Answer:
"${spokenText}"

Evaluate the response and provide:

1. Clarity & Structure
2. Communication Quality
3. STAR Method usage
4. 3 Key Improvements
5. Example of a stronger answer

Keep feedback concise and structured.
`;

    try {
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${GROQ_API_KEY}`
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            {
              role: "user",
              content: prompt
            }
          ],
          max_tokens: 1024,
          temperature: 0.7
        })
      });

      const data = await res.json();

      if (!res.ok) {
        console.error("Groq error:", data);
        setFeedback(`Error: ${data?.error?.message || "Failed to get feedback."}`);
        setLoadingFeedback(false);
        return;
      }

      const text = data?.choices?.[0]?.message?.content || "No feedback returned.";
      setFeedback(text);
    } catch (err) {
      console.error(err);
      setFeedback("Failed to fetch feedback from Groq.");
    }

    setLoadingFeedback(false);
  };

  const startRecording = () => {
    if (isRecordingRef.current) return;

    isRecordingRef.current = true;
    setRecording(true);
    setTranscript("");
    setFeedback("");
    finalTranscriptRef.current = "";
    setTime(60);

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setTranscript("Speech recognition not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onresult = (e: any) => {
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const text = e.results[i][0].transcript;
        if (e.results[i].isFinal) finalTranscriptRef.current += text + " ";
        else interim += text;
      }
      setTranscript(finalTranscriptRef.current + interim);
    };

    recognition.onerror = (e: any) => console.warn("Speech error:", e.error);
    recognitionRef.current = recognition;
    recognition.start();

    timerRef.current = setInterval(() => {
      setTime(prev => {
        if (prev <= 1) {
          stopRecording();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const stopRecording = () => {
    if (!isRecordingRef.current) return;

    isRecordingRef.current = false;
    setRecording(false);
    clearInterval(timerRef.current);

    if (recognitionRef.current) {
      recognitionRef.current.onend = () => {
        const finalText = finalTranscriptRef.current.trim();
        setTranscript(finalText || "(no speech detected)");
        if (finalText) getFeedback(finalText);
        else setFeedback("No speech detected. Please allow microphone access.");
      };
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      clearInterval(timerRef.current);
      if (recognitionRef.current) recognitionRef.current.stop();
    };
  }, []);

  return (
    <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl font-bold">Soft Skills</h1>
        <p className="text-sm text-muted-foreground mt-2">
          Prepare for behavioral and HR interviews
        </p>
      </div>

      {/* STAR Method */}
      <SectionContainer title="STAR Method">
        <GlassCard>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {starItems.map((item, index) => (
              <div
                key={item.letter}
                className="text-center p-4 rounded-xl bg-muted/30 relative"
                onMouseEnter={() => setHoveredStar(index)}
                onMouseLeave={() => setHoveredStar(null)}
              >
                <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center mx-auto mb-2 font-bold">
                  {item.letter}
                </div>
                <h4 className="font-semibold text-sm">{item.word}</h4>
                <p className="text-xs text-muted-foreground mt-1">{item.desc}</p>

                {hoveredStar === index && (
                  <div className="absolute mt-3 w-64 p-4 rounded-xl bg-background border shadow-xl z-50">
                    <h4 className="font-semibold text-sm mb-1">{item.word}</h4>
                    <p className="text-xs text-muted-foreground">{item.detail}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </GlassCard>
      </SectionContainer>

      {/* HR Questions */}
      <SectionContainer title="Behavioral HR Questions">
        <div className="space-y-2">
          {hrQuestions.map((item, i) => (
            <div
              key={i}
              onClick={() => setOpenQ(openQ === i ? null : i)}
              className="border rounded-lg p-3 cursor-pointer hover:bg-muted/30"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">
                  {i + 1}. {item.q}
                </span>
                {openQ === i ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </div>
              {openQ === i && (
                <p className="text-sm text-muted-foreground mt-3">{item.a}</p>
              )}
            </div>
          ))}
        </div>
      </SectionContainer>

      {/* Mock Interview */}
      <SectionContainer title="Mock Interview">
        <GlassCard className="text-center py-8">
          <Mic size={40} className="mx-auto mb-4 text-primary" />
          <h3 className="text-lg font-semibold mb-2">Practice Mock Interview</h3>
          <GradientButton onClick={startMock}>
            Start Mock Interview
          </GradientButton>
        </GlassCard>
      </SectionContainer>

      {/* Modal */}
      {mockMode && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-background border rounded-xl p-6 w-[500px] max-h-[90vh] overflow-y-auto">
            <h3 className="font-semibold mb-3">Mock Interview Question</h3>
            <p className="text-sm mb-4">{question}</p>

            <div className="flex gap-3 mb-4 items-center">
              <button
                onClick={startRecording}
                disabled={recording}
                className="px-4 py-2 bg-green-600 text-white rounded disabled:opacity-50"
              >
                Start Recording
              </button>
              <button
                onClick={stopRecording}
                disabled={!recording}
                className="px-4 py-2 bg-red-600 text-white rounded disabled:opacity-50"
              >
                Stop Recording
              </button>
              <span className="font-semibold">{time}s</span>
            </div>

            {transcript && (
              <div className="p-3 border rounded mb-4">
                <p className="text-xs font-semibold mb-1">Your Response</p>
                <p className="text-sm whitespace-pre-wrap">{transcript}</p>
              </div>
            )}

            {loadingFeedback && (
              <p className="text-sm animate-pulse">Generating AI feedback...</p>
            )}

            {feedback && (
              <div className="mt-4">
                <h4 className="font-semibold text-sm mb-2">AI Feedback</h4>
                <p className="text-sm whitespace-pre-line">{feedback}</p>
              </div>
            )}

            <button
              onClick={() => setMockMode(false)}
              className="mt-4 text-xs underline"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SoftSkills;
