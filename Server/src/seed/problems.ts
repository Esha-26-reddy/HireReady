// seed/problems.ts
import mongoose from "mongoose";
import dotenv from "dotenv";
import Topic from "../models/Topic";

dotenv.config();

const problems = [

  // ════════════════════════════════════════
  // ARRAYS
  // ════════════════════════════════════════
  { title: "Two Sum", difficulty: "easy", link: "https://leetcode.com/problems/two-sum/", topic: "Arrays", subtopic: "Two Pointers", company: "Amazon" },
  { title: "3Sum", difficulty: "medium", link: "https://leetcode.com/problems/3sum/", topic: "Arrays", subtopic: "Two Pointers", company: "Google" },
  { title: "4Sum", difficulty: "medium", link: "https://leetcode.com/problems/4sum/", topic: "Arrays", subtopic: "Two Pointers", company: "Microsoft" },
  { title: "Container With Most Water", difficulty: "medium", link: "https://leetcode.com/problems/container-with-most-water/", topic: "Arrays", subtopic: "Two Pointers", company: "Microsoft" },
  { title: "Trapping Rain Water", difficulty: "hard", link: "https://leetcode.com/problems/trapping-rain-water/", topic: "Arrays", subtopic: "Two Pointers", company: "Amazon" },
  { title: "Maximum Subarray", difficulty: "medium", link: "https://leetcode.com/problems/maximum-subarray/", topic: "Arrays", subtopic: "Kadane Algorithm", company: "Infosys" },
  { title: "Maximum Product Subarray", difficulty: "medium", link: "https://leetcode.com/problems/maximum-product-subarray/", topic: "Arrays", subtopic: "Kadane Algorithm", company: "Google" },
  { title: "Subarray Sum Equals K", difficulty: "medium", link: "https://leetcode.com/problems/subarray-sum-equals-k/", topic: "Arrays", subtopic: "Prefix Sum", company: "Amazon" },
  { title: "Range Sum Query", difficulty: "easy", link: "https://leetcode.com/problems/range-sum-query-immutable/", topic: "Arrays", subtopic: "Prefix Sum", company: "TCS" },
  { title: "Best Time to Buy and Sell Stock", difficulty: "easy", link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/", topic: "Arrays", subtopic: "Greedy", company: "TCS" },
  { title: "Best Time to Buy and Sell Stock II", difficulty: "medium", link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/", topic: "Arrays", subtopic: "Greedy", company: "Amazon" },
  { title: "Product of Array Except Self", difficulty: "medium", link: "https://leetcode.com/problems/product-of-array-except-self/", topic: "Arrays", subtopic: "Prefix Sum", company: "Google" },
  { title: "Find Minimum in Rotated Sorted Array", difficulty: "medium", link: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/", topic: "Arrays", subtopic: "Binary Search", company: "Microsoft" },
  { title: "Search in Rotated Sorted Array", difficulty: "medium", link: "https://leetcode.com/problems/search-in-rotated-sorted-array/", topic: "Arrays", subtopic: "Binary Search", company: "Amazon" },
  { title: "Merge Intervals", difficulty: "medium", link: "https://leetcode.com/problems/merge-intervals/", topic: "Arrays", subtopic: "Sorting", company: "Google" },
  { title: "Insert Interval", difficulty: "medium", link: "https://leetcode.com/problems/insert-interval/", topic: "Arrays", subtopic: "Sorting", company: "Microsoft" },
  { title: "Sort Colors", difficulty: "medium", link: "https://leetcode.com/problems/sort-colors/", topic: "Arrays", subtopic: "Two Pointers", company: "Infosys" },
  { title: "Next Permutation", difficulty: "medium", link: "https://leetcode.com/problems/next-permutation/", topic: "Arrays", subtopic: "Two Pointers", company: "Google" },
  { title: "Rotate Array", difficulty: "medium", link: "https://leetcode.com/problems/rotate-array/", topic: "Arrays", subtopic: "Basic", company: "Wipro" },
  { title: "Move Zeroes", difficulty: "easy", link: "https://leetcode.com/problems/move-zeroes/", topic: "Arrays", subtopic: "Two Pointers", company: "Cognizant" },
  { title: "Remove Duplicates from Sorted Array", difficulty: "easy", link: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/", topic: "Arrays", subtopic: "Two Pointers", company: "TCS" },
  { title: "Find the Duplicate Number", difficulty: "medium", link: "https://leetcode.com/problems/find-the-duplicate-number/", topic: "Arrays", subtopic: "Two Pointers", company: "Amazon" },
  { title: "Missing Number", difficulty: "easy", link: "https://leetcode.com/problems/missing-number/", topic: "Arrays", subtopic: "Basic", company: "Infosys" },
  { title: "Majority Element", difficulty: "easy", link: "https://leetcode.com/problems/majority-element/", topic: "Arrays", subtopic: "Greedy", company: "Google" },
  { title: "Spiral Matrix", difficulty: "medium", link: "https://leetcode.com/problems/spiral-matrix/", topic: "Arrays", subtopic: "Matrix", company: "Microsoft" },
  { title: "Set Matrix Zeroes", difficulty: "medium", link: "https://leetcode.com/problems/set-matrix-zeroes/", topic: "Arrays", subtopic: "Matrix", company: "Amazon" },
  { title: "Rotate Image", difficulty: "medium", link: "https://leetcode.com/problems/rotate-image/", topic: "Arrays", subtopic: "Matrix", company: "Google" },
  { title: "Pascal's Triangle", difficulty: "easy", link: "https://leetcode.com/problems/pascals-triangle/", topic: "Arrays", subtopic: "Basic", company: "Wipro" },
  { title: "Kth Largest Element", difficulty: "medium", link: "https://leetcode.com/problems/kth-largest-element-in-an-array/", topic: "Arrays", subtopic: "Sorting", company: "Amazon" },
  { title: "Top K Frequent Elements", difficulty: "medium", link: "https://leetcode.com/problems/top-k-frequent-elements/", topic: "Arrays", subtopic: "HashMap", company: "Google" },

  // ════════════════════════════════════════
  // STRINGS
  // ════════════════════════════════════════
  { title: "Longest Substring Without Repeating Characters", difficulty: "medium", link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/", topic: "Strings", subtopic: "Sliding Window", company: "Google" },
  { title: "Minimum Window Substring", difficulty: "hard", link: "https://leetcode.com/problems/minimum-window-substring/", topic: "Strings", subtopic: "Sliding Window", company: "Amazon" },
  { title: "Longest Repeating Character Replacement", difficulty: "medium", link: "https://leetcode.com/problems/longest-repeating-character-replacement/", topic: "Strings", subtopic: "Sliding Window", company: "Microsoft" },
  { title: "Valid Palindrome", difficulty: "easy", link: "https://leetcode.com/problems/valid-palindrome/", topic: "Strings", subtopic: "Two Pointers", company: "TCS" },
  { title: "Palindromic Substrings", difficulty: "medium", link: "https://leetcode.com/problems/palindromic-substrings/", topic: "Strings", subtopic: "Dynamic Programming", company: "Google" },
  { title: "Longest Palindromic Substring", difficulty: "medium", link: "https://leetcode.com/problems/longest-palindromic-substring/", topic: "Strings", subtopic: "Dynamic Programming", company: "Amazon" },
  { title: "Valid Anagram", difficulty: "easy", link: "https://leetcode.com/problems/valid-anagram/", topic: "Strings", subtopic: "HashMap", company: "Wipro" },
  { title: "Group Anagrams", difficulty: "medium", link: "https://leetcode.com/problems/group-anagrams/", topic: "Strings", subtopic: "HashMap", company: "Google" },
  { title: "Anagram Substring Search", difficulty: "medium", link: "https://leetcode.com/problems/find-all-anagrams-in-a-string/", topic: "Strings", subtopic: "Sliding Window", company: "Amazon" },
  { title: "String to Integer (atoi)", difficulty: "medium", link: "https://leetcode.com/problems/string-to-integer-atoi/", topic: "Strings", subtopic: "Basic", company: "Microsoft" },
  { title: "Implement strStr()", difficulty: "easy", link: "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/", topic: "Strings", subtopic: "Basic", company: "TCS" },
  { title: "Count and Say", difficulty: "medium", link: "https://leetcode.com/problems/count-and-say/", topic: "Strings", subtopic: "Basic", company: "Cognizant" },
  { title: "Roman to Integer", difficulty: "easy", link: "https://leetcode.com/problems/roman-to-integer/", topic: "Strings", subtopic: "Basic", company: "Infosys" },
  { title: "Integer to Roman", difficulty: "medium", link: "https://leetcode.com/problems/integer-to-roman/", topic: "Strings", subtopic: "Basic", company: "Wipro" },
  { title: "Zigzag Conversion", difficulty: "medium", link: "https://leetcode.com/problems/zigzag-conversion/", topic: "Strings", subtopic: "Basic", company: "Google" },
  { title: "Reverse Words in a String", difficulty: "medium", link: "https://leetcode.com/problems/reverse-words-in-a-string/", topic: "Strings", subtopic: "Two Pointers", company: "Amazon" },
  { title: "Longest Common Prefix", difficulty: "easy", link: "https://leetcode.com/problems/longest-common-prefix/", topic: "Strings", subtopic: "Basic", company: "TCS" },
  { title: "Word Break", difficulty: "medium", link: "https://leetcode.com/problems/word-break/", topic: "Strings", subtopic: "Dynamic Programming", company: "Google" },
  { title: "Letter Combinations of Phone Number", difficulty: "medium", link: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/", topic: "Strings", subtopic: "Backtracking", company: "Microsoft" },
  { title: "Generate Parentheses", difficulty: "medium", link: "https://leetcode.com/problems/generate-parentheses/", topic: "Strings", subtopic: "Backtracking", company: "Amazon" },

  // ════════════════════════════════════════
  // STACKS
  // ════════════════════════════════════════
  { title: "Valid Parentheses", difficulty: "easy", link: "https://leetcode.com/problems/valid-parentheses/", topic: "Stacks", subtopic: "Basic Stack", company: "Google" },
  { title: "Min Stack", difficulty: "medium", link: "https://leetcode.com/problems/min-stack/", topic: "Stacks", subtopic: "Basic Stack", company: "Amazon" },
  { title: "Evaluate Reverse Polish Notation", difficulty: "medium", link: "https://leetcode.com/problems/evaluate-reverse-polish-notation/", topic: "Stacks", subtopic: "Basic Stack", company: "Microsoft" },
  { title: "Generate Parentheses", difficulty: "medium", link: "https://leetcode.com/problems/generate-parentheses/", topic: "Stacks", subtopic: "Backtracking", company: "Google" },
  { title: "Daily Temperatures", difficulty: "medium", link: "https://leetcode.com/problems/daily-temperatures/", topic: "Stacks", subtopic: "Monotonic Stack", company: "Amazon" },
  { title: "Car Fleet", difficulty: "medium", link: "https://leetcode.com/problems/car-fleet/", topic: "Stacks", subtopic: "Monotonic Stack", company: "Google" },
  { title: "Next Greater Element I", difficulty: "easy", link: "https://leetcode.com/problems/next-greater-element-i/", topic: "Stacks", subtopic: "Monotonic Stack", company: "Microsoft" },
  { title: "Next Greater Element II", difficulty: "medium", link: "https://leetcode.com/problems/next-greater-element-ii/", topic: "Stacks", subtopic: "Monotonic Stack", company: "Amazon" },
  { title: "Largest Rectangle in Histogram", difficulty: "hard", link: "https://leetcode.com/problems/largest-rectangle-in-histogram/", topic: "Stacks", subtopic: "Monotonic Stack", company: "Google" },
  { title: "Maximal Rectangle", difficulty: "hard", link: "https://leetcode.com/problems/maximal-rectangle/", topic: "Stacks", subtopic: "Monotonic Stack", company: "Amazon" },
  { title: "Decode String", difficulty: "medium", link: "https://leetcode.com/problems/decode-string/", topic: "Stacks", subtopic: "Basic Stack", company: "Microsoft" },
  { title: "Asteroid Collision", difficulty: "medium", link: "https://leetcode.com/problems/asteroid-collision/", topic: "Stacks", subtopic: "Basic Stack", company: "Google" },
  { title: "Remove K Digits", difficulty: "medium", link: "https://leetcode.com/problems/remove-k-digits/", topic: "Stacks", subtopic: "Monotonic Stack", company: "Amazon" },
  { title: "132 Pattern", difficulty: "medium", link: "https://leetcode.com/problems/132-pattern/", topic: "Stacks", subtopic: "Monotonic Stack", company: "Microsoft" },
  { title: "Basic Calculator", difficulty: "hard", link: "https://leetcode.com/problems/basic-calculator/", topic: "Stacks", subtopic: "Basic Stack", company: "Google" },
  { title: "Basic Calculator II", difficulty: "medium", link: "https://leetcode.com/problems/basic-calculator-ii/", topic: "Stacks", subtopic: "Basic Stack", company: "Amazon" },
  { title: "Simplify Path", difficulty: "medium", link: "https://leetcode.com/problems/simplify-path/", topic: "Stacks", subtopic: "Basic Stack", company: "Microsoft" },
  { title: "Score of Parentheses", difficulty: "medium", link: "https://leetcode.com/problems/score-of-parentheses/", topic: "Stacks", subtopic: "Basic Stack", company: "Google" },
  { title: "Online Stock Span", difficulty: "medium", link: "https://leetcode.com/problems/online-stock-span/", topic: "Stacks", subtopic: "Monotonic Stack", company: "Amazon" },
  { title: "Sum of Subarray Minimums", difficulty: "medium", link: "https://leetcode.com/problems/sum-of-subarray-minimums/", topic: "Stacks", subtopic: "Monotonic Stack", company: "Google" },

  // ════════════════════════════════════════
  // QUEUES
  // ════════════════════════════════════════
  { title: "Implement Queue using Stacks", difficulty: "easy", link: "https://leetcode.com/problems/implement-queue-using-stacks/", topic: "Queues", subtopic: "Basic Queue", company: "Microsoft" },
  { title: "Implement Stack using Queues", difficulty: "easy", link: "https://leetcode.com/problems/implement-stack-using-queues/", topic: "Queues", subtopic: "Basic Queue", company: "TCS" },
  { title: "Design Circular Queue", difficulty: "medium", link: "https://leetcode.com/problems/design-circular-queue/", topic: "Queues", subtopic: "Basic Queue", company: "Amazon" },
  { title: "Design Circular Deque", difficulty: "medium", link: "https://leetcode.com/problems/design-circular-deque/", topic: "Queues", subtopic: "Deque", company: "Google" },
  { title: "Sliding Window Maximum", difficulty: "hard", link: "https://leetcode.com/problems/sliding-window-maximum/", topic: "Queues", subtopic: "Monotonic Deque", company: "Amazon" },
  { title: "First Unique Character in String", difficulty: "easy", link: "https://leetcode.com/problems/first-unique-character-in-a-string/", topic: "Queues", subtopic: "Basic Queue", company: "Wipro" },
  { title: "Number of Recent Calls", difficulty: "easy", link: "https://leetcode.com/problems/number-of-recent-calls/", topic: "Queues", subtopic: "Basic Queue", company: "Cognizant" },
  { title: "Task Scheduler", difficulty: "medium", link: "https://leetcode.com/problems/task-scheduler/", topic: "Queues", subtopic: "Priority Queue", company: "Google" },
  { title: "Find Median from Data Stream", difficulty: "hard", link: "https://leetcode.com/problems/find-median-from-data-stream/", topic: "Queues", subtopic: "Priority Queue", company: "Amazon" },
  { title: "K Closest Points to Origin", difficulty: "medium", link: "https://leetcode.com/problems/k-closest-points-to-origin/", topic: "Queues", subtopic: "Priority Queue", company: "Microsoft" },
  { title: "Kth Largest Element in Stream", difficulty: "easy", link: "https://leetcode.com/problems/kth-largest-element-in-a-stream/", topic: "Queues", subtopic: "Priority Queue", company: "Google" },
  { title: "Last Stone Weight", difficulty: "easy", link: "https://leetcode.com/problems/last-stone-weight/", topic: "Queues", subtopic: "Priority Queue", company: "Amazon" },
  { title: "Reorganize String", difficulty: "medium", link: "https://leetcode.com/problems/reorganize-string/", topic: "Queues", subtopic: "Priority Queue", company: "Google" },
  { title: "Top K Frequent Words", difficulty: "medium", link: "https://leetcode.com/problems/top-k-frequent-words/", topic: "Queues", subtopic: "Priority Queue", company: "Microsoft" },
  { title: "Merge K Sorted Lists", difficulty: "hard", link: "https://leetcode.com/problems/merge-k-sorted-lists/", topic: "Queues", subtopic: "Priority Queue", company: "Amazon" },
  { title: "Jump Game VI", difficulty: "medium", link: "https://leetcode.com/problems/jump-game-vi/", topic: "Queues", subtopic: "Monotonic Deque", company: "Google" },
  { title: "Shortest Path in Binary Matrix", difficulty: "medium", link: "https://leetcode.com/problems/shortest-path-in-binary-matrix/", topic: "Queues", subtopic: "BFS Queue", company: "Amazon" },
  { title: "Open the Lock", difficulty: "medium", link: "https://leetcode.com/problems/open-the-lock/", topic: "Queues", subtopic: "BFS Queue", company: "Microsoft" },
  { title: "Perfect Squares", difficulty: "medium", link: "https://leetcode.com/problems/perfect-squares/", topic: "Queues", subtopic: "BFS Queue", company: "Google" },
  { title: "Snakes and Ladders", difficulty: "medium", link: "https://leetcode.com/problems/snakes-and-ladders/", topic: "Queues", subtopic: "BFS Queue", company: "Amazon" },
  // ════════════════════════════════════════
  // LINKED LIST
  // ════════════════════════════════════════
  { title: "Reverse Linked List", difficulty: "easy", link: "https://leetcode.com/problems/reverse-linked-list/", topic: "Linked List", subtopic: "Basic", company: "Microsoft" },
  { title: "Reverse Linked List II", difficulty: "medium", link: "https://leetcode.com/problems/reverse-linked-list-ii/", topic: "Linked List", subtopic: "Basic", company: "Amazon" },
  { title: "Merge Two Sorted Lists", difficulty: "easy", link: "https://leetcode.com/problems/merge-two-sorted-lists/", topic: "Linked List", subtopic: "Basic", company: "Infosys" },
  { title: "Merge K Sorted Lists", difficulty: "hard", link: "https://leetcode.com/problems/merge-k-sorted-lists/", topic: "Linked List", subtopic: "Divide and Conquer", company: "Google" },
  { title: "Linked List Cycle", difficulty: "easy", link: "https://leetcode.com/problems/linked-list-cycle/", topic: "Linked List", subtopic: "Two Pointers", company: "Cognizant" },
  { title: "Linked List Cycle II", difficulty: "medium", link: "https://leetcode.com/problems/linked-list-cycle-ii/", topic: "Linked List", subtopic: "Two Pointers", company: "Amazon" },
  { title: "Find Middle of Linked List", difficulty: "easy", link: "https://leetcode.com/problems/middle-of-the-linked-list/", topic: "Linked List", subtopic: "Two Pointers", company: "TCS" },
  { title: "Remove Nth Node From End", difficulty: "medium", link: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/", topic: "Linked List", subtopic: "Two Pointers", company: "Microsoft" },
  { title: "Palindrome Linked List", difficulty: "easy", link: "https://leetcode.com/problems/palindrome-linked-list/", topic: "Linked List", subtopic: "Two Pointers", company: "Wipro" },
  { title: "Intersection of Two Linked Lists", difficulty: "easy", link: "https://leetcode.com/problems/intersection-of-two-linked-lists/", topic: "Linked List", subtopic: "Two Pointers", company: "Google" },
  { title: "Add Two Numbers", difficulty: "medium", link: "https://leetcode.com/problems/add-two-numbers/", topic: "Linked List", subtopic: "Basic", company: "Amazon" },
  { title: "Copy List with Random Pointer", difficulty: "medium", link: "https://leetcode.com/problems/copy-list-with-random-pointer/", topic: "Linked List", subtopic: "HashMap", company: "Microsoft" },
  { title: "Flatten a Multilevel Doubly Linked List", difficulty: "medium", link: "https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/", topic: "Linked List", subtopic: "DFS", company: "Google" },
  { title: "Sort List", difficulty: "medium", link: "https://leetcode.com/problems/sort-list/", topic: "Linked List", subtopic: "Divide and Conquer", company: "Amazon" },
  { title: "Reorder List", difficulty: "medium", link: "https://leetcode.com/problems/reorder-list/", topic: "Linked List", subtopic: "Two Pointers", company: "Infosys" },
  { title: "LRU Cache", difficulty: "medium", link: "https://leetcode.com/problems/lru-cache/", topic: "Linked List", subtopic: "HashMap", company: "Amazon" },
  { title: "Rotate List", difficulty: "medium", link: "https://leetcode.com/problems/rotate-list/", topic: "Linked List", subtopic: "Two Pointers", company: "Google" },
  { title: "Delete Node in Linked List", difficulty: "easy", link: "https://leetcode.com/problems/delete-node-in-a-linked-list/", topic: "Linked List", subtopic: "Basic", company: "TCS" },
  { title: "Remove Duplicates from Sorted List", difficulty: "easy", link: "https://leetcode.com/problems/remove-duplicates-from-sorted-list/", topic: "Linked List", subtopic: "Basic", company: "Wipro" },
  { title: "Swap Nodes in Pairs", difficulty: "medium", link: "https://leetcode.com/problems/swap-nodes-in-pairs/", topic: "Linked List", subtopic: "Basic", company: "Microsoft" },

  // ════════════════════════════════════════
  // TREES
  // ════════════════════════════════════════
  { title: "Binary Tree Level Order Traversal", difficulty: "medium", link: "https://leetcode.com/problems/binary-tree-level-order-traversal/", topic: "Trees", subtopic: "BFS", company: "Amazon" },
  { title: "Binary Tree Zigzag Level Order Traversal", difficulty: "medium", link: "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/", topic: "Trees", subtopic: "BFS", company: "Microsoft" },
  { title: "Maximum Depth of Binary Tree", difficulty: "easy", link: "https://leetcode.com/problems/maximum-depth-of-binary-tree/", topic: "Trees", subtopic: "DFS", company: "Wipro" },
  { title: "Minimum Depth of Binary Tree", difficulty: "easy", link: "https://leetcode.com/problems/minimum-depth-of-binary-tree/", topic: "Trees", subtopic: "DFS", company: "TCS" },
  { title: "Same Tree", difficulty: "easy", link: "https://leetcode.com/problems/same-tree/", topic: "Trees", subtopic: "DFS", company: "Infosys" },
  { title: "Symmetric Tree", difficulty: "easy", link: "https://leetcode.com/problems/symmetric-tree/", topic: "Trees", subtopic: "DFS", company: "Google" },
  { title: "Invert Binary Tree", difficulty: "easy", link: "https://leetcode.com/problems/invert-binary-tree/", topic: "Trees", subtopic: "DFS", company: "Amazon" },
  { title: "Path Sum", difficulty: "easy", link: "https://leetcode.com/problems/path-sum/", topic: "Trees", subtopic: "DFS", company: "Wipro" },
  { title: "Path Sum II", difficulty: "medium", link: "https://leetcode.com/problems/path-sum-ii/", topic: "Trees", subtopic: "Backtracking", company: "Microsoft" },
  { title: "Binary Tree Maximum Path Sum", difficulty: "hard", link: "https://leetcode.com/problems/binary-tree-maximum-path-sum/", topic: "Trees", subtopic: "DFS", company: "Google" },
  { title: "Diameter of Binary Tree", difficulty: "easy", link: "https://leetcode.com/problems/diameter-of-binary-tree/", topic: "Trees", subtopic: "DFS", company: "Amazon" },
  { title: "Balanced Binary Tree", difficulty: "easy", link: "https://leetcode.com/problems/balanced-binary-tree/", topic: "Trees", subtopic: "DFS", company: "TCS" },
  { title: "Lowest Common Ancestor of BST", difficulty: "medium", link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/", topic: "Trees", subtopic: "BST", company: "Google" },
  { title: "Lowest Common Ancestor of Binary Tree", difficulty: "medium", link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/", topic: "Trees", subtopic: "DFS", company: "Amazon" },
  { title: "Validate Binary Search Tree", difficulty: "medium", link: "https://leetcode.com/problems/validate-binary-search-tree/", topic: "Trees", subtopic: "BST", company: "Microsoft" },
  { title: "Kth Smallest Element in BST", difficulty: "medium", link: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/", topic: "Trees", subtopic: "BST", company: "Google" },
  { title: "Convert Sorted Array to BST", difficulty: "easy", link: "https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/", topic: "Trees", subtopic: "BST", company: "Infosys" },
  { title: "Serialize and Deserialize Binary Tree", difficulty: "hard", link: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/", topic: "Trees", subtopic: "BFS", company: "Amazon" },
  { title: "Binary Tree Right Side View", difficulty: "medium", link: "https://leetcode.com/problems/binary-tree-right-side-view/", topic: "Trees", subtopic: "BFS", company: "Microsoft" },
  { title: "Construct Binary Tree from Preorder and Inorder", difficulty: "medium", link: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/", topic: "Trees", subtopic: "DFS", company: "Google" },

  // ════════════════════════════════════════
  // GRAPHS
  // ════════════════════════════════════════
  { title: "Number of Islands", difficulty: "medium", link: "https://leetcode.com/problems/number-of-islands/", topic: "Graphs", subtopic: "DFS", company: "Google" },
  { title: "Max Area of Island", difficulty: "medium", link: "https://leetcode.com/problems/max-area-of-island/", topic: "Graphs", subtopic: "DFS", company: "Amazon" },
  { title: "Clone Graph", difficulty: "medium", link: "https://leetcode.com/problems/clone-graph/", topic: "Graphs", subtopic: "Graph Traversal", company: "Amazon" },
  { title: "Course Schedule", difficulty: "medium", link: "https://leetcode.com/problems/course-schedule/", topic: "Graphs", subtopic: "Topological Sort", company: "Cognizant" },
  { title: "Course Schedule II", difficulty: "medium", link: "https://leetcode.com/problems/course-schedule-ii/", topic: "Graphs", subtopic: "Topological Sort", company: "Google" },
  { title: "Pacific Atlantic Water Flow", difficulty: "medium", link: "https://leetcode.com/problems/pacific-atlantic-water-flow/", topic: "Graphs", subtopic: "DFS", company: "Microsoft" },
  { title: "Surrounded Regions", difficulty: "medium", link: "https://leetcode.com/problems/surrounded-regions/", topic: "Graphs", subtopic: "DFS", company: "Amazon" },
  { title: "Rotting Oranges", difficulty: "medium", link: "https://leetcode.com/problems/rotting-oranges/", topic: "Graphs", subtopic: "BFS", company: "Google" },
  { title: "01 Matrix", difficulty: "medium", link: "https://leetcode.com/problems/01-matrix/", topic: "Graphs", subtopic: "BFS", company: "Microsoft" },
  { title: "Word Ladder", difficulty: "hard", link: "https://leetcode.com/problems/word-ladder/", topic: "Graphs", subtopic: "BFS", company: "Amazon" },
  { title: "Walls and Gates", difficulty: "medium", link: "https://leetcode.com/problems/walls-and-gates/", topic: "Graphs", subtopic: "BFS", company: "Google" },
  { title: "Alien Dictionary", difficulty: "hard", link: "https://leetcode.com/problems/alien-dictionary/", topic: "Graphs", subtopic: "Topological Sort", company: "Microsoft" },
  { title: "Network Delay Time", difficulty: "medium", link: "https://leetcode.com/problems/network-delay-time/", topic: "Graphs", subtopic: "Dijkstra", company: "Google" },
  { title: "Cheapest Flights Within K Stops", difficulty: "medium", link: "https://leetcode.com/problems/cheapest-flights-within-k-stops/", topic: "Graphs", subtopic: "Dijkstra", company: "Amazon" },
  { title: "Find the Town Judge", difficulty: "easy", link: "https://leetcode.com/problems/find-the-town-judge/", topic: "Graphs", subtopic: "Graph Traversal", company: "TCS" },
  { title: "Is Graph Bipartite", difficulty: "medium", link: "https://leetcode.com/problems/is-graph-bipartite/", topic: "Graphs", subtopic: "BFS", company: "Infosys" },
  { title: "Redundant Connection", difficulty: "medium", link: "https://leetcode.com/problems/redundant-connection/", topic: "Graphs", subtopic: "Union Find", company: "Google" },
  { title: "Number of Connected Components", difficulty: "medium", link: "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/", topic: "Graphs", subtopic: "Union Find", company: "Amazon" },
  { title: "Graph Valid Tree", difficulty: "medium", link: "https://leetcode.com/problems/graph-valid-tree/", topic: "Graphs", subtopic: "Union Find", company: "Microsoft" },
  { title: "Minimum Spanning Tree - Kruskal", difficulty: "medium", link: "https://leetcode.com/problems/min-cost-to-connect-all-points/", topic: "Graphs", subtopic: "Union Find", company: "Google" },

  // ════════════════════════════════════════
  // DYNAMIC PROGRAMMING
  // ════════════════════════════════════════
  { title: "Climbing Stairs", difficulty: "easy", link: "https://leetcode.com/problems/climbing-stairs/", topic: "Dynamic Programming", subtopic: "1D DP", company: "TCS" },
  { title: "House Robber", difficulty: "medium", link: "https://leetcode.com/problems/house-robber/", topic: "Dynamic Programming", subtopic: "1D DP", company: "Amazon" },
  { title: "House Robber II", difficulty: "medium", link: "https://leetcode.com/problems/house-robber-ii/", topic: "Dynamic Programming", subtopic: "1D DP", company: "Google" },
  { title: "Longest Increasing Subsequence", difficulty: "medium", link: "https://leetcode.com/problems/longest-increasing-subsequence/", topic: "Dynamic Programming", subtopic: "1D DP", company: "Microsoft" },
  { title: "Coin Change", difficulty: "medium", link: "https://leetcode.com/problems/coin-change/", topic: "Dynamic Programming", subtopic: "Unbounded Knapsack", company: "Amazon" },
  { title: "Coin Change II", difficulty: "medium", link: "https://leetcode.com/problems/coin-change-ii/", topic: "Dynamic Programming", subtopic: "Unbounded Knapsack", company: "Google" },
  { title: "Target Sum", difficulty: "medium", link: "https://leetcode.com/problems/target-sum/", topic: "Dynamic Programming", subtopic: "0/1 Knapsack", company: "Amazon" },
  { title: "Partition Equal Subset Sum", difficulty: "medium", link: "https://leetcode.com/problems/partition-equal-subset-sum/", topic: "Dynamic Programming", subtopic: "0/1 Knapsack", company: "Google" },
  { title: "Longest Common Subsequence", difficulty: "medium", link: "https://leetcode.com/problems/longest-common-subsequence/", topic: "Dynamic Programming", subtopic: "2D DP", company: "Microsoft" },
  { title: "Edit Distance", difficulty: "hard", link: "https://leetcode.com/problems/edit-distance/", topic: "Dynamic Programming", subtopic: "2D DP", company: "Amazon" },
  { title: "Unique Paths", difficulty: "medium", link: "https://leetcode.com/problems/unique-paths/", topic: "Dynamic Programming", subtopic: "2D DP", company: "Google" },
  { title: "Minimum Path Sum", difficulty: "medium", link: "https://leetcode.com/problems/minimum-path-sum/", topic: "Dynamic Programming", subtopic: "2D DP", company: "Microsoft" },
  { title: "Jump Game", difficulty: "medium", link: "https://leetcode.com/problems/jump-game/", topic: "Dynamic Programming", subtopic: "Greedy", company: "Amazon" },
  { title: "Jump Game II", difficulty: "medium", link: "https://leetcode.com/problems/jump-game-ii/", topic: "Dynamic Programming", subtopic: "Greedy", company: "Google" },
  { title: "Word Break", difficulty: "medium", link: "https://leetcode.com/problems/word-break/", topic: "Dynamic Programming", subtopic: "1D DP", company: "Microsoft" },
  { title: "Decode Ways", difficulty: "medium", link: "https://leetcode.com/problems/decode-ways/", topic: "Dynamic Programming", subtopic: "1D DP", company: "Amazon" },
  { title: "Palindrome Partitioning", difficulty: "medium", link: "https://leetcode.com/problems/palindrome-partitioning/", topic: "Dynamic Programming", subtopic: "Backtracking", company: "Google" },
  { title: "Burst Balloons", difficulty: "hard", link: "https://leetcode.com/problems/burst-balloons/", topic: "Dynamic Programming", subtopic: "Interval DP", company: "Microsoft" },
  { title: "Regular Expression Matching", difficulty: "hard", link: "https://leetcode.com/problems/regular-expression-matching/", topic: "Dynamic Programming", subtopic: "2D DP", company: "Google" },
  { title: "Maximal Square", difficulty: "medium", link: "https://leetcode.com/problems/maximal-square/", topic: "Dynamic Programming", subtopic: "2D DP", company: "Amazon" },

];


async function fix() {
  try {
    await mongoose.connect(process.env.MONGO_URI!);
    console.log("✅ Connected");

    const all = await Topic.find({});
    console.log("📋 Current topics:", all.map((t: any) => t.name));

    // Add Stacks if missing
    const stacksExists = await Topic.findOne({ name: "Stacks" });
    if (!stacksExists) {
      await Topic.create({ name: "Stacks", difficulty: "medium", totalQuestions: 20 });
      console.log("✅ Added Stacks");
    } else {
      console.log("⚠️ Stacks already exists");
    }

    // Add Queues if missing
    const queuesExists = await Topic.findOne({ name: "Queues" });
    if (!queuesExists) {
      await Topic.create({ name: "Queues", difficulty: "medium", totalQuestions: 20 });
      console.log("✅ Added Queues");
    } else {
      console.log("⚠️ Queues already exists");
    }

    const final = await Topic.find({});
    console.log("\n📋 All topics now:");
    final.forEach((t: any) => console.log(`  - ${t.name}`));

    await mongoose.disconnect();
    console.log("🔌 Disconnected");

  } catch (err) {
    console.error("❌", err);
    process.exit(1);
  }
}

fix();