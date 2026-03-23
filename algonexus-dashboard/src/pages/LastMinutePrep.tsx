import { useState } from "react";
import { Zap, BookOpen, ListChecks, Flame, X, ExternalLink } from "lucide-react";

// ── DATA ──────────────────────────────────────────────────────────────────────

const mostAsked = [
  "What is the difference between process and thread?",
  "Explain the concept of virtual memory",
  "What are ACID properties in DBMS?",
  "Difference between TCP and UDP?",
  "What is polymorphism in OOP?",
  "Explain normalization (1NF, 2NF, 3NF)",
  "What is deadlock and how to prevent it?",
  "Difference between stack and heap memory?",
  "What is indexing in databases?",
  "Explain the OSI model layers",
  "What is the difference between abstract class and interface?",
  "What is a foreign key and referential integrity?",
];

const cheatsheets = [
  {
    title: "DSA Complexity Cheatsheet",
    desc: "Time & Space complexity of all major algorithms",
    type: "table",
    content: [
      { name: "Binary Search", time: "O(log n)", space: "O(1)" },
      { name: "Bubble Sort", time: "O(n²)", space: "O(1)" },
      { name: "Merge Sort", time: "O(n log n)", space: "O(n)" },
      { name: "Quick Sort", time: "O(n log n) avg", space: "O(log n)" },
      { name: "BFS / DFS", time: "O(V + E)", space: "O(V)" },
      { name: "Dijkstra", time: "O((V+E) log V)", space: "O(V)" },
      { name: "Hash Map Lookup", time: "O(1) avg", space: "O(n)" },
      { name: "Heap Insert/Delete", time: "O(log n)", space: "O(n)" },
    ],
  },
  {
    title: "SQL Commands Quick Reference",
    desc: "SELECT, JOIN, GROUP BY, subqueries",
    type: "sql",
    content: [
      { cmd: "SELECT DISTINCT col FROM t", note: "Unique values only" },
      { cmd: "WHERE col BETWEEN a AND b", note: "Range filter" },
      { cmd: "GROUP BY col HAVING count > n", note: "Grouped filter" },
      { cmd: "INNER JOIN t2 ON t1.id = t2.id", note: "Matching rows only" },
      { cmd: "LEFT JOIN t2 ON t1.id = t2.id", note: "All from left table" },
      { cmd: "ORDER BY col DESC LIMIT n", note: "Sort + paginate" },
      { cmd: "SELECT * FROM t WHERE id IN (SELECT ...)", note: "Subquery" },
      { cmd: "CREATE INDEX idx ON t(col)", note: "Speed up lookups" },
    ],
  },
  {
    title: "OOP Concepts Summary",
    desc: "4 pillars, SOLID principles, design patterns",
    type: "terms",
    content: [
      { term: "Encapsulation", def: "Bundle data + methods; hide internals via access modifiers" },
      { term: "Abstraction", def: "Expose only what's necessary; hide implementation details" },
      { term: "Inheritance", def: "Child class reuses/extends parent class behavior" },
      { term: "Polymorphism", def: "Same interface, different implementations (overload/override)" },
      { term: "SOLID – SRP", def: "A class should have only one reason to change" },
      { term: "SOLID – OCP", def: "Open for extension, closed for modification" },
      { term: "SOLID – LSP", def: "Subtypes must be substitutable for their base types" },
      { term: "SOLID – DIP", def: "Depend on abstractions, not concrete implementations" },
    ],
  },
  {
    title: "Networking Protocols",
    desc: "HTTP, FTP, SMTP, DNS quick reference",
    type: "network",
    content: [
      { proto: "HTTP / HTTPS", port: "80 / 443", use: "Web browsing, REST APIs" },
      { proto: "FTP", port: "20 / 21", use: "File transfer" },
      { proto: "SMTP", port: "25 / 587", use: "Sending emails" },
      { proto: "DNS", port: "53", use: "Domain → IP resolution" },
      { proto: "SSH", port: "22", use: "Secure remote login" },
      { proto: "TCP", port: "—", use: "Reliable, ordered delivery" },
      { proto: "UDP", port: "—", use: "Fast, connectionless (video/DNS)" },
      { proto: "DHCP", port: "67 / 68", use: "Auto IP assignment" },
    ],
  },
];

