import mongoose from "mongoose";
import Problem from "../models/Problem";
import Topic from "../models/Topic";
import Company from "../models/Company";
import dotenv from "dotenv";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "your-mongodb-connection-string";

// ─────────────────────────────────────────────────────────────
// COMPANIES
// ─────────────────────────────────────────────────────────────
const companies = [
  { name: "TCS",           type: "service", questions: 0 },
  { name: "Infosys",       type: "service", questions: 0 },
  { name: "Wipro",         type: "service", questions: 0 },
  { name: "Cognizant",     type: "service", questions: 0 },
  { name: "Tech Mahindra", type: "service", questions: 0 },
  { name: "Accenture",     type: "service", questions: 0 },
];

// ─────────────────────────────────────────────────────────────
// TOPICS
// ─────────────────────────────────────────────────────────────
const topics = [
  { name: "Arrays",          difficulty: "easy",   totalQuestions: 0 },
  { name: "Strings",         difficulty: "easy",   totalQuestions: 0 },
  { name: "Stacks & Queues", difficulty: "medium", totalQuestions: 0 },
  { name: "Recursion",       difficulty: "medium", totalQuestions: 0 },
  { name: "Linked Lists",    difficulty: "medium", totalQuestions: 0 },
];

// ─────────────────────────────────────────────────────────────
// PROBLEMS
// ─────────────────────────────────────────────────────────────
const problems = [

  // ══════════════════════════════════════════
  // TOPIC — Arrays (30 Problems)
  // ══════════════════════════════════════════
  { title: "Two Sum",                                difficulty: "easy",   link: "https://leetcode.com/problems/two-sum/",                                              subtopic: "Hash Map",            topic: "Arrays" },
  { title: "Best Time to Buy and Sell Stock",        difficulty: "easy",   link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",                      subtopic: "Sliding Window",      topic: "Arrays" },
  { title: "Contains Duplicate",                     difficulty: "easy",   link: "https://leetcode.com/problems/contains-duplicate/",                                   subtopic: "Hash Map",            topic: "Arrays" },
  { title: "Maximum Subarray",                       difficulty: "medium", link: "https://leetcode.com/problems/maximum-subarray/",                                     subtopic: "Kadane's Algorithm",  topic: "Arrays" },
  { title: "Product of Array Except Self",           difficulty: "medium", link: "https://leetcode.com/problems/product-of-array-except-self/",                         subtopic: "Prefix Sum",          topic: "Arrays" },
  { title: "Find Minimum in Rotated Sorted Array",   difficulty: "medium", link: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/",                 subtopic: "Binary Search",       topic: "Arrays" },
  { title: "Search in Rotated Sorted Array",         difficulty: "medium", link: "https://leetcode.com/problems/search-in-rotated-sorted-array/",                       subtopic: "Binary Search",       topic: "Arrays" },
  { title: "3Sum",                                   difficulty: "medium", link: "https://leetcode.com/problems/3sum/",                                                  subtopic: "Two Pointers",        topic: "Arrays" },
  { title: "Container With Most Water",              difficulty: "medium", link: "https://leetcode.com/problems/container-with-most-water/",                             subtopic: "Two Pointers",        topic: "Arrays" },
  { title: "Trapping Rain Water",                    difficulty: "hard",   link: "https://leetcode.com/problems/trapping-rain-water/",                                   subtopic: "Two Pointers",        topic: "Arrays" },
  { title: "Merge Intervals",                        difficulty: "medium", link: "https://leetcode.com/problems/merge-intervals/",                                       subtopic: "Sorting",             topic: "Arrays" },
  { title: "Rotate Array",                           difficulty: "medium", link: "https://leetcode.com/problems/rotate-array/",                                          subtopic: "In-Place",            topic: "Arrays" },
  { title: "Move Zeroes",                            difficulty: "easy",   link: "https://leetcode.com/problems/move-zeroes/",                                           subtopic: "Two Pointers",        topic: "Arrays" },
  { title: "Find the Duplicate Number",              difficulty: "medium", link: "https://leetcode.com/problems/find-the-duplicate-number/",                             subtopic: "Floyd's Cycle",       topic: "Arrays" },
  { title: "Set Matrix Zeroes",                      difficulty: "medium", link: "https://leetcode.com/problems/set-matrix-zeroes/",                                     subtopic: "Matrix",              topic: "Arrays" },
  { title: "Spiral Matrix",                          difficulty: "medium", link: "https://leetcode.com/problems/spiral-matrix/",                                         subtopic: "Matrix",              topic: "Arrays" },
  { title: "Jump Game",                              difficulty: "medium", link: "https://leetcode.com/problems/jump-game/",                                             subtopic: "Greedy",              topic: "Arrays" },
  { title: "Next Permutation",                       difficulty: "medium", link: "https://leetcode.com/problems/next-permutation/",                                      subtopic: "In-Place",            topic: "Arrays" },
  { title: "Subarray Sum Equals K",                  difficulty: "medium", link: "https://leetcode.com/problems/subarray-sum-equals-k/",                                 subtopic: "Prefix Sum",          topic: "Arrays" },
  { title: "Longest Consecutive Sequence",           difficulty: "medium", link: "https://leetcode.com/problems/longest-consecutive-sequence/",                          subtopic: "Hash Map",            topic: "Arrays" },
  { title: "Remove Duplicates from Sorted Array",    difficulty: "easy",   link: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/",                   subtopic: "Two Pointers",        topic: "Arrays" },
  { title: "Find All Numbers Disappeared in Array",  difficulty: "easy",   link: "https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/",              subtopic: "Hash Map",            topic: "Arrays" },
  { title: "Missing Number",                         difficulty: "easy",   link: "https://leetcode.com/problems/missing-number/",                                        subtopic: "Math",                topic: "Arrays" },
  { title: "Single Number",                          difficulty: "easy",   link: "https://leetcode.com/problems/single-number/",                                         subtopic: "Bit Manipulation",    topic: "Arrays" },
  { title: "Majority Element",                       difficulty: "easy",   link: "https://leetcode.com/problems/majority-element/",                                      subtopic: "Boyer-Moore Voting",  topic: "Arrays" },
  { title: "Pascal's Triangle",                      difficulty: "easy",   link: "https://leetcode.com/problems/pascals-triangle/",                                      subtopic: "2D Array",            topic: "Arrays" },
  { title: "Sort Colors",                            difficulty: "medium", link: "https://leetcode.com/problems/sort-colors/",                                           subtopic: "Two Pointers",        topic: "Arrays" },
  { title: "Kth Largest Element in Array",           difficulty: "medium", link: "https://leetcode.com/problems/kth-largest-element-in-an-array/",                       subtopic: "Heap / QuickSelect",  topic: "Arrays" },
  { title: "Find Peak Element",                      difficulty: "medium", link: "https://leetcode.com/problems/find-peak-element/",                                     subtopic: "Binary Search",       topic: "Arrays" },
  { title: "Maximum Points You Can Obtain from Cards", difficulty: "medium", link: "https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/",            subtopic: "Sliding Window",      topic: "Arrays" },

  // ══════════════════════════════════════════
  // TOPIC — Strings (25 Problems)
  // ══════════════════════════════════════════
  { title: "Valid Anagram",                          difficulty: "easy",   link: "https://leetcode.com/problems/valid-anagram/",                                         subtopic: "Hash Map",            topic: "Strings" },
  { title: "Valid Palindrome",                       difficulty: "easy",   link: "https://leetcode.com/problems/valid-palindrome/",                                      subtopic: "Two Pointers",        topic: "Strings" },
  { title: "Longest Substring Without Repeating Characters", difficulty: "medium", link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/", subtopic: "Sliding Window",     topic: "Strings" },
  { title: "Longest Repeating Character Replacement", difficulty: "medium", link: "https://leetcode.com/problems/longest-repeating-character-replacement/",              subtopic: "Sliding Window",      topic: "Strings" },
  { title: "Group Anagrams",                         difficulty: "medium", link: "https://leetcode.com/problems/group-anagrams/",                                        subtopic: "Hash Map",            topic: "Strings" },
  { title: "Minimum Window Substring",               difficulty: "hard",   link: "https://leetcode.com/problems/minimum-window-substring/",                              subtopic: "Sliding Window",      topic: "Strings" },
  { title: "Longest Palindromic Substring",          difficulty: "medium", link: "https://leetcode.com/problems/longest-palindromic-substring/",                         subtopic: "Expand Around Center", topic: "Strings" },
  { title: "Palindromic Substrings",                 difficulty: "medium", link: "https://leetcode.com/problems/palindromic-substrings/",                                subtopic: "Expand Around Center", topic: "Strings" },
  { title: "String to Integer (atoi)",               difficulty: "medium", link: "https://leetcode.com/problems/string-to-integer-atoi/",                                subtopic: "Parsing",             topic: "Strings" },
  { title: "Reverse Words in a String",              difficulty: "medium", link: "https://leetcode.com/problems/reverse-words-in-a-string/",                             subtopic: "Two Pointers",        topic: "Strings" },
  { title: "Count and Say",                          difficulty: "medium", link: "https://leetcode.com/problems/count-and-say/",                                         subtopic: "Simulation",          topic: "Strings" },
  { title: "Implement strStr()",                     difficulty: "easy",   link: "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/",    subtopic: "Sliding Window",      topic: "Strings" },
  { title: "Longest Common Prefix",                  difficulty: "easy",   link: "https://leetcode.com/problems/longest-common-prefix/",                                 subtopic: "Trie",                topic: "Strings" },
  { title: "Roman to Integer",                       difficulty: "easy",   link: "https://leetcode.com/problems/roman-to-integer/",                                      subtopic: "Hash Map",            topic: "Strings" },
  { title: "Integer to Roman",                       difficulty: "medium", link: "https://leetcode.com/problems/integer-to-roman/",                                      subtopic: "Greedy",              topic: "Strings" },
  { title: "Zigzag Conversion",                      difficulty: "medium", link: "https://leetcode.com/problems/zigzag-conversion/",                                     subtopic: "Simulation",          topic: "Strings" },
  { title: "Multiply Strings",                       difficulty: "medium", link: "https://leetcode.com/problems/multiply-strings/",                                      subtopic: "Math",                topic: "Strings" },
  { title: "Reverse String",                         difficulty: "easy",   link: "https://leetcode.com/problems/reverse-string/",                                        subtopic: "Two Pointers",        topic: "Strings" },
  { title: "Reverse Vowels of a String",             difficulty: "easy",   link: "https://leetcode.com/problems/reverse-vowels-of-a-string/",                            subtopic: "Two Pointers",        topic: "Strings" },
  { title: "Check if String is Subsequence",         difficulty: "easy",   link: "https://leetcode.com/problems/is-subsequence/",                                        subtopic: "Two Pointers",        topic: "Strings" },
  { title: "Ransom Note",                            difficulty: "easy",   link: "https://leetcode.com/problems/ransom-note/",                                           subtopic: "Hash Map",            topic: "Strings" },
  { title: "Word Pattern",                           difficulty: "easy",   link: "https://leetcode.com/problems/word-pattern/",                                          subtopic: "Hash Map",            topic: "Strings" },
  { title: "Find All Anagrams in a String",          difficulty: "medium", link: "https://leetcode.com/problems/find-all-anagrams-in-a-string/",                         subtopic: "Sliding Window",      topic: "Strings" },
  { title: "String Compression",                     difficulty: "medium", link: "https://leetcode.com/problems/string-compression/",                                    subtopic: "Two Pointers",        topic: "Strings" },
  { title: "Decode String",                          difficulty: "medium", link: "https://leetcode.com/problems/decode-string/",                                         subtopic: "Stack",               topic: "Strings" },

  // ══════════════════════════════════════════
  // TOPIC — Stacks & Queues (20 Problems)
  // ══════════════════════════════════════════
  { title: "Valid Parentheses",                      difficulty: "easy",   link: "https://leetcode.com/problems/valid-parentheses/",                                     subtopic: "Stack",               topic: "Stacks & Queues" },
  { title: "Min Stack",                              difficulty: "medium", link: "https://leetcode.com/problems/min-stack/",                                             subtopic: "Stack",               topic: "Stacks & Queues" },
  { title: "Evaluate Reverse Polish Notation",       difficulty: "medium", link: "https://leetcode.com/problems/evaluate-reverse-polish-notation/",                      subtopic: "Stack",               topic: "Stacks & Queues" },
  { title: "Generate Parentheses",                   difficulty: "medium", link: "https://leetcode.com/problems/generate-parentheses/",                                  subtopic: "Backtracking",        topic: "Stacks & Queues" },
  { title: "Daily Temperatures",                     difficulty: "medium", link: "https://leetcode.com/problems/daily-temperatures/",                                    subtopic: "Monotonic Stack",     topic: "Stacks & Queues" },
  { title: "Car Fleet",                              difficulty: "medium", link: "https://leetcode.com/problems/car-fleet/",                                             subtopic: "Monotonic Stack",     topic: "Stacks & Queues" },
  { title: "Largest Rectangle in Histogram",         difficulty: "hard",   link: "https://leetcode.com/problems/largest-rectangle-in-histogram/",                        subtopic: "Monotonic Stack",     topic: "Stacks & Queues" },
  { title: "Implement Queue Using Stacks",           difficulty: "easy",   link: "https://leetcode.com/problems/implement-queue-using-stacks/",                          subtopic: "Queue",               topic: "Stacks & Queues" },
  { title: "Implement Stack Using Queues",           difficulty: "easy",   link: "https://leetcode.com/problems/implement-stack-using-queues/",                          subtopic: "Stack",               topic: "Stacks & Queues" },
  { title: "Sliding Window Maximum",                 difficulty: "hard",   link: "https://leetcode.com/problems/sliding-window-maximum/",                                 subtopic: "Monotonic Queue",     topic: "Stacks & Queues" },
  { title: "Asteroid Collision",                     difficulty: "medium", link: "https://leetcode.com/problems/asteroid-collision/",                                    subtopic: "Stack",               topic: "Stacks & Queues" },
  { title: "Next Greater Element I",                 difficulty: "easy",   link: "https://leetcode.com/problems/next-greater-element-i/",                                subtopic: "Monotonic Stack",     topic: "Stacks & Queues" },
  { title: "Next Greater Element II",                difficulty: "medium", link: "https://leetcode.com/problems/next-greater-element-ii/",                               subtopic: "Monotonic Stack",     topic: "Stacks & Queues" },
  { title: "Simplify Path",                          difficulty: "medium", link: "https://leetcode.com/problems/simplify-path/",                                         subtopic: "Stack",               topic: "Stacks & Queues" },
  { title: "Basic Calculator II",                    difficulty: "medium", link: "https://leetcode.com/problems/basic-calculator-ii/",                                   subtopic: "Stack",               topic: "Stacks & Queues" },
  { title: "Number of Recent Calls",                 difficulty: "easy",   link: "https://leetcode.com/problems/number-of-recent-calls/",                                subtopic: "Queue",               topic: "Stacks & Queues" },
  { title: "Design Circular Queue",                  difficulty: "medium", link: "https://leetcode.com/problems/design-circular-queue/",                                 subtopic: "Queue",               topic: "Stacks & Queues" },
  { title: "Maximal Rectangle",                      difficulty: "hard",   link: "https://leetcode.com/problems/maximal-rectangle/",                                     subtopic: "Monotonic Stack",     topic: "Stacks & Queues" },
  { title: "Remove K Digits",                        difficulty: "medium", link: "https://leetcode.com/problems/remove-k-digits/",                                       subtopic: "Monotonic Stack",     topic: "Stacks & Queues" },
  { title: "Backspace String Compare",               difficulty: "easy",   link: "https://leetcode.com/problems/backspace-string-compare/",                              subtopic: "Stack",               topic: "Stacks & Queues" },

  // ══════════════════════════════════════════
  // TOPIC — Recursion (20 Problems)
  // ══════════════════════════════════════════
  { title: "Fibonacci Number",                       difficulty: "easy",   link: "https://leetcode.com/problems/fibonacci-number/",                                      subtopic: "Basic Recursion",     topic: "Recursion" },
  { title: "Power of Two",                           difficulty: "easy",   link: "https://leetcode.com/problems/power-of-two/",                                          subtopic: "Basic Recursion",     topic: "Recursion" },
  { title: "Power of Three",                         difficulty: "easy",   link: "https://leetcode.com/problems/power-of-three/",                                        subtopic: "Basic Recursion",     topic: "Recursion" },
  { title: "Reverse String using Recursion",         difficulty: "easy",   link: "https://leetcode.com/problems/reverse-string/",                                        subtopic: "Basic Recursion",     topic: "Recursion" },
  { title: "Merge Two Sorted Lists (Recursion)",     difficulty: "easy",   link: "https://leetcode.com/problems/merge-two-sorted-lists/",                                subtopic: "Recursion",           topic: "Recursion" },
  { title: "Flatten Nested List Iterator",           difficulty: "medium", link: "https://leetcode.com/problems/flatten-nested-list-iterator/",                          subtopic: "Recursion",           topic: "Recursion" },
  { title: "Subsets",                                difficulty: "medium", link: "https://leetcode.com/problems/subsets/",                                               subtopic: "Backtracking",        topic: "Recursion" },
  { title: "Subsets II",                             difficulty: "medium", link: "https://leetcode.com/problems/subsets-ii/",                                            subtopic: "Backtracking",        topic: "Recursion" },
  { title: "Permutations",                           difficulty: "medium", link: "https://leetcode.com/problems/permutations/",                                          subtopic: "Backtracking",        topic: "Recursion" },
  { title: "Permutations II",                        difficulty: "medium", link: "https://leetcode.com/problems/permutations-ii/",                                       subtopic: "Backtracking",        topic: "Recursion" },
  { title: "Combination Sum",                        difficulty: "medium", link: "https://leetcode.com/problems/combination-sum/",                                       subtopic: "Backtracking",        topic: "Recursion" },
  { title: "Combination Sum II",                     difficulty: "medium", link: "https://leetcode.com/problems/combination-sum-ii/",                                    subtopic: "Backtracking",        topic: "Recursion" },
  { title: "Letter Combinations of a Phone Number",  difficulty: "medium", link: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/",                 subtopic: "Backtracking",        topic: "Recursion" },
  { title: "Generate Parentheses (Recursion)",       difficulty: "medium", link: "https://leetcode.com/problems/generate-parentheses/",                                  subtopic: "Backtracking",        topic: "Recursion" },
  { title: "Word Search",                            difficulty: "medium", link: "https://leetcode.com/problems/word-search/",                                           subtopic: "Backtracking",        topic: "Recursion" },
  { title: "N-Queens",                               difficulty: "hard",   link: "https://leetcode.com/problems/n-queens/",                                              subtopic: "Backtracking",        topic: "Recursion" },
  { title: "Sudoku Solver",                          difficulty: "hard",   link: "https://leetcode.com/problems/sudoku-solver/",                                         subtopic: "Backtracking",        topic: "Recursion" },
  { title: "Palindrome Partitioning",                difficulty: "medium", link: "https://leetcode.com/problems/palindrome-partitioning/",                               subtopic: "Backtracking",        topic: "Recursion" },
  { title: "Pow(x, n)",                              difficulty: "medium", link: "https://leetcode.com/problems/powx-n/",                                                subtopic: "Divide & Conquer",    topic: "Recursion" },
  { title: "K-th Symbol in Grammar",                 difficulty: "medium", link: "https://leetcode.com/problems/k-th-symbol-in-grammar/",                                subtopic: "Divide & Conquer",    topic: "Recursion" },

  // ══════════════════════════════════════════
  // TOPIC — Linked Lists (25 Problems)
  // ══════════════════════════════════════════
  { title: "Reverse Linked List",                    difficulty: "easy",   link: "https://leetcode.com/problems/reverse-linked-list/",                                   subtopic: "Iterative",           topic: "Linked Lists" },
  { title: "Merge Two Sorted Lists",                 difficulty: "easy",   link: "https://leetcode.com/problems/merge-two-sorted-lists/",                                subtopic: "Two Pointers",        topic: "Linked Lists" },
  { title: "Linked List Cycle",                      difficulty: "easy",   link: "https://leetcode.com/problems/linked-list-cycle/",                                     subtopic: "Floyd's Cycle",       topic: "Linked Lists" },
  { title: "Linked List Cycle II",                   difficulty: "medium", link: "https://leetcode.com/problems/linked-list-cycle-ii/",                                  subtopic: "Floyd's Cycle",       topic: "Linked Lists" },
  { title: "Remove Nth Node From End",               difficulty: "medium", link: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/",                      subtopic: "Two Pointers",        topic: "Linked Lists" },
  { title: "Merge K Sorted Lists",                   difficulty: "hard",   link: "https://leetcode.com/problems/merge-k-sorted-lists/",                                  subtopic: "Divide & Conquer",    topic: "Linked Lists" },
  { title: "Reorder List",                           difficulty: "medium", link: "https://leetcode.com/problems/reorder-list/",                                          subtopic: "Two Pointers",        topic: "Linked Lists" },
  { title: "Add Two Numbers",                        difficulty: "medium", link: "https://leetcode.com/problems/add-two-numbers/",                                       subtopic: "Simulation",          topic: "Linked Lists" },
  { title: "Add Two Numbers II",                     difficulty: "medium", link: "https://leetcode.com/problems/add-two-numbers-ii/",                                    subtopic: "Stack",               topic: "Linked Lists" },
  { title: "LRU Cache",                              difficulty: "medium", link: "https://leetcode.com/problems/lru-cache/",                                             subtopic: "Design",              topic: "Linked Lists" },
  { title: "Palindrome Linked List",                 difficulty: "easy",   link: "https://leetcode.com/problems/palindrome-linked-list/",                                subtopic: "Two Pointers",        topic: "Linked Lists" },
  { title: "Intersection of Two Linked Lists",       difficulty: "easy",   link: "https://leetcode.com/problems/intersection-of-two-linked-lists/",                      subtopic: "Two Pointers",        topic: "Linked Lists" },
  { title: "Swap Nodes in Pairs",                    difficulty: "medium", link: "https://leetcode.com/problems/swap-nodes-in-pairs/",                                   subtopic: "Recursion",           topic: "Linked Lists" },
  { title: "Rotate List",                            difficulty: "medium", link: "https://leetcode.com/problems/rotate-list/",                                           subtopic: "Two Pointers",        topic: "Linked Lists" },
  { title: "Sort List",                              difficulty: "medium", link: "https://leetcode.com/problems/sort-list/",                                             subtopic: "Merge Sort",          topic: "Linked Lists" },
  { title: "Copy List with Random Pointer",          difficulty: "medium", link: "https://leetcode.com/problems/copy-list-with-random-pointer/",                         subtopic: "Hash Map",            topic: "Linked Lists" },
  { title: "Remove Linked List Elements",            difficulty: "easy",   link: "https://leetcode.com/problems/remove-linked-list-elements/",                           subtopic: "Iterative",           topic: "Linked Lists" },
  { title: "Middle of the Linked List",              difficulty: "easy",   link: "https://leetcode.com/problems/middle-of-the-linked-list/",                             subtopic: "Two Pointers",        topic: "Linked Lists" },
  { title: "Delete Node in a Linked List",           difficulty: "medium", link: "https://leetcode.com/problems/delete-node-in-a-linked-list/",                          subtopic: "Iterative",           topic: "Linked Lists" },
  { title: "Flatten a Multilevel Doubly Linked List", difficulty: "medium", link: "https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/",              subtopic: "DFS",                 topic: "Linked Lists" },
  { title: "Odd Even Linked List",                   difficulty: "medium", link: "https://leetcode.com/problems/odd-even-linked-list/",                                  subtopic: "Two Pointers",        topic: "Linked Lists" },
  { title: "Remove Duplicates from Sorted List",     difficulty: "easy",   link: "https://leetcode.com/problems/remove-duplicates-from-sorted-list/",                    subtopic: "Iterative",           topic: "Linked Lists" },
  { title: "Remove Duplicates from Sorted List II",  difficulty: "medium", link: "https://leetcode.com/problems/remove-duplicates-from-sorted-list-ii/",                 subtopic: "Two Pointers",        topic: "Linked Lists" },
  { title: "Reverse Nodes in k-Group",               difficulty: "hard",   link: "https://leetcode.com/problems/reverse-nodes-in-k-group/",                              subtopic: "Recursion",           topic: "Linked Lists" },
  { title: "Split Linked List in Parts",             difficulty: "medium", link: "https://leetcode.com/problems/split-linked-list-in-parts/",                            subtopic: "Two Pointers",        topic: "Linked Lists" },

  // ══════════════════════════════════════════
  // TCS — 15 Problems
  // ══════════════════════════════════════════
  { title: "Reverse a String",                       difficulty: "easy",   link: "https://leetcode.com/problems/reverse-string/",                                        subtopic: "Strings",             company: "TCS" },
  { title: "Find Duplicate in Array",                difficulty: "medium", link: "https://leetcode.com/problems/find-the-duplicate-number/",                             subtopic: "Arrays",              company: "TCS" },
  { title: "Fibonacci Series",                       difficulty: "easy",   link: "https://leetcode.com/problems/fibonacci-number/",                                      subtopic: "Recursion",           company: "TCS" },
  { title: "Check Palindrome",                       difficulty: "easy",   link: "https://leetcode.com/problems/valid-palindrome/",                                      subtopic: "Strings",             company: "TCS" },
  { title: "Sum of Array Elements",                  difficulty: "easy",   link: "https://leetcode.com/problems/running-sum-of-1d-array/",                               subtopic: "Arrays",              company: "TCS" },
  { title: "Largest Element in Array",               difficulty: "easy",   link: "https://leetcode.com/problems/find-the-highest-altitude/",                             subtopic: "Arrays",              company: "TCS" },
  { title: "Count Vowels in a String",               difficulty: "easy",   link: "https://leetcode.com/problems/count-vowel-substrings-of-a-string/",                    subtopic: "Strings",             company: "TCS" },
  { title: "Remove Duplicates from Sorted Array",    difficulty: "easy",   link: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/",                   subtopic: "Arrays",              company: "TCS" },
  { title: "Prime Number Check",                     difficulty: "easy",   link: "https://leetcode.com/problems/count-primes/",                                          subtopic: "Math",                company: "TCS" },
  { title: "Binary Search",                          difficulty: "easy",   link: "https://leetcode.com/problems/binary-search/",                                         subtopic: "Searching",           company: "TCS" },
  { title: "Anagram Check",                          difficulty: "easy",   link: "https://leetcode.com/problems/valid-anagram/",                                         subtopic: "Strings",             company: "TCS" },
  { title: "Merge Two Sorted Arrays",                difficulty: "medium", link: "https://leetcode.com/problems/merge-sorted-array/",                                    subtopic: "Arrays",              company: "TCS" },
  { title: "Find Missing Number",                    difficulty: "easy",   link: "https://leetcode.com/problems/missing-number/",                                        subtopic: "Arrays",              company: "TCS" },
  { title: "Valid Parentheses",                      difficulty: "easy",   link: "https://leetcode.com/problems/valid-parentheses/",                                     subtopic: "Stacks",              company: "TCS" },
  { title: "Reverse Linked List",                    difficulty: "easy",   link: "https://leetcode.com/problems/reverse-linked-list/",                                   subtopic: "Linked Lists",        company: "TCS" },

  // ══════════════════════════════════════════
  // INFOSYS — 15 Problems
  // ══════════════════════════════════════════
  { title: "Two Sum",                                difficulty: "easy",   link: "https://leetcode.com/problems/two-sum/",                                               subtopic: "Arrays",              company: "Infosys" },
  { title: "Linked List Reversal",                   difficulty: "medium", link: "https://leetcode.com/problems/reverse-linked-list/",                                   subtopic: "Linked Lists",        company: "Infosys" },
  { title: "String Compression",                     difficulty: "medium", link: "https://leetcode.com/problems/string-compression/",                                    subtopic: "Strings",             company: "Infosys" },
  { title: "Find Second Largest",                    difficulty: "easy",   link: "https://leetcode.com/problems/kth-largest-element-in-an-array/",                       subtopic: "Arrays",              company: "Infosys" },
  { title: "Factorial using Recursion",              difficulty: "easy",   link: "https://leetcode.com/problems/factorial-trailing-zeroes/",                             subtopic: "Recursion",           company: "Infosys" },
  { title: "Longest Common Prefix",                  difficulty: "easy",   link: "https://leetcode.com/problems/longest-common-prefix/",                                 subtopic: "Strings",             company: "Infosys" },
  { title: "Maximum Subarray",                       difficulty: "medium", link: "https://leetcode.com/problems/maximum-subarray/",                                      subtopic: "Arrays",              company: "Infosys" },
  { title: "Find Cycle in Linked List",              difficulty: "medium", link: "https://leetcode.com/problems/linked-list-cycle/",                                     subtopic: "Linked Lists",        company: "Infosys" },
  { title: "Power of Two",                           difficulty: "easy",   link: "https://leetcode.com/problems/power-of-two/",                                          subtopic: "Recursion",           company: "Infosys" },
  { title: "Rotate Array",                           difficulty: "medium", link: "https://leetcode.com/problems/rotate-array/",                                          subtopic: "Arrays",              company: "Infosys" },
  { title: "Middle of Linked List",                  difficulty: "easy",   link: "https://leetcode.com/problems/middle-of-the-linked-list/",                             subtopic: "Linked Lists",        company: "Infosys" },
  { title: "Min Stack",                              difficulty: "medium", link: "https://leetcode.com/problems/min-stack/",                                             subtopic: "Stacks",              company: "Infosys" },
  { title: "Subsets",                                difficulty: "medium", link: "https://leetcode.com/problems/subsets/",                                               subtopic: "Recursion",           company: "Infosys" },
  { title: "Reverse Words in String",                difficulty: "medium", link: "https://leetcode.com/problems/reverse-words-in-a-string/",                             subtopic: "Strings",             company: "Infosys" },
  { title: "Daily Temperatures",                     difficulty: "medium", link: "https://leetcode.com/problems/daily-temperatures/",                                    subtopic: "Stacks",              company: "Infosys" },

  // ══════════════════════════════════════════
  // WIPRO — 15 Problems
  // ══════════════════════════════════════════
  { title: "Peak Element",                           difficulty: "medium", link: "https://leetcode.com/problems/find-peak-element/",                                     subtopic: "Arrays",              company: "Wipro" },
  { title: "Stack using Queues",                     difficulty: "medium", link: "https://leetcode.com/problems/implement-stack-using-queues/",                          subtopic: "Stacks",              company: "Wipro" },
  { title: "Reverse Words in String",                difficulty: "medium", link: "https://leetcode.com/problems/reverse-words-in-a-string/",                             subtopic: "Strings",             company: "Wipro" },
  { title: "Jump Game",                              difficulty: "medium", link: "https://leetcode.com/problems/jump-game/",                                             subtopic: "Arrays",              company: "Wipro" },
  { title: "Merge Intervals",                        difficulty: "medium", link: "https://leetcode.com/problems/merge-intervals/",                                       subtopic: "Arrays",              company: "Wipro" },
  { title: "Delete Node in Linked List",             difficulty: "medium", link: "https://leetcode.com/problems/delete-node-in-a-linked-list/",                          subtopic: "Linked Lists",        company: "Wipro" },
  { title: "Search in Rotated Array",                difficulty: "medium", link: "https://leetcode.com/problems/search-in-rotated-sorted-array/",                        subtopic: "Arrays",              company: "Wipro" },
  { title: "Subset Sum",                             difficulty: "medium", link: "https://leetcode.com/problems/subsets/",                                               subtopic: "Recursion",           company: "Wipro" },
  { title: "Roman to Integer",                       difficulty: "easy",   link: "https://leetcode.com/problems/roman-to-integer/",                                      subtopic: "Strings",             company: "Wipro" },
  { title: "Next Greater Element I",                 difficulty: "easy",   link: "https://leetcode.com/problems/next-greater-element-i/",                                subtopic: "Stacks",              company: "Wipro" },
  { title: "Palindrome Linked List",                 difficulty: "easy",   link: "https://leetcode.com/problems/palindrome-linked-list/",                                subtopic: "Linked Lists",        company: "Wipro" },
  { title: "Letter Combinations of Phone Number",    difficulty: "medium", link: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/",                 subtopic: "Recursion",           company: "Wipro" },
  { title: "Move Zeroes",                            difficulty: "easy",   link: "https://leetcode.com/problems/move-zeroes/",                                           subtopic: "Arrays",              company: "Wipro" },
  { title: "Longest Palindromic Substring",          difficulty: "medium", link: "https://leetcode.com/problems/longest-palindromic-substring/",                         subtopic: "Strings",             company: "Wipro" },
  { title: "Reorder List",                           difficulty: "medium", link: "https://leetcode.com/problems/reorder-list/",                                          subtopic: "Linked Lists",        company: "Wipro" },

  // ══════════════════════════════════════════
  // COGNIZANT — 15 Problems
  // ══════════════════════════════════════════
  { title: "First Non-Repeating Character",          difficulty: "easy",   link: "https://leetcode.com/problems/first-unique-character-in-a-string/",                    subtopic: "Strings",             company: "Cognizant" },
  { title: "Container With Most Water",              difficulty: "medium", link: "https://leetcode.com/problems/container-with-most-water/",                             subtopic: "Arrays",              company: "Cognizant" },
  { title: "Middle of Linked List",                  difficulty: "easy",   link: "https://leetcode.com/problems/middle-of-the-linked-list/",                             subtopic: "Linked Lists",        company: "Cognizant" },
  { title: "Min Stack",                              difficulty: "medium", link: "https://leetcode.com/problems/min-stack/",                                             subtopic: "Stacks",              company: "Cognizant" },
  { title: "Move Zeroes",                            difficulty: "easy",   link: "https://leetcode.com/problems/move-zeroes/",                                           subtopic: "Arrays",              company: "Cognizant" },
  { title: "Count and Say",                          difficulty: "medium", link: "https://leetcode.com/problems/count-and-say/",                                         subtopic: "Strings",             company: "Cognizant" },
  { title: "Sort Colors",                            difficulty: "medium", link: "https://leetcode.com/problems/sort-colors/",                                           subtopic: "Arrays",              company: "Cognizant" },
  { title: "Longest Palindromic Substring",          difficulty: "medium", link: "https://leetcode.com/problems/longest-palindromic-substring/",                         subtopic: "Strings",             company: "Cognizant" },
  { title: "Product of Array Except Self",           difficulty: "medium", link: "https://leetcode.com/problems/product-of-array-except-self/",                          subtopic: "Arrays",              company: "Cognizant" },
  { title: "Kth Largest Element",                    difficulty: "medium", link: "https://leetcode.com/problems/kth-largest-element-in-an-array/",                       subtopic: "Arrays",              company: "Cognizant" },
  { title: "Permutations",                           difficulty: "medium", link: "https://leetcode.com/problems/permutations/",                                          subtopic: "Recursion",           company: "Cognizant" },
  { title: "Copy List with Random Pointer",          difficulty: "medium", link: "https://leetcode.com/problems/copy-list-with-random-pointer/",                         subtopic: "Linked Lists",        company: "Cognizant" },
  { title: "Decode String",                          difficulty: "medium", link: "https://leetcode.com/problems/decode-string/",                                         subtopic: "Stacks",              company: "Cognizant" },
  { title: "Combination Sum",                        difficulty: "medium", link: "https://leetcode.com/problems/combination-sum/",                                       subtopic: "Recursion",           company: "Cognizant" },
  { title: "Add Two Numbers",                        difficulty: "medium", link: "https://leetcode.com/problems/add-two-numbers/",                                       subtopic: "Linked Lists",        company: "Cognizant" },

  // ══════════════════════════════════════════
  // TECH MAHINDRA — 20 Problems (NEW)
  // ══════════════════════════════════════════
  { title: "Two Sum",                                difficulty: "easy",   link: "https://leetcode.com/problems/two-sum/",                                               subtopic: "Arrays",              company: "Tech Mahindra" },
  { title: "Reverse Linked List",                    difficulty: "medium", link: "https://leetcode.com/problems/reverse-linked-list/",                                   subtopic: "Linked Lists",        company: "Tech Mahindra" },
  { title: "Valid Parentheses",                      difficulty: "easy",   link: "https://leetcode.com/problems/valid-parentheses/",                                     subtopic: "Stacks",              company: "Tech Mahindra" },
  { title: "Palindrome Number",                      difficulty: "easy",   link: "https://leetcode.com/problems/palindrome-number/",                                     subtopic: "Strings",             company: "Tech Mahindra" },
  { title: "Find All Duplicates in Array",           difficulty: "medium", link: "https://leetcode.com/problems/find-all-duplicates-in-an-array/",                       subtopic: "Arrays",              company: "Tech Mahindra" },
  { title: "Implement Queue using Stacks",           difficulty: "easy",   link: "https://leetcode.com/problems/implement-queue-using-stacks/",                          subtopic: "Queues",              company: "Tech Mahindra" },
  { title: "Longest Substring Without Repeating",    difficulty: "medium", link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",        subtopic: "Strings",             company: "Tech Mahindra" },
  { title: "Matrix Diagonal Sum",                    difficulty: "easy",   link: "https://leetcode.com/problems/matrix-diagonal-sum/",                                   subtopic: "Arrays",              company: "Tech Mahindra" },
  { title: "Merge Two Sorted Lists",                 difficulty: "easy",   link: "https://leetcode.com/problems/merge-two-sorted-lists/",                                subtopic: "Linked Lists",        company: "Tech Mahindra" },
  { title: "Contains Duplicate",                     difficulty: "easy",   link: "https://leetcode.com/problems/contains-duplicate/",                                    subtopic: "Arrays",              company: "Tech Mahindra" },
  { title: "Add Two Numbers",                        difficulty: "medium", link: "https://leetcode.com/problems/add-two-numbers/",                                       subtopic: "Linked Lists",        company: "Tech Mahindra" },
  { title: "Spiral Matrix",                          difficulty: "medium", link: "https://leetcode.com/problems/spiral-matrix/",                                         subtopic: "Arrays",              company: "Tech Mahindra" },
  { title: "Single Number",                          difficulty: "easy",   link: "https://leetcode.com/problems/single-number/",                                         subtopic: "Arrays",              company: "Tech Mahindra" },
  { title: "Subsets",                                difficulty: "medium", link: "https://leetcode.com/problems/subsets/",                                               subtopic: "Recursion",           company: "Tech Mahindra" },
  { title: "Backspace String Compare",               difficulty: "easy",   link: "https://leetcode.com/problems/backspace-string-compare/",                              subtopic: "Stacks",              company: "Tech Mahindra" },
  { title: "Remove Nth Node From End",               difficulty: "medium", link: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/",                      subtopic: "Linked Lists",        company: "Tech Mahindra" },
  { title: "Group Anagrams",                         difficulty: "medium", link: "https://leetcode.com/problems/group-anagrams/",                                        subtopic: "Strings",             company: "Tech Mahindra" },
  { title: "Asteroid Collision",                     difficulty: "medium", link: "https://leetcode.com/problems/asteroid-collision/",                                    subtopic: "Stacks",              company: "Tech Mahindra" },
  { title: "Pow(x, n)",                              difficulty: "medium", link: "https://leetcode.com/problems/powx-n/",                                                subtopic: "Recursion",           company: "Tech Mahindra" },
  { title: "Odd Even Linked List",                   difficulty: "medium", link: "https://leetcode.com/problems/odd-even-linked-list/",                                  subtopic: "Linked Lists",        company: "Tech Mahindra" },

  // ══════════════════════════════════════════
  // ACCENTURE — 20 Problems (NEW)
  // ══════════════════════════════════════════
  { title: "Best Time to Buy and Sell Stock",        difficulty: "easy",   link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",                       subtopic: "Arrays",              company: "Accenture" },
  { title: "Reverse Integer",                        difficulty: "medium", link: "https://leetcode.com/problems/reverse-integer/",                                       subtopic: "Strings",             company: "Accenture" },
  { title: "Maximum Product Subarray",               difficulty: "medium", link: "https://leetcode.com/problems/maximum-product-subarray/",                              subtopic: "Arrays",              company: "Accenture" },
  { title: "Linked List Palindrome",                 difficulty: "easy",   link: "https://leetcode.com/problems/palindrome-linked-list/",                                subtopic: "Linked Lists",        company: "Accenture" },
  { title: "Implement strStr()",                     difficulty: "easy",   link: "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/",    subtopic: "Strings",             company: "Accenture" },
  { title: "3Sum",                                   difficulty: "medium", link: "https://leetcode.com/problems/3sum/",                                                  subtopic: "Arrays",              company: "Accenture" },
  { title: "Decode String",                          difficulty: "medium", link: "https://leetcode.com/problems/decode-string/",                                         subtopic: "Stacks",              company: "Accenture" },
  { title: "Remove Nth Node From End",               difficulty: "medium", link: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/",                      subtopic: "Linked Lists",        company: "Accenture" },
  { title: "Letter Combinations of Phone Number",    difficulty: "medium", link: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/",                 subtopic: "Recursion",           company: "Accenture" },
  { title: "Set Matrix Zeroes",                      difficulty: "medium", link: "https://leetcode.com/problems/set-matrix-zeroes/",                                     subtopic: "Arrays",              company: "Accenture" },
  { title: "Group Anagrams",                         difficulty: "medium", link: "https://leetcode.com/problems/group-anagrams/",                                        subtopic: "Strings",             company: "Accenture" },
  { title: "Next Permutation",                       difficulty: "medium", link: "https://leetcode.com/problems/next-permutation/",                                      subtopic: "Arrays",              company: "Accenture" },
  { title: "Number of 1 Bits",                       difficulty: "easy",   link: "https://leetcode.com/problems/number-of-1-bits/",                                      subtopic: "Arrays",              company: "Accenture" },
  { title: "Combination Sum",                        difficulty: "medium", link: "https://leetcode.com/problems/combination-sum/",                                       subtopic: "Recursion",           company: "Accenture" },
  { title: "Daily Temperatures",                     difficulty: "medium", link: "https://leetcode.com/problems/daily-temperatures/",                                    subtopic: "Stacks",              company: "Accenture" },
  { title: "Swap Nodes in Pairs",                    difficulty: "medium", link: "https://leetcode.com/problems/swap-nodes-in-pairs/",                                   subtopic: "Linked Lists",        company: "Accenture" },
  { title: "Valid Anagram",                          difficulty: "easy",   link: "https://leetcode.com/problems/valid-anagram/",                                         subtopic: "Strings",             company: "Accenture" },
  { title: "Find All Anagrams in a String",          difficulty: "medium", link: "https://leetcode.com/problems/find-all-anagrams-in-a-string/",                         subtopic: "Strings",             company: "Accenture" },
  { title: "Palindrome Partitioning",                difficulty: "medium", link: "https://leetcode.com/problems/palindrome-partitioning/",                               subtopic: "Recursion",           company: "Accenture" },
  { title: "Sort List",                              difficulty: "medium", link: "https://leetcode.com/problems/sort-list/",                                             subtopic: "Linked Lists",        company: "Accenture" },
];

// ─────────────────────────────────────────────────────────────
// SEED FUNCTION
// ─────────────────────────────────────────────────────────────
const seed = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // ── Insert Companies (skip if already exist) ──
    for (const company of companies) {
      const exists = await Company.findOne({ name: company.name });
      if (!exists) {
        await Company.create(company);
        console.log(`✅ Company added: ${company.name}`);
      } else {
        console.log(`⏭️  Company already exists: ${company.name}`);
      }
    }

    // ── Insert Topics (skip if already exist) ──
    for (const topic of topics) {
      const exists = await Topic.findOne({ name: topic.name });
      if (!exists) {
        await Topic.create(topic);
        console.log(`✅ Topic added: ${topic.name}`);
      } else {
        console.log(`⏭️  Topic already exists: ${topic.name}`);
      }
    }

    // ── Insert Problems (skip duplicates by title + company/topic) ──
    let added = 0;
    let skipped = 0;

    for (const problem of problems) {
      const query = (problem as any).company
        ? { title: problem.title, company: (problem as any).company }
        : { title: problem.title, topic: (problem as any).topic };

      const exists = await Problem.findOne(query);
      if (!exists) {
        await Problem.create(problem);
        added++;
      } else {
        skipped++;
      }
    }

    console.log(`\n🎉 Seed complete!`);
    console.log(`   ✅ Problems added  : ${added}`);
    console.log(`   ⏭️  Problems skipped: ${skipped}`);

    await mongoose.disconnect();
    console.log("🔌 Disconnected from MongoDB");

  } catch (error) {
    console.error("❌ Seed failed:", error);
    process.exit(1);
  }
};

seed();