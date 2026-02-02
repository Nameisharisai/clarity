// Comprehensive DSA A2Z Sheet - Complete Learning Path
// Based on Striver's A2Z DSA Course/Sheet with LeetCode Problems

import { LeetCodeProblem, Pattern, IntentGate } from '../types';

// ============================================
// SECTION 1: LEARN THE BASICS
// ============================================

export const BASICS_PROBLEMS: Record<string, LeetCodeProblem[]> = {
  // Things to Know in C++/Java/Python
  'basics-lang': [
    { id: 'lc-user-input', number: 0, title: 'User Input / Output', difficulty: 'Easy', url: '#', companies: [], tags: ['Basics'], acceptance: 100, practicalUse: 'Foundation of programming' },
    { id: 'lc-data-types', number: 0, title: 'Data Types', difficulty: 'Easy', url: '#', companies: [], tags: ['Basics'], acceptance: 100, practicalUse: 'Understanding memory' },
    { id: 'lc-if-else', number: 0, title: 'If Else Statements', difficulty: 'Easy', url: '#', companies: [], tags: ['Basics'], acceptance: 100, practicalUse: 'Control flow' },
    { id: 'lc-switch', number: 0, title: 'Switch Statement', difficulty: 'Easy', url: '#', companies: [], tags: ['Basics'], acceptance: 100, practicalUse: 'Multiple conditions' },
    { id: 'lc-arrays', number: 0, title: 'What are Arrays/Strings?', difficulty: 'Easy', url: '#', companies: [], tags: ['Basics'], acceptance: 100, practicalUse: 'Data storage' },
    { id: 'lc-for-loop', number: 0, title: 'For Loops', difficulty: 'Easy', url: '#', companies: [], tags: ['Basics'], acceptance: 100, practicalUse: 'Iteration' },
    { id: 'lc-while-loop', number: 0, title: 'While Loops', difficulty: 'Easy', url: '#', companies: [], tags: ['Basics'], acceptance: 100, practicalUse: 'Conditional iteration' },
    { id: 'lc-functions', number: 0, title: 'Functions (Pass by Reference and Value)', difficulty: 'Easy', url: '#', companies: [], tags: ['Basics'], acceptance: 100, practicalUse: 'Code reusability' },
    { id: 'lc-time-complexity', number: 0, title: 'Time Complexity', difficulty: 'Easy', url: '#', companies: [], tags: ['Basics'], acceptance: 100, practicalUse: 'Algorithm analysis' },
  ],
  
  // Build-up Logical Thinking - Pattern Problems
  'basics-patterns': [
    { id: 'lc-patterns', number: 0, title: 'Pattern Problems (All 22 Patterns)', difficulty: 'Easy', url: 'https://takeuforward.org/strivers-a2z-dsa-course/must-do-pattern-problems-before-starting-dsa/', companies: ['Amazon', 'TCS', 'Infosys'], tags: ['Patterns', 'Loops'], acceptance: 95, practicalUse: 'Building logical thinking' },
  ],
  
  // STL/Collections
  'basics-stl': [
    { id: 'lc-stl-cpp', number: 0, title: 'C++ STL', difficulty: 'Easy', url: '#', companies: [], tags: ['STL'], acceptance: 100, practicalUse: 'Standard library' },
    { id: 'lc-collections-java', number: 0, title: 'Java Collections', difficulty: 'Easy', url: '#', companies: [], tags: ['Collections'], acceptance: 100, practicalUse: 'Data structures' },
  ],
  
  // Basic Maths
  'basics-maths': [
    { id: 'lc-1281', number: 1281, title: 'Subtract the Product and Sum of Digits', difficulty: 'Easy', url: 'https://leetcode.com/problems/subtract-the-product-and-sum-of-digits-of-an-integer/', companies: ['Amazon'], tags: ['Math'], acceptance: 86.5, practicalUse: 'Digit manipulation' },
    { id: 'lc-7', number: 7, title: 'Reverse Integer', difficulty: 'Medium', url: 'https://leetcode.com/problems/reverse-integer/', companies: ['Amazon', 'Apple', 'Bloomberg'], tags: ['Math'], acceptance: 27.2, practicalUse: 'Number manipulation' },
    { id: 'lc-9', number: 9, title: 'Palindrome Number', difficulty: 'Easy', url: 'https://leetcode.com/problems/palindrome-number/', companies: ['Amazon', 'Microsoft'], tags: ['Math'], acceptance: 53.5, practicalUse: 'Number properties' },
    { id: 'lc-armstrong', number: 0, title: 'Armstrong Number', difficulty: 'Easy', url: 'https://practice.geeksforgeeks.org/problems/armstrong-numbers2727/1', companies: ['TCS', 'Infosys'], tags: ['Math'], acceptance: 85, practicalUse: 'Digit manipulation' },
    { id: 'lc-print-divisors', number: 0, title: 'Print All Divisors', difficulty: 'Easy', url: '#', companies: [], tags: ['Math'], acceptance: 90, practicalUse: 'Number theory' },
    { id: 'lc-prime-check', number: 0, title: 'Check for Prime', difficulty: 'Easy', url: '#', companies: ['Amazon', 'Microsoft'], tags: ['Math'], acceptance: 80, practicalUse: 'Prime numbers' },
    { id: 'lc-1071', number: 1071, title: 'GCD of Strings (GCD/HCF)', difficulty: 'Easy', url: 'https://leetcode.com/problems/greatest-common-divisor-of-strings/', companies: ['Amazon'], tags: ['Math', 'String'], acceptance: 51.5, practicalUse: 'GCD applications' },
  ],
  
  // Basic Recursion
  'basics-recursion': [
    { id: 'lc-print-name', number: 0, title: 'Print Name N Times', difficulty: 'Easy', url: '#', companies: [], tags: ['Recursion'], acceptance: 100, practicalUse: 'Basic recursion' },
    { id: 'lc-print-1-n', number: 0, title: 'Print 1 to N', difficulty: 'Easy', url: '#', companies: [], tags: ['Recursion'], acceptance: 100, practicalUse: 'Basic recursion' },
    { id: 'lc-print-n-1', number: 0, title: 'Print N to 1', difficulty: 'Easy', url: '#', companies: [], tags: ['Recursion'], acceptance: 100, practicalUse: 'Basic recursion' },
    { id: 'lc-sum-1-n', number: 0, title: 'Sum of First N Numbers', difficulty: 'Easy', url: '#', companies: [], tags: ['Recursion'], acceptance: 100, practicalUse: 'Summation' },
    { id: 'lc-factorial', number: 0, title: 'Factorial of N', difficulty: 'Easy', url: '#', companies: [], tags: ['Recursion'], acceptance: 100, practicalUse: 'Factorial' },
    { id: 'lc-reverse-arr', number: 0, title: 'Reverse an Array', difficulty: 'Easy', url: '#', companies: ['Amazon'], tags: ['Recursion', 'Array'], acceptance: 95, practicalUse: 'Array manipulation' },
    { id: 'lc-125-rec', number: 125, title: 'Valid Palindrome (Check String)', difficulty: 'Easy', url: 'https://leetcode.com/problems/valid-palindrome/', companies: ['Facebook', 'Microsoft'], tags: ['Recursion', 'String'], acceptance: 44.2, practicalUse: 'String validation' },
    { id: 'lc-509', number: 509, title: 'Fibonacci Number', difficulty: 'Easy', url: 'https://leetcode.com/problems/fibonacci-number/', companies: ['Amazon', 'Google'], tags: ['Recursion', 'DP'], acceptance: 69.2, practicalUse: 'Classic recursion' },
  ],
  
  // Basic Hashing
  'basics-hashing': [
    { id: 'lc-freq-count', number: 0, title: 'Count Frequency of Elements', difficulty: 'Easy', url: '#', companies: ['Amazon'], tags: ['Hashing'], acceptance: 95, practicalUse: 'Frequency counting' },
    { id: 'lc-highest-lowest-freq', number: 0, title: 'Find Highest/Lowest Frequency Element', difficulty: 'Easy', url: '#', companies: [], tags: ['Hashing'], acceptance: 90, practicalUse: 'Data analysis' },
    { id: 'lc-hashing-theory', number: 0, title: 'Hashing Theory', difficulty: 'Easy', url: '#', companies: [], tags: ['Hashing'], acceptance: 100, practicalUse: 'Hash fundamentals' },
  ],
};

// ============================================
// SECTION 2: SORTING TECHNIQUES
// ============================================