const mustDo = [
  { id: 1, name: "Two Sum", link: "https://leetcode.com/problems/two-sum/" },
  { id: 2, name: "Reverse Linked List", link: "https://leetcode.com/problems/reverse-linked-list/" },
  { id: 3, name: "Binary Search", link: "https://leetcode.com/problems/binary-search/" },
  { id: 4, name: "Merge Sort / Sort an Array", link: "https://leetcode.com/problems/sort-an-array/" },
  { id: 5, name: "Level Order Traversal", link: "https://leetcode.com/problems/binary-tree-level-order-traversal/" },
  { id: 6, name: "Longest Common Subsequence", link: "https://leetcode.com/problems/longest-common-subsequence/" },
  { id: 7, name: "Detect Cycle in Graph", link: "https://leetcode.com/problems/course-schedule/" },
  { id: 8, name: "Kth Largest Element", link: "https://leetcode.com/problems/kth-largest-element-in-an-array/" },
  { id: 9, name: "Valid Parentheses", link: "https://leetcode.com/problems/valid-parentheses/" },
  { id: 10, name: "Maximum Subarray", link: "https://leetcode.com/problems/maximum-subarray/" },
  { id: 11, name: "Climbing Stairs", link: "https://leetcode.com/problems/climbing-stairs/" },
  { id: 12, name: "Number of Islands", link: "https://leetcode.com/problems/number-of-islands/" },
  { id: 13, name: "Merge Intervals", link: "https://leetcode.com/problems/merge-intervals/" },
  { id: 14, name: "LRU Cache", link: "https://leetcode.com/problems/lru-cache/" },
  { id: 15, name: "Word Break", link: "https://leetcode.com/problems/word-break/" },
  { id: 16, name: "Trapping Rain Water", link: "https://leetcode.com/problems/trapping-rain-water/" },
  { id: 17, name: "Median of Two Sorted Arrays", link: "https://leetcode.com/problems/median-of-two-sorted-arrays/" },
  { id: 18, name: "Serialize & Deserialize Binary Tree", link: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/" },
  { id: 19, name: "Best Time to Buy and Sell Stock", link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" },
  { id: 20, name: "Product of Array Except Self", link: "https://leetcode.com/problems/product-of-array-except-self/" },
  { id: 21, name: "Find Minimum in Rotated Sorted Array", link: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/" },
  { id: 22, name: "Search in Rotated Sorted Array", link: "https://leetcode.com/problems/search-in-rotated-sorted-array/" },
  { id: 23, name: "3Sum", link: "https://leetcode.com/problems/3sum/" },
  { id: 24, name: "Container With Most Water", link: "https://leetcode.com/problems/container-with-most-water/" },
  { id: 25, name: "Longest Substring Without Repeating", link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
  { id: 26, name: "Longest Repeating Character Replacement", link: "https://leetcode.com/problems/longest-repeating-character-replacement/" },
  { id: 27, name: "Minimum Window Substring", link: "https://leetcode.com/problems/minimum-window-substring/" },
  { id: 28, name: "Valid Anagram", link: "https://leetcode.com/problems/valid-anagram/" },
  { id: 29, name: "Group Anagrams", link: "https://leetcode.com/problems/group-anagrams/" },
  { id: 30, name: "Top K Frequent Elements", link: "https://leetcode.com/problems/top-k-frequent-elements/" },
  { id: 31, name: "Encode and Decode Strings", link: "https://leetcode.com/problems/encode-and-decode-strings/" },
  { id: 32, name: "Longest Palindromic Substring", link: "https://leetcode.com/problems/longest-palindromic-substring/" },
  { id: 33, name: "Palindromic Substrings", link: "https://leetcode.com/problems/palindromic-substrings/" },
  { id: 34, name: "Coin Change", link: "https://leetcode.com/problems/coin-change/" },
  { id: 35, name: "Jump Game", link: "https://leetcode.com/problems/jump-game/" },
  { id: 36, name: "Unique Paths", link: "https://leetcode.com/problems/unique-paths/" },
  { id: 37, name: "House Robber", link: "https://leetcode.com/problems/house-robber/" },
  { id: 38, name: "Decode Ways", link: "https://leetcode.com/problems/decode-ways/" },
  { id: 39, name: "Maximum Product Subarray", link: "https://leetcode.com/problems/maximum-product-subarray/" },
  { id: 40, name: "Invert Binary Tree", link: "https://leetcode.com/problems/invert-binary-tree/" },
  { id: 41, name: "Maximum Depth of Binary Tree", link: "https://leetcode.com/problems/maximum-depth-of-binary-tree/" },
  { id: 42, name: "Diameter of Binary Tree", link: "https://leetcode.com/problems/diameter-of-binary-tree/" },
  { id: 43, name: "Lowest Common Ancestor of BST", link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/" },
  { id: 44, name: "Validate Binary Search Tree", link: "https://leetcode.com/problems/validate-binary-search-tree/" },
  { id: 45, name: "K Closest Points to Origin", link: "https://leetcode.com/problems/k-closest-points-to-origin/" },
  { id: 46, name: "Task Scheduler", link: "https://leetcode.com/problems/task-scheduler/" },
  { id: 47, name: "Find Median from Data Stream", link: "https://leetcode.com/problems/find-median-from-data-stream/" },
  { id: 48, name: "Pacific Atlantic Water Flow", link: "https://leetcode.com/problems/pacific-atlantic-water-flow/" },
  { id: 49, name: "Clone Graph", link: "https://leetcode.com/problems/clone-graph/" },
  { id: 50, name: "Word Ladder", link: "https://leetcode.com/problems/word-ladder/" },
];

// ── CHEATSHEET MODAL ──────────────────────────────────────────────────────────
function CheatsheetModal({ sheet, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl shadow-2xl"
        style={{
          background: "#13151f",
          border: "1px solid rgba(139,92,246,0.35)",
          boxShadow: "0 0 40px rgba(139,92,246,0.12)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b" style={{ background: "#13151f", borderColor: "rgba(255,255,255,0.06)" }}>
          <div>
            <h2 className="text-base font-bold text-white">{sheet.title}</h2>
            <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>{sheet.desc}</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(255,255,255,0.06)" }}>
            <X size={15} />
          </button>
        </div>

        <div className="px-6 py-5">
          {sheet.type === "table" && (
            <table className="w-full text-sm">
              <tbody>
                {sheet.content.map((r, i) => (
                  <tr key={i} className="border-b" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
                    <td className="py-2">{r.name}</td>
                    <td className="py-2 text-purple-400">{r.time}</td>
                    <td className="py-2 text-blue-400">{r.space}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {sheet.type === "sql" && sheet.content.map((r, i) => (
            <div key={i} className="mb-2 text-sm">{r.cmd}</div>
          ))}

          {sheet.type === "terms" && sheet.content.map((r, i) => (
            <div key={i} className="mb-2">
              <b>{r.term}</b>: {r.def}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function GlowCard({ children }) {
  return (
    <div className="rounded-2xl p-px" style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)" }}>
      <div className="rounded-2xl bg-[#13151f]">{children}</div>
    </div>
  );
}

function PurpleButton({ children, onClick }) {
  return (
    <button onClick={onClick} className="px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-sm">
      {children}
    </button>
  );
}

// ── MAIN ─────────────────────────────────────────────────────────────────────
export default function LastMinutePrep() {
  const [openSheet, setOpenSheet] = useState(null);
  const [showQuestions, setShowQuestions] = useState(false);

  return (
    <div className="min-h-screen pt-24 pb-20 bg-[#0d1117] text-white">

      {openSheet && <CheatsheetModal sheet={openSheet} onClose={() => setOpenSheet(null)} />}

      <div className="max-w-6xl mx-auto px-8">

        {/* FIXED HEADER SPACING */}
        <h1 className="text-3xl font-bold flex gap-3 mb-10">
          <Flame className="text-orange-500" /> Last-Minute Prep
        </h1>

        {/* MOST ASKED */}
        <section className="mb-12">
          <h2 className="text-xl mb-4">Most Asked Questions</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {mostAsked.map((q, i) => (
              <GlowCard key={i}>
                <div className="p-4">⚡ {q}</div>
              </GlowCard>
            ))}
          </div>
        </section>

        {/* CHEATSHEETS */}
        <section className="mb-12">
          <h2 className="text-xl mb-4">Cheatsheets</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {cheatsheets.map((c, i) => (
              <GlowCard key={i}>
                <div className="p-4">
                  <BookOpen className="mb-2 text-blue-400" />
                  <h3>{c.title}</h3>
                  <button
  onClick={() => setOpenSheet(c)}
  className="mt-3 px-4 py-2 rounded-lg bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 transition"
>
  View
</button>
                </div>
              </GlowCard>
            ))}
          </div>
        </section>

        {/* TOP 50 */}
        <section>
          <h2 className="text-xl mb-4">Top 50 Must-Do Questions</h2>

          <PurpleButton onClick={() => setShowQuestions(!showQuestions)}>
            {showQuestions ? "Hide Questions" : "Show Questions"}
          </PurpleButton>

          {showQuestions && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
              {mustDo.map((q, i) => (
                <div key={q.id} className="flex justify-between items-center bg-white/5 p-3 rounded-lg">
                  <span>{i + 1}. {q.name}</span>
                  <a href={q.link} target="_blank" rel="noopener noreferrer">
                    <ExternalLink />
                  </a>
                </div>
              ))}
            </div>
          )}

        </section>
      </div>
    </div>
  );
}
