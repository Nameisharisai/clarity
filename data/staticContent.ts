// Static Content Database - Reduces API dependency
// All explanations, walkthroughs, and demo code for patterns

export interface PatternContent {
  id: string;
  conceptExplanation: string;
  logicWalkthrough: string[];
  demoCode: string;
  commonMistakes: string[];
  timeComplexity: string;
  spaceComplexity: string;
  realWorldUse: string[];
  practiceProblems: { title: string; hint: string }[];
}

// ============================================
// DSA PATTERN CONTENT
// ============================================

export const DSA_CONTENT: Record<string, PatternContent> = {
  'p-arr': {
    id: 'p-arr',
    conceptExplanation: 'Arrays are contiguous memory blocks storing elements of the same type. String problems often reduce to array manipulation. The key insight is that array indexing gives O(1) access, making them ideal for problems requiring frequent random access. In-place operations save space by modifying the array directly.',
    logicWalkthrough: [
      'Understand the problem constraints - size limits, value ranges, and whether modification is allowed',
      'Identify if sorting can simplify the problem (trading O(n log n) time for easier logic)',
      'Consider using the array indices themselves as implicit data structures',
      'For in-place operations, think about swapping elements and maintaining invariants',
      'Use two-pass algorithms when single-pass is complex - first pass to compute, second to apply'
    ],
    demoCode: `// Dutch National Flag Algorithm - Sort Colors
function sortColors(nums: number[]): void {
    let low = 0, mid = 0, high = nums.length - 1;
    
    while (mid <= high) {
        if (nums[mid] === 0) {
            [nums[low], nums[mid]] = [nums[mid], nums[low]];
            low++;
            mid++;
        } else if (nums[mid] === 1) {
            mid++;
        } else {
            [nums[mid], nums[high]] = [nums[high], nums[mid]];
            high--;
        }
    }
}
// Time: O(n), Space: O(1)`,
    commonMistakes: [
      'Off-by-one errors in loop bounds',
      'Not handling empty arrays',
      'Modifying array while iterating (index shifting)',
      'Forgetting that strings are immutable in most languages'
    ],
    timeComplexity: 'O(n) for single pass, O(n²) for nested loops',
    spaceComplexity: 'O(1) for in-place, O(n) for auxiliary array',
    realWorldUse: [
      'Image processing (pixel arrays)',
      'Database record storage',
      'Buffer management in systems',
      'Text processing and parsing'
    ],
    practiceProblems: [
      { title: 'Move Zeroes', hint: 'Use two pointers - one for current position, one for next non-zero placement' },
      { title: 'Remove Duplicates', hint: 'Maintain a write pointer that only advances for unique elements' }
    ]
  },

  'p-2p': {
    id: 'p-2p',
    conceptExplanation: 'Two Pointers is a technique where we use two indices to traverse data, typically from opposite ends or at different speeds. It reduces O(n²) brute force to O(n) by eliminating redundant comparisons. The key insight is that pointer movement decisions are based on comparison results, allowing us to skip impossible combinations.',
    logicWalkthrough: [
      'Determine if the problem has sorted input or if sorting helps',
      'Identify pointer initialization - same end (fast/slow) or opposite ends (converging)',
      'Define the movement rules - when does each pointer advance?',
      'Establish termination condition - usually when pointers meet or cross',
      'Handle edge cases - empty arrays, single elements, all same values'
    ],
    demoCode: `// Container With Most Water
function maxArea(height: number[]): number {
    let left = 0, right = height.length - 1;
    let maxWater = 0;
    
    while (left < right) {
        const width = right - left;
        const h = Math.min(height[left], height[right]);
        maxWater = Math.max(maxWater, width * h);
        
        // Move the shorter line inward
        if (height[left] < height[right]) {
            left++;
        } else {
            right--;
        }
    }
    return maxWater;
}
// Time: O(n), Space: O(1)`,
    commonMistakes: [
      'Moving the wrong pointer',
      'Infinite loops from not advancing pointers',
      'Not handling equal values correctly',
      'Forgetting to sort when required'
    ],
    timeComplexity: 'O(n) single pass, O(n log n) if sorting needed',
    spaceComplexity: 'O(1) - only uses pointers',
    realWorldUse: [
      'Finding pairs in financial transactions',
      'Merge operations in databases',
      'String matching and palindrome checking',
      'Range queries in sorted data'
    ],
    practiceProblems: [
      { title: 'Two Sum II (Sorted)', hint: 'If sum is too small, move left pointer; if too large, move right' },
      { title: '3Sum', hint: 'Fix one element, then use two pointers on the rest' }
    ]
  },

  'p-sw': {
    id: 'p-sw',
    conceptExplanation: 'Sliding Window maintains a "window" of elements and slides it across the data. It is perfect for problems about contiguous subarrays/substrings with some constraint (sum, distinct elements, etc.). The window expands to include more elements and contracts when constraints are violated.',
    logicWalkthrough: [
      'Identify the window constraint - what makes a window valid or invalid?',
      'Initialize the window - typically start with empty or single element',
      'Expand: add element at right boundary, update window state',
      'Contract: while constraint violated, remove from left, update state',
      'Track the answer at each valid state'
    ],
    demoCode: `// Longest Substring Without Repeating Characters
function lengthOfLongestSubstring(s: string): number {
    const seen = new Map<string, number>();
    let maxLen = 0, left = 0;
    
    for (let right = 0; right < s.length; right++) {
        const char = s[right];
        
        // If char seen and within current window, shrink window
        if (seen.has(char) && seen.get(char)! >= left) {
            left = seen.get(char)! + 1;
        }
        
        seen.set(char, right);
        maxLen = Math.max(maxLen, right - left + 1);
    }
    return maxLen;
}
// Time: O(n), Space: O(min(n, alphabet_size))`,
    commonMistakes: [
      'Not properly tracking window state',
      'Shrinking window too much or too little',
      'Forgetting to update answer before shrinking',
      'Using wrong data structure for tracking'
    ],
    timeComplexity: 'O(n) - each element visited at most twice',
    spaceComplexity: 'O(k) where k is window constraint',
    realWorldUse: [
      'Network packet analysis',
      'Stream processing',
      'Time-series analysis',
      'Text pattern matching'
    ],
    practiceProblems: [
      { title: 'Minimum Window Substring', hint: 'Track character frequencies, shrink when all chars found' },
      { title: 'Max Consecutive Ones III', hint: 'Track zeros in window, shrink when exceeds k' }
    ]
  },

  'p-fc': {
    id: 'p-fc',
    conceptExplanation: 'Hash Maps provide O(1) average lookup, insert, and delete. Frequency counting uses maps to track element occurrences, enabling efficient duplicate detection, anagram checking, and subarray problems. The key insight is trading space for time - storing computed information for instant retrieval.',
    logicWalkthrough: [
      'Identify what needs to be tracked - counts, indices, or cumulative values',
      'Choose the right key - the element itself, or a derived signature',
      'Build the map in one pass, query in another (or combine)',
      'For subarray problems, consider prefix sums with hash maps',
      'Handle collisions and missing keys gracefully'
    ],
    demoCode: `// Group Anagrams
function groupAnagrams(strs: string[]): string[][] {
    const map = new Map<string, string[]>();
    
    for (const str of strs) {
        // Create a signature by sorting characters
        const key = str.split('').sort().join('');
        
        if (!map.has(key)) {
            map.set(key, []);
        }
        map.get(key)!.push(str);
    }
    
    return Array.from(map.values());
}
// Time: O(n * k log k), Space: O(n * k) where k is max string length`,
    commonMistakes: [
      'Using objects instead of Maps for non-string keys',
      'Not handling undefined/null values',
      'Mutating stored references',
      'Inefficient key generation'
    ],
    timeComplexity: 'O(n) for building, O(1) for lookup',
    spaceComplexity: 'O(n) to store all elements',
    realWorldUse: [
      'Database indexing',
      'Caching systems',
      'Symbol tables in compilers',
      'Counting and analytics'
    ],
    practiceProblems: [
      { title: 'Top K Frequent Elements', hint: 'Build frequency map, then use bucket sort or heap' },
      { title: 'Subarray Sum Equals K', hint: 'Store prefix sums and their counts' }
    ]
  },

  'p-bs': {
    id: 'p-bs',
    conceptExplanation: 'Binary Search halves the search space each iteration, achieving O(log n) complexity. Beyond finding elements in sorted arrays, it applies to any monotonic function - finding the boundary where a condition changes from true to false. The "answer space" binary search is powerful for optimization problems.',
    logicWalkthrough: [
      'Verify the search space is sorted or monotonic',
      'Define precise loop bounds - usually [0, n-1] or [0, n]',
      'Choose mid calculation to avoid overflow: low + (high - low) / 2',
      'Determine the boundary logic - what does mid tell us?',
      'Handle the final state - is answer at low, high, or mid?'
    ],
    demoCode: `// Search in Rotated Sorted Array
function search(nums: number[], target: number): number {
    let left = 0, right = nums.length - 1;
    
    while (left <= right) {
        const mid = left + Math.floor((right - left) / 2);
        
        if (nums[mid] === target) return mid;
        
        // Determine which half is sorted
        if (nums[left] <= nums[mid]) {
            // Left half is sorted
            if (nums[left] <= target && target < nums[mid]) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        } else {
            // Right half is sorted
            if (nums[mid] < target && target <= nums[right]) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
    }
    return -1;
}
// Time: O(log n), Space: O(1)`,
    commonMistakes: [
      'Integer overflow in mid calculation',
      'Off-by-one in loop condition (< vs <=)',
      'Infinite loop from wrong pointer update',
      'Not handling duplicates'
    ],
    timeComplexity: 'O(log n) - halving search space',
    spaceComplexity: 'O(1) for iterative, O(log n) for recursive',
    realWorldUse: [
      'Database index lookups',
      'Version control bisect',
      'Load balancing decisions',
      'Game AI difficulty tuning'
    ],
    practiceProblems: [
      { title: 'Find Minimum in Rotated Array', hint: 'Compare mid with right to determine rotation point' },
      { title: 'Koko Eating Bananas', hint: 'Binary search on the eating speed, check if can finish in time' }
    ]
  },

  'p-dp': {
    id: 'p-dp',
    conceptExplanation: 'Dynamic Programming breaks problems into overlapping subproblems with optimal substructure. Instead of recomputing, we store results (memoization) or build bottom-up (tabulation). The key is identifying the "state" - what information uniquely determines a subproblem.',
    logicWalkthrough: [
      'Identify the state variables - what changes between subproblems?',
      'Write the recurrence relation - how do smaller solutions combine?',
      'Determine base cases - smallest subproblems with known answers',
      'Choose direction - top-down (recursive + memo) or bottom-up (iterative)',
      'Optimize space if possible - often only need previous row/value'
    ],
    demoCode: `// Longest Increasing Subsequence
function lengthOfLIS(nums: number[]): number {
    if (nums.length === 0) return 0;
    
    // dp[i] = length of LIS ending at index i
    const dp = new Array(nums.length).fill(1);
    let maxLen = 1;
    
    for (let i = 1; i < nums.length; i++) {
        for (let j = 0; j < i; j++) {
            if (nums[j] < nums[i]) {
                dp[i] = Math.max(dp[i], dp[j] + 1);
            }
        }
        maxLen = Math.max(maxLen, dp[i]);
    }
    
    return maxLen;
}
// Time: O(n²), Space: O(n)
// Can optimize to O(n log n) with binary search`,
    commonMistakes: [
      'Wrong state definition',
      'Missing base cases',
      'Incorrect recurrence relation',
      'Not handling negative numbers or zeros'
    ],
    timeComplexity: 'Varies - O(n) to O(n³) depending on state dimensions',
    spaceComplexity: 'O(n) to O(n²), often reducible',
    realWorldUse: [
      'Route optimization',
      'Resource allocation',
      'Spell checkers (edit distance)',
      'Financial portfolio optimization'
    ],
    practiceProblems: [
      { title: 'Coin Change', hint: 'State is amount, try each coin denomination' },
      { title: 'House Robber', hint: 'dp[i] = max(dp[i-1], dp[i-2] + nums[i])' }
    ]
  },

  'p-gp': {
    id: 'p-gp',
    conceptExplanation: 'Graphs model relationships between entities. DFS explores as deep as possible before backtracking, ideal for path finding and connectivity. BFS explores level by level, perfect for shortest paths in unweighted graphs. The choice depends on what you are searching for.',
    logicWalkthrough: [
      'Build the graph representation - adjacency list is usually best',
      'Track visited nodes to avoid cycles and infinite loops',
      'Choose DFS for: paths, cycles, connectivity, topological sort',
      'Choose BFS for: shortest path, level-order, nearest neighbors',
      'Consider edge cases: disconnected components, self-loops'
    ],
    demoCode: `// Number of Islands (DFS)
function numIslands(grid: string[][]): number {
    if (!grid.length) return 0;
    
    const rows = grid.length, cols = grid[0].length;
    let count = 0;
    
    function dfs(r: number, c: number): void {
        if (r < 0 || r >= rows || c < 0 || c >= cols) return;
        if (grid[r][c] !== '1') return;
        
        grid[r][c] = '0';  // Mark visited
        
        dfs(r + 1, c);
        dfs(r - 1, c);
        dfs(r, c + 1);
        dfs(r, c - 1);
    }
    
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (grid[r][c] === '1') {
                count++;
                dfs(r, c);
            }
        }
    }
    
    return count;
}
// Time: O(m * n), Space: O(m * n) worst case for recursion`,
    commonMistakes: [
      'Forgetting to mark nodes as visited',
      'Stack overflow with deep recursion',
      'Not handling disconnected components',
      'Wrong graph construction'
    ],
    timeComplexity: 'O(V + E) where V is vertices, E is edges',
    spaceComplexity: 'O(V) for visited set and queue/stack',
    realWorldUse: [
      'Social network analysis',
      'GPS navigation',
      'Network routing',
      'Dependency resolution'
    ],
    practiceProblems: [
      { title: 'Course Schedule', hint: 'Detect cycle in directed graph using DFS colors' },
      { title: 'Clone Graph', hint: 'BFS/DFS with map from old to new nodes' }
    ]
  },

  // State Tracking / Kadane's
  'p-st': {
    id: 'p-st',
    conceptExplanation: 'State tracking maintains running values to avoid recomputation. Kadane\'s algorithm tracks the maximum sum ending at each position. The key insight is that the best solution ending at position i either extends the previous solution or starts fresh at i.',
    logicWalkthrough: [
      'Identify what state needs to be tracked - min/max values seen so far',
      'Define the transition - how does state update with each element?',
      'Kadane: maxEndingHere = max(element, maxEndingHere + element)',
      'For products, track both max and min (negatives can become positive)',
      'Update global answer after each state transition'
    ],
    demoCode: `// Maximum Subarray (Kadane's Algorithm)
function maxSubArray(nums: number[]): number {
    let maxEndingHere = nums[0];
    let maxSoFar = nums[0];
    
    for (let i = 1; i < nums.length; i++) {
        // Either extend previous subarray or start new one
        maxEndingHere = Math.max(nums[i], maxEndingHere + nums[i]);
        maxSoFar = Math.max(maxSoFar, maxEndingHere);
    }
    
    return maxSoFar;
}
// Time: O(n), Space: O(1)`,
    commonMistakes: [
      'Not handling all negative arrays',
      'Resetting state incorrectly',
      'Forgetting to track min for product problems',
      'Off-by-one in state initialization'
    ],
    timeComplexity: 'O(n) single pass',
    spaceComplexity: 'O(1) - only tracking current and best',
    realWorldUse: [
      'Stock trading (buy low, sell high)',
      'Signal processing',
      'Financial analysis',
      'Performance optimization'
    ],
    practiceProblems: [
      { title: 'Best Time to Buy and Sell Stock', hint: 'Track minimum price seen, calculate profit at each point' },
      { title: 'Maximum Product Subarray', hint: 'Track both max and min products (negatives flip)' }
    ]
  },

  // Greedy
  'p-gr': {
    id: 'p-gr',
    conceptExplanation: 'Greedy algorithms make locally optimal choices hoping for a global optimum. They work when the problem has optimal substructure and greedy choice property. The key is proving that local choices don\'t preclude better global solutions.',
    logicWalkthrough: [
      'Identify if greedy choice property holds - will local optima lead to global?',
      'Define the greedy criterion - what makes a choice "best" locally?',
      'Process elements in the right order - often need to sort first',
      'Make the greedy choice and update state',
      'Verify correctness by considering counterexamples'
    ],
    demoCode: `// Jump Game - Can you reach the last index?
function canJump(nums: number[]): boolean {
    let maxReach = 0;
    
    for (let i = 0; i < nums.length; i++) {
        // Can't reach this position
        if (i > maxReach) return false;
        
        // Update max reachable position
        maxReach = Math.max(maxReach, i + nums[i]);
        
        // Already can reach the end
        if (maxReach >= nums.length - 1) return true;
    }
    
    return true;
}
// Time: O(n), Space: O(1)`,
    commonMistakes: [
      'Using greedy when it doesn\'t work (need DP)',
      'Wrong sorting criteria',
      'Not handling edge cases (empty, single element)',
      'Incorrect greedy choice'
    ],
    timeComplexity: 'O(n) or O(n log n) if sorting needed',
    spaceComplexity: 'O(1) typically',
    realWorldUse: [
      'Scheduling problems',
      'Resource allocation',
      'Network routing',
      'Compression algorithms'
    ],
    practiceProblems: [
      { title: 'Gas Station', hint: 'Track deficit and current surplus, start point matters' },
      { title: 'Task Scheduler', hint: 'Most frequent task determines minimum idle slots' }
    ]
  },

  // Linked Lists
  'p-ll': {
    id: 'p-ll',
    conceptExplanation: 'Linked lists are sequential data structures where each node points to the next. Operations that are O(n) in arrays (insert/delete) become O(1) with pointer manipulation. Key techniques: dummy nodes, fast/slow pointers, and careful pointer rewiring.',
    logicWalkthrough: [
      'Use dummy node to simplify head manipulation',
      'Draw out pointer changes before coding',
      'Fast/slow pointers: find middle, detect cycles',
      'Reverse: track prev, curr, next; rewire in order',
      'Handle edge cases: empty list, single node, cycles'
    ],
    demoCode: `// Reverse Linked List
function reverseList(head: ListNode | null): ListNode | null {
    let prev: ListNode | null = null;
    let curr = head;
    
    while (curr !== null) {
        const next = curr.next;  // Save next
        curr.next = prev;        // Reverse pointer
        prev = curr;             // Move prev forward
        curr = next;             // Move curr forward
    }
    
    return prev;
}
// Time: O(n), Space: O(1)

// Detect Cycle (Floyd's Algorithm)
function hasCycle(head: ListNode | null): boolean {
    let slow = head, fast = head;
    
    while (fast !== null && fast.next !== null) {
        slow = slow!.next;
        fast = fast.next.next;
        if (slow === fast) return true;
    }
    
    return false;
}`,
    commonMistakes: [
      'Losing reference to nodes',
      'Incorrect pointer order in reversal',
      'Not handling null properly',
      'Forgetting to return new head'
    ],
    timeComplexity: 'O(n) for traversal operations',
    spaceComplexity: 'O(1) for iterative, O(n) for recursive',
    realWorldUse: [
      'Undo functionality',
      'Memory management',
      'Music playlists',
      'Browser history'
    ],
    practiceProblems: [
      { title: 'Merge Two Sorted Lists', hint: 'Use dummy node, compare and link smaller' },
      { title: 'Remove Nth Node From End', hint: 'Two pointers n apart, when fast hits end, slow is at target' }
    ]
  },

  // Stack & Queue
  'p-sq': {
    id: 'p-sq',
    conceptExplanation: 'Stacks are LIFO (Last-In-First-Out), queues are FIFO (First-In-First-Out). Monotonic stacks maintain elements in sorted order for next greater/smaller element problems. Use stacks for matching pairs, expression evaluation, and backtracking.',
    logicWalkthrough: [
      'Stack: push, pop, peek - think of it as reversing order',
      'Queue: enqueue, dequeue - maintains order',
      'Monotonic stack: pop elements that violate ordering',
      'For "next greater element": iterate backwards or use monotonic stack',
      'Track indices in stack, not values, when position matters'
    ],
    demoCode: `// Valid Parentheses
function isValid(s: string): boolean {
    const stack: string[] = [];
    const pairs: Record<string, string> = {
        ')': '(', '}': '{', ']': '['
    };
    
    for (const char of s) {
        if (char in pairs) {
            if (stack.pop() !== pairs[char]) return false;
        } else {
            stack.push(char);
        }
    }
    
    return stack.length === 0;
}

// Daily Temperatures (Monotonic Stack)
function dailyTemperatures(temperatures: number[]): number[] {
    const result = new Array(temperatures.length).fill(0);
    const stack: number[] = []; // Stores indices
    
    for (let i = 0; i < temperatures.length; i++) {
        while (stack.length && temperatures[i] > temperatures[stack[stack.length - 1]]) {
            const idx = stack.pop()!;
            result[idx] = i - idx;
        }
        stack.push(i);
    }
    
    return result;
}`,
    commonMistakes: [
      'Empty stack check before pop/peek',
      'Using wrong data structure (stack vs queue)',
      'Not clearing stack properly',
      'Incorrect monotonic ordering'
    ],
    timeComplexity: 'O(n) - each element pushed/popped once',
    spaceComplexity: 'O(n) for stack storage',
    realWorldUse: [
      'Expression evaluation',
      'Syntax parsing',
      'Undo/redo systems',
      'BFS/DFS implementations'
    ],
    practiceProblems: [
      { title: 'Min Stack', hint: 'Store pairs of (value, currentMin) or use auxiliary stack' },
      { title: 'Largest Rectangle in Histogram', hint: 'Monotonic stack to find left/right boundaries' }
    ]
  },

  // Trees
  'p-tr': {
    id: 'p-tr',
    conceptExplanation: 'Trees are hierarchical structures with nodes connected by edges. Binary trees have at most 2 children. BST property: left < root < right. Traversals: preorder (root-left-right), inorder (left-root-right), postorder (left-right-root), level-order (BFS).',
    logicWalkthrough: [
      'Choose traversal based on when you need to process the root',
      'Recursive approach: handle null base case, recurse on children',
      'Iterative: use stack for DFS, queue for BFS',
      'BST operations leverage the ordering property',
      'Track parent or path when needed for LCA problems'
    ],
    demoCode: `// Maximum Depth of Binary Tree
function maxDepth(root: TreeNode | null): number {
    if (!root) return 0;
    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}

// Validate Binary Search Tree
function isValidBST(root: TreeNode | null): boolean {
    function validate(node: TreeNode | null, min: number, max: number): boolean {
        if (!node) return true;
        if (node.val <= min || node.val >= max) return false;
        return validate(node.left, min, node.val) && 
               validate(node.right, node.val, max);
    }
    return validate(root, -Infinity, Infinity);
}

// Level Order Traversal (BFS)
function levelOrder(root: TreeNode | null): number[][] {
    if (!root) return [];
    const result: number[][] = [];
    const queue: TreeNode[] = [root];
    
    while (queue.length) {
        const level: number[] = [];
        const size = queue.length;
        for (let i = 0; i < size; i++) {
            const node = queue.shift()!;
            level.push(node.val);
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
        result.push(level);
    }
    return result;
}`,
    commonMistakes: [
      'Not handling null/empty tree',
      'Wrong traversal order',
      'Not passing bounds correctly in BST validation',
      'Stack overflow on very deep trees'
    ],
    timeComplexity: 'O(n) - visit each node once',
    spaceComplexity: 'O(h) for recursive (h=height), O(n) for queue',
    realWorldUse: [
      'File systems',
      'DOM manipulation',
      'Database indexing',
      'Decision trees in ML'
    ],
    practiceProblems: [
      { title: 'Invert Binary Tree', hint: 'Swap children recursively' },
      { title: 'Lowest Common Ancestor', hint: 'Node is LCA if one target is left and one is right' }
    ]
  },

  // Heaps / Priority Queue
  'p-hp': {
    id: 'p-hp',
    conceptExplanation: 'Heaps are complete binary trees maintaining the heap property: parent is smaller (min-heap) or larger (max-heap) than children. Priority queues are abstract data types typically implemented with heaps. Perfect for finding k-th element or maintaining sorted order dynamically.',
    logicWalkthrough: [
      'Min-heap: smallest element always at root',
      'Max-heap: largest element always at root',
      'Insert: add at end, bubble up',
      'Extract: remove root, replace with last, bubble down',
      'For k largest: use min-heap of size k'
    ],
    demoCode: `// Kth Largest Element in Array
function findKthLargest(nums: number[], k: number): number {
    // Using min-heap of size k
    const minHeap: number[] = [];
    
    const heapify = () => {
        let i = minHeap.length - 1;
        while (i > 0) {
            const parent = Math.floor((i - 1) / 2);
            if (minHeap[parent] > minHeap[i]) break;
            [minHeap[parent], minHeap[i]] = [minHeap[i], minHeap[parent]];
            i = parent;
        }
    };
    
    for (const num of nums) {
        if (minHeap.length < k) {
            minHeap.push(num);
            heapify();
        } else if (num > minHeap[0]) {
            minHeap[0] = num;
            // Bubble down...
        }
    }
    
    return minHeap[0];
}
// Time: O(n log k), Space: O(k)

// Merge K Sorted Lists - use min-heap
// Add first element of each list to heap
// Pop smallest, add its next element
// Continue until heap is empty`,
    commonMistakes: [
      'Using wrong heap type (min vs max)',
      'Not maintaining heap size for k-th element',
      'Incorrect bubble up/down implementation',
      'Forgetting that array index 0 is root'
    ],
    timeComplexity: 'O(log n) insert/extract, O(n) to build heap',
    spaceComplexity: 'O(n) or O(k) for k-element problems',
    realWorldUse: [
      'Task scheduling',
      'Dijkstra\'s algorithm',
      'Median finding in streams',
      'Event-driven simulations'
    ],
    practiceProblems: [
      { title: 'Top K Frequent Elements', hint: 'Count frequencies, then use heap of size k' },
      { title: 'Find Median from Data Stream', hint: 'Use max-heap for lower half, min-heap for upper half' }
    ]
  }
};

// ============================================
// APTITUDE CONTENT
// ============================================

export const APTITUDE_CONTENT: Record<string, PatternContent> = {
  'm-nm': {
    id: 'm-nm',
    conceptExplanation: 'Number systems form the foundation of quantitative aptitude. Understanding divisibility rules, prime factorization, HCF, and LCM enables quick mental math. A number is prime if it has exactly two factors: 1 and itself. Composite numbers can be expressed as products of primes.',
    logicWalkthrough: [
      'Divisibility rules: by 2 (even), by 3 (digit sum divisible by 3), by 5 (ends in 0/5)',
      'Prime factorization: divide by smallest prime repeatedly',
      'HCF = product of common prime factors with lowest powers',
      'LCM = product of all prime factors with highest powers',
      'HCF × LCM = Product of the two numbers'
    ],
    demoCode: `Example: Find HCF and LCM of 24 and 36

24 = 2³ × 3¹
36 = 2² × 3²

HCF = 2² × 3¹ = 4 × 3 = 12 (common factors, lowest powers)
LCM = 2³ × 3² = 8 × 9 = 72 (all factors, highest powers)

Verify: 24 × 36 = 864 = 12 × 72 ✓`,
    commonMistakes: [
      'Confusing HCF with LCM',
      'Missing prime factors',
      'Not reducing fractions completely',
      'Forgetting 1 is not prime'
    ],
    timeComplexity: 'N/A',
    spaceComplexity: 'N/A',
    realWorldUse: [
      'Scheduling problems (LCM)',
      'Distributing items equally (HCF)',
      'Cryptography (primes)',
      'Fraction simplification'
    ],
    practiceProblems: [
      { title: 'Three bells ring at intervals of 4, 6, and 8 minutes. When will they ring together?', hint: 'Find LCM of 4, 6, 8' },
      { title: 'Find the largest number that divides 70 and 125 leaving remainders 5 and 8', hint: 'Find HCF of (70-5) and (125-8)' }
    ]
  },

  'm-pc': {
    id: 'm-pc',
    conceptExplanation: 'Percentages express parts per hundred. The key is converting between percentage, fraction, and decimal forms. Successive percentage changes multiply: a 20% increase followed by 10% decrease is 1.2 × 0.9 = 1.08 (8% net increase), not 10%.',
    logicWalkthrough: [
      'Percentage = (Part / Whole) × 100',
      'Increase: New = Original × (1 + p/100)',
      'Decrease: New = Original × (1 - p/100)',
      'Successive changes: multiply the factors',
      'Percentage point vs percentage: 20% to 25% is 5 percentage points but 25% increase'
    ],
    demoCode: `Example: Price increases by 20% then decreases by 20%. Net change?

Let original = 100
After 20% increase: 100 × 1.20 = 120
After 20% decrease: 120 × 0.80 = 96

Net change = (96 - 100) / 100 × 100 = -4%

Formula: (1 + 0.20)(1 - 0.20) - 1 = 1.20 × 0.80 - 1 = 0.96 - 1 = -0.04 = -4%`,
    commonMistakes: [
      'Adding/subtracting percentages directly',
      'Confusing base value changes',
      'Percentage point vs percentage change',
      'Order matters in successive changes (sometimes)'
    ],
    timeComplexity: 'N/A',
    spaceComplexity: 'N/A',
    realWorldUse: [
      'Discount calculations',
      'Tax computations',
      'Growth rates',
      'Statistical analysis'
    ],
    practiceProblems: [
      { title: 'If A is 20% more than B, B is what percent less than A?', hint: 'If B = 100, A = 120. Diff = 20, so 20/120 × 100' },
      { title: 'Population grows 10% annually. Growth in 2 years?', hint: '1.10 × 1.10 = 1.21, so 21% growth' }
    ]
  },

  'm-wr': {
    id: 'm-wr',
    conceptExplanation: 'Work-rate problems deal with rates of completing tasks. If A does work in X days, their rate is 1/X per day. Combined rates add: if A and B work together, rate = 1/X + 1/Y. Inverse relationships: more workers = less time (assuming same efficiency).',
    logicWalkthrough: [
      'Work = Rate × Time',
      'Rate = 1 / Time to complete alone',
      'Combined rate = sum of individual rates',
      'For pipes: filling rate is positive, emptying is negative',
      'Efficiency ratio problems: rate proportional to efficiency'
    ],
    demoCode: `Example: A completes in 10 days, B in 15 days. Together?

Rate of A = 1/10 per day
Rate of B = 1/15 per day

Combined rate = 1/10 + 1/15 = 3/30 + 2/30 = 5/30 = 1/6 per day

Time together = 1 / (1/6) = 6 days

Alternative: LCM method
LCM(10, 15) = 30 units of work
A does 3 units/day, B does 2 units/day
Together: 5 units/day
Time = 30/5 = 6 days`,
    commonMistakes: [
      'Adding times instead of rates',
      'Forgetting to convert back from rate to time',
      'Not handling partial work correctly',
      'Mixing up who does what portion'
    ],
    timeComplexity: 'N/A',
    spaceComplexity: 'N/A',
    realWorldUse: [
      'Project planning',
      'Resource allocation',
      'Manufacturing schedules',
      'Team productivity'
    ],
    practiceProblems: [
      { title: 'A and B together take 12 days. A alone takes 20 days. B alone?', hint: '1/12 - 1/20 = 1/B' },
      { title: 'Pipe A fills in 6 hrs, B empties in 8 hrs. Time to fill?', hint: 'Net rate = 1/6 - 1/8' }
    ]
  },

  'm-sp': {
    id: 'm-sp',
    conceptExplanation: 'Speed, Time, and Distance are related by D = S × T. Relative speed concepts: same direction = difference of speeds; opposite direction = sum of speeds. Average speed over equal distances is the harmonic mean, not arithmetic mean.',
    logicWalkthrough: [
      'Distance = Speed × Time',
      'Relative speed (same direction) = |S₁ - S₂|',
      'Relative speed (opposite direction) = S₁ + S₂',
      'Average speed = Total Distance / Total Time',
      'For equal distances: Avg speed = 2ab/(a+b) where a, b are speeds'
    ],
    demoCode: `Example: A travels 100 km at 50 km/h, then 100 km at 25 km/h. Average speed?

Time for first 100 km = 100/50 = 2 hours
Time for second 100 km = 100/25 = 4 hours
Total time = 6 hours
Total distance = 200 km

Average speed = 200/6 = 33.33 km/h

Formula verification: 2×50×25/(50+25) = 2500/75 = 33.33 km/h ✓

Note: Arithmetic mean would be (50+25)/2 = 37.5 (WRONG!)`,
    commonMistakes: [
      'Using arithmetic mean for average speed',
      'Confusing relative speeds',
      'Not converting units consistently',
      'Forgetting direction in relative motion'
    ],
    timeComplexity: 'N/A',
    spaceComplexity: 'N/A',
    realWorldUse: [
      'Travel planning',
      'Race timing',
      'Physics problems',
      'Traffic analysis'
    ],
    practiceProblems: [
      { title: 'Two trains 100 km apart approach each other at 40 and 60 km/h. When do they meet?', hint: 'Relative speed = 100 km/h, time = 100/100 = 1 hour' },
      { title: 'A car covers half distance at 40 km/h, rest at 60 km/h. Average speed?', hint: 'Use 2ab/(a+b) formula' }
    ]
  },

  'm-pm': {
    id: 'm-pm',
    conceptExplanation: 'Permutations are arrangements (order matters), Combinations are selections (order does not matter). P(n,r) = n!/(n-r)! counts arrangements of r items from n. C(n,r) = n!/[r!(n-r)!] counts selections. Use multiplication principle for sequential independent choices.',
    logicWalkthrough: [
      'Ask: Does order matter? Yes = Permutation, No = Combination',
      'P(n,r) = n × (n-1) × ... × (n-r+1) = n!/(n-r)!',
      'C(n,r) = P(n,r)/r! = n!/[r!(n-r)!]',
      'Multiplication principle: sequential choices multiply',
      'Circular arrangements: (n-1)! for n objects in a circle'
    ],
    demoCode: `Example: From 5 people, select and arrange 3 in a row. Also just select 3.

Permutation (arrangement):
P(5,3) = 5!/(5-3)! = 5!/2! = 120/2 = 60 ways

Combination (selection):
C(5,3) = 5!/[3!×2!] = 120/[6×2] = 120/12 = 10 ways

Verification: P(5,3) = C(5,3) × 3! = 10 × 6 = 60 ✓

Committee of 3 from 5 = 10 ways (combination)
Line of 3 from 5 = 60 ways (permutation)`,
    commonMistakes: [
      'Using permutation when order does not matter',
      'Forgetting to divide by arrangements in combination',
      'Double counting in complex problems',
      'Not handling identical objects'
    ],
    timeComplexity: 'N/A',
    spaceComplexity: 'N/A',
    realWorldUse: [
      'Password possibilities',
      'Lottery probabilities',
      'Team formations',
      'Tournament scheduling'
    ],
    practiceProblems: [
      { title: 'How many 4-digit numbers with no repeated digits?', hint: '9 × 9 × 8 × 7 (first digit cannot be 0)' },
      { title: 'Select 2 boys from 5 and 3 girls from 4', hint: 'C(5,2) × C(4,3)' }
    ]
  }
};