export const SORTING_PROBLEMS: Record<string, LeetCodeProblem[]> = {
  // Sorting-I (Basic)
  'sorting-1': [
    { id: 'lc-selection-sort', number: 0, title: 'Selection Sort', difficulty: 'Easy', url: 'https://practice.geeksforgeeks.org/problems/selection-sort/1', companies: ['Amazon', 'Microsoft'], tags: ['Sorting'], acceptance: 85, practicalUse: 'Basic sorting' },
    { id: 'lc-bubble-sort', number: 0, title: 'Bubble Sort', difficulty: 'Easy', url: 'https://practice.geeksforgeeks.org/problems/bubble-sort/1', companies: ['TCS', 'Infosys'], tags: ['Sorting'], acceptance: 90, practicalUse: 'Basic sorting' },
    { id: 'lc-insertion-sort', number: 0, title: 'Insertion Sort', difficulty: 'Easy', url: 'https://practice.geeksforgeeks.org/problems/insertion-sort/1', companies: ['Amazon'], tags: ['Sorting'], acceptance: 88, practicalUse: 'Basic sorting' },
  ],
  
  // Sorting-II (Advanced)
  'sorting-2': [
    { id: 'lc-merge-sort', number: 0, title: 'Merge Sort', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/merge-sort/1', companies: ['Amazon', 'Google', 'Microsoft'], tags: ['Sorting', 'Divide and Conquer'], acceptance: 75, practicalUse: 'Efficient sorting' },
    { id: 'lc-912', number: 912, title: 'Sort an Array (Quick Sort)', difficulty: 'Medium', url: 'https://leetcode.com/problems/sort-an-array/', companies: ['Amazon', 'Facebook'], tags: ['Sorting', 'Divide and Conquer'], acceptance: 57.5, practicalUse: 'In-place sorting' },
    { id: 'lc-recursive-bubble', number: 0, title: 'Recursive Bubble Sort', difficulty: 'Easy', url: '#', companies: [], tags: ['Sorting', 'Recursion'], acceptance: 80, practicalUse: 'Recursive sorting' },
    { id: 'lc-recursive-insertion', number: 0, title: 'Recursive Insertion Sort', difficulty: 'Easy', url: '#', companies: [], tags: ['Sorting', 'Recursion'], acceptance: 80, practicalUse: 'Recursive sorting' },
  ],
};

// ============================================
// SECTION 3: ARRAYS
// ============================================

export const ARRAY_PROBLEMS: Record<string, LeetCodeProblem[]> = {
  // Easy Array Problems
  'arr-easy': [
    { id: 'lc-arr-largest', number: 0, title: 'Largest Element in Array', difficulty: 'Easy', url: 'https://practice.geeksforgeeks.org/problems/largest-element-in-array4009/1', companies: ['Amazon', 'Microsoft'], tags: ['Array'], acceptance: 90, practicalUse: 'Array traversal' },
    { id: 'lc-arr-second-largest', number: 0, title: 'Second Largest Element', difficulty: 'Easy', url: 'https://practice.geeksforgeeks.org/problems/second-largest3735/1', companies: ['Amazon', 'Google'], tags: ['Array'], acceptance: 75, practicalUse: 'Array traversal' },
    { id: 'lc-1752', number: 1752, title: 'Check if Array Is Sorted and Rotated', difficulty: 'Easy', url: 'https://leetcode.com/problems/check-if-array-is-sorted-and-rotated/', companies: ['Amazon'], tags: ['Array'], acceptance: 49.2, practicalUse: 'Array analysis' },
    { id: 'lc-26', number: 26, title: 'Remove Duplicates from Sorted Array', difficulty: 'Easy', url: 'https://leetcode.com/problems/remove-duplicates-from-sorted-array/', companies: ['Amazon', 'Facebook', 'Microsoft'], tags: ['Array', 'Two Pointers'], acceptance: 52.3, practicalUse: 'Array manipulation' },
    { id: 'lc-189', number: 189, title: 'Rotate Array', difficulty: 'Medium', url: 'https://leetcode.com/problems/rotate-array/', companies: ['Amazon', 'Microsoft', 'Facebook'], tags: ['Array', 'Math'], acceptance: 39.2, practicalUse: 'Array rotation' },
    { id: 'lc-283', number: 283, title: 'Move Zeroes', difficulty: 'Easy', url: 'https://leetcode.com/problems/move-zeroes/', companies: ['Facebook', 'Bloomberg', 'Apple'], tags: ['Array', 'Two Pointers'], acceptance: 61.3, practicalUse: 'Array manipulation' },
    { id: 'lc-268', number: 268, title: 'Missing Number', difficulty: 'Easy', url: 'https://leetcode.com/problems/missing-number/', companies: ['Amazon', 'Microsoft', 'Facebook'], tags: ['Array', 'Math', 'Bit Manipulation'], acceptance: 62.5, practicalUse: 'Finding missing elements' },
    { id: 'lc-485', number: 485, title: 'Max Consecutive Ones', difficulty: 'Easy', url: 'https://leetcode.com/problems/max-consecutive-ones/', companies: ['Google', 'Amazon'], tags: ['Array'], acceptance: 56.0, practicalUse: 'Counting sequences' },
    { id: 'lc-136', number: 136, title: 'Single Number', difficulty: 'Easy', url: 'https://leetcode.com/problems/single-number/', companies: ['Amazon', 'Google', 'Apple'], tags: ['Array', 'Bit Manipulation'], acceptance: 70.5, practicalUse: 'Finding unique elements' },
    { id: 'lc-1', number: 1, title: 'Two Sum', difficulty: 'Easy', url: 'https://leetcode.com/problems/two-sum/', companies: ['Google', 'Amazon', 'Facebook', 'Microsoft', 'Apple'], tags: ['Array', 'Hash Table'], acceptance: 49.1, practicalUse: 'Pair finding' },
    { id: 'lc-union', number: 0, title: 'Union of Two Sorted Arrays', difficulty: 'Easy', url: 'https://practice.geeksforgeeks.org/problems/union-of-two-sorted-arrays-1587115621/1', companies: ['Amazon'], tags: ['Array'], acceptance: 65, practicalUse: 'Array merging' },
    { id: 'lc-intersection', number: 0, title: 'Intersection of Two Arrays', difficulty: 'Easy', url: 'https://leetcode.com/problems/intersection-of-two-arrays/', companies: ['Facebook', 'Amazon'], tags: ['Array', 'Hash Table'], acceptance: 70.5, practicalUse: 'Array intersection' },
    { id: 'lc-longest-subarray-sum-k', number: 0, title: 'Longest Subarray with Sum K (Positives)', difficulty: 'Easy', url: 'https://practice.geeksforgeeks.org/problems/longest-sub-array-with-sum-k0809/1', companies: ['Amazon', 'Microsoft'], tags: ['Array', 'Hash Table'], acceptance: 60, practicalUse: 'Subarray problems' },
    { id: 'lc-longest-subarray-sum-k-neg', number: 0, title: 'Longest Subarray with Sum K (Pos + Neg)', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/longest-sub-array-with-sum-k0809/1', companies: ['Amazon'], tags: ['Array', 'Hash Table'], acceptance: 55, practicalUse: 'Subarray problems' },
  ],
  
  // Medium Array Problems
  'arr-medium': [
    { id: 'lc-75', number: 75, title: 'Sort Colors (Dutch National Flag)', difficulty: 'Medium', url: 'https://leetcode.com/problems/sort-colors/', companies: ['Microsoft', 'Amazon', 'Facebook'], tags: ['Array', 'Two Pointers', 'Sorting'], acceptance: 58.7, practicalUse: '3-way partitioning' },
    { id: 'lc-169', number: 169, title: 'Majority Element (>N/2)', difficulty: 'Easy', url: 'https://leetcode.com/problems/majority-element/', companies: ['Amazon', 'Google', 'Microsoft'], tags: ['Array', 'Hash Table', 'Sorting'], acceptance: 64.0, practicalUse: 'Boyer-Moore voting' },
    { id: 'lc-53', number: 53, title: 'Maximum Subarray (Kadane\'s)', difficulty: 'Medium', url: 'https://leetcode.com/problems/maximum-subarray/', companies: ['Amazon', 'Microsoft', 'LinkedIn', 'Apple', 'Google'], tags: ['Array', 'DP'], acceptance: 50.1, practicalUse: 'Maximum sum subarray' },
    { id: 'lc-121', number: 121, title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/', companies: ['Amazon', 'Facebook', 'Microsoft', 'Goldman Sachs'], tags: ['Array', 'DP'], acceptance: 54.1, practicalUse: 'Stock trading' },
    { id: 'lc-rearrange-alt', number: 0, title: 'Rearrange Array Elements by Sign', difficulty: 'Medium', url: 'https://leetcode.com/problems/rearrange-array-elements-by-sign/', companies: ['Amazon'], tags: ['Array', 'Two Pointers'], acceptance: 82.5, practicalUse: 'Array rearrangement' },
    { id: 'lc-31', number: 31, title: 'Next Permutation', difficulty: 'Medium', url: 'https://leetcode.com/problems/next-permutation/', companies: ['Google', 'Facebook', 'Amazon', 'Microsoft'], tags: ['Array', 'Two Pointers'], acceptance: 38.0, practicalUse: 'Permutation generation' },
    { id: 'lc-leaders', number: 0, title: 'Leaders in an Array', difficulty: 'Easy', url: 'https://practice.geeksforgeeks.org/problems/leaders-in-an-array-1587115620/1', companies: ['Amazon', 'Microsoft'], tags: ['Array'], acceptance: 60, practicalUse: 'Array traversal' },
    { id: 'lc-128', number: 128, title: 'Longest Consecutive Sequence', difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-consecutive-sequence/', companies: ['Google', 'Amazon', 'Facebook', 'Microsoft'], tags: ['Array', 'Hash Table', 'Union Find'], acceptance: 47.4, practicalUse: 'Sequence finding' },
    { id: 'lc-54', number: 54, title: 'Spiral Matrix', difficulty: 'Medium', url: 'https://leetcode.com/problems/spiral-matrix/', companies: ['Amazon', 'Microsoft', 'Apple', 'Google'], tags: ['Array', 'Matrix'], acceptance: 45.5, practicalUse: 'Matrix traversal' },
    { id: 'lc-73', number: 73, title: 'Set Matrix Zeroes', difficulty: 'Medium', url: 'https://leetcode.com/problems/set-matrix-zeroes/', companies: ['Amazon', 'Microsoft', 'Facebook'], tags: ['Array', 'Matrix'], acceptance: 51.4, practicalUse: 'Matrix manipulation' },
    { id: 'lc-48', number: 48, title: 'Rotate Image', difficulty: 'Medium', url: 'https://leetcode.com/problems/rotate-image/', companies: ['Amazon', 'Microsoft', 'Apple', 'Google'], tags: ['Array', 'Matrix'], acceptance: 70.7, practicalUse: 'Image rotation' },
    { id: 'lc-560', number: 560, title: 'Subarray Sum Equals K', difficulty: 'Medium', url: 'https://leetcode.com/problems/subarray-sum-equals-k/', companies: ['Facebook', 'Google', 'Amazon', 'Microsoft'], tags: ['Array', 'Hash Table', 'Prefix Sum'], acceptance: 43.5, practicalUse: 'Subarray counting' },
    { id: 'lc-count-subarrays-xor', number: 0, title: 'Count Subarrays with XOR K', difficulty: 'Medium', url: 'https://www.interviewbit.com/problems/subarray-with-given-xor/', companies: ['Amazon', 'Google'], tags: ['Array', 'Hash Table', 'Bit Manipulation'], acceptance: 50, practicalUse: 'XOR operations' },
    { id: 'lc-229', number: 229, title: 'Majority Element II (>N/3)', difficulty: 'Medium', url: 'https://leetcode.com/problems/majority-element-ii/', companies: ['Amazon', 'Google'], tags: ['Array', 'Hash Table', 'Sorting'], acceptance: 46.5, practicalUse: 'Extended Boyer-Moore' },
  ],
  
  // Hard Array Problems
  'arr-hard': [
    { id: 'lc-118', number: 118, title: 'Pascal\'s Triangle', difficulty: 'Easy', url: 'https://leetcode.com/problems/pascals-triangle/', companies: ['Amazon', 'Google', 'Microsoft'], tags: ['Array', 'DP'], acceptance: 70.5, practicalUse: 'Pattern generation' },
    { id: 'lc-56', number: 56, title: 'Merge Intervals', difficulty: 'Medium', url: 'https://leetcode.com/problems/merge-intervals/', companies: ['Amazon', 'Facebook', 'Google', 'Microsoft', 'Bloomberg'], tags: ['Array', 'Sorting'], acceptance: 46.5, practicalUse: 'Interval merging' },
    { id: 'lc-merge-sorted', number: 0, title: 'Merge Two Sorted Arrays Without Extra Space', difficulty: 'Hard', url: 'https://practice.geeksforgeeks.org/problems/merge-two-sorted-arrays-1587115620/1', companies: ['Amazon', 'Google'], tags: ['Array', 'Two Pointers'], acceptance: 40, practicalUse: 'Space optimization' },
    { id: 'lc-287', number: 287, title: 'Find the Duplicate Number', difficulty: 'Medium', url: 'https://leetcode.com/problems/find-the-duplicate-number/', companies: ['Amazon', 'Microsoft', 'Google'], tags: ['Array', 'Two Pointers', 'Binary Search'], acceptance: 59.0, practicalUse: "Floyd's detection" },
    { id: 'lc-missing-repeating', number: 0, title: 'Find Missing and Repeating', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/find-missing-and-repeating2512/1', companies: ['Amazon', 'Microsoft'], tags: ['Array', 'Math'], acceptance: 45, practicalUse: 'Array analysis' },
    { id: 'lc-count-inversions', number: 0, title: 'Count Inversions (Merge Sort)', difficulty: 'Hard', url: 'https://practice.geeksforgeeks.org/problems/inversion-of-array-1587115620/1', companies: ['Amazon', 'Google', 'Microsoft'], tags: ['Array', 'Merge Sort'], acceptance: 35, practicalUse: 'Sorting analysis' },
    { id: 'lc-reverse-pairs', number: 493, title: 'Reverse Pairs', difficulty: 'Hard', url: 'https://leetcode.com/problems/reverse-pairs/', companies: ['Amazon', 'Google'], tags: ['Array', 'Merge Sort'], acceptance: 30.5, practicalUse: 'Pair counting' },
    { id: 'lc-152', number: 152, title: 'Maximum Product Subarray', difficulty: 'Medium', url: 'https://leetcode.com/problems/maximum-product-subarray/', companies: ['Amazon', 'LinkedIn', 'Google', 'Microsoft'], tags: ['Array', 'DP'], acceptance: 34.9, practicalUse: 'Product optimization' },
    { id: 'lc-15', number: 15, title: '3Sum', difficulty: 'Medium', url: 'https://leetcode.com/problems/3sum/', companies: ['Facebook', 'Amazon', 'Google', 'Microsoft', 'Bloomberg'], tags: ['Array', 'Two Pointers', 'Sorting'], acceptance: 32.2, practicalUse: 'Triplet finding' },
    { id: 'lc-18', number: 18, title: '4Sum', difficulty: 'Medium', url: 'https://leetcode.com/problems/4sum/', companies: ['Amazon', 'Microsoft', 'LinkedIn'], tags: ['Array', 'Two Pointers', 'Sorting'], acceptance: 36.5, practicalUse: 'Quadruplet finding' },
    { id: 'lc-42', number: 42, title: 'Trapping Rain Water', difficulty: 'Hard', url: 'https://leetcode.com/problems/trapping-rain-water/', companies: ['Amazon', 'Google', 'Facebook', 'Goldman Sachs', 'Bloomberg'], tags: ['Array', 'Two Pointers', 'Stack', 'DP'], acceptance: 59.2, practicalUse: 'Classic hard problem' },
    { id: 'lc-count-subarrays-less-k', number: 0, title: 'Count Subarrays with Sum Less Than K', difficulty: 'Hard', url: '#', companies: ['Amazon'], tags: ['Array', 'Sliding Window'], acceptance: 40, practicalUse: 'Subarray counting' },
  ],
};

// ============================================
// SECTION 4: BINARY SEARCH
// ============================================

export const BINARY_SEARCH_PROBLEMS: Record<string, LeetCodeProblem[]> = {
  // BS on 1D Arrays
  'bs-1d': [
    { id: 'lc-704', number: 704, title: 'Binary Search', difficulty: 'Easy', url: 'https://leetcode.com/problems/binary-search/', companies: ['Amazon', 'Microsoft', 'Apple'], tags: ['Array', 'Binary Search'], acceptance: 55.2, practicalUse: 'Foundation of BS' },
    { id: 'lc-lower-bound', number: 0, title: 'Implement Lower Bound', difficulty: 'Easy', url: '#', companies: ['Amazon', 'Google'], tags: ['Binary Search'], acceptance: 70, practicalUse: 'Lower bound' },
    { id: 'lc-upper-bound', number: 0, title: 'Implement Upper Bound', difficulty: 'Easy', url: '#', companies: ['Amazon', 'Google'], tags: ['Binary Search'], acceptance: 70, practicalUse: 'Upper bound' },
    { id: 'lc-35', number: 35, title: 'Search Insert Position', difficulty: 'Easy', url: 'https://leetcode.com/problems/search-insert-position/', companies: ['Amazon', 'Apple', 'Google'], tags: ['Array', 'Binary Search'], acceptance: 43.5, practicalUse: 'Insert position' },
    { id: 'lc-floor-ceil', number: 0, title: 'Floor/Ceil in Sorted Array', difficulty: 'Easy', url: 'https://practice.geeksforgeeks.org/problems/ceil-the-floor2802/1', companies: ['Amazon'], tags: ['Binary Search'], acceptance: 60, practicalUse: 'Floor/Ceil' },
    { id: 'lc-34', number: 34, title: 'First and Last Position in Sorted Array', difficulty: 'Medium', url: 'https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/', companies: ['Amazon', 'Facebook', 'Microsoft', 'LinkedIn'], tags: ['Array', 'Binary Search'], acceptance: 41.9, practicalUse: 'Range finding' },
    { id: 'lc-count-occurrences', number: 0, title: 'Count Occurrences in Sorted Array', difficulty: 'Easy', url: 'https://practice.geeksforgeeks.org/problems/number-of-occurrence2259/1', companies: ['Amazon'], tags: ['Binary Search'], acceptance: 70, practicalUse: 'Counting' },
    { id: 'lc-33', number: 33, title: 'Search in Rotated Sorted Array', difficulty: 'Medium', url: 'https://leetcode.com/problems/search-in-rotated-sorted-array/', companies: ['Facebook', 'Amazon', 'Microsoft', 'LinkedIn', 'Google'], tags: ['Array', 'Binary Search'], acceptance: 39.0, practicalUse: 'Rotated array search' },
    { id: 'lc-81', number: 81, title: 'Search in Rotated Sorted Array II (Duplicates)', difficulty: 'Medium', url: 'https://leetcode.com/problems/search-in-rotated-sorted-array-ii/', companies: ['Amazon', 'Facebook'], tags: ['Array', 'Binary Search'], acceptance: 36.0, practicalUse: 'Rotated with duplicates' },
    { id: 'lc-153', number: 153, title: 'Find Minimum in Rotated Sorted Array', difficulty: 'Medium', url: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/', companies: ['Amazon', 'Microsoft', 'Facebook'], tags: ['Array', 'Binary Search'], acceptance: 48.8, practicalUse: 'Finding pivot' },
    { id: 'lc-rotation-count', number: 0, title: 'Find Rotation Count', difficulty: 'Easy', url: 'https://practice.geeksforgeeks.org/problems/rotation4723/1', companies: ['Amazon'], tags: ['Binary Search'], acceptance: 65, practicalUse: 'Rotation count' },
    { id: 'lc-540', number: 540, title: 'Single Element in Sorted Array', difficulty: 'Medium', url: 'https://leetcode.com/problems/single-element-in-a-sorted-array/', companies: ['Amazon', 'Google', 'Microsoft'], tags: ['Array', 'Binary Search'], acceptance: 58.7, practicalUse: 'Finding single element' },
    { id: 'lc-162', number: 162, title: 'Find Peak Element', difficulty: 'Medium', url: 'https://leetcode.com/problems/find-peak-element/', companies: ['Facebook', 'Google', 'Amazon', 'Microsoft'], tags: ['Array', 'Binary Search'], acceptance: 46.1, practicalUse: 'Peak finding' },
  ],
  
  // BS on Answers
  'bs-answers': [
    { id: 'lc-69', number: 69, title: 'Sqrt(x)', difficulty: 'Easy', url: 'https://leetcode.com/problems/sqrtx/', companies: ['Amazon', 'Apple', 'Microsoft'], tags: ['Math', 'Binary Search'], acceptance: 37.5, practicalUse: 'Square root' },
    { id: 'lc-nth-root', number: 0, title: 'Find Nth Root of M', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/find-nth-root-of-m5843/1', companies: ['Amazon', 'Google'], tags: ['Binary Search'], acceptance: 50, practicalUse: 'Nth root' },
    { id: 'lc-875', number: 875, title: 'Koko Eating Bananas', difficulty: 'Medium', url: 'https://leetcode.com/problems/koko-eating-bananas/', companies: ['Facebook', 'Google', 'Airbnb'], tags: ['Array', 'Binary Search'], acceptance: 52.0, practicalUse: 'Rate optimization' },
    { id: 'lc-1283', number: 1283, title: 'Find Smallest Divisor Given Threshold', difficulty: 'Medium', url: 'https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/', companies: ['Amazon', 'Google'], tags: ['Array', 'Binary Search'], acceptance: 55.5, practicalUse: 'Divisor search' },
    { id: 'lc-1011', number: 1011, title: 'Capacity To Ship Packages Within D Days', difficulty: 'Medium', url: 'https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/', companies: ['Amazon', 'Facebook', 'Google'], tags: ['Array', 'Binary Search'], acceptance: 67.5, practicalUse: 'Capacity planning' },
    { id: 'lc-410', number: 410, title: 'Split Array Largest Sum', difficulty: 'Hard', url: 'https://leetcode.com/problems/split-array-largest-sum/', companies: ['Google', 'Amazon', 'Facebook'], tags: ['Array', 'Binary Search', 'DP'], acceptance: 53.5, practicalUse: 'Array splitting' },
    { id: 'lc-774', number: 774, title: 'Minimize Max Distance to Gas Station', difficulty: 'Hard', url: 'https://leetcode.com/problems/minimize-max-distance-to-gas-station/', companies: ['Google', 'Amazon'], tags: ['Binary Search'], acceptance: 51.5, practicalUse: 'Distance optimization' },
    { id: 'lc-4', number: 4, title: 'Median of Two Sorted Arrays', difficulty: 'Hard', url: 'https://leetcode.com/problems/median-of-two-sorted-arrays/', companies: ['Amazon', 'Google', 'Apple', 'Goldman Sachs'], tags: ['Array', 'Binary Search', 'Divide and Conquer'], acceptance: 36.1, practicalUse: 'Median finding' },
    { id: 'lc-aggressive-cows', number: 0, title: 'Aggressive Cows', difficulty: 'Hard', url: 'https://practice.geeksforgeeks.org/problems/aggressive-cows/0', companies: ['Google', 'Amazon'], tags: ['Binary Search'], acceptance: 40, practicalUse: 'Distance maximization' },
    { id: 'lc-allocate-books', number: 0, title: 'Allocate Minimum Number of Pages', difficulty: 'Hard', url: 'https://practice.geeksforgeeks.org/problems/allocate-minimum-number-of-pages0937/1', companies: ['Google', 'Amazon', 'Microsoft'], tags: ['Binary Search'], acceptance: 35, practicalUse: 'Load balancing' },
    { id: 'lc-painter-partition', number: 0, title: 'Painter\'s Partition Problem', difficulty: 'Hard', url: 'https://practice.geeksforgeeks.org/problems/the-painters-partition-problem1535/1', companies: ['Google', 'Amazon'], tags: ['Binary Search'], acceptance: 35, practicalUse: 'Work distribution' },
    { id: 'lc-kth-missing', number: 1539, title: 'Kth Missing Positive Number', difficulty: 'Easy', url: 'https://leetcode.com/problems/kth-missing-positive-number/', companies: ['Amazon', 'Facebook'], tags: ['Array', 'Binary Search'], acceptance: 59.0, practicalUse: 'Missing numbers' },
  ],
  
  // BS on 2D Arrays
  'bs-2d': [
    { id: 'lc-row-max-ones', number: 0, title: 'Row with Maximum Ones', difficulty: 'Easy', url: 'https://practice.geeksforgeeks.org/problems/row-with-max-1s0023/1', companies: ['Amazon'], tags: ['Binary Search', 'Matrix'], acceptance: 60, practicalUse: 'Matrix search' },
    { id: 'lc-74', number: 74, title: 'Search a 2D Matrix', difficulty: 'Medium', url: 'https://leetcode.com/problems/search-a-2d-matrix/', companies: ['Amazon', 'Microsoft', 'Apple'], tags: ['Array', 'Binary Search', 'Matrix'], acceptance: 47.2, practicalUse: '2D matrix search' },
    { id: 'lc-240', number: 240, title: 'Search a 2D Matrix II', difficulty: 'Medium', url: 'https://leetcode.com/problems/search-a-2d-matrix-ii/', companies: ['Amazon', 'Microsoft', 'Apple', 'Google'], tags: ['Array', 'Binary Search', 'Matrix'], acceptance: 51.5, practicalUse: 'Staircase search' },
    { id: 'lc-peak-2d', number: 1901, title: 'Find Peak Element II', difficulty: 'Medium', url: 'https://leetcode.com/problems/find-a-peak-element-ii/', companies: ['Google', 'Amazon'], tags: ['Binary Search', 'Matrix'], acceptance: 52.5, practicalUse: '2D peak finding' },
    { id: 'lc-median-matrix', number: 0, title: 'Median in Row-wise Sorted Matrix', difficulty: 'Hard', url: 'https://practice.geeksforgeeks.org/problems/median-in-a-row-wise-sorted-matrix1527/1', companies: ['Amazon', 'Google'], tags: ['Binary Search', 'Matrix'], acceptance: 35, practicalUse: 'Matrix median' },
  ],
};

// ============================================
// SECTION 5: STRINGS
// ============================================

export const STRING_PROBLEMS: Record<string, LeetCodeProblem[]> = {
  // Basic String Problems
  'string-basic': [
    { id: 'lc-reverse-words', number: 151, title: 'Reverse Words in a String', difficulty: 'Medium', url: 'https://leetcode.com/problems/reverse-words-in-a-string/', companies: ['Amazon', 'Microsoft', 'Apple'], tags: ['Two Pointers', 'String'], acceptance: 35.5, practicalUse: 'String manipulation' },
    { id: 'lc-largest-odd', number: 1903, title: 'Largest Odd Number in String', difficulty: 'Easy', url: 'https://leetcode.com/problems/largest-odd-number-in-string/', companies: ['Amazon'], tags: ['String', 'Greedy'], acceptance: 56.0, practicalUse: 'Greedy string' },
    { id: 'lc-14', number: 14, title: 'Longest Common Prefix', difficulty: 'Easy', url: 'https://leetcode.com/problems/longest-common-prefix/', companies: ['Amazon', 'Google', 'Microsoft'], tags: ['String'], acceptance: 41.5, practicalUse: 'Prefix matching' },
    { id: 'lc-205', number: 205, title: 'Isomorphic Strings', difficulty: 'Easy', url: 'https://leetcode.com/problems/isomorphic-strings/', companies: ['Amazon', 'Google'], tags: ['Hash Table', 'String'], acceptance: 42.5, practicalUse: 'String mapping' },
    { id: 'lc-796', number: 796, title: 'Rotate String', difficulty: 'Easy', url: 'https://leetcode.com/problems/rotate-string/', companies: ['Amazon', 'Google'], tags: ['String'], acceptance: 54.5, practicalUse: 'String rotation' },
    { id: 'lc-242', number: 242, title: 'Valid Anagram', difficulty: 'Easy', url: 'https://leetcode.com/problems/valid-anagram/', companies: ['Amazon', 'Microsoft', 'Apple', 'Bloomberg'], tags: ['Hash Table', 'String', 'Sorting'], acceptance: 63.4, practicalUse: 'Anagram check' },
    { id: 'lc-remove-outermost', number: 1021, title: 'Remove Outermost Parentheses', difficulty: 'Easy', url: 'https://leetcode.com/problems/remove-outermost-parentheses/', companies: ['Amazon'], tags: ['String', 'Stack'], acceptance: 80.5, practicalUse: 'Parentheses manipulation' },
  ],
  
  // Medium String Problems
  'string-medium': [
    { id: 'lc-5', number: 5, title: 'Longest Palindromic Substring', difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-palindromic-substring/', companies: ['Amazon', 'Microsoft', 'Apple', 'Google', 'Facebook'], tags: ['String', 'DP'], acceptance: 32.5, practicalUse: 'Palindrome finding' },
    { id: 'lc-8', number: 8, title: 'String to Integer (atoi)', difficulty: 'Medium', url: 'https://leetcode.com/problems/string-to-integer-atoi/', companies: ['Amazon', 'Microsoft', 'Apple', 'Facebook'], tags: ['String'], acceptance: 16.6, practicalUse: 'String parsing' },
    { id: 'lc-451', number: 451, title: 'Sort Characters By Frequency', difficulty: 'Medium', url: 'https://leetcode.com/problems/sort-characters-by-frequency/', companies: ['Amazon', 'Google'], tags: ['Hash Table', 'String', 'Sorting'], acceptance: 70.0, practicalUse: 'Frequency sorting' },
    { id: 'lc-13', number: 13, title: 'Roman to Integer', difficulty: 'Easy', url: 'https://leetcode.com/problems/roman-to-integer/', companies: ['Amazon', 'Microsoft', 'Apple', 'Facebook'], tags: ['Math', 'String'], acceptance: 58.5, practicalUse: 'Numeral systems' },
    { id: 'lc-12', number: 12, title: 'Integer to Roman', difficulty: 'Medium', url: 'https://leetcode.com/problems/integer-to-roman/', companies: ['Amazon', 'Microsoft', 'Apple'], tags: ['Math', 'String'], acceptance: 62.0, practicalUse: 'Numeral systems' },
    { id: 'lc-1781', number: 1781, title: 'Sum of Beauty of All Substrings', difficulty: 'Medium', url: 'https://leetcode.com/problems/sum-of-beauty-of-all-substrings/', companies: ['Amazon'], tags: ['Hash Table', 'String'], acceptance: 60.0, practicalUse: 'Substring analysis' },
    { id: 'lc-443', number: 443, title: 'String Compression', difficulty: 'Medium', url: 'https://leetcode.com/problems/string-compression/', companies: ['Amazon', 'Facebook', 'Google'], tags: ['Two Pointers', 'String'], acceptance: 51.0, practicalUse: 'Data compression' },
    { id: 'lc-count-distinct-substrings', number: 0, title: 'Count Distinct Substrings (using Tries)', difficulty: 'Hard', url: '#', companies: ['Google', 'Amazon'], tags: ['String', 'Trie'], acceptance: 35, practicalUse: 'Trie application' },
  ],
};

// ============================================
// SECTION 6: LINKED LIST
// ============================================

export const LINKED_LIST_PROBLEMS: Record<string, LeetCodeProblem[]> = {
  // 1D LinkedList Basics
  'll-1d': [
    { id: 'lc-create-ll', number: 0, title: 'Introduction to Linked List', difficulty: 'Easy', url: '#', companies: [], tags: ['Linked List'], acceptance: 100, practicalUse: 'LL basics' },
    { id: 'lc-insert-ll', number: 0, title: 'Inserting in Linked List', difficulty: 'Easy', url: '#', companies: [], tags: ['Linked List'], acceptance: 95, practicalUse: 'Insertion' },
    { id: 'lc-237', number: 237, title: 'Delete Node in a Linked List', difficulty: 'Medium', url: 'https://leetcode.com/problems/delete-node-in-a-linked-list/', companies: ['Amazon', 'Microsoft', 'Apple'], tags: ['Linked List'], acceptance: 76.5, practicalUse: 'Node deletion' },
    { id: 'lc-ll-length', number: 0, title: 'Find Length of Linked List', difficulty: 'Easy', url: '#', companies: [], tags: ['Linked List'], acceptance: 100, practicalUse: 'List traversal' },
    { id: 'lc-search-ll', number: 0, title: 'Search in Linked List', difficulty: 'Easy', url: '#', companies: [], tags: ['Linked List'], acceptance: 100, practicalUse: 'Element search' },
  ],
  
  // Doubly LinkedList
  'll-dll': [
    { id: 'lc-create-dll', number: 0, title: 'Introduction to DLL', difficulty: 'Easy', url: '#', companies: [], tags: ['Linked List'], acceptance: 100, practicalUse: 'DLL basics' },
    { id: 'lc-insert-dll', number: 0, title: 'Insert in DLL', difficulty: 'Easy', url: '#', companies: [], tags: ['Linked List'], acceptance: 95, practicalUse: 'DLL insertion' },
    { id: 'lc-delete-dll', number: 0, title: 'Delete in DLL', difficulty: 'Easy', url: '#', companies: [], tags: ['Linked List'], acceptance: 95, practicalUse: 'DLL deletion' },
    { id: 'lc-reverse-dll', number: 0, title: 'Reverse a DLL', difficulty: 'Easy', url: 'https://practice.geeksforgeeks.org/problems/reverse-a-doubly-linked-list/1', companies: ['Amazon'], tags: ['Linked List'], acceptance: 80, practicalUse: 'DLL reversal' },
  ],
  
  // Medium LL Problems
  'll-medium': [
    { id: 'lc-876', number: 876, title: 'Middle of the Linked List', difficulty: 'Easy', url: 'https://leetcode.com/problems/middle-of-the-linked-list/', companies: ['Amazon', 'Microsoft', 'Apple'], tags: ['Linked List', 'Two Pointers'], acceptance: 75.5, practicalUse: 'Finding middle' },
    { id: 'lc-206', number: 206, title: 'Reverse Linked List', difficulty: 'Easy', url: 'https://leetcode.com/problems/reverse-linked-list/', companies: ['Amazon', 'Microsoft', 'Apple', 'Facebook', 'Google'], tags: ['Linked List', 'Recursion'], acceptance: 73.4, practicalUse: 'List reversal' },
    { id: 'lc-141', number: 141, title: 'Linked List Cycle', difficulty: 'Easy', url: 'https://leetcode.com/problems/linked-list-cycle/', companies: ['Amazon', 'Microsoft', 'Apple'], tags: ['Hash Table', 'Linked List', 'Two Pointers'], acceptance: 47.2, practicalUse: 'Cycle detection' },
    { id: 'lc-142', number: 142, title: 'Linked List Cycle II (Starting Point)', difficulty: 'Medium', url: 'https://leetcode.com/problems/linked-list-cycle-ii/', companies: ['Amazon', 'Microsoft', 'Bloomberg'], tags: ['Hash Table', 'Linked List', 'Two Pointers'], acceptance: 46.8, practicalUse: 'Cycle start' },
    { id: 'lc-cycle-length', number: 0, title: 'Length of Loop in LL', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/find-length-of-loop/1', companies: ['Amazon'], tags: ['Linked List', 'Two Pointers'], acceptance: 55, practicalUse: 'Loop length' },
    { id: 'lc-234', number: 234, title: 'Palindrome Linked List', difficulty: 'Easy', url: 'https://leetcode.com/problems/palindrome-linked-list/', companies: ['Amazon', 'Microsoft', 'Facebook'], tags: ['Linked List', 'Two Pointers', 'Stack'], acceptance: 49.5, practicalUse: 'Palindrome check' },
    { id: 'lc-328', number: 328, title: 'Odd Even Linked List', difficulty: 'Medium', url: 'https://leetcode.com/problems/odd-even-linked-list/', companies: ['Amazon', 'Microsoft'], tags: ['Linked List'], acceptance: 60.5, practicalUse: 'List rearrangement' },
    { id: 'lc-19', number: 19, title: 'Remove Nth Node From End', difficulty: 'Medium', url: 'https://leetcode.com/problems/remove-nth-node-from-end-of-list/', companies: ['Amazon', 'Facebook', 'Microsoft'], tags: ['Linked List', 'Two Pointers'], acceptance: 41.0, practicalUse: 'Node removal' },
    { id: 'lc-2095', number: 2095, title: 'Delete Middle Node of LL', difficulty: 'Medium', url: 'https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/', companies: ['Amazon'], tags: ['Linked List', 'Two Pointers'], acceptance: 57.5, practicalUse: 'Middle deletion' },
    { id: 'lc-148', number: 148, title: 'Sort List', difficulty: 'Medium', url: 'https://leetcode.com/problems/sort-list/', companies: ['Amazon', 'Facebook', 'Microsoft'], tags: ['Linked List', 'Two Pointers', 'Merge Sort'], acceptance: 54.5, practicalUse: 'List sorting' },
    { id: 'lc-sort-012', number: 0, title: 'Sort a LL of 0s, 1s and 2s', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/given-a-linked-list-of-0s-1s-and-2s-sort-it/1', companies: ['Amazon', 'Microsoft'], tags: ['Linked List'], acceptance: 55, practicalUse: 'Special sorting' },
    { id: 'lc-160', number: 160, title: 'Intersection of Two Linked Lists', difficulty: 'Easy', url: 'https://leetcode.com/problems/intersection-of-two-linked-lists/', companies: ['Amazon', 'Microsoft', 'Bloomberg'], tags: ['Hash Table', 'Linked List', 'Two Pointers'], acceptance: 53.5, practicalUse: 'Finding intersection' },
    { id: 'lc-2', number: 2, title: 'Add Two Numbers', difficulty: 'Medium', url: 'https://leetcode.com/problems/add-two-numbers/', companies: ['Amazon', 'Microsoft', 'Apple', 'Facebook', 'Google'], tags: ['Linked List', 'Math'], acceptance: 41.0, practicalUse: 'Number addition' },
    { id: 'lc-445', number: 445, title: 'Add Two Numbers II', difficulty: 'Medium', url: 'https://leetcode.com/problems/add-two-numbers-ii/', companies: ['Amazon', 'Microsoft'], tags: ['Linked List', 'Math', 'Stack'], acceptance: 60.0, practicalUse: 'Reversed addition' },
    { id: 'lc-21', number: 21, title: 'Merge Two Sorted Lists', difficulty: 'Easy', url: 'https://leetcode.com/problems/merge-two-sorted-lists/', companies: ['Amazon', 'Microsoft', 'Apple', 'Facebook'], tags: ['Linked List', 'Recursion'], acceptance: 62.5, practicalUse: 'List merging' },
  ],
  
  // Medium DLL Problems
  'll-dll-medium': [
    { id: 'lc-remove-dup-sorted-dll', number: 0, title: 'Delete Duplicates from Sorted DLL', difficulty: 'Easy', url: 'https://practice.geeksforgeeks.org/problems/remove-duplicates-from-a-sorted-doubly-linked-list/1', companies: ['Amazon'], tags: ['Linked List'], acceptance: 65, practicalUse: 'Duplicate removal' },
    { id: 'lc-pairs-sum-dll', number: 0, title: 'Find Pairs with Given Sum in DLL', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/find-pairs-with-given-sum-in-doubly-linked-list/1', companies: ['Amazon'], tags: ['Linked List', 'Two Pointers'], acceptance: 55, practicalUse: 'Pair finding' },
    { id: 'lc-remove-dup-unsorted-dll', number: 0, title: 'Remove Duplicates from Unsorted DLL', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/remove-duplicates-from-an-unsorted-linked-list/1', companies: ['Amazon'], tags: ['Linked List', 'Hash Table'], acceptance: 50, practicalUse: 'Duplicate removal' },
  ],
  
  // Hard LL Problems
  'll-hard': [
    { id: 'lc-25', number: 25, title: 'Reverse Nodes in k-Group', difficulty: 'Hard', url: 'https://leetcode.com/problems/reverse-nodes-in-k-group/', companies: ['Amazon', 'Microsoft', 'Facebook', 'Google'], tags: ['Linked List', 'Recursion'], acceptance: 54.5, practicalUse: 'Group reversal' },
    { id: 'lc-61', number: 61, title: 'Rotate List', difficulty: 'Medium', url: 'https://leetcode.com/problems/rotate-list/', companies: ['Amazon', 'Microsoft'], tags: ['Linked List', 'Two Pointers'], acceptance: 36.5, practicalUse: 'List rotation' },
    { id: 'lc-138', number: 138, title: 'Copy List with Random Pointer', difficulty: 'Medium', url: 'https://leetcode.com/problems/copy-list-with-random-pointer/', companies: ['Amazon', 'Facebook', 'Microsoft', 'Bloomberg'], tags: ['Hash Table', 'Linked List'], acceptance: 51.5, practicalUse: 'Deep copy' },
    { id: 'lc-flattening', number: 0, title: 'Flattening a Linked List', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/flattening-a-linked-list/1', companies: ['Amazon', 'Microsoft'], tags: ['Linked List'], acceptance: 50, practicalUse: 'List flattening' },
  ],
};

// ============================================
// SECTION 7: RECURSION
// ============================================

export const RECURSION_PROBLEMS: Record<string, LeetCodeProblem[]> = {
  // Get Strong Hold
  'rec-basic': [
    { id: 'lc-rec-sum', number: 0, title: 'Print 1 to N without Loop', difficulty: 'Easy', url: '#', companies: [], tags: ['Recursion'], acceptance: 100, practicalUse: 'Basic recursion' },
    { id: 'lc-50', number: 50, title: 'Pow(x, n)', difficulty: 'Medium', url: 'https://leetcode.com/problems/powx-n/', companies: ['Amazon', 'Facebook', 'Google', 'LinkedIn'], tags: ['Math', 'Recursion'], acceptance: 33.5, practicalUse: 'Power calculation' },
    { id: 'lc-count-good', number: 1922, title: 'Count Good Numbers', difficulty: 'Medium', url: 'https://leetcode.com/problems/count-good-numbers/', companies: ['Amazon'], tags: ['Math', 'Recursion'], acceptance: 40.5, practicalUse: 'Combinatorics' },
    { id: 'lc-sort-stack', number: 0, title: 'Sort a Stack using Recursion', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/sort-a-stack/1', companies: ['Amazon', 'Microsoft'], tags: ['Stack', 'Recursion'], acceptance: 55, practicalUse: 'Stack sorting' },
    { id: 'lc-reverse-stack', number: 0, title: 'Reverse Stack using Recursion', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/reverse-a-stack/1', companies: ['Amazon'], tags: ['Stack', 'Recursion'], acceptance: 55, practicalUse: 'Stack reversal' },
  ],
  
  // Subsequences Pattern
  'rec-subsequences': [
    { id: 'lc-subsequences', number: 0, title: 'Generate All Subsequences', difficulty: 'Medium', url: '#', companies: ['Amazon'], tags: ['Recursion', 'Backtracking'], acceptance: 70, practicalUse: 'Subsequence generation' },
    { id: 'lc-subsets-sum', number: 0, title: 'Count Subsequences with Sum K', difficulty: 'Medium', url: '#', companies: ['Amazon'], tags: ['Recursion', 'Backtracking'], acceptance: 60, practicalUse: 'Sum counting' },
    { id: 'lc-check-sum', number: 0, title: 'Check Subsequence with Sum K', difficulty: 'Medium', url: '#', companies: [], tags: ['Recursion', 'Backtracking'], acceptance: 65, practicalUse: 'Sum checking' },
    { id: 'lc-39', number: 39, title: 'Combination Sum', difficulty: 'Medium', url: 'https://leetcode.com/problems/combination-sum/', companies: ['Amazon', 'Facebook', 'Microsoft', 'Airbnb'], tags: ['Array', 'Backtracking'], acceptance: 69.0, practicalUse: 'Combination finding' },
    { id: 'lc-40', number: 40, title: 'Combination Sum II', difficulty: 'Medium', url: 'https://leetcode.com/problems/combination-sum-ii/', companies: ['Amazon', 'Microsoft'], tags: ['Array', 'Backtracking'], acceptance: 53.5, practicalUse: 'Unique combinations' },
    { id: 'lc-90', number: 90, title: 'Subsets II', difficulty: 'Medium', url: 'https://leetcode.com/problems/subsets-ii/', companies: ['Amazon', 'Facebook'], tags: ['Array', 'Backtracking'], acceptance: 56.0, practicalUse: 'Unique subsets' },
    { id: 'lc-78', number: 78, title: 'Subsets', difficulty: 'Medium', url: 'https://leetcode.com/problems/subsets/', companies: ['Amazon', 'Facebook', 'Microsoft', 'Google', 'Bloomberg'], tags: ['Array', 'Backtracking', 'Bit Manipulation'], acceptance: 75.0, practicalUse: 'Power set' },
    { id: 'lc-17', number: 17, title: 'Letter Combinations of Phone Number', difficulty: 'Medium', url: 'https://leetcode.com/problems/letter-combinations-of-a-phone-number/', companies: ['Amazon', 'Facebook', 'Google', 'Microsoft'], tags: ['String', 'Backtracking'], acceptance: 57.5, practicalUse: 'Combination generation' },
    { id: 'lc-131', number: 131, title: 'Palindrome Partitioning', difficulty: 'Medium', url: 'https://leetcode.com/problems/palindrome-partitioning/', companies: ['Amazon', 'Google', 'Bloomberg'], tags: ['String', 'DP', 'Backtracking'], acceptance: 63.5, practicalUse: 'String partitioning' },
    { id: 'lc-46', number: 46, title: 'Permutations', difficulty: 'Medium', url: 'https://leetcode.com/problems/permutations/', companies: ['Amazon', 'Microsoft', 'Facebook', 'Google'], tags: ['Array', 'Backtracking'], acceptance: 75.7, practicalUse: 'Permutation generation' },
    { id: 'lc-47', number: 47, title: 'Permutations II', difficulty: 'Medium', url: 'https://leetcode.com/problems/permutations-ii/', companies: ['Amazon', 'Microsoft'], tags: ['Array', 'Backtracking'], acceptance: 57.5, practicalUse: 'Unique permutations' },
  ],
  
  // Hard Recursion / All Combos
  'rec-hard': [
    { id: 'lc-51', number: 51, title: 'N-Queens', difficulty: 'Hard', url: 'https://leetcode.com/problems/n-queens/', companies: ['Amazon', 'Facebook', 'Google', 'Microsoft'], tags: ['Array', 'Backtracking'], acceptance: 63.2, practicalUse: 'Classic backtracking' },
    { id: 'lc-37', number: 37, title: 'Sudoku Solver', difficulty: 'Hard', url: 'https://leetcode.com/problems/sudoku-solver/', companies: ['Amazon', 'Google', 'Microsoft', 'Apple'], tags: ['Array', 'Backtracking', 'Matrix'], acceptance: 57.0, practicalUse: 'Constraint satisfaction' },
    { id: 'lc-79', number: 79, title: 'Word Search', difficulty: 'Medium', url: 'https://leetcode.com/problems/word-search/', companies: ['Amazon', 'Microsoft', 'Facebook', 'Bloomberg'], tags: ['Array', 'Backtracking', 'Matrix'], acceptance: 41.0, practicalUse: 'Grid search' },
    { id: 'lc-m-coloring', number: 0, title: 'M-Coloring Problem', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/m-coloring-problem-1587115620/1', companies: ['Amazon', 'Google'], tags: ['Backtracking', 'Graph'], acceptance: 50, practicalUse: 'Graph coloring' },
    { id: 'lc-rat-maze', number: 0, title: 'Rat in a Maze', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/rat-in-a-maze-problem/1', companies: ['Amazon', 'Microsoft'], tags: ['Backtracking', 'Matrix'], acceptance: 45, practicalUse: 'Path finding' },
    { id: 'lc-22', number: 22, title: 'Generate Parentheses', difficulty: 'Medium', url: 'https://leetcode.com/problems/generate-parentheses/', companies: ['Amazon', 'Google', 'Facebook', 'Microsoft', 'Bloomberg'], tags: ['String', 'DP', 'Backtracking'], acceptance: 73.5, practicalUse: 'Valid combinations' },
    { id: 'lc-60', number: 60, title: 'Permutation Sequence', difficulty: 'Hard', url: 'https://leetcode.com/problems/permutation-sequence/', companies: ['Amazon', 'Twitter'], tags: ['Math', 'Recursion'], acceptance: 45.5, practicalUse: 'Kth permutation' },
    { id: 'lc-word-break', number: 0, title: 'Word Break (Print All)', difficulty: 'Hard', url: '#', companies: ['Amazon', 'Google'], tags: ['Backtracking', 'String'], acceptance: 40, practicalUse: 'Word segmentation' },
  ],
};

// ============================================
// SECTION 8: BIT MANIPULATION
// ============================================

export const BIT_MANIPULATION_PROBLEMS: Record<string, LeetCodeProblem[]> = {
  // Learn Bit Manipulation
  'bit-learn': [
    { id: 'lc-bit-intro', number: 0, title: 'Introduction to Bit Manipulation', difficulty: 'Easy', url: '#', companies: [], tags: ['Bit Manipulation'], acceptance: 100, practicalUse: 'Bit basics' },
    { id: 'lc-check-ith-bit', number: 0, title: 'Check if ith Bit is Set', difficulty: 'Easy', url: '#', companies: ['Amazon'], tags: ['Bit Manipulation'], acceptance: 90, practicalUse: 'Bit checking' },
    { id: 'lc-set-ith-bit', number: 0, title: 'Set/Unset ith Bit', difficulty: 'Easy', url: '#', companies: [], tags: ['Bit Manipulation'], acceptance: 90, practicalUse: 'Bit manipulation' },
    { id: 'lc-toggle-ith-bit', number: 0, title: 'Toggle ith Bit', difficulty: 'Easy', url: '#', companies: [], tags: ['Bit Manipulation'], acceptance: 90, practicalUse: 'Bit toggling' },
    { id: 'lc-remove-last-set', number: 0, title: 'Remove Last Set Bit', difficulty: 'Easy', url: '#', companies: ['Amazon'], tags: ['Bit Manipulation'], acceptance: 85, practicalUse: 'Bit clearing' },
    { id: 'lc-check-power-2', number: 231, title: 'Power of Two', difficulty: 'Easy', url: 'https://leetcode.com/problems/power-of-two/', companies: ['Amazon', 'Apple'], tags: ['Math', 'Bit Manipulation'], acceptance: 46.5, practicalUse: 'Power checking' },
    { id: 'lc-191', number: 191, title: 'Number of 1 Bits', difficulty: 'Easy', url: 'https://leetcode.com/problems/number-of-1-bits/', companies: ['Amazon', 'Apple', 'Microsoft'], tags: ['Bit Manipulation'], acceptance: 66.5, practicalUse: 'Counting bits' },
    { id: 'lc-count-set-bits', number: 0, title: 'Count Set Bits from 1 to N', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/count-total-set-bits-1587115620/1', companies: ['Amazon', 'Microsoft'], tags: ['Bit Manipulation'], acceptance: 50, practicalUse: 'Range bit counting' },
  ],
  
  // Interview Problems
  'bit-interview': [
    { id: 'lc-136-bit', number: 136, title: 'Single Number', difficulty: 'Easy', url: 'https://leetcode.com/problems/single-number/', companies: ['Amazon', 'Google', 'Apple'], tags: ['Array', 'Bit Manipulation'], acceptance: 70.5, practicalUse: 'XOR application' },
    { id: 'lc-137', number: 137, title: 'Single Number II', difficulty: 'Medium', url: 'https://leetcode.com/problems/single-number-ii/', companies: ['Amazon', 'Google'], tags: ['Array', 'Bit Manipulation'], acceptance: 58.5, practicalUse: 'Advanced XOR' },
    { id: 'lc-260', number: 260, title: 'Single Number III', difficulty: 'Medium', url: 'https://leetcode.com/problems/single-number-iii/', companies: ['Amazon', 'Facebook'], tags: ['Array', 'Bit Manipulation'], acceptance: 68.0, practicalUse: 'Two numbers XOR' },
    { id: 'lc-xor-l-r', number: 0, title: 'XOR of Numbers in Range [L, R]', difficulty: 'Medium', url: '#', companies: ['Amazon'], tags: ['Bit Manipulation'], acceptance: 60, practicalUse: 'Range XOR' },
    { id: 'lc-two-non-repeating', number: 0, title: 'Two Numbers with Odd Occurrences', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/two-numbers-with-odd-occurrences5846/1', companies: ['Amazon'], tags: ['Bit Manipulation'], acceptance: 55, practicalUse: 'Finding pairs' },
  ],
  
  // Advanced Maths
  'bit-advanced': [
    { id: 'lc-204', number: 204, title: 'Count Primes', difficulty: 'Medium', url: 'https://leetcode.com/problems/count-primes/', companies: ['Amazon', 'Microsoft'], tags: ['Math'], acceptance: 33.5, practicalUse: 'Sieve of Eratosthenes' },
    { id: 'lc-prime-factors', number: 0, title: 'Prime Factorization', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/prime-factorization2334/1', companies: ['Amazon'], tags: ['Math'], acceptance: 55, practicalUse: 'Factorization' },
    { id: 'lc-all-divisors', number: 0, title: 'All Divisors of a Number', difficulty: 'Easy', url: '#', companies: [], tags: ['Math'], acceptance: 85, practicalUse: 'Number theory' },
    { id: 'lc-sieve', number: 0, title: 'Sieve of Eratosthenes', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/sieve-of-eratosthenes5242/1', companies: ['Amazon', 'Google'], tags: ['Math'], acceptance: 60, practicalUse: 'Prime generation' },
    { id: 'lc-power-mod', number: 0, title: 'Power with Modulo', difficulty: 'Medium', url: '#', companies: ['Amazon'], tags: ['Math', 'Recursion'], acceptance: 65, practicalUse: 'Modular arithmetic' },
  ],
};

// ============================================
// SECTION 9: STACK AND QUEUES
// ============================================

export const STACK_QUEUE_PROBLEMS: Record<string, LeetCodeProblem[]> = {
  // Learning
  'sq-learn': [
    { id: 'lc-implement-stack', number: 0, title: 'Implement Stack using Arrays', difficulty: 'Easy', url: '#', companies: [], tags: ['Stack', 'Design'], acceptance: 100, practicalUse: 'Stack basics' },
    { id: 'lc-implement-queue', number: 0, title: 'Implement Queue using Arrays', difficulty: 'Easy', url: '#', companies: [], tags: ['Queue', 'Design'], acceptance: 100, practicalUse: 'Queue basics' },
    { id: 'lc-225', number: 225, title: 'Implement Stack using Queues', difficulty: 'Easy', url: 'https://leetcode.com/problems/implement-stack-using-queues/', companies: ['Amazon', 'Microsoft'], tags: ['Stack', 'Design', 'Queue'], acceptance: 58.5, practicalUse: 'Queue to Stack' },
    { id: 'lc-232', number: 232, title: 'Implement Queue using Stacks', difficulty: 'Easy', url: 'https://leetcode.com/problems/implement-queue-using-stacks/', companies: ['Amazon', 'Microsoft', 'Apple'], tags: ['Stack', 'Design', 'Queue'], acceptance: 61.4, practicalUse: 'Stack to Queue' },
    { id: 'lc-stack-ll', number: 0, title: 'Implement Stack using LL', difficulty: 'Easy', url: '#', companies: [], tags: ['Stack', 'Linked List'], acceptance: 90, practicalUse: 'LL Stack' },
    { id: 'lc-queue-ll', number: 0, title: 'Implement Queue using LL', difficulty: 'Easy', url: '#', companies: [], tags: ['Queue', 'Linked List'], acceptance: 90, practicalUse: 'LL Queue' },
    { id: 'lc-20', number: 20, title: 'Valid Parentheses', difficulty: 'Easy', url: 'https://leetcode.com/problems/valid-parentheses/', companies: ['Amazon', 'Facebook', 'Microsoft', 'Google', 'Bloomberg'], tags: ['String', 'Stack'], acceptance: 40.5, practicalUse: 'Bracket matching' },
    { id: 'lc-155', number: 155, title: 'Min Stack', difficulty: 'Medium', url: 'https://leetcode.com/problems/min-stack/', companies: ['Amazon', 'Microsoft', 'Bloomberg', 'Google'], tags: ['Stack', 'Design'], acceptance: 52.3, practicalUse: 'O(1) min tracking' },
  ],
  
  // Prefix, Infix, Postfix
  'sq-conversion': [
    { id: 'lc-infix-postfix', number: 0, title: 'Infix to Postfix', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/infix-to-postfix-1587115620/1', companies: ['Amazon', 'Microsoft'], tags: ['Stack', 'String'], acceptance: 50, practicalUse: 'Expression conversion' },
    { id: 'lc-infix-prefix', number: 0, title: 'Infix to Prefix', difficulty: 'Medium', url: '#', companies: ['Amazon'], tags: ['Stack', 'String'], acceptance: 45, practicalUse: 'Expression conversion' },
    { id: 'lc-postfix-infix', number: 0, title: 'Postfix to Infix', difficulty: 'Medium', url: '#', companies: [], tags: ['Stack', 'String'], acceptance: 55, practicalUse: 'Expression conversion' },
    { id: 'lc-prefix-infix', number: 0, title: 'Prefix to Infix', difficulty: 'Medium', url: '#', companies: [], tags: ['Stack', 'String'], acceptance: 55, practicalUse: 'Expression conversion' },
    { id: 'lc-postfix-prefix', number: 0, title: 'Postfix to Prefix', difficulty: 'Medium', url: '#', companies: [], tags: ['Stack', 'String'], acceptance: 50, practicalUse: 'Expression conversion' },
    { id: 'lc-prefix-postfix', number: 0, title: 'Prefix to Postfix', difficulty: 'Medium', url: '#', companies: [], tags: ['Stack', 'String'], acceptance: 50, practicalUse: 'Expression conversion' },
  ],
  
  // Monotonic Stack
  'sq-monotonic': [
    { id: 'lc-496', number: 496, title: 'Next Greater Element I', difficulty: 'Easy', url: 'https://leetcode.com/problems/next-greater-element-i/', companies: ['Amazon', 'Facebook'], tags: ['Array', 'Stack', 'Hash Table'], acceptance: 71.5, practicalUse: 'NGE finding' },
    { id: 'lc-503', number: 503, title: 'Next Greater Element II (Circular)', difficulty: 'Medium', url: 'https://leetcode.com/problems/next-greater-element-ii/', companies: ['Amazon', 'Google'], tags: ['Array', 'Stack'], acceptance: 63.5, practicalUse: 'Circular NGE' },
    { id: 'lc-nse', number: 0, title: 'Next Smaller Element', difficulty: 'Medium', url: '#', companies: ['Amazon'], tags: ['Stack'], acceptance: 65, practicalUse: 'NSE finding' },
    { id: 'lc-count-nge', number: 0, title: 'Count of NGEs to the Right', difficulty: 'Hard', url: 'https://practice.geeksforgeeks.org/problems/number-of-nges-to-the-right/1', companies: ['Amazon'], tags: ['Stack'], acceptance: 40, practicalUse: 'NGE counting' },
    { id: 'lc-42-trap', number: 42, title: 'Trapping Rain Water', difficulty: 'Hard', url: 'https://leetcode.com/problems/trapping-rain-water/', companies: ['Amazon', 'Google', 'Facebook', 'Goldman Sachs'], tags: ['Array', 'Two Pointers', 'Stack'], acceptance: 59.2, practicalUse: 'Water trapping' },
    { id: 'lc-sum-subarray-min', number: 907, title: 'Sum of Subarray Minimums', difficulty: 'Medium', url: 'https://leetcode.com/problems/sum-of-subarray-minimums/', companies: ['Amazon', 'Google'], tags: ['Array', 'Stack', 'DP'], acceptance: 34.5, practicalUse: 'Subarray contribution' },
    { id: 'lc-asteroid', number: 735, title: 'Asteroid Collision', difficulty: 'Medium', url: 'https://leetcode.com/problems/asteroid-collision/', companies: ['Amazon', 'Google'], tags: ['Array', 'Stack'], acceptance: 44.5, practicalUse: 'Collision simulation' },
    { id: 'lc-sum-subarray-ranges', number: 2104, title: 'Sum of Subarray Ranges', difficulty: 'Medium', url: 'https://leetcode.com/problems/sum-of-subarray-ranges/', companies: ['Amazon'], tags: ['Array', 'Stack'], acceptance: 60.5, practicalUse: 'Range calculation' },
    { id: 'lc-402', number: 402, title: 'Remove K Digits', difficulty: 'Medium', url: 'https://leetcode.com/problems/remove-k-digits/', companies: ['Amazon', 'Google', 'Microsoft'], tags: ['String', 'Stack', 'Greedy'], acceptance: 30.5, practicalUse: 'Digit removal' },
    { id: 'lc-84', number: 84, title: 'Largest Rectangle in Histogram', difficulty: 'Hard', url: 'https://leetcode.com/problems/largest-rectangle-in-histogram/', companies: ['Amazon', 'Google', 'Facebook', 'Microsoft'], tags: ['Array', 'Stack'], acceptance: 43.0, practicalUse: 'Maximum area' },
    { id: 'lc-85', number: 85, title: 'Maximal Rectangle', difficulty: 'Hard', url: 'https://leetcode.com/problems/maximal-rectangle/', companies: ['Amazon', 'Google', 'Facebook'], tags: ['Array', 'Stack', 'DP', 'Matrix'], acceptance: 45.5, practicalUse: 'Matrix maximum area' },
  ],
  
  // Implementation Problems
  'sq-implementation': [
    { id: 'lc-sliding-max', number: 239, title: 'Sliding Window Maximum', difficulty: 'Hard', url: 'https://leetcode.com/problems/sliding-window-maximum/', companies: ['Amazon', 'Google', 'Citadel', 'Facebook'], tags: ['Array', 'Queue', 'Sliding Window', 'Heap'], acceptance: 46.4, practicalUse: 'Window maximum' },
    { id: 'lc-online-stock', number: 901, title: 'Online Stock Span', difficulty: 'Medium', url: 'https://leetcode.com/problems/online-stock-span/', companies: ['Amazon'], tags: ['Stack', 'Design'], acceptance: 64.0, practicalUse: 'Stock span' },
    { id: 'lc-celebrity', number: 0, title: 'The Celebrity Problem', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/the-celebrity-problem/1', companies: ['Amazon', 'Microsoft', 'Google'], tags: ['Stack', 'Graph'], acceptance: 50, practicalUse: 'Finding celebrity' },
    { id: 'lc-lru', number: 146, title: 'LRU Cache', difficulty: 'Medium', url: 'https://leetcode.com/problems/lru-cache/', companies: ['Amazon', 'Facebook', 'Microsoft', 'Google', 'Bloomberg', 'Apple'], tags: ['Hash Table', 'Linked List', 'Design'], acceptance: 40.5, practicalUse: 'Cache design' },
    { id: 'lc-lfu', number: 460, title: 'LFU Cache', difficulty: 'Hard', url: 'https://leetcode.com/problems/lfu-cache/', companies: ['Amazon', 'Google', 'Microsoft'], tags: ['Hash Table', 'Linked List', 'Design'], acceptance: 42.5, practicalUse: 'Cache design' },
  ],
};

// ============================================
// SECTION 10: SLIDING WINDOW & TWO POINTER
// ============================================

export const SLIDING_WINDOW_PROBLEMS: Record<string, LeetCodeProblem[]> = {
  'sw-medium': [
    { id: 'lc-3', number: 3, title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/', companies: ['Amazon', 'Facebook', 'Bloomberg', 'Google', 'Microsoft'], tags: ['Hash Table', 'String', 'Sliding Window'], acceptance: 34.5, practicalUse: 'Classic sliding window' },
    { id: 'lc-1004', number: 1004, title: 'Max Consecutive Ones III', difficulty: 'Medium', url: 'https://leetcode.com/problems/max-consecutive-ones-iii/', companies: ['Facebook', 'Google'], tags: ['Array', 'Sliding Window'], acceptance: 63.5, practicalUse: 'Binary array window' },
    { id: 'lc-fruit-baskets', number: 904, title: 'Fruit Into Baskets', difficulty: 'Medium', url: 'https://leetcode.com/problems/fruit-into-baskets/', companies: ['Amazon', 'Google'], tags: ['Array', 'Hash Table', 'Sliding Window'], acceptance: 43.5, practicalUse: 'K distinct elements' },
    { id: 'lc-longest-repeating', number: 424, title: 'Longest Repeating Character Replacement', difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-repeating-character-replacement/', companies: ['Google', 'Amazon'], tags: ['String', 'Sliding Window'], acceptance: 52.5, practicalUse: 'Character replacement' },
    { id: 'lc-binary-subarr', number: 930, title: 'Binary Subarrays With Sum', difficulty: 'Medium', url: 'https://leetcode.com/problems/binary-subarrays-with-sum/', companies: ['Google'], tags: ['Array', 'Hash Table', 'Sliding Window'], acceptance: 52.5, practicalUse: 'Count subarrays' },
    { id: 'lc-nice-subarr', number: 1248, title: 'Count Number of Nice Subarrays', difficulty: 'Medium', url: 'https://leetcode.com/problems/count-number-of-nice-subarrays/', companies: ['Amazon'], tags: ['Array', 'Hash Table', 'Sliding Window'], acceptance: 60.5, practicalUse: 'Odd number count' },
    { id: 'lc-num-substrings', number: 1358, title: 'Number of Substrings Containing All Three Characters', difficulty: 'Medium', url: 'https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/', companies: ['Amazon'], tags: ['String', 'Sliding Window'], acceptance: 64.5, practicalUse: 'Character containment' },
    { id: 'lc-max-points', number: 1423, title: 'Maximum Points You Can Obtain from Cards', difficulty: 'Medium', url: 'https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/', companies: ['Google', 'Amazon'], tags: ['Array', 'Sliding Window'], acceptance: 52.5, practicalUse: 'Card picking' },
  ],
  'sw-hard': [
    { id: 'lc-76', number: 76, title: 'Minimum Window Substring', difficulty: 'Hard', url: 'https://leetcode.com/problems/minimum-window-substring/', companies: ['Facebook', 'Amazon', 'Google', 'LinkedIn'], tags: ['Hash Table', 'String', 'Sliding Window'], acceptance: 41.5, practicalUse: 'Minimum covering window' },
    { id: 'lc-subarr-k-diff', number: 992, title: 'Subarrays with K Different Integers', difficulty: 'Hard', url: 'https://leetcode.com/problems/subarrays-with-k-different-integers/', companies: ['Amazon', 'Google'], tags: ['Array', 'Hash Table', 'Sliding Window', 'Counting'], acceptance: 54.5, practicalUse: 'Exactly K distinct' },
  ],
};

// ============================================
// SECTION 11: HEAPS
// ============================================

export const HEAP_PROBLEMS: Record<string, LeetCodeProblem[]> = {
  'heap-learn': [
    { id: 'lc-heap-impl', number: 0, title: 'Implement Min/Max Heap', difficulty: 'Medium', url: '#', companies: ['Amazon', 'Microsoft'], tags: ['Heap', 'Design'], acceptance: 70, practicalUse: 'Heap basics' },
    { id: 'lc-heap-check', number: 0, title: 'Check if Array is Min Heap', difficulty: 'Easy', url: '#', companies: [], tags: ['Heap'], acceptance: 80, practicalUse: 'Heap validation' },
    { id: 'lc-heapify', number: 0, title: 'Convert Array to Min Heap', difficulty: 'Medium', url: '#', companies: ['Amazon'], tags: ['Heap'], acceptance: 65, practicalUse: 'Heapify' },
    { id: 'lc-703', number: 703, title: 'Kth Largest Element in a Stream', difficulty: 'Easy', url: 'https://leetcode.com/problems/kth-largest-element-in-a-stream/', companies: ['Amazon', 'Facebook'], tags: ['Tree', 'Design', 'Heap'], acceptance: 55.5, practicalUse: 'Streaming Kth' },
  ],
  'heap-medium': [
    { id: 'lc-215', number: 215, title: 'Kth Largest Element in an Array', difficulty: 'Medium', url: 'https://leetcode.com/problems/kth-largest-element-in-an-array/', companies: ['Facebook', 'Amazon', 'Google', 'Microsoft', 'Apple'], tags: ['Array', 'Heap', 'Quickselect'], acceptance: 66.5, practicalUse: 'Kth element' },
    { id: 'lc-347', number: 347, title: 'Top K Frequent Elements', difficulty: 'Medium', url: 'https://leetcode.com/problems/top-k-frequent-elements/', companies: ['Amazon', 'Facebook', 'Google', 'Microsoft'], tags: ['Array', 'Hash Table', 'Heap'], acceptance: 64.5, practicalUse: 'Frequency top K' },
    { id: 'lc-973', number: 973, title: 'K Closest Points to Origin', difficulty: 'Medium', url: 'https://leetcode.com/problems/k-closest-points-to-origin/', companies: ['Facebook', 'Amazon', 'Google'], tags: ['Array', 'Math', 'Heap', 'Quickselect'], acceptance: 66.0, practicalUse: 'Distance top K' },
    { id: 'lc-sort-k-sorted', number: 0, title: 'Sort a K Sorted Array', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/nearly-sorted-1587115620/1', companies: ['Amazon', 'Google'], tags: ['Heap', 'Array'], acceptance: 60, practicalUse: 'K sorted merge' },
    { id: 'lc-23', number: 23, title: 'Merge K Sorted Lists', difficulty: 'Hard', url: 'https://leetcode.com/problems/merge-k-sorted-lists/', companies: ['Amazon', 'Facebook', 'Google', 'Microsoft'], tags: ['Linked List', 'Heap', 'Merge Sort'], acceptance: 51.0, practicalUse: 'K-way merge' },
    { id: 'lc-replace-k-largest', number: 0, title: 'Replace Each Element with K-th Largest', difficulty: 'Medium', url: '#', companies: [], tags: ['Heap', 'Array'], acceptance: 55, practicalUse: 'K-th replacement' },
  ],
  'heap-hard': [
    { id: 'lc-295', number: 295, title: 'Find Median from Data Stream', difficulty: 'Hard', url: 'https://leetcode.com/problems/find-median-from-data-stream/', companies: ['Amazon', 'Facebook', 'Google', 'Microsoft', 'Apple'], tags: ['Two Pointers', 'Heap', 'Design'], acceptance: 51.5, practicalUse: 'Running median' },
    { id: 'lc-merge-m-sorted', number: 0, title: 'Merge M Sorted Arrays', difficulty: 'Hard', url: '#', companies: ['Google'], tags: ['Heap', 'Array'], acceptance: 50, practicalUse: 'Multi-way merge' },
    { id: 'lc-621', number: 621, title: 'Task Scheduler', difficulty: 'Medium', url: 'https://leetcode.com/problems/task-scheduler/', companies: ['Facebook', 'Amazon', 'Microsoft'], tags: ['Array', 'Greedy', 'Heap'], acceptance: 57.5, practicalUse: 'Task scheduling' },
    { id: 'lc-hands-straight', number: 846, title: 'Hand of Straights', difficulty: 'Medium', url: 'https://leetcode.com/problems/hand-of-straights/', companies: ['Google'], tags: ['Array', 'Hash Table', 'Greedy'], acceptance: 56.5, practicalUse: 'Card grouping' },
    { id: 'lc-design-twitter', number: 355, title: 'Design Twitter', difficulty: 'Medium', url: 'https://leetcode.com/problems/design-twitter/', companies: ['Amazon', 'Twitter'], tags: ['Hash Table', 'Linked List', 'Design', 'Heap'], acceptance: 37.5, practicalUse: 'Feed design' },
    { id: 'lc-connect-ropes', number: 0, title: 'Connect N Ropes with Minimum Cost', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/minimum-cost-of-ropes-1587115620/1', companies: ['Amazon', 'Google'], tags: ['Heap', 'Greedy'], acceptance: 55, practicalUse: 'Huffman-like' },
    { id: 'lc-max-k-sum-pairs', number: 1913, title: 'Maximum Product Difference Between Two Pairs', difficulty: 'Easy', url: 'https://leetcode.com/problems/maximum-product-difference-between-two-pairs/', companies: [], tags: ['Array', 'Sorting'], acceptance: 81.5, practicalUse: 'Product optimization' },
  ],
};

// ============================================
// SECTION 12: GREEDY ALGORITHMS
// ============================================

export const GREEDY_PROBLEMS: Record<string, LeetCodeProblem[]> = {
  'greedy-easy': [
    { id: 'lc-assign-cookies', number: 455, title: 'Assign Cookies', difficulty: 'Easy', url: 'https://leetcode.com/problems/assign-cookies/', companies: ['Amazon'], tags: ['Array', 'Greedy', 'Sorting'], acceptance: 50.5, practicalUse: 'Cookie distribution' },
    { id: 'lc-fractional-knapsack', number: 0, title: 'Fractional Knapsack', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/fractional-knapsack-1587115620/1', companies: ['Amazon', 'Google'], tags: ['Greedy'], acceptance: 55, practicalUse: 'Greedy selection' },
    { id: 'lc-860', number: 860, title: 'Lemonade Change', difficulty: 'Easy', url: 'https://leetcode.com/problems/lemonade-change/', companies: ['Amazon'], tags: ['Array', 'Greedy'], acceptance: 52.5, practicalUse: 'Change making' },
    { id: 'lc-valid-paren', number: 678, title: 'Valid Parenthesis String', difficulty: 'Medium', url: 'https://leetcode.com/problems/valid-parenthesis-string/', companies: ['Amazon', 'Facebook'], tags: ['String', 'Greedy', 'DP'], acceptance: 34.5, practicalUse: 'Parenthesis validation' },
  ],
  'greedy-medium': [
    { id: 'lc-n-meetings', number: 0, title: 'N Meetings in One Room', difficulty: 'Easy', url: 'https://practice.geeksforgeeks.org/problems/n-meetings-in-one-room-1587115620/1', companies: ['Amazon', 'Microsoft'], tags: ['Greedy'], acceptance: 60, practicalUse: 'Activity selection' },
    { id: 'lc-55', number: 55, title: 'Jump Game', difficulty: 'Medium', url: 'https://leetcode.com/problems/jump-game/', companies: ['Amazon', 'Google', 'Microsoft'], tags: ['Array', 'Greedy', 'DP'], acceptance: 38.5, practicalUse: 'Reachability' },
    { id: 'lc-45', number: 45, title: 'Jump Game II', difficulty: 'Medium', url: 'https://leetcode.com/problems/jump-game-ii/', companies: ['Amazon', 'Google', 'Microsoft', 'Facebook'], tags: ['Array', 'Greedy', 'DP'], acceptance: 40.5, practicalUse: 'Minimum jumps' },
    { id: 'lc-min-platforms', number: 0, title: 'Minimum Platforms', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/minimum-platforms-1587115620/1', companies: ['Amazon', 'Google', 'Microsoft'], tags: ['Greedy', 'Sorting'], acceptance: 50, practicalUse: 'Platform scheduling' },
    { id: 'lc-job-sequencing', number: 0, title: 'Job Sequencing Problem', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/job-sequencing-problem-1587115620/1', companies: ['Amazon', 'Microsoft'], tags: ['Greedy', 'Sorting'], acceptance: 45, practicalUse: 'Job scheduling' },
    { id: 'lc-candy', number: 135, title: 'Candy', difficulty: 'Hard', url: 'https://leetcode.com/problems/candy/', companies: ['Amazon', 'Google'], tags: ['Array', 'Greedy'], acceptance: 42.5, practicalUse: 'Candy distribution' },
    { id: 'lc-insert-interval', number: 57, title: 'Insert Interval', difficulty: 'Medium', url: 'https://leetcode.com/problems/insert-interval/', companies: ['Google', 'Facebook', 'LinkedIn'], tags: ['Array'], acceptance: 39.5, practicalUse: 'Interval insertion' },
    { id: 'lc-merge-intervals', number: 56, title: 'Merge Intervals', difficulty: 'Medium', url: 'https://leetcode.com/problems/merge-intervals/', companies: ['Amazon', 'Facebook', 'Google', 'Microsoft', 'Bloomberg'], tags: ['Array', 'Sorting'], acceptance: 46.5, practicalUse: 'Interval merging' },
    { id: 'lc-non-overlapping', number: 435, title: 'Non-overlapping Intervals', difficulty: 'Medium', url: 'https://leetcode.com/problems/non-overlapping-intervals/', companies: ['Amazon', 'Google'], tags: ['Array', 'Greedy', 'Sorting', 'DP'], acceptance: 51.5, practicalUse: 'Interval removal' },
  ],
};

// ============================================
// SECTION 13: BINARY TREES
// ============================================

export const BINARY_TREE_PROBLEMS: Record<string, LeetCodeProblem[]> = {
  'bt-traversal': [
    { id: 'lc-144', number: 144, title: 'Binary Tree Preorder Traversal', difficulty: 'Easy', url: 'https://leetcode.com/problems/binary-tree-preorder-traversal/', companies: ['Amazon', 'Microsoft'], tags: ['Tree', 'DFS', 'Stack'], acceptance: 66.5, practicalUse: 'Root-Left-Right' },
    { id: 'lc-94', number: 94, title: 'Binary Tree Inorder Traversal', difficulty: 'Easy', url: 'https://leetcode.com/problems/binary-tree-inorder-traversal/', companies: ['Amazon', 'Microsoft', 'Facebook'], tags: ['Tree', 'DFS', 'Stack'], acceptance: 74.0, practicalUse: 'Left-Root-Right' },
    { id: 'lc-145', number: 145, title: 'Binary Tree Postorder Traversal', difficulty: 'Easy', url: 'https://leetcode.com/problems/binary-tree-postorder-traversal/', companies: ['Amazon'], tags: ['Tree', 'DFS', 'Stack'], acceptance: 68.5, practicalUse: 'Left-Right-Root' },
    { id: 'lc-102', number: 102, title: 'Binary Tree Level Order Traversal', difficulty: 'Medium', url: 'https://leetcode.com/problems/binary-tree-level-order-traversal/', companies: ['Amazon', 'Facebook', 'Microsoft', 'Bloomberg'], tags: ['Tree', 'BFS'], acceptance: 64.5, practicalUse: 'Level-wise BFS' },
    { id: 'lc-103', number: 103, title: 'Binary Tree Zigzag Level Order Traversal', difficulty: 'Medium', url: 'https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/', companies: ['Amazon', 'Facebook', 'Microsoft'], tags: ['Tree', 'BFS'], acceptance: 56.5, practicalUse: 'Zigzag BFS' },
    { id: 'lc-morris', number: 0, title: 'Morris Traversal (Preorder & Inorder)', difficulty: 'Hard', url: '#', companies: ['Amazon', 'Google'], tags: ['Tree'], acceptance: 40, practicalUse: 'O(1) space traversal' },
  ],
  'bt-medium': [
    { id: 'lc-104', number: 104, title: 'Maximum Depth of Binary Tree', difficulty: 'Easy', url: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/', companies: ['Amazon', 'LinkedIn', 'Microsoft'], tags: ['Tree', 'DFS', 'BFS'], acceptance: 74.5, practicalUse: 'Tree height' },
    { id: 'lc-110', number: 110, title: 'Balanced Binary Tree', difficulty: 'Easy', url: 'https://leetcode.com/problems/balanced-binary-tree/', companies: ['Amazon', 'Bloomberg'], tags: ['Tree', 'DFS'], acceptance: 49.5, practicalUse: 'Balance check' },
    { id: 'lc-543', number: 543, title: 'Diameter of Binary Tree', difficulty: 'Easy', url: 'https://leetcode.com/problems/diameter-of-binary-tree/', companies: ['Facebook', 'Amazon', 'Google'], tags: ['Tree', 'DFS'], acceptance: 57.0, practicalUse: 'Longest path' },
    { id: 'lc-124', number: 124, title: 'Binary Tree Maximum Path Sum', difficulty: 'Hard', url: 'https://leetcode.com/problems/binary-tree-maximum-path-sum/', companies: ['Facebook', 'Amazon', 'Google', 'Microsoft'], tags: ['Tree', 'DFS', 'DP'], acceptance: 39.5, practicalUse: 'Maximum path sum' },
    { id: 'lc-100', number: 100, title: 'Same Tree', difficulty: 'Easy', url: 'https://leetcode.com/problems/same-tree/', companies: ['Amazon', 'Microsoft'], tags: ['Tree', 'DFS', 'BFS'], acceptance: 58.5, practicalUse: 'Tree comparison' },
    { id: 'lc-226', number: 226, title: 'Invert Binary Tree', difficulty: 'Easy', url: 'https://leetcode.com/problems/invert-binary-tree/', companies: ['Google', 'Amazon'], tags: ['Tree', 'DFS', 'BFS'], acceptance: 74.5, practicalUse: 'Mirror tree' },
    { id: 'lc-101', number: 101, title: 'Symmetric Tree', difficulty: 'Easy', url: 'https://leetcode.com/problems/symmetric-tree/', companies: ['Amazon', 'Microsoft', 'LinkedIn'], tags: ['Tree', 'DFS', 'BFS'], acceptance: 54.5, practicalUse: 'Mirror check' },
    { id: 'lc-199', number: 199, title: 'Binary Tree Right Side View', difficulty: 'Medium', url: 'https://leetcode.com/problems/binary-tree-right-side-view/', companies: ['Facebook', 'Amazon', 'ByteDance'], tags: ['Tree', 'DFS', 'BFS'], acceptance: 62.5, practicalUse: 'Right view' },
    { id: 'lc-236', number: 236, title: 'Lowest Common Ancestor of a Binary Tree', difficulty: 'Medium', url: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/', companies: ['Facebook', 'Amazon', 'Microsoft', 'Google', 'LinkedIn'], tags: ['Tree', 'DFS'], acceptance: 60.5, practicalUse: 'LCA finding' },
    { id: 'lc-987', number: 987, title: 'Vertical Order Traversal', difficulty: 'Hard', url: 'https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/', companies: ['Facebook', 'Amazon'], tags: ['Tree', 'DFS', 'BFS', 'Hash Table'], acceptance: 44.5, practicalUse: 'Vertical traversal' },
    { id: 'lc-top-view', number: 0, title: 'Top View of Binary Tree', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/top-view-of-binary-tree/1', companies: ['Amazon', 'Flipkart'], tags: ['Tree', 'BFS'], acceptance: 45, practicalUse: 'Top view' },
    { id: 'lc-bottom-view', number: 0, title: 'Bottom View of Binary Tree', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/bottom-view-of-binary-tree/1', companies: ['Amazon', 'Microsoft'], tags: ['Tree', 'BFS'], acceptance: 45, practicalUse: 'Bottom view' },
    { id: 'lc-left-view', number: 0, title: 'Left View of Binary Tree', difficulty: 'Easy', url: 'https://practice.geeksforgeeks.org/problems/left-view-of-binary-tree/1', companies: ['Amazon', 'Flipkart'], tags: ['Tree', 'BFS'], acceptance: 50, practicalUse: 'Left view' },
  ],
  'bt-hard': [
    { id: 'lc-root-to-node', number: 0, title: 'Print Root to Node Path', difficulty: 'Medium', url: '#', companies: ['Amazon'], tags: ['Tree', 'DFS'], acceptance: 55, practicalUse: 'Path finding' },
    { id: 'lc-662', number: 662, title: 'Maximum Width of Binary Tree', difficulty: 'Medium', url: 'https://leetcode.com/problems/maximum-width-of-binary-tree/', companies: ['Amazon', 'Google'], tags: ['Tree', 'DFS', 'BFS'], acceptance: 40.5, practicalUse: 'Level width' },
    { id: 'lc-children-sum', number: 0, title: 'Children Sum Property', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/children-sum-parent/1', companies: ['Amazon'], tags: ['Tree'], acceptance: 60, practicalUse: 'Sum property' },
    { id: 'lc-all-nodes-k', number: 863, title: 'All Nodes Distance K', difficulty: 'Medium', url: 'https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/', companies: ['Amazon', 'Facebook'], tags: ['Tree', 'DFS', 'BFS'], acceptance: 62.5, practicalUse: 'K distance nodes' },
    { id: 'lc-burn-tree', number: 0, title: 'Minimum Time to Burn Binary Tree', difficulty: 'Hard', url: 'https://practice.geeksforgeeks.org/problems/burning-tree/1', companies: ['Amazon', 'Microsoft'], tags: ['Tree', 'BFS'], acceptance: 40, practicalUse: 'Tree burning' },
    { id: 'lc-297', number: 297, title: 'Serialize and Deserialize Binary Tree', difficulty: 'Hard', url: 'https://leetcode.com/problems/serialize-and-deserialize-binary-tree/', companies: ['Amazon', 'Facebook', 'Google', 'Microsoft', 'LinkedIn'], tags: ['Tree', 'DFS', 'BFS', 'Design'], acceptance: 56.0, practicalUse: 'Tree serialization' },
    { id: 'lc-105', number: 105, title: 'Construct BT from Preorder and Inorder', difficulty: 'Medium', url: 'https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/', companies: ['Amazon', 'Microsoft', 'Google', 'Facebook'], tags: ['Tree', 'Array', 'Hash Table', 'Divide and Conquer'], acceptance: 62.5, practicalUse: 'Tree construction' },
    { id: 'lc-106', number: 106, title: 'Construct BT from Inorder and Postorder', difficulty: 'Medium', url: 'https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/', companies: ['Amazon', 'Microsoft'], tags: ['Tree', 'Array', 'Hash Table'], acceptance: 60.0, practicalUse: 'Tree construction' },
    { id: 'lc-114', number: 114, title: 'Flatten Binary Tree to Linked List', difficulty: 'Medium', url: 'https://leetcode.com/problems/flatten-binary-tree-to-linked-list/', companies: ['Amazon', 'Microsoft', 'Facebook'], tags: ['Tree', 'DFS', 'Linked List'], acceptance: 62.5, practicalUse: 'Tree flattening' },
    { id: 'lc-count-complete', number: 222, title: 'Count Complete Tree Nodes', difficulty: 'Medium', url: 'https://leetcode.com/problems/count-complete-tree-nodes/', companies: ['Google', 'Microsoft'], tags: ['Tree', 'Binary Search', 'DFS'], acceptance: 60.5, practicalUse: 'Node counting' },
  ],
};

// ============================================
// SECTION 14: BINARY SEARCH TREES
// ============================================

export const BST_PROBLEMS: Record<string, LeetCodeProblem[]> = {
  'bst-concept': [
    { id: 'lc-700', number: 700, title: 'Search in a BST', difficulty: 'Easy', url: 'https://leetcode.com/problems/search-in-a-binary-search-tree/', companies: ['Amazon', 'Microsoft'], tags: ['Tree', 'BST', 'Binary Search'], acceptance: 78.0, practicalUse: 'BST search' },
    { id: 'lc-ceil-bst', number: 0, title: 'Ceil in a BST', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/implementing-ceil-in-bst/1', companies: ['Amazon'], tags: ['BST'], acceptance: 55, practicalUse: 'Ceiling value' },
    { id: 'lc-floor-bst', number: 0, title: 'Floor in a BST', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/floor-in-bst/1', companies: ['Amazon'], tags: ['BST'], acceptance: 55, practicalUse: 'Floor value' },
    { id: 'lc-701', number: 701, title: 'Insert into a BST', difficulty: 'Medium', url: 'https://leetcode.com/problems/insert-into-a-binary-search-tree/', companies: ['Amazon', 'Microsoft'], tags: ['Tree', 'BST'], acceptance: 74.5, practicalUse: 'BST insertion' },
    { id: 'lc-450', number: 450, title: 'Delete Node in a BST', difficulty: 'Medium', url: 'https://leetcode.com/problems/delete-node-in-a-bst/', companies: ['Amazon', 'Microsoft'], tags: ['Tree', 'BST'], acceptance: 50.5, practicalUse: 'BST deletion' },
    { id: 'lc-230', number: 230, title: 'Kth Smallest Element in a BST', difficulty: 'Medium', url: 'https://leetcode.com/problems/kth-smallest-element-in-a-bst/', companies: ['Amazon', 'Facebook', 'Google'], tags: ['Tree', 'DFS', 'BST'], acceptance: 71.0, practicalUse: 'Kth element' },
    { id: 'lc-98', number: 98, title: 'Validate Binary Search Tree', difficulty: 'Medium', url: 'https://leetcode.com/problems/validate-binary-search-tree/', companies: ['Amazon', 'Facebook', 'Microsoft', 'Bloomberg'], tags: ['Tree', 'DFS', 'BST'], acceptance: 32.5, practicalUse: 'BST validation' },
    { id: 'lc-235', number: 235, title: 'LCA of Binary Search Tree', difficulty: 'Medium', url: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/', companies: ['Amazon', 'Facebook', 'Microsoft'], tags: ['Tree', 'DFS', 'BST'], acceptance: 62.5, practicalUse: 'LCA in BST' },
  ],
  'bst-practice': [
    { id: 'lc-108', number: 108, title: 'Convert Sorted Array to BST', difficulty: 'Easy', url: 'https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/', companies: ['Amazon', 'Microsoft'], tags: ['Array', 'Tree', 'BST', 'Divide and Conquer'], acceptance: 70.0, practicalUse: 'BST from array' },
    { id: 'lc-1008', number: 1008, title: 'Construct BST from Preorder', difficulty: 'Medium', url: 'https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/', companies: ['Amazon', 'Google'], tags: ['Array', 'Tree', 'BST', 'Stack'], acceptance: 81.5, practicalUse: 'BST construction' },
    { id: 'lc-inorder-successor', number: 0, title: 'Inorder Successor in BST', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/inorder-successor-in-bst/1', companies: ['Amazon', 'Microsoft'], tags: ['BST'], acceptance: 50, practicalUse: 'Successor finding' },
    { id: 'lc-653', number: 653, title: 'Two Sum IV - Input is a BST', difficulty: 'Easy', url: 'https://leetcode.com/problems/two-sum-iv-input-is-a-bst/', companies: ['Amazon', 'Facebook'], tags: ['Tree', 'DFS', 'BST', 'Hash Table'], acceptance: 60.5, practicalUse: 'Two sum in BST' },
    { id: 'lc-99', number: 99, title: 'Recover Binary Search Tree', difficulty: 'Medium', url: 'https://leetcode.com/problems/recover-binary-search-tree/', companies: ['Amazon', 'Microsoft'], tags: ['Tree', 'DFS', 'BST'], acceptance: 51.0, practicalUse: 'BST recovery' },
    { id: 'lc-largest-bst', number: 0, title: 'Largest BST in Binary Tree', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/largest-bst/1', companies: ['Amazon', 'Microsoft'], tags: ['Tree', 'BST'], acceptance: 40, practicalUse: 'Largest BST' },
  ],
};

// ============================================
// SECTION 15: GRAPHS
// ============================================

export const GRAPH_PROBLEMS: Record<string, LeetCodeProblem[]> = {
  'graph-learn': [
    { id: 'lc-graph-rep', number: 0, title: 'Graph Representation (Adjacency List/Matrix)', difficulty: 'Easy', url: '#', companies: [], tags: ['Graph'], acceptance: 100, practicalUse: 'Graph basics' },
    { id: 'lc-graph-bfs', number: 0, title: 'BFS of Graph', difficulty: 'Easy', url: 'https://practice.geeksforgeeks.org/problems/bfs-traversal-of-graph/1', companies: ['Amazon', 'Microsoft'], tags: ['Graph', 'BFS'], acceptance: 70, practicalUse: 'BFS traversal' },
    { id: 'lc-graph-dfs', number: 0, title: 'DFS of Graph', difficulty: 'Easy', url: 'https://practice.geeksforgeeks.org/problems/depth-first-traversal-for-a-graph/1', companies: ['Amazon', 'Microsoft'], tags: ['Graph', 'DFS'], acceptance: 70, practicalUse: 'DFS traversal' },
  ],
  'graph-bfs-dfs': [
    { id: 'lc-200', number: 200, title: 'Number of Islands', difficulty: 'Medium', url: 'https://leetcode.com/problems/number-of-islands/', companies: ['Amazon', 'Facebook', 'Google', 'Microsoft', 'Bloomberg'], tags: ['Array', 'DFS', 'BFS', 'Union Find', 'Matrix'], acceptance: 57.5, practicalUse: 'Connected components' },
    { id: 'lc-733', number: 733, title: 'Flood Fill', difficulty: 'Easy', url: 'https://leetcode.com/problems/flood-fill/', companies: ['Amazon', 'Google'], tags: ['Array', 'DFS', 'BFS', 'Matrix'], acceptance: 61.0, practicalUse: 'Fill algorithm' },
    { id: 'lc-994', number: 994, title: 'Rotting Oranges', difficulty: 'Medium', url: 'https://leetcode.com/problems/rotting-oranges/', companies: ['Amazon', 'Microsoft', 'Google'], tags: ['Array', 'BFS', 'Matrix'], acceptance: 53.5, practicalUse: 'Multi-source BFS' },
    { id: 'lc-detect-cycle-undirected', number: 0, title: 'Detect Cycle in Undirected Graph', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/detect-cycle-in-an-undirected-graph/1', companies: ['Amazon', 'Microsoft', 'Google'], tags: ['Graph', 'DFS', 'BFS'], acceptance: 50, practicalUse: 'Cycle detection' },
    { id: 'lc-detect-cycle-directed', number: 0, title: 'Detect Cycle in Directed Graph', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/detect-cycle-in-a-directed-graph/1', companies: ['Amazon', 'Microsoft', 'Google'], tags: ['Graph', 'DFS'], acceptance: 45, practicalUse: 'Cycle detection' },
    { id: 'lc-542', number: 542, title: '01 Matrix', difficulty: 'Medium', url: 'https://leetcode.com/problems/01-matrix/', companies: ['Amazon', 'Google'], tags: ['Array', 'BFS', 'Matrix', 'DP'], acceptance: 45.5, practicalUse: 'Distance matrix' },
    { id: 'lc-130', number: 130, title: 'Surrounded Regions', difficulty: 'Medium', url: 'https://leetcode.com/problems/surrounded-regions/', companies: ['Amazon', 'Google', 'Microsoft'], tags: ['Array', 'DFS', 'BFS', 'Union Find', 'Matrix'], acceptance: 37.5, practicalUse: 'Border DFS' },
    { id: 'lc-1020', number: 1020, title: 'Number of Enclaves', difficulty: 'Medium', url: 'https://leetcode.com/problems/number-of-enclaves/', companies: ['Amazon'], tags: ['Array', 'DFS', 'BFS', 'Matrix'], acceptance: 66.5, practicalUse: 'Enclave counting' },
    { id: 'lc-word-ladder', number: 127, title: 'Word Ladder', difficulty: 'Hard', url: 'https://leetcode.com/problems/word-ladder/', companies: ['Amazon', 'Facebook', 'Google', 'Microsoft'], tags: ['Hash Table', 'String', 'BFS'], acceptance: 37.5, practicalUse: 'Word transformation' },
    { id: 'lc-word-ladder-2', number: 126, title: 'Word Ladder II', difficulty: 'Hard', url: 'https://leetcode.com/problems/word-ladder-ii/', companies: ['Amazon', 'Google'], tags: ['Hash Table', 'String', 'BFS', 'Backtracking'], acceptance: 27.5, practicalUse: 'All shortest paths' },
    { id: 'lc-bipartite', number: 785, title: 'Is Graph Bipartite?', difficulty: 'Medium', url: 'https://leetcode.com/problems/is-graph-bipartite/', companies: ['Amazon', 'Facebook'], tags: ['Graph', 'DFS', 'BFS'], acceptance: 53.5, practicalUse: 'Bipartite check' },
  ],
  'graph-topo': [
    { id: 'lc-207', number: 207, title: 'Course Schedule', difficulty: 'Medium', url: 'https://leetcode.com/problems/course-schedule/', companies: ['Amazon', 'Facebook', 'Google', 'Microsoft'], tags: ['Graph', 'DFS', 'BFS', 'Topological Sort'], acceptance: 46.0, practicalUse: 'Cycle detection' },
    { id: 'lc-210', number: 210, title: 'Course Schedule II', difficulty: 'Medium', url: 'https://leetcode.com/problems/course-schedule-ii/', companies: ['Amazon', 'Facebook', 'Microsoft', 'Google'], tags: ['Graph', 'DFS', 'BFS', 'Topological Sort'], acceptance: 48.5, practicalUse: 'Topo sort order' },
    { id: 'lc-alien-dict', number: 269, title: 'Alien Dictionary', difficulty: 'Hard', url: 'https://leetcode.com/problems/alien-dictionary/', companies: ['Facebook', 'Amazon', 'Google', 'Airbnb'], tags: ['Array', 'String', 'Graph', 'Topological Sort'], acceptance: 35.5, practicalUse: 'Order derivation' },
  ],
  'graph-shortest': [
    { id: 'lc-dijkstra', number: 0, title: "Dijkstra's Algorithm", difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/implementing-dijkstra-set-1-adjacency-matrix/1', companies: ['Amazon', 'Google', 'Microsoft'], tags: ['Graph', 'Heap'], acceptance: 50, practicalUse: 'Shortest path' },
    { id: 'lc-743', number: 743, title: 'Network Delay Time', difficulty: 'Medium', url: 'https://leetcode.com/problems/network-delay-time/', companies: ['Amazon', 'Google'], tags: ['Graph', 'Heap', 'Shortest Path'], acceptance: 52.5, practicalUse: 'Network delay' },
    { id: 'lc-shortest-path-binary', number: 1091, title: 'Shortest Path in Binary Matrix', difficulty: 'Medium', url: 'https://leetcode.com/problems/shortest-path-in-binary-matrix/', companies: ['Facebook', 'Amazon'], tags: ['Array', 'BFS', 'Matrix'], acceptance: 45.5, practicalUse: 'Grid shortest path' },
    { id: 'lc-path-min-effort', number: 1631, title: 'Path With Minimum Effort', difficulty: 'Medium', url: 'https://leetcode.com/problems/path-with-minimum-effort/', companies: ['Google', 'Amazon'], tags: ['Array', 'Binary Search', 'BFS', 'Union Find', 'Heap'], acceptance: 55.5, practicalUse: 'Effort minimization' },
    { id: 'lc-cheapest-flights', number: 787, title: 'Cheapest Flights Within K Stops', difficulty: 'Medium', url: 'https://leetcode.com/problems/cheapest-flights-within-k-stops/', companies: ['Amazon', 'Facebook', 'Google'], tags: ['Graph', 'Heap', 'BFS', 'DP'], acceptance: 37.5, practicalUse: 'K stops constraint' },
    { id: 'lc-bellman-ford', number: 0, title: 'Bellman-Ford Algorithm', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/distance-from-the-source-bellman-ford-algorithm/1', companies: ['Amazon', 'Google'], tags: ['Graph', 'DP'], acceptance: 45, practicalUse: 'Negative weights' },
    { id: 'lc-floyd-warshall', number: 0, title: 'Floyd-Warshall Algorithm', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/implementing-floyd-warshall2042/1', companies: ['Amazon'], tags: ['Graph', 'DP'], acceptance: 50, practicalUse: 'All pairs shortest' },
    { id: 'lc-city-threshold', number: 1334, title: 'Find the City With the Smallest Number of Neighbors', difficulty: 'Medium', url: 'https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/', companies: ['Google'], tags: ['Graph', 'DP', 'Shortest Path'], acceptance: 53.0, practicalUse: 'City neighbors' },
  ],
  'graph-mst': [
    { id: 'lc-prim', number: 0, title: "Prim's Algorithm (MST)", difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/minimum-spanning-tree/1', companies: ['Amazon', 'Microsoft'], tags: ['Graph', 'Heap'], acceptance: 50, practicalUse: 'MST construction' },
    { id: 'lc-union-find', number: 0, title: 'Disjoint Set Union (DSU)', difficulty: 'Medium', url: '#', companies: ['Google', 'Amazon'], tags: ['Graph', 'Union Find'], acceptance: 60, practicalUse: 'Set union' },
    { id: 'lc-kruskal', number: 0, title: "Kruskal's Algorithm (MST)", difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/minimum-spanning-tree/1', companies: ['Amazon', 'Google'], tags: ['Graph', 'Union Find'], acceptance: 50, practicalUse: 'MST with sorting' },
    { id: 'lc-accounts-merge', number: 721, title: 'Accounts Merge', difficulty: 'Medium', url: 'https://leetcode.com/problems/accounts-merge/', companies: ['Facebook', 'Amazon', 'Google'], tags: ['Array', 'String', 'DFS', 'Union Find'], acceptance: 56.5, practicalUse: 'Account grouping' },
    { id: 'lc-islands-stones', number: 947, title: 'Most Stones Removed', difficulty: 'Medium', url: 'https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/', companies: ['Amazon', 'Google'], tags: ['Graph', 'DFS', 'Union Find'], acceptance: 58.5, practicalUse: 'Stone removal' },
    { id: 'lc-swim-water', number: 778, title: 'Swim in Rising Water', difficulty: 'Hard', url: 'https://leetcode.com/problems/swim-in-rising-water/', companies: ['Google', 'Amazon'], tags: ['Array', 'Binary Search', 'Heap', 'Union Find', 'Matrix'], acceptance: 60.5, practicalUse: 'Rising water path' },
  ],
  'graph-other': [
    { id: 'lc-bridges', number: 0, title: 'Bridges in Graph (Critical Connections)', difficulty: 'Hard', url: 'https://leetcode.com/problems/critical-connections-in-a-network/', companies: ['Amazon', 'Google'], tags: ['Graph', 'DFS'], acceptance: 54.5, practicalUse: 'Bridge finding' },
    { id: 'lc-articulation', number: 0, title: 'Articulation Points', difficulty: 'Hard', url: 'https://practice.geeksforgeeks.org/problems/articulation-point-1/1', companies: ['Amazon', 'Google'], tags: ['Graph', 'DFS'], acceptance: 35, practicalUse: 'Cut vertices' },
    { id: 'lc-kosaraju', number: 0, title: 'Strongly Connected Components (Kosaraju)', difficulty: 'Hard', url: 'https://practice.geeksforgeeks.org/problems/strongly-connected-components-kosarajus-algo/1', companies: ['Amazon', 'Google'], tags: ['Graph', 'DFS'], acceptance: 40, practicalUse: 'SCC finding' },
  ],
};

// ============================================
// SECTION 16: DYNAMIC PROGRAMMING
// ============================================

export const DP_PROBLEMS: Record<string, LeetCodeProblem[]> = {
  'dp-intro': [
    { id: 'lc-509', number: 509, title: 'Fibonacci Number', difficulty: 'Easy', url: 'https://leetcode.com/problems/fibonacci-number/', companies: ['Amazon'], tags: ['Math', 'DP', 'Recursion'], acceptance: 69.5, practicalUse: 'DP basics' },
    { id: 'lc-70', number: 70, title: 'Climbing Stairs', difficulty: 'Easy', url: 'https://leetcode.com/problems/climbing-stairs/', companies: ['Amazon', 'Apple', 'Google', 'Microsoft'], tags: ['Math', 'DP'], acceptance: 52.5, practicalUse: 'Count ways' },
    { id: 'lc-frog-jump', number: 0, title: 'Frog Jump (Codestudio)', difficulty: 'Easy', url: 'https://www.codingninjas.com/codestudio/problems/frog-jump_3621012', companies: ['Amazon'], tags: ['DP'], acceptance: 65, practicalUse: 'Min cost jump' },
    { id: 'lc-frog-k-jumps', number: 0, title: 'Frog Jump with K Distances', difficulty: 'Medium', url: '#', companies: [], tags: ['DP'], acceptance: 55, practicalUse: 'K jumps' },
  ],
  'dp-1d': [
    { id: 'lc-746', number: 746, title: 'Min Cost Climbing Stairs', difficulty: 'Easy', url: 'https://leetcode.com/problems/min-cost-climbing-stairs/', companies: ['Amazon'], tags: ['Array', 'DP'], acceptance: 63.5, practicalUse: 'Minimum cost' },
    { id: 'lc-198', number: 198, title: 'House Robber', difficulty: 'Medium', url: 'https://leetcode.com/problems/house-robber/', companies: ['Amazon', 'Google', 'Microsoft', 'Cisco'], tags: ['Array', 'DP'], acceptance: 49.5, practicalUse: 'Non-adjacent max' },
    { id: 'lc-213', number: 213, title: 'House Robber II', difficulty: 'Medium', url: 'https://leetcode.com/problems/house-robber-ii/', companies: ['Amazon', 'Google'], tags: ['Array', 'DP'], acceptance: 41.0, practicalUse: 'Circular houses' },
  ],
  'dp-2d-grid': [
    { id: 'lc-62', number: 62, title: 'Unique Paths', difficulty: 'Medium', url: 'https://leetcode.com/problems/unique-paths/', companies: ['Amazon', 'Facebook', 'Google', 'Microsoft', 'Bloomberg'], tags: ['Math', 'DP'], acceptance: 63.5, practicalUse: 'Grid paths' },
    { id: 'lc-63', number: 63, title: 'Unique Paths II', difficulty: 'Medium', url: 'https://leetcode.com/problems/unique-paths-ii/', companies: ['Amazon', 'Google'], tags: ['Array', 'DP', 'Matrix'], acceptance: 40.0, practicalUse: 'Paths with obstacles' },
    { id: 'lc-64', number: 64, title: 'Minimum Path Sum', difficulty: 'Medium', url: 'https://leetcode.com/problems/minimum-path-sum/', companies: ['Amazon', 'Goldman Sachs', 'Google'], tags: ['Array', 'DP', 'Matrix'], acceptance: 62.5, practicalUse: 'Min sum path' },
    { id: 'lc-120', number: 120, title: 'Triangle', difficulty: 'Medium', url: 'https://leetcode.com/problems/triangle/', companies: ['Amazon', 'Apple'], tags: ['Array', 'DP'], acceptance: 55.0, practicalUse: 'Triangle path' },
    { id: 'lc-931', number: 931, title: 'Minimum Falling Path Sum', difficulty: 'Medium', url: 'https://leetcode.com/problems/minimum-falling-path-sum/', companies: ['Amazon', 'Google'], tags: ['Array', 'DP', 'Matrix'], acceptance: 68.5, practicalUse: 'Falling path' },
    { id: 'lc-cherry-pickup', number: 741, title: 'Cherry Pickup', difficulty: 'Hard', url: 'https://leetcode.com/problems/cherry-pickup/', companies: ['Google', 'Amazon'], tags: ['Array', 'DP', 'Matrix'], acceptance: 36.5, practicalUse: 'Two paths' },
    { id: 'lc-cherry-pickup-2', number: 1463, title: 'Cherry Pickup II', difficulty: 'Hard', url: 'https://leetcode.com/problems/cherry-pickup-ii/', companies: ['Amazon', 'Google'], tags: ['Array', 'DP', 'Matrix'], acceptance: 70.5, practicalUse: 'Two robots' },
  ],
  'dp-subsequence': [
    { id: 'lc-subset-sum', number: 0, title: 'Subset Sum Problem', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/subset-sum-problem-1611555638/1', companies: ['Amazon', 'Microsoft'], tags: ['DP'], acceptance: 55, practicalUse: 'Sum existence' },
    { id: 'lc-416', number: 416, title: 'Partition Equal Subset Sum', difficulty: 'Medium', url: 'https://leetcode.com/problems/partition-equal-subset-sum/', companies: ['Amazon', 'Facebook'], tags: ['Array', 'DP'], acceptance: 46.5, practicalUse: 'Equal partition' },
    { id: 'lc-494', number: 494, title: 'Target Sum', difficulty: 'Medium', url: 'https://leetcode.com/problems/target-sum/', companies: ['Amazon', 'Facebook', 'Google'], tags: ['Array', 'DP', 'Backtracking'], acceptance: 45.5, practicalUse: 'Assign signs' },
    { id: 'lc-322', number: 322, title: 'Coin Change', difficulty: 'Medium', url: 'https://leetcode.com/problems/coin-change/', companies: ['Amazon', 'Apple', 'Google', 'Microsoft', 'Goldman Sachs'], tags: ['Array', 'DP', 'BFS'], acceptance: 42.5, practicalUse: 'Min coins' },
    { id: 'lc-518', number: 518, title: 'Coin Change II', difficulty: 'Medium', url: 'https://leetcode.com/problems/coin-change-ii/', companies: ['Amazon', 'Google', 'Bloomberg'], tags: ['Array', 'DP'], acceptance: 60.5, practicalUse: 'Count ways' },
    { id: 'lc-knapsack', number: 0, title: '0/1 Knapsack', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/0-1-knapsack-problem0945/1', companies: ['Amazon', 'Microsoft', 'Google'], tags: ['DP'], acceptance: 50, practicalUse: 'Classic DP' },
    { id: 'lc-unbounded-knapsack', number: 0, title: 'Unbounded Knapsack', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/knapsack-with-duplicate-items4201/1', companies: ['Amazon'], tags: ['DP'], acceptance: 55, practicalUse: 'Unlimited items' },
    { id: 'lc-rod-cutting', number: 0, title: 'Rod Cutting', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/rod-cutting0840/1', companies: ['Amazon', 'Google'], tags: ['DP'], acceptance: 50, practicalUse: 'Max profit' },
  ],
  'dp-string': [
    { id: 'lc-1143', number: 1143, title: 'Longest Common Subsequence', difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-common-subsequence/', companies: ['Amazon', 'Google', 'Microsoft'], tags: ['String', 'DP'], acceptance: 57.5, practicalUse: 'LCS' },
    { id: 'lc-print-lcs', number: 0, title: 'Print LCS', difficulty: 'Medium', url: '#', companies: ['Amazon'], tags: ['String', 'DP'], acceptance: 50, practicalUse: 'LCS string' },
    { id: 'lc-longest-common-substring', number: 0, title: 'Longest Common Substring', difficulty: 'Medium', url: 'https://practice.geeksforgeeks.org/problems/longest-common-substring1452/1', companies: ['Amazon', 'Microsoft'], tags: ['String', 'DP'], acceptance: 50, practicalUse: 'Contiguous match' },
    { id: 'lc-516', number: 516, title: 'Longest Palindromic Subsequence', difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-palindromic-subsequence/', companies: ['Amazon', 'LinkedIn'], tags: ['String', 'DP'], acceptance: 62.0, practicalUse: 'Palindrome LCS' },
    { id: 'lc-min-insertions-palindrome', number: 1312, title: 'Minimum Insertion Steps to Make String Palindrome', difficulty: 'Hard', url: 'https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/', companies: ['Amazon', 'Google'], tags: ['String', 'DP'], acceptance: 68.5, practicalUse: 'Make palindrome' },
    { id: 'lc-583', number: 583, title: 'Delete Operation for Two Strings', difficulty: 'Medium', url: 'https://leetcode.com/problems/delete-operation-for-two-strings/', companies: ['Amazon', 'Google'], tags: ['String', 'DP'], acceptance: 59.5, practicalUse: 'Make equal' },
    { id: 'lc-1092', number: 1092, title: 'Shortest Common Supersequence', difficulty: 'Hard', url: 'https://leetcode.com/problems/shortest-common-supersequence/', companies: ['Amazon'], tags: ['String', 'DP'], acceptance: 58.5, practicalUse: 'SCS' },
    { id: 'lc-115', number: 115, title: 'Distinct Subsequences', difficulty: 'Hard', url: 'https://leetcode.com/problems/distinct-subsequences/', companies: ['Amazon', 'Google'], tags: ['String', 'DP'], acceptance: 44.5, practicalUse: 'Count subsequences' },
    { id: 'lc-72', number: 72, title: 'Edit Distance', difficulty: 'Medium', url: 'https://leetcode.com/problems/edit-distance/', companies: ['Amazon', 'Google', 'Microsoft', 'Facebook'], tags: ['String', 'DP'], acceptance: 54.5, practicalUse: 'Min operations' },
    { id: 'lc-44', number: 44, title: 'Wildcard Matching', difficulty: 'Hard', url: 'https://leetcode.com/problems/wildcard-matching/', companies: ['Amazon', 'Facebook', 'Google', 'Two Sigma'], tags: ['String', 'DP', 'Greedy'], acceptance: 27.5, practicalUse: 'Pattern matching' },
  ],
  'dp-stocks': [
    { id: 'lc-121', number: 121, title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/', companies: ['Amazon', 'Facebook', 'Google', 'Microsoft', 'Goldman Sachs'], tags: ['Array', 'DP'], acceptance: 54.5, practicalUse: 'One transaction' },
    { id: 'lc-122', number: 122, title: 'Best Time to Buy and Sell Stock II', difficulty: 'Medium', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/', companies: ['Amazon', 'Facebook', 'Microsoft'], tags: ['Array', 'DP', 'Greedy'], acceptance: 65.5, practicalUse: 'Unlimited transactions' },
    { id: 'lc-123', number: 123, title: 'Best Time to Buy and Sell Stock III', difficulty: 'Hard', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/', companies: ['Amazon', 'Google'], tags: ['Array', 'DP'], acceptance: 45.0, practicalUse: 'Two transactions' },
    { id: 'lc-188', number: 188, title: 'Best Time to Buy and Sell Stock IV', difficulty: 'Hard', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/', companies: ['Amazon', 'Goldman Sachs'], tags: ['Array', 'DP'], acceptance: 38.5, practicalUse: 'K transactions' },
    { id: 'lc-309', number: 309, title: 'Best Time to Buy and Sell Stock with Cooldown', difficulty: 'Medium', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/', companies: ['Amazon', 'Google'], tags: ['Array', 'DP'], acceptance: 56.0, practicalUse: 'Cooldown period' },
    { id: 'lc-714', number: 714, title: 'Best Time to Buy and Sell Stock with Transaction Fee', difficulty: 'Medium', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/', companies: ['Amazon', 'Facebook'], tags: ['Array', 'DP', 'Greedy'], acceptance: 65.0, practicalUse: 'With fees' },
  ],
  'dp-lis': [
    { id: 'lc-300', number: 300, title: 'Longest Increasing Subsequence', difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-increasing-subsequence/', companies: ['Amazon', 'Facebook', 'Google', 'Microsoft'], tags: ['Array', 'Binary Search', 'DP'], acceptance: 53.0, practicalUse: 'LIS classic' },
    { id: 'lc-print-lis', number: 0, title: 'Print LIS', difficulty: 'Medium', url: '#', companies: ['Amazon'], tags: ['Array', 'DP'], acceptance: 50, practicalUse: 'LIS string' },
    { id: 'lc-368', number: 368, title: 'Largest Divisible Subset', difficulty: 'Medium', url: 'https://leetcode.com/problems/largest-divisible-subset/', companies: ['Google', 'Amazon'], tags: ['Array', 'Math', 'DP', 'Sorting'], acceptance: 42.5, practicalUse: 'Divisibility LIS' },
    { id: 'lc-354', number: 354, title: 'Russian Doll Envelopes', difficulty: 'Hard', url: 'https://leetcode.com/problems/russian-doll-envelopes/', companies: ['Google', 'Amazon'], tags: ['Array', 'Binary Search', 'DP', 'Sorting'], acceptance: 38.5, practicalUse: '2D LIS' },
    { id: 'lc-646', number: 646, title: 'Maximum Length of Pair Chain', difficulty: 'Medium', url: 'https://leetcode.com/problems/maximum-length-of-pair-chain/', companies: ['Amazon'], tags: ['Array', 'DP', 'Greedy', 'Sorting'], acceptance: 56.5, practicalUse: 'Chain LIS' },
    { id: 'lc-673', number: 673, title: 'Number of Longest Increasing Subsequence', difficulty: 'Medium', url: 'https://leetcode.com/problems/number-of-longest-increasing-subsequence/', companies: ['Facebook', 'Amazon'], tags: ['Array', 'DP', 'Binary Search'], acceptance: 43.5, practicalUse: 'Count LIS' },
  ],
  'dp-mcm': [
    { id: 'lc-mcm', number: 0, title: 'Matrix Chain Multiplication', difficulty: 'Hard', url: 'https://practice.geeksforgeeks.org/problems/matrix-chain-multiplication0303/1', companies: ['Amazon', 'Microsoft'], tags: ['DP', 'Matrix'], acceptance: 40, practicalUse: 'Optimal parenthesization' },
    { id: 'lc-312', number: 312, title: 'Burst Balloons', difficulty: 'Hard', url: 'https://leetcode.com/problems/burst-balloons/', companies: ['Amazon', 'Google'], tags: ['Array', 'DP'], acceptance: 57.5, practicalUse: 'Burst order' },
    { id: 'lc-1039', number: 1039, title: 'Minimum Score Triangulation of Polygon', difficulty: 'Medium', url: 'https://leetcode.com/problems/minimum-score-triangulation-of-polygon/', companies: ['Amazon'], tags: ['Array', 'DP'], acceptance: 57.0, practicalUse: 'Polygon partition' },
    { id: 'lc-boolean-paren', number: 0, title: 'Boolean Parenthesization', difficulty: 'Hard', url: 'https://practice.geeksforgeeks.org/problems/boolean-parenthesization5610/1', companies: ['Amazon', 'Google'], tags: ['DP', 'String'], acceptance: 35, practicalUse: 'Boolean expression' },
    { id: 'lc-132', number: 132, title: 'Palindrome Partitioning II', difficulty: 'Hard', url: 'https://leetcode.com/problems/palindrome-partitioning-ii/', companies: ['Amazon', 'Google'], tags: ['String', 'DP'], acceptance: 34.0, practicalUse: 'Min cuts' },
    { id: 'lc-1547', number: 1547, title: 'Minimum Cost to Cut a Stick', difficulty: 'Hard', url: 'https://leetcode.com/problems/minimum-cost-to-cut-a-stick/', companies: ['Amazon'], tags: ['Array', 'DP', 'Sorting'], acceptance: 57.5, practicalUse: 'Stick cutting' },
  ],
  'dp-squares': [
    { id: 'lc-221', number: 221, title: 'Maximal Square', difficulty: 'Medium', url: 'https://leetcode.com/problems/maximal-square/', companies: ['Amazon', 'Google', 'Microsoft', 'Apple'], tags: ['Array', 'DP', 'Matrix'], acceptance: 45.5, practicalUse: 'Largest square' },
    { id: 'lc-1277', number: 1277, title: 'Count Square Submatrices with All Ones', difficulty: 'Medium', url: 'https://leetcode.com/problems/count-square-submatrices-with-all-ones/', companies: ['Google', 'Amazon'], tags: ['Array', 'DP', 'Matrix'], acceptance: 74.5, practicalUse: 'Count squares' },
  ],
};

// ============================================
// SECTION 17: TRIES
// ============================================

export const TRIE_PROBLEMS: Record<string, LeetCodeProblem[]> = {
  'trie-learn': [
    { id: 'lc-208', number: 208, title: 'Implement Trie (Prefix Tree)', difficulty: 'Medium', url: 'https://leetcode.com/problems/implement-trie-prefix-tree/', companies: ['Amazon', 'Google', 'Microsoft', 'Facebook'], tags: ['Hash Table', 'String', 'Design', 'Trie'], acceptance: 62.5, practicalUse: 'Trie basics' },
    { id: 'lc-trie-2', number: 0, title: 'Implement Trie II (Prefix Count)', difficulty: 'Medium', url: 'https://www.codingninjas.com/codestudio/problems/implement-trie_1387095', companies: ['Amazon'], tags: ['Trie', 'Design'], acceptance: 55, practicalUse: 'Count prefixes' },
  ],
  'trie-problems': [
    { id: 'lc-14', number: 14, title: 'Longest Common Prefix', difficulty: 'Easy', url: 'https://leetcode.com/problems/longest-common-prefix/', companies: ['Amazon', 'Google', 'Microsoft', 'Apple'], tags: ['String', 'Trie'], acceptance: 41.5, practicalUse: 'Common prefix' },
    { id: 'lc-count-distinct', number: 0, title: 'Count Distinct Substrings', difficulty: 'Hard', url: '#', companies: ['Google'], tags: ['String', 'Trie'], acceptance: 40, practicalUse: 'Unique substrings' },
    { id: 'lc-421', number: 421, title: 'Maximum XOR of Two Numbers in an Array', difficulty: 'Medium', url: 'https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/', companies: ['Amazon', 'Google'], tags: ['Array', 'Hash Table', 'Bit Manipulation', 'Trie'], acceptance: 54.5, practicalUse: 'XOR maximization' },
    { id: 'lc-max-xor-queries', number: 0, title: 'Maximum XOR With an Element From Array', difficulty: 'Hard', url: 'https://leetcode.com/problems/maximum-xor-with-an-element-from-array/', companies: ['Google'], tags: ['Array', 'Bit Manipulation', 'Trie'], acceptance: 50.5, practicalUse: 'XOR queries' },
  ],
};

// ============================================
// SECTION 18: STRINGS - HARD PROBLEMS
// ============================================

export const STRING_HARD_PROBLEMS: Record<string, LeetCodeProblem[]> = {
  'string-hard': [
    { id: 'lc-28', number: 28, title: 'Find the Index of the First Occurrence in a String', difficulty: 'Easy', url: 'https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/', companies: ['Amazon', 'Microsoft', 'Apple'], tags: ['Two Pointers', 'String', 'String Matching'], acceptance: 40.5, practicalUse: 'Pattern search' },
    { id: 'lc-kmp', number: 0, title: 'KMP Algorithm', difficulty: 'Hard', url: '#', companies: ['Amazon', 'Google'], tags: ['String'], acceptance: 35, practicalUse: 'Pattern matching' },
    { id: 'lc-z-algorithm', number: 0, title: 'Z Algorithm', difficulty: 'Hard', url: '#', companies: ['Google'], tags: ['String'], acceptance: 35, practicalUse: 'Z function' },
    { id: 'lc-214', number: 214, title: 'Shortest Palindrome', difficulty: 'Hard', url: 'https://leetcode.com/problems/shortest-palindrome/', companies: ['Amazon', 'Google'], tags: ['String', 'Rolling Hash', 'String Matching', 'Hash Function'], acceptance: 32.5, practicalUse: 'KMP application' },
    { id: 'lc-686', number: 686, title: 'Repeated String Match', difficulty: 'Medium', url: 'https://leetcode.com/problems/repeated-string-match/', companies: ['Google', 'Amazon'], tags: ['String', 'String Matching'], acceptance: 34.5, practicalUse: 'String repetition' },
    { id: 'lc-5', number: 5, title: 'Longest Palindromic Substring', difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-palindromic-substring/', companies: ['Amazon', 'Microsoft', 'Facebook', 'Google', 'Bloomberg'], tags: ['String', 'DP'], acceptance: 33.5, practicalUse: 'Expand around center' },
    { id: 'lc-647', number: 647, title: 'Palindromic Substrings', difficulty: 'Medium', url: 'https://leetcode.com/problems/palindromic-substrings/', companies: ['Amazon', 'Facebook'], tags: ['String', 'DP'], acceptance: 67.0, practicalUse: 'Count palindromes' },
    { id: 'lc-rabin-karp', number: 0, title: 'Rabin-Karp Algorithm', difficulty: 'Hard', url: '#', companies: ['Amazon', 'Google'], tags: ['String', 'Hash'], acceptance: 35, practicalUse: 'Rolling hash' },
  ],
};

// ============================================
// COMPREHENSIVE DSA PATTERNS ARRAY
// ============================================
// ============================================

// Create comprehensive DSA Patterns for the app
export const COMPREHENSIVE_DSA_PATTERNS: Pattern[] = [
  // Section 1: Learn the Basics
  {
    id: 'basics-lang',
    gate: IntentGate.DSA,
    title: 'Things to Know in C++/Java/Python',
    description: 'Foundation concepts every programmer must know - input/output, data types, loops, functions',
    difficulty: 'Easy',
    coreLogic: 'Master basic programming constructs: variables, data types, conditionals, loops, and functions.',
    estimatedTime: '1-2 hours',
    xpReward: 50,
    prerequisites: [],
    leetcodeProblems: BASICS_PROBLEMS['basics-lang']
  },
  {
    id: 'basics-patterns',
    gate: IntentGate.DSA,
    title: 'Build-up Logical Thinking',
    description: 'Pattern printing problems to build logical thinking before DSA',
    difficulty: 'Easy',
    coreLogic: 'Use nested loops to print various patterns - stars, numbers, and characters.',
    estimatedTime: '2-3 hours',
    xpReward: 100,
    prerequisites: ['basics-lang'],
    leetcodeProblems: BASICS_PROBLEMS['basics-patterns']
  },
  {
    id: 'basics-stl',
    gate: IntentGate.DSA,
    title: 'Learn STL/Java-Collections',
    description: 'Standard Template Library - vectors, sets, maps, and more',
    difficulty: 'Easy',
    coreLogic: 'Understand built-in data structures: vectors, lists, sets, maps, stacks, queues, and their methods.',
    estimatedTime: '2 hours',
    xpReward: 75,
    prerequisites: ['basics-lang'],
    leetcodeProblems: BASICS_PROBLEMS['basics-stl']
  },
  {
    id: 'basics-maths',
    gate: IntentGate.DSA,
    title: 'Know Basic Maths',
    description: 'Essential mathematics - digit manipulation, GCD, primes, and more',
    difficulty: 'Easy',
    coreLogic: 'Master digit extraction, divisors, GCD/LCM algorithms, and prime number identification techniques.',
    estimatedTime: '3-4 hours',
    xpReward: 100,
    prerequisites: ['basics-lang'],
    leetcodeProblems: BASICS_PROBLEMS['basics-maths']
  },
  {
    id: 'basics-recursion',
    gate: IntentGate.DSA,
    title: 'Learn Basic Recursion',
    description: 'Foundation of recursion - the most important concept in DSA',
    difficulty: 'Easy',
    coreLogic: 'Understand base cases, recursive calls, and call stack behavior. Key to dynamic programming.',
    estimatedTime: '4-5 hours',
    xpReward: 150,
    prerequisites: ['basics-maths'],
    leetcodeProblems: BASICS_PROBLEMS['basics-recursion']
  },
  {
    id: 'basics-hashing',
    gate: IntentGate.DSA,
    title: 'Learn Basic Hashing',
    description: 'Hash maps, frequency counting, and collision handling',
    difficulty: 'Easy',
    coreLogic: 'Use hash maps for O(1) lookups, frequency counting, and two-sum style problems.',
    estimatedTime: '2 hours',
    xpReward: 75,
    prerequisites: ['basics-lang'],
    leetcodeProblems: BASICS_PROBLEMS['basics-hashing']
  },
  
  // Section 2: Sorting
  {
    id: 'sorting-1',
    gate: IntentGate.DSA,
    title: 'Sorting-I (Selection, Bubble, Insertion)',
    description: 'Basic sorting algorithms - O(n²) complexity',
    difficulty: 'Easy',
    coreLogic: 'Selection sort finds minimum, Bubble sort bubbles up largest, Insertion sort inserts into sorted portion.',
    estimatedTime: '2-3 hours',
    xpReward: 100,
    prerequisites: ['basics-lang'],
    leetcodeProblems: SORTING_PROBLEMS['sorting-1']
  },
  {
    id: 'sorting-2',
    gate: IntentGate.DSA,
    title: 'Sorting-II (Merge, Quick Sort)',
    description: 'Advanced sorting algorithms - O(n log n) complexity',
    difficulty: 'Medium',
    coreLogic: 'Merge sort uses divide-and-conquer with merging. Quick sort partitions around pivot.',
    estimatedTime: '4-5 hours',
    xpReward: 150,
    prerequisites: ['sorting-1', 'basics-recursion'],
    leetcodeProblems: SORTING_PROBLEMS['sorting-2']
  },
  
  // Section 3: Arrays
  {
    id: 'arr-easy',
    gate: IntentGate.DSA,
    title: 'Arrays - Easy Problems',
    description: 'Foundation array problems - traversal, manipulation, and basic algorithms',
    difficulty: 'Easy',
    coreLogic: 'Master array traversal, in-place modifications, and basic patterns like max/min finding.',
    estimatedTime: '5-6 hours',
    xpReward: 200,
    prerequisites: ['basics-hashing'],
    leetcodeProblems: ARRAY_PROBLEMS['arr-easy']
  },
  {
    id: 'arr-medium',
    gate: IntentGate.DSA,
    title: 'Arrays - Medium Problems',
    description: 'Intermediate array problems - two pointers, prefix sum, matrix operations',
    difficulty: 'Medium',
    coreLogic: 'Apply two pointers, prefix sums, and matrix traversal techniques for optimal solutions.',
    estimatedTime: '8-10 hours',
    xpReward: 300,
    prerequisites: ['arr-easy'],
    leetcodeProblems: ARRAY_PROBLEMS['arr-medium']
  },
  {
    id: 'arr-hard',
    gate: IntentGate.DSA,
    title: 'Arrays - Hard Problems',
    description: 'Advanced array problems - complex algorithms and optimizations',
    difficulty: 'Hard',
    coreLogic: 'Combine multiple techniques - binary search, sorting, and advanced data structures.',
    estimatedTime: '10-12 hours',
    xpReward: 400,
    prerequisites: ['arr-medium'],
    leetcodeProblems: ARRAY_PROBLEMS['arr-hard']
  },
  
  // Section 4: Binary Search
  {
    id: 'bs-1d',
    gate: IntentGate.DSA,
    title: 'Binary Search on 1D Arrays',
    description: 'Classic binary search problems on sorted arrays',
    difficulty: 'Medium',
    coreLogic: 'Eliminate half the search space each iteration. Identify correct boundary conditions.',
    estimatedTime: '6-8 hours',
    xpReward: 250,
    prerequisites: ['arr-easy'],
    leetcodeProblems: BINARY_SEARCH_PROBLEMS['bs-1d']
  },
  {
    id: 'bs-answers',
    gate: IntentGate.DSA,
    title: 'Binary Search on Answers',
    description: 'BS on answer space - finding optimal values',
    difficulty: 'Hard',
    coreLogic: 'Binary search on the result space when you can check if an answer is valid in linear time.',
    estimatedTime: '8-10 hours',
    xpReward: 350,
    prerequisites: ['bs-1d'],
    leetcodeProblems: BINARY_SEARCH_PROBLEMS['bs-answers']
  },
  {
    id: 'bs-2d',
    gate: IntentGate.DSA,
    title: 'Binary Search on 2D Arrays',
    description: 'Binary search on matrices and 2D structures',
    difficulty: 'Hard',
    coreLogic: 'Treat 2D matrix as 1D or use row/column properties for binary search.',
    estimatedTime: '4-5 hours',
    xpReward: 200,
    prerequisites: ['bs-1d'],
    leetcodeProblems: BINARY_SEARCH_PROBLEMS['bs-2d']
  },
  
  // Section 5: Strings
  {
    id: 'string-basic',
    gate: IntentGate.DSA,
    title: 'Strings - Basic Problems',
    description: 'Foundation string manipulation and pattern matching',
    difficulty: 'Easy',
    coreLogic: 'Master string traversal, character frequency, and basic transformations.',
    estimatedTime: '4-5 hours',
    xpReward: 150,
    prerequisites: ['basics-lang'],
    leetcodeProblems: STRING_PROBLEMS['string-basic']
  },
  {
    id: 'string-medium',
    gate: IntentGate.DSA,
    title: 'Strings - Medium Problems',
    description: 'Advanced string algorithms and techniques',
    difficulty: 'Medium',
    coreLogic: 'Apply anagram detection, sorting, and palindrome techniques.',
    estimatedTime: '6-8 hours',
    xpReward: 250,
    prerequisites: ['string-basic'],
    leetcodeProblems: STRING_PROBLEMS['string-medium']
  },
  
  // Section 6: Linked List
  {
    id: 'll-1d',
    gate: IntentGate.DSA,
    title: 'Learn 1D LinkedList',
    description: 'Singly linked list basics - creation, insertion, deletion',
    difficulty: 'Easy',
    coreLogic: 'Understand node structure, pointer manipulation, and basic operations.',
    estimatedTime: '3-4 hours',
    xpReward: 100,
    prerequisites: ['basics-lang'],
    leetcodeProblems: LINKED_LIST_PROBLEMS['ll-1d']
  },
  {
    id: 'll-dll',
    gate: IntentGate.DSA,
    title: 'Learn Doubly LinkedList',
    description: 'Doubly linked list operations and manipulations',
    difficulty: 'Easy',
    coreLogic: 'Handle both prev and next pointers for bidirectional traversal.',
    estimatedTime: '2-3 hours',
    xpReward: 75,
    prerequisites: ['ll-1d'],
    leetcodeProblems: LINKED_LIST_PROBLEMS['ll-dll']
  },
  {
    id: 'll-medium',
    gate: IntentGate.DSA,
    title: 'Medium Problems of LL',
    description: 'Classic linked list interview problems',
    difficulty: 'Medium',
    coreLogic: 'Use fast-slow pointers, reversal, and dummy nodes for complex operations.',
    estimatedTime: '8-10 hours',
    xpReward: 300,
    prerequisites: ['ll-1d'],
    leetcodeProblems: LINKED_LIST_PROBLEMS['ll-medium']
  },
  {
    id: 'll-dll-medium',
    gate: IntentGate.DSA,
    title: 'Medium Problems of DLL',
    description: 'Doubly linked list medium problems',
    difficulty: 'Medium',
    coreLogic: 'Leverage bidirectional traversal for pair problems.',
    estimatedTime: '3-4 hours',
    xpReward: 100,
    prerequisites: ['ll-dll'],
    leetcodeProblems: LINKED_LIST_PROBLEMS['ll-dll-medium']
  },
  {
    id: 'll-hard',
    gate: IntentGate.DSA,
    title: 'Hard Problems of LL',
    description: 'Advanced linked list problems',
    difficulty: 'Hard',
    coreLogic: 'Combine multiple techniques for complex linked list manipulations.',
    estimatedTime: '5-6 hours',
    xpReward: 200,
    prerequisites: ['ll-medium'],
    leetcodeProblems: LINKED_LIST_PROBLEMS['ll-hard']
  },
  
  // Section 7: Recursion
  {
    id: 'rec-basic',
    gate: IntentGate.DSA,
    title: 'Get a Strong Hold on Recursion',
    description: 'Master recursion fundamentals before backtracking',
    difficulty: 'Medium',
    coreLogic: 'Build recursive intuition - visualize call tree, identify subproblems.',
    estimatedTime: '4-5 hours',
    xpReward: 150,
    prerequisites: ['basics-recursion'],
    leetcodeProblems: RECURSION_PROBLEMS['rec-basic']
  },
  {
    id: 'rec-subsequences',
    gate: IntentGate.DSA,
    title: 'Subsequences Pattern',
    description: 'Generate all subsequences, combinations, and permutations',
    difficulty: 'Medium',
    coreLogic: 'Use pick/not-pick pattern for subsequences, swap pattern for permutations.',
    estimatedTime: '8-10 hours',
    xpReward: 300,
    prerequisites: ['rec-basic'],
    leetcodeProblems: RECURSION_PROBLEMS['rec-subsequences']
  },
  {
    id: 'rec-hard',
    gate: IntentGate.DSA,
    title: 'Trying out all Combos / Hard',
    description: 'N-Queens, Sudoku, and other classic backtracking',
    difficulty: 'Hard',
    coreLogic: 'Backtrack when constraints violated, prune search space early.',
    estimatedTime: '8-10 hours',
    xpReward: 350,
    prerequisites: ['rec-subsequences'],
    leetcodeProblems: RECURSION_PROBLEMS['rec-hard']
  },
  
  // Section 8: Bit Manipulation
  {
    id: 'bit-learn',
    gate: IntentGate.DSA,
    title: 'Learn Bit Manipulation',
    description: 'Bitwise operators and common bit tricks',
    difficulty: 'Easy',
    coreLogic: 'Master AND, OR, XOR, shifts. XOR is self-inverse, used for finding unique elements.',
    estimatedTime: '3-4 hours',
    xpReward: 100,
    prerequisites: ['basics-lang'],
    leetcodeProblems: BIT_MANIPULATION_PROBLEMS['bit-learn']
  },
  {
    id: 'bit-interview',
    gate: IntentGate.DSA,
    title: 'Bit Manipulation Interview Problems',
    description: 'Classic bit manipulation interview questions',
    difficulty: 'Medium',
    coreLogic: 'Use XOR for uniqueness, bit counting for optimization problems.',
    estimatedTime: '4-5 hours',
    xpReward: 150,
    prerequisites: ['bit-learn'],
    leetcodeProblems: BIT_MANIPULATION_PROBLEMS['bit-interview']
  },
  {
    id: 'bit-advanced',
    gate: IntentGate.DSA,
    title: 'Advanced Maths',
    description: 'Prime numbers, sieve, and modular arithmetic',
    difficulty: 'Medium',
    coreLogic: 'Sieve of Eratosthenes for primes, modular operations for large numbers.',
    estimatedTime: '4-5 hours',
    xpReward: 150,
    prerequisites: ['basics-maths'],
    leetcodeProblems: BIT_MANIPULATION_PROBLEMS['bit-advanced']
  },
  
  // Section 9: Stack and Queues
  {
    id: 'sq-learn',
    gate: IntentGate.DSA,
    title: 'Stack & Queue Learning',
    description: 'Implementation and basic operations',
    difficulty: 'Easy',
    coreLogic: 'Stack: LIFO for undo, parentheses. Queue: FIFO for BFS, scheduling.',
    estimatedTime: '4-5 hours',
    xpReward: 125,
    prerequisites: ['basics-lang'],
    leetcodeProblems: STACK_QUEUE_PROBLEMS['sq-learn']
  },
  {
    id: 'sq-conversion',
    gate: IntentGate.DSA,
    title: 'Prefix, Infix, Postfix Conversions',
    description: 'Expression conversion using stacks',
    difficulty: 'Medium',
    coreLogic: 'Use operator precedence and stack to convert between expression formats.',
    estimatedTime: '4-5 hours',
    xpReward: 150,
    prerequisites: ['sq-learn'],
    leetcodeProblems: STACK_QUEUE_PROBLEMS['sq-conversion']
  },
  {
    id: 'sq-monotonic',
    gate: IntentGate.DSA,
    title: 'Monotonic Stack/Queue Problems [VVV. Imp]',
    description: 'Most important stack pattern for interviews',
    difficulty: 'Hard',
    coreLogic: 'Maintain increasing/decreasing order to find next greater/smaller elements in O(n).',
    estimatedTime: '8-10 hours',
    xpReward: 350,
    prerequisites: ['sq-learn'],
    leetcodeProblems: STACK_QUEUE_PROBLEMS['sq-monotonic']
  },
  {
    id: 'sq-implementation',
    gate: IntentGate.DSA,
    title: 'Implementation Problems',
    description: 'LRU Cache, LFU Cache, and design problems',
    difficulty: 'Hard',
    coreLogic: 'Combine hash maps with doubly linked lists for O(1) cache operations.',
    estimatedTime: '6-8 hours',
    xpReward: 300,
    prerequisites: ['sq-monotonic', 'll-medium'],
    leetcodeProblems: STACK_QUEUE_PROBLEMS['sq-implementation']
  },
  
  // Section 10: Sliding Window & Two Pointer
  {
    id: 'sw-medium',
    gate: IntentGate.DSA,
    title: 'Sliding Window - Medium Problems',
    description: 'Classic sliding window technique for subarray problems',
    difficulty: 'Medium',
    coreLogic: 'Maintain a window with two pointers. Expand right, shrink left when constraint violated.',
    estimatedTime: '8-10 hours',
    xpReward: 300,
    prerequisites: ['arr-medium'],
    leetcodeProblems: SLIDING_WINDOW_PROBLEMS['sw-medium']
  },
  {
    id: 'sw-hard',
    gate: IntentGate.DSA,
    title: 'Sliding Window - Hard Problems',
    description: 'Advanced sliding window with complex conditions',
    difficulty: 'Hard',
    coreLogic: 'Combine sliding window with hash maps or deques for complex constraints.',
    estimatedTime: '6-8 hours',
    xpReward: 350,
    prerequisites: ['sw-medium'],
    leetcodeProblems: SLIDING_WINDOW_PROBLEMS['sw-hard']
  },
  
  // Section 11: Heaps
  {
    id: 'heap-learn',
    gate: IntentGate.DSA,
    title: 'Learning Heaps',
    description: 'Min heap, max heap implementation and operations',
    difficulty: 'Medium',
    coreLogic: 'Complete binary tree with heap property. Parent always greater/smaller than children.',
    estimatedTime: '4-5 hours',
    xpReward: 150,
    prerequisites: ['basics-recursion'],
    leetcodeProblems: HEAP_PROBLEMS['heap-learn']
  },
  {
    id: 'heap-medium',
    gate: IntentGate.DSA,
    title: 'Heap - Medium Problems',
    description: 'Classic heap problems - top K, merge sorted',
    difficulty: 'Medium',
    coreLogic: 'Use heap for maintaining top K elements efficiently.',
    estimatedTime: '6-8 hours',
    xpReward: 250,
    prerequisites: ['heap-learn'],
    leetcodeProblems: HEAP_PROBLEMS['heap-medium']
  },
  {
    id: 'heap-hard',
    gate: IntentGate.DSA,
    title: 'Heap - Hard Problems',
    description: 'Advanced heap problems - median, scheduling',
    difficulty: 'Hard',
    coreLogic: 'Use two heaps for median, priority queues for scheduling.',
    estimatedTime: '6-8 hours',
    xpReward: 350,
    prerequisites: ['heap-medium'],
    leetcodeProblems: HEAP_PROBLEMS['heap-hard']
  },
  
  // Section 12: Greedy Algorithms
  {
    id: 'greedy-easy',
    gate: IntentGate.DSA,
    title: 'Greedy - Easy Problems',
    description: 'Introduction to greedy approach',
    difficulty: 'Easy',
    coreLogic: 'Make locally optimal choice at each step. Works when greedy choice property holds.',
    estimatedTime: '3-4 hours',
    xpReward: 100,
    prerequisites: ['arr-easy'],
    leetcodeProblems: GREEDY_PROBLEMS['greedy-easy']
  },
  {
    id: 'greedy-medium',
    gate: IntentGate.DSA,
    title: 'Greedy - Medium/Hard Problems',
    description: 'Classic greedy problems - intervals, scheduling',
    difficulty: 'Medium',
    coreLogic: 'Sort by end time for intervals, by deadline for scheduling.',
    estimatedTime: '8-10 hours',
    xpReward: 300,
    prerequisites: ['greedy-easy', 'sorting-2'],
    leetcodeProblems: GREEDY_PROBLEMS['greedy-medium']
  },
  
  // Section 13: Binary Trees
  {
    id: 'bt-traversal',
    gate: IntentGate.DSA,
    title: 'Binary Tree Traversals',
    description: 'Inorder, preorder, postorder, level order',
    difficulty: 'Easy',
    coreLogic: 'Inorder: Left-Root-Right. Preorder: Root-Left-Right. Postorder: Left-Right-Root.',
    estimatedTime: '4-5 hours',
    xpReward: 150,
    prerequisites: ['basics-recursion'],
    leetcodeProblems: BINARY_TREE_PROBLEMS['bt-traversal']
  },
  {
    id: 'bt-medium',
    gate: IntentGate.DSA,
    title: 'Binary Tree - Medium Problems',
    description: 'Classic tree problems - diameter, balanced check',
    difficulty: 'Medium',
    coreLogic: 'Track height while traversing. Use path-based thinking for LCA.',
    estimatedTime: '10-12 hours',
    xpReward: 400,
    prerequisites: ['bt-traversal'],
    leetcodeProblems: BINARY_TREE_PROBLEMS['bt-medium']
  },
  {
    id: 'bt-hard',
    gate: IntentGate.DSA,
    title: 'Binary Tree - Hard Problems',
    description: 'Advanced tree problems - serialization, views',
    difficulty: 'Hard',
    coreLogic: 'Use BFS for level-based problems, DFS for path-based problems.',
    estimatedTime: '10-12 hours',
    xpReward: 450,
    prerequisites: ['bt-medium'],
    leetcodeProblems: BINARY_TREE_PROBLEMS['bt-hard']
  },
  
  // Section 14: Binary Search Trees
  {
    id: 'bst-concept',
    gate: IntentGate.DSA,
    title: 'BST - Concept and Practice',
    description: 'BST properties, search, insert, delete',
    difficulty: 'Medium',
    coreLogic: 'Left subtree < root < right subtree. Inorder gives sorted order.',
    estimatedTime: '4-5 hours',
    xpReward: 150,
    prerequisites: ['bt-traversal'],
    leetcodeProblems: BST_PROBLEMS['bst-concept']
  },
  {
    id: 'bst-practice',
    gate: IntentGate.DSA,
    title: 'BST - Practice Problems',
    description: 'Classic BST problems',
    difficulty: 'Medium',
    coreLogic: 'Use inorder traversal property for validation and kth element.',
    estimatedTime: '6-8 hours',
    xpReward: 250,
    prerequisites: ['bst-concept'],
    leetcodeProblems: BST_PROBLEMS['bst-practice']
  },
  
  // Section 15: Graphs
  {
    id: 'graph-learn',
    gate: IntentGate.DSA,
    title: 'Graph Introduction',
    description: 'Graph representation, BFS, DFS',
    difficulty: 'Medium',
    coreLogic: 'Adjacency list for sparse, matrix for dense. BFS for shortest, DFS for exploration.',
    estimatedTime: '4-5 hours',
    xpReward: 150,
    prerequisites: ['basics-recursion'],
    leetcodeProblems: GRAPH_PROBLEMS['graph-learn']
  },
  {
    id: 'graph-bfs-dfs',
    gate: IntentGate.DSA,
    title: 'BFS/DFS Problems',
    description: 'Classic BFS and DFS problems on graphs',
    difficulty: 'Medium',
    coreLogic: 'BFS uses queue, DFS uses stack/recursion. Track visited nodes.',
    estimatedTime: '10-12 hours',
    xpReward: 400,
    prerequisites: ['graph-learn'],
    leetcodeProblems: GRAPH_PROBLEMS['graph-bfs-dfs']
  },
  {
    id: 'graph-topo',
    gate: IntentGate.DSA,
    title: 'Topological Sort Problems',
    description: 'DAG ordering, cycle detection',
    difficulty: 'Medium',
    coreLogic: "Kahn's algorithm (BFS) or DFS-based. Only works for DAGs.",
    estimatedTime: '4-5 hours',
    xpReward: 200,
    prerequisites: ['graph-bfs-dfs'],
    leetcodeProblems: GRAPH_PROBLEMS['graph-topo']
  },
  {
    id: 'graph-shortest',
    gate: IntentGate.DSA,
    title: 'Shortest Path Algorithms',
    description: 'Dijkstra, Bellman-Ford, Floyd-Warshall',
    difficulty: 'Hard',
    coreLogic: 'Dijkstra for non-negative weights. Bellman-Ford handles negative. Floyd for all-pairs.',
    estimatedTime: '10-12 hours',
    xpReward: 450,
    prerequisites: ['graph-bfs-dfs', 'heap-learn'],
    leetcodeProblems: GRAPH_PROBLEMS['graph-shortest']
  },
  {
    id: 'graph-mst',
    gate: IntentGate.DSA,
    title: 'MST & Disjoint Set Union',
    description: "Prim's, Kruskal's, Union-Find",
    difficulty: 'Hard',
    coreLogic: 'Union-Find with path compression and rank for efficient MST.',
    estimatedTime: '6-8 hours',
    xpReward: 300,
    prerequisites: ['graph-shortest'],
    leetcodeProblems: GRAPH_PROBLEMS['graph-mst']
  },
  {
    id: 'graph-other',
    gate: IntentGate.DSA,
    title: 'Other Graph Algorithms',
    description: 'Bridges, Articulation Points, Strongly Connected Components',
    difficulty: 'Hard',
    coreLogic: "Tarjan's algorithm for bridges/articulation. Kosaraju's for SCC.",
    estimatedTime: '6-8 hours',
    xpReward: 350,
    prerequisites: ['graph-mst'],
    leetcodeProblems: GRAPH_PROBLEMS['graph-other']
  },
  
  // Section 16: Dynamic Programming
  {
    id: 'dp-intro',
    gate: IntentGate.DSA,
    title: 'DP Introduction',
    description: 'Memoization vs Tabulation, 1D DP',
    difficulty: 'Medium',
    coreLogic: 'Identify overlapping subproblems. Store solutions to avoid recomputation.',
    estimatedTime: '4-5 hours',
    xpReward: 150,
    prerequisites: ['basics-recursion'],
    leetcodeProblems: DP_PROBLEMS['dp-intro']
  },
  {
    id: 'dp-1d',
    gate: IntentGate.DSA,
    title: '1D DP Problems',
    description: 'Classic 1D DP - climbing stairs, house robber',
    difficulty: 'Medium',
    coreLogic: 'State depends on previous 1-2 states. Optimize space to O(1).',
    estimatedTime: '6-8 hours',
    xpReward: 250,
    prerequisites: ['dp-intro'],
    leetcodeProblems: DP_PROBLEMS['dp-1d']
  },
  {
    id: 'dp-2d-grid',
    gate: IntentGate.DSA,
    title: '2D/3D DP and Grids',
    description: 'Grid paths, unique paths, minimum path sum',
    difficulty: 'Medium',
    coreLogic: 'dp[i][j] = result at cell (i,j). Usually depends on dp[i-1][j] and dp[i][j-1].',
    estimatedTime: '8-10 hours',
    xpReward: 350,
    prerequisites: ['dp-1d'],
    leetcodeProblems: DP_PROBLEMS['dp-2d-grid']
  },
  {
    id: 'dp-subsequence',
    gate: IntentGate.DSA,
    title: 'DP on Subsequences',
    description: 'Subset sum, knapsack, coin change',
    difficulty: 'Medium',
    coreLogic: 'Pick or not-pick pattern. dp[i][w] = consider first i items with capacity w.',
    estimatedTime: '10-12 hours',
    xpReward: 400,
    prerequisites: ['dp-2d-grid'],
    leetcodeProblems: DP_PROBLEMS['dp-subsequence']
  },
  {
    id: 'dp-string',
    gate: IntentGate.DSA,
    title: 'DP on Strings',
    description: 'LCS, edit distance, palindrome',
    difficulty: 'Medium',
    coreLogic: 'Compare characters. If match, diagonal. Else, take max/min from adjacent.',
    estimatedTime: '10-12 hours',
    xpReward: 400,
    prerequisites: ['dp-subsequence'],
    leetcodeProblems: DP_PROBLEMS['dp-string']
  },
  {
    id: 'dp-stocks',
    gate: IntentGate.DSA,
    title: 'DP on Stocks',
    description: 'Buy/sell stocks with various constraints',
    difficulty: 'Hard',
    coreLogic: 'Track states: day, transactions left, holding/not-holding stock.',
    estimatedTime: '8-10 hours',
    xpReward: 350,
    prerequisites: ['dp-string'],
    leetcodeProblems: DP_PROBLEMS['dp-stocks']
  },
  {
    id: 'dp-lis',
    gate: IntentGate.DSA,
    title: 'DP on LIS',
    description: 'Longest Increasing Subsequence variants',
    difficulty: 'Hard',
    coreLogic: 'O(n²) DP or O(n log n) with binary search on tail array.',
    estimatedTime: '6-8 hours',
    xpReward: 300,
    prerequisites: ['dp-string', 'bs-1d'],
    leetcodeProblems: DP_PROBLEMS['dp-lis']
  },
  {
    id: 'dp-mcm',
    gate: IntentGate.DSA,
    title: 'MCM Pattern / Partition DP',
    description: 'Matrix chain multiplication, palindrome partitioning',
    difficulty: 'Hard',
    coreLogic: 'Try all partitions, pick optimal. dp[i][j] = optimal for subarray i to j.',
    estimatedTime: '8-10 hours',
    xpReward: 400,
    prerequisites: ['dp-lis'],
    leetcodeProblems: DP_PROBLEMS['dp-mcm']
  },
  {
    id: 'dp-squares',
    gate: IntentGate.DSA,
    title: 'DP on Squares',
    description: 'Maximal square, count squares',
    difficulty: 'Medium',
    coreLogic: 'dp[i][j] = max square ending at (i,j) = 1 + min(left, top, diagonal).',
    estimatedTime: '3-4 hours',
    xpReward: 150,
    prerequisites: ['dp-2d-grid'],
    leetcodeProblems: DP_PROBLEMS['dp-squares']
  },
  
  // Section 17: Tries
  {
    id: 'trie-learn',
    gate: IntentGate.DSA,
    title: 'Trie Learning',
    description: 'Trie implementation and basic operations',
    difficulty: 'Medium',
    coreLogic: 'Each node has 26 children. Mark end of word. O(word_length) operations.',
    estimatedTime: '3-4 hours',
    xpReward: 125,
    prerequisites: ['basics-lang'],
    leetcodeProblems: TRIE_PROBLEMS['trie-learn']
  },
  {
    id: 'trie-problems',
    gate: IntentGate.DSA,
    title: 'Trie Problems',
    description: 'Classic trie problems',
    difficulty: 'Hard',
    coreLogic: 'Use trie for prefix matching, XOR maximum, auto-complete.',
    estimatedTime: '4-5 hours',
    xpReward: 200,
    prerequisites: ['trie-learn'],
    leetcodeProblems: TRIE_PROBLEMS['trie-problems']
  },
  
  // Section 18: Advanced Strings
  {
    id: 'string-hard',
    gate: IntentGate.DSA,
    title: 'Strings - Hard Problems',
    description: 'KMP, Z-algorithm, Rabin-Karp, and more',
    difficulty: 'Hard',
    coreLogic: 'KMP uses failure function for O(n+m) pattern matching.',
    estimatedTime: '8-10 hours',
    xpReward: 400,
    prerequisites: ['string-medium', 'dp-string'],
    leetcodeProblems: STRING_HARD_PROBLEMS['string-hard']
  },
];

// Calculate total problems
export const getTotalProblems = (): number => {
  let total = 0;
  COMPREHENSIVE_DSA_PATTERNS.forEach(pattern => {
    total += pattern.leetcodeProblems?.length || 0;
  });
  return total;
};