// ============================================
// COMMUNICATION CONTENT
// ============================================

export const COMM_CONTENT: Record<string, PatternContent> = {
  'f-star': {
    id: 'f-star',
    conceptExplanation: 'The STAR method structures behavioral interview answers: Situation (context), Task (your responsibility), Action (what YOU did), Result (quantifiable outcome). It prevents rambling and ensures you highlight your specific contributions with measurable impact.',
    logicWalkthrough: [
      'Situation (20%): Set the scene briefly - company, project, challenge',
      'Task (20%): Clarify YOUR specific role and responsibility',
      'Action (40%): Detail the steps YOU took - this is the meat',
      'Result (20%): Quantify the outcome - numbers, percentages, impact',
      'Keep total answer to 2-3 minutes, practice timing'
    ],
    demoCode: `Example: "Tell me about a time you improved a process"

SITUATION: "At my previous company, our deployment process took 
4 hours and required manual intervention at multiple stages."

TASK: "As the senior developer, I was tasked with reducing 
deployment time and improving reliability."

ACTION: "I analyzed our pipeline and identified three bottlenecks. 
I implemented automated testing, containerized our services using 
Docker, and set up CI/CD with GitHub Actions. I also documented 
the new process and trained the team."

RESULT: "Deployment time reduced from 4 hours to 20 minutes - 
a 92% improvement. We went from 1-2 failed deployments per week 
to zero in three months. This saved approximately 15 developer-hours 
weekly and improved team morale significantly."`,
    commonMistakes: [
      'Using "we" instead of "I" - focus on YOUR actions',
      'Skipping the result or not quantifying',
      'Too much situation, not enough action',
      'Negative examples without growth shown'
    ],
    timeComplexity: 'N/A',
    spaceComplexity: 'N/A',
    realWorldUse: [
      'Behavioral interviews',
      'Performance reviews',
      'Project retrospectives',
      'Professional networking'
    ],
    practiceProblems: [
      { title: 'Tell me about a conflict with a colleague', hint: 'Focus on resolution and what you learned' },
      { title: 'Describe a time you failed', hint: 'Show ownership, learning, and changed behavior' }
    ]
  },

  'f-proj': {
    id: 'f-proj',
    conceptExplanation: 'Project discussions reveal your technical depth and communication skills. Structure: Problem → Solution → Architecture → Challenges → Results. Be ready to dive deep into any layer. Prepare diagrams mentally and be able to explain trade-offs made.',
    logicWalkthrough: [
      'Problem: What business/user problem did you solve?',
      'Solution: High-level approach and why you chose it',
      'Architecture: Components, data flow, technologies used',
      'Challenges: Technical obstacles and how you overcame them',
      'Results: Impact metrics, learnings, what you would do differently'
    ],
    demoCode: `Project Discussion Framework:

1. ELEVATOR PITCH (30 seconds)
"I built a real-time analytics dashboard that processes 1M events/day,
reducing our reporting time from 24 hours to under 5 minutes."

2. ARCHITECTURE (if asked)
"The system uses Kafka for event ingestion, Spark for processing,
and Redis for caching frequently accessed metrics. The frontend
is React with D3.js for visualizations."

3. YOUR CONTRIBUTION
"I designed the data pipeline, implemented the Spark jobs, and
optimized queries that were bottlenecking performance."

4. CHALLENGES
"The main challenge was handling data skew in our Spark jobs.
I implemented custom partitioning based on user segments which
improved processing time by 60%."

5. RESULTS
"Response time: 24hrs → 5min
Processing capacity: 100K → 1M events/day
Error rate: 5% → 0.1%"`,
    commonMistakes: [
      'Not knowing your project deeply enough',
      'Unable to explain why certain decisions were made',
      'No quantifiable impact',
      'Cannot discuss alternatives or trade-offs'
    ],
    timeComplexity: 'N/A',
    spaceComplexity: 'N/A',
    realWorldUse: [
      'Technical interviews',
      'Design discussions',
      'Documentation',
      'Team onboarding'
    ],
    practiceProblems: [
      { title: 'Walk me through your most complex project', hint: 'Start high-level, offer to dive deep into any area' },
      { title: 'What would you do differently?', hint: 'Shows self-reflection and growth mindset' }
    ]
  },

  'f-intro': {
    id: 'f-intro',
    conceptExplanation: 'Your self-introduction is your personal pitch - Present (current role), Past (relevant experience), Future (why this opportunity). Keep it to 2 minutes, focus on highlights relevant to the role, and end with a hook that connects to the position.',
    logicWalkthrough: [
      'Present: Current role and 1-2 key responsibilities or achievements',
      'Past: Relevant experience, skills developed, major accomplishments',
      'Future: Why this role/company excites you, how you can contribute',
      'Keep it conversational, not a resume recitation',
      'Tailor to the specific role and company'
    ],
    demoCode: `Self Introduction Template:

"Hi, I'm [Name], currently a [Role] at [Company] where I [key responsibility 
and achievement with numbers].

Previously, I worked at [Company] where I [relevant experience that builds 
to current skills]. This is where I developed my expertise in [key skill 
relevant to target role].

I'm particularly excited about [Company/Role] because [specific reason 
showing research]. I believe my experience in [relevant skill] would 
allow me to [specific contribution you can make].

I'm looking forward to discussing how I can contribute to [specific 
project/team/goal]."

Example:
"Hi, I'm Alex, currently a full-stack developer at TechCorp where I lead 
a team of 5 building customer-facing applications that serve 2M users.

I started my career at a startup where I learned to wear many hats - 
from backend development to DevOps. This is where I fell in love with 
building scalable systems.

I'm excited about this opportunity at your company because of your 
focus on developer experience and your recent work on AI-powered tools. 
I believe my experience building and scaling applications would let me 
contribute meaningfully to your platform team."`,
    commonMistakes: [
      'Too long (over 2 minutes)',
      'Reciting resume chronologically',
      'Not tailored to the role',
      'No clear connection to why you want the job'
    ],
    timeComplexity: 'N/A',
    spaceComplexity: 'N/A',
    realWorldUse: [
      'Job interviews',
      'Networking events',
      'LinkedIn summaries',
      'Professional introductions'
    ],
    practiceProblems: [
      { title: 'Practice your intro in 60 seconds, 90 seconds, and 2 minutes', hint: 'Different contexts need different lengths' },
      { title: 'Tailor your intro for 3 different companies', hint: 'Research and customize the "Future" section' }
    ]
  }
};

// Helper function to get content by ID
export function getPatternContent(patternId: string): PatternContent | undefined {
  return DSA_CONTENT[patternId] || APTITUDE_CONTENT[patternId] || COMM_CONTENT[patternId];
}

// Generate a practice question from static content
export function generateStaticQuestion(patternId: string): {
  problem: string;
  conceptExplanation: string;
  logicWalkthrough: string[];
  demoCode: string;
  options?: string[];
} | null {
  const content = getPatternContent(patternId);
  if (!content) return null;

  const practice = content.practiceProblems[Math.floor(Math.random() * content.practiceProblems.length)];
  
  return {
    problem: practice.title,
    conceptExplanation: content.conceptExplanation,
    logicWalkthrough: content.logicWalkthrough,
    demoCode: content.demoCode,
  };
}
