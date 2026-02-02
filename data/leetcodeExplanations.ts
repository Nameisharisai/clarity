// Comprehensive LeetCode Problem Explanations
// Each problem includes detailed logic, approach, complexity analysis, and code

export interface ProblemExplanation {
  id: string;
  title: string;
  difficulty: string;
  category: string;
  problemStatement: string;
  approach: string;
  intuition: string;
  algorithm: string[];
  timeComplexity: string;
  spaceComplexity: string;
  code: string;
  dryRun: string;
  commonMistakes: string[];
  relatedProblems: string[];
  tips: string[];
}

export const LEETCODE_EXPLANATIONS: Record<string, ProblemExplanation> = {
  // ============================================
  // ARRAYS & STRINGS
  // ============================================
  'lc-217': {
    id: 'lc-217',
    title: 'Contains Duplicate',
    difficulty: 'Easy',
    category: 'Arrays',
    problemStatement: 'Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.',
    approach: 'Use a HashSet to track seen elements. As we iterate, if we encounter an element already in the set, we found a duplicate.',
    intuition: 'A HashSet provides O(1) lookup time. We trade O(n) space for O(n) time instead of O(n²) brute force comparison.',
    algorithm: [
      'Create an empty HashSet',
      'Iterate through each element in the array',
      'For each element, check if it exists in the set',
      'If it exists, return true (duplicate found)',
      'If not, add it to the set',
      'If loop completes, return false (no duplicates)'
    ],
    timeComplexity: 'O(n) - single pass through array, O(1) set operations',
    spaceComplexity: 'O(n) - worst case, all elements are unique',
    code: `function containsDuplicate(nums: number[]): boolean {
    const seen = new Set<number>();
    
    for (const num of nums) {
        if (seen.has(num)) {
            return true;  // Duplicate found!
        }
        seen.add(num);
    }
    
    return false;  // No duplicates
}

// Alternative: One-liner using Set size
function containsDuplicateOneLiner(nums: number[]): boolean {
    return new Set(nums).size !== nums.length;
}`,
    dryRun: `Input: [1, 2, 3, 1]

Step 1: num = 1, seen = {}, 1 not in seen → add 1, seen = {1}
Step 2: num = 2, seen = {1}, 2 not in seen → add 2, seen = {1, 2}
Step 3: num = 3, seen = {1, 2}, 3 not in seen → add 3, seen = {1, 2, 3}
Step 4: num = 1, seen = {1, 2, 3}, 1 IS in seen → return true

Output: true (duplicate 1 found)`,
    commonMistakes: [
      'Using nested loops O(n²) instead of HashSet',
      'Forgetting to handle empty array',
      'Using array.includes() which is O(n) per check'
    ],
    relatedProblems: ['Contains Duplicate II', 'Contains Duplicate III', 'Find All Duplicates'],
    tips: [
      'HashSet is your friend for duplicate detection',
      'Consider sorting first if you need to find which elements are duplicates',
      'For limited value ranges, consider using array as hash'
    ]
  },

  'lc-1': {
    id: 'lc-1',
    title: 'Two Sum',
    difficulty: 'Easy',
    category: 'Arrays',
    problemStatement: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. Each input has exactly one solution.',
    approach: 'Use a HashMap to store each number and its index. For each number, check if (target - number) exists in the map.',
    intuition: 'Instead of checking all pairs O(n²), we can find the complement in O(1) using a hash map.',
    algorithm: [
      'Create a HashMap to store {number: index}',
      'Iterate through array with index',
      'Calculate complement = target - current number',
      'If complement exists in map, return [map[complement], current index]',
      'If not, add current number and index to map',
      'Continue until solution found'
    ],
    timeComplexity: 'O(n) - single pass through array',
    spaceComplexity: 'O(n) - storing up to n elements in map',
    code: `function twoSum(nums: number[], target: number): number[] {
    const map = new Map<number, number>();  // value -> index
    
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        
        if (map.has(complement)) {
            return [map.get(complement)!, i];
        }
        
        map.set(nums[i], i);
    }
    
    return [];  // No solution (shouldn't happen per problem)
}`,
    dryRun: `Input: nums = [2, 7, 11, 15], target = 9

Step 1: i=0, num=2, complement=7, map={}, 7 not in map
        → add 2:0 to map, map={2:0}
        
Step 2: i=1, num=7, complement=2, map={2:0}, 2 IS in map!
        → return [map[2], 1] = [0, 1]

Output: [0, 1] (nums[0] + nums[1] = 2 + 7 = 9)`,
    commonMistakes: [
      'Returning values instead of indices',
      'Using the same element twice',
      'Adding to map before checking complement'
    ],
    relatedProblems: ['3Sum', '4Sum', 'Two Sum II - Sorted Array'],
    tips: [
      'Always clarify: indices or values? Can use same element twice?',
      'For sorted array, use two pointers instead',
      'HashMap pattern is fundamental - master it!'
    ]
  },

  'lc-53': {
    id: 'lc-53',
    title: 'Maximum Subarray',
    difficulty: 'Medium',
    category: 'Dynamic Programming',
    problemStatement: 'Given an integer array nums, find the subarray with the largest sum, and return its sum.',
    approach: "Kadane's Algorithm: Track the maximum sum ending at current position. Either extend previous subarray or start new one.",
    intuition: 'At each position, we decide: is it better to continue the previous subarray or start fresh? The answer depends on whether the previous sum helps or hurts.',
    algorithm: [
      'Initialize maxEndingHere = nums[0], maxSoFar = nums[0]',
      'Iterate from index 1 to end',
      'maxEndingHere = max(nums[i], maxEndingHere + nums[i])',
      'maxSoFar = max(maxSoFar, maxEndingHere)',
      'Return maxSoFar'
    ],
    timeComplexity: 'O(n) - single pass',
    spaceComplexity: 'O(1) - only tracking two variables',
    code: `function maxSubArray(nums: number[]): number {
    let maxEndingHere = nums[0];  // Max sum ending at current position
    let maxSoFar = nums[0];       // Global maximum
    
    for (let i = 1; i < nums.length; i++) {
        // Either extend previous subarray or start new one
        maxEndingHere = Math.max(nums[i], maxEndingHere + nums[i]);
        
        // Update global max
        maxSoFar = Math.max(maxSoFar, maxEndingHere);
    }
    
    return maxSoFar;
}

// Variant: Return the actual subarray
function maxSubArrayWithIndices(nums: number[]): [number, number, number] {
    let maxEndingHere = nums[0];
    let maxSoFar = nums[0];
    let start = 0, end = 0, tempStart = 0;
    
    for (let i = 1; i < nums.length; i++) {
        if (nums[i] > maxEndingHere + nums[i]) {
            maxEndingHere = nums[i];
            tempStart = i;  // Start new subarray
        } else {
            maxEndingHere += nums[i];
        }
        
        if (maxEndingHere > maxSoFar) {
            maxSoFar = maxEndingHere;
            start = tempStart;
            end = i;
        }
    }
    
    return [maxSoFar, start, end];
}`,
    dryRun: `Input: [-2, 1, -3, 4, -1, 2, 1, -5, 4]

i=0: maxEndingHere = -2, maxSoFar = -2
i=1: maxEndingHere = max(1, -2+1) = max(1, -1) = 1, maxSoFar = 1
i=2: maxEndingHere = max(-3, 1-3) = max(-3, -2) = -2, maxSoFar = 1
i=3: maxEndingHere = max(4, -2+4) = max(4, 2) = 4, maxSoFar = 4
i=4: maxEndingHere = max(-1, 4-1) = max(-1, 3) = 3, maxSoFar = 4
i=5: maxEndingHere = max(2, 3+2) = max(2, 5) = 5, maxSoFar = 5
i=6: maxEndingHere = max(1, 5+1) = max(1, 6) = 6, maxSoFar = 6
i=7: maxEndingHere = max(-5, 6-5) = max(-5, 1) = 1, maxSoFar = 6
i=8: maxEndingHere = max(4, 1+4) = max(4, 5) = 5, maxSoFar = 6

Output: 6 (subarray [4, -1, 2, 1])`,
    commonMistakes: [
      'Not handling all negative arrays correctly',
      'Starting with maxSoFar = 0 (fails for all negatives)',
      'Confusing this with subset sum problem'
    ],
    relatedProblems: ['Maximum Product Subarray', 'Best Time to Buy and Sell Stock', 'Maximum Circular Subarray'],
    tips: [
      'Kadane\'s is a special case of DP with O(1) space',
      'The key insight: at each position, make a binary choice',
      'Practice variations: circular array, 2D matrix'
    ]
  },

  'lc-121': {
    id: 'lc-121',
    title: 'Best Time to Buy and Sell Stock',
    difficulty: 'Easy',
    category: 'Dynamic Programming',
    problemStatement: 'Given an array prices where prices[i] is the price of a stock on day i, find the maximum profit from one transaction (buy one, sell one).',
    approach: 'Track the minimum price seen so far. At each day, calculate potential profit if we sell today.',
    intuition: 'We want to buy at the lowest point before a high point. Track running minimum and calculate profit at each step.',
    algorithm: [
      'Initialize minPrice = Infinity, maxProfit = 0',
      'Iterate through each price',
      'If price < minPrice, update minPrice',
      'Else, calculate profit = price - minPrice',
      'Update maxProfit if current profit is higher',
      'Return maxProfit'
    ],
    timeComplexity: 'O(n) - single pass',
    spaceComplexity: 'O(1) - only tracking two variables',
    code: `function maxProfit(prices: number[]): number {
    let minPrice = Infinity;
    let maxProfit = 0;
    
    for (const price of prices) {
        if (price < minPrice) {
            minPrice = price;  // Found new minimum
        } else {
            // Calculate profit if we sell today
            const profit = price - minPrice;
            maxProfit = Math.max(maxProfit, profit);
        }
    }
    
    return maxProfit;
}

// One-pass cleaner version
function maxProfitClean(prices: number[]): number {
    let minPrice = Infinity;
    let maxProfit = 0;
    
    for (const price of prices) {
        minPrice = Math.min(minPrice, price);
        maxProfit = Math.max(maxProfit, price - minPrice);
    }
    
    return maxProfit;
}`,
    dryRun: `Input: [7, 1, 5, 3, 6, 4]

Day 0: price=7, minPrice=7, maxProfit=0
Day 1: price=1, minPrice=1, maxProfit=0 (new min found)
Day 2: price=5, profit=5-1=4, maxProfit=4
Day 3: price=3, profit=3-1=2, maxProfit=4
Day 4: price=6, profit=6-1=5, maxProfit=5
Day 5: price=4, profit=4-1=3, maxProfit=5

Output: 5 (buy at 1, sell at 6)`,
    commonMistakes: [
      'Trying to find max and min separately (order matters!)',
      'Returning negative profit instead of 0',
      'Using nested loops O(n²)'
    ],
    relatedProblems: ['Best Time to Buy and Sell Stock II', 'III', 'IV'],
    tips: [
      'This is a simplified Kadane\'s algorithm',
      'Key insight: min must come before max in time',
      'For multiple transactions, use state machine DP'
    ]
  },

  'lc-3': {
    id: 'lc-3',
    title: 'Longest Substring Without Repeating Characters',
    difficulty: 'Medium',
    category: 'Sliding Window',
    problemStatement: 'Given a string s, find the length of the longest substring without repeating characters.',
    approach: 'Sliding window with a HashMap tracking last seen position of each character. Shrink window when duplicate found.',
    intuition: 'Maintain a window of unique characters. When we see a repeat, jump the left boundary past the previous occurrence.',
    algorithm: [
      'Use two pointers (left, right) for window',
      'HashMap stores char -> last seen index',
      'For each char at right:',
      '  - If char seen and within window, move left past it',
      '  - Update last seen position',
      '  - Update max length',
      'Return max length'
    ],
    timeComplexity: 'O(n) - each character visited at most twice',
    spaceComplexity: 'O(min(n, alphabet)) - HashMap size',
    code: `function lengthOfLongestSubstring(s: string): number {
    const lastSeen = new Map<string, number>();
    let maxLength = 0;
    let left = 0;
    
    for (let right = 0; right < s.length; right++) {
        const char = s[right];
        
        // If char seen and within current window, shrink window
        if (lastSeen.has(char) && lastSeen.get(char)! >= left) {
            left = lastSeen.get(char)! + 1;
        }
        
        lastSeen.set(char, right);
        maxLength = Math.max(maxLength, right - left + 1);
    }
    
    return maxLength;
}

// Alternative using Set (simpler but less efficient)
function lengthOfLongestSubstringSet(s: string): number {
    const window = new Set<string>();
    let maxLength = 0;
    let left = 0;
    
    for (let right = 0; right < s.length; right++) {
        while (window.has(s[right])) {
            window.delete(s[left]);
            left++;
        }
        window.add(s[right]);
        maxLength = Math.max(maxLength, right - left + 1);
    }
    
    return maxLength;
}`,
    dryRun: `Input: "abcabcbb"

right=0: char='a', left=0, lastSeen={a:0}, len=1, maxLen=1
right=1: char='b', left=0, lastSeen={a:0,b:1}, len=2, maxLen=2
right=2: char='c', left=0, lastSeen={a:0,b:1,c:2}, len=3, maxLen=3
right=3: char='a', a at 0 >= left(0), left=1
         lastSeen={a:3,b:1,c:2}, len=3, maxLen=3
right=4: char='b', b at 1 >= left(1), left=2
         lastSeen={a:3,b:4,c:2}, len=3, maxLen=3
right=5: char='c', c at 2 >= left(2), left=3
         lastSeen={a:3,b:4,c:5}, len=3, maxLen=3
right=6: char='b', b at 4 >= left(3), left=5
         lastSeen={a:3,b:6,c:5}, len=2, maxLen=3
right=7: char='b', b at 6 >= left(5), left=7
         lastSeen={a:3,b:7,c:5}, len=1, maxLen=3

Output: 3 ("abc")`,
    commonMistakes: [
      'Not checking if previous occurrence is within current window',
      'Off-by-one errors in length calculation',
      'Using O(n) shrinking instead of O(1) jump'
    ],
    relatedProblems: ['Longest Substring with At Most K Distinct', 'Minimum Window Substring'],
    tips: [
      'HashMap gives O(1) jump vs Set\'s O(k) shrink',
      'The condition lastSeen[char] >= left is crucial',
      'Practice the sliding window template'
    ]
  },

  'lc-206': {
    id: 'lc-206',
    title: 'Reverse Linked List',
    difficulty: 'Easy',
    category: 'Linked List',
    problemStatement: 'Given the head of a singly linked list, reverse the list and return the reversed list.',
    approach: 'Iteratively change next pointers. Track prev, curr, next. Point curr.next to prev, then advance all pointers.',
    intuition: 'We need to reverse the direction of each pointer. Save the next node before overwriting, then rewire.',
    algorithm: [
      'Initialize prev = null, curr = head',
      'While curr is not null:',
      '  - Save next = curr.next',
      '  - Reverse pointer: curr.next = prev',
      '  - Move prev to curr',
      '  - Move curr to saved next',
      'Return prev (new head)'
    ],
    timeComplexity: 'O(n) - visit each node once',
    spaceComplexity: 'O(1) - only using pointers',
    code: `function reverseList(head: ListNode | null): ListNode | null {
    let prev: ListNode | null = null;
    let curr = head;
    
    while (curr !== null) {
        const next = curr.next;  // Save next
        curr.next = prev;        // Reverse pointer
        prev = curr;             // Move prev forward
        curr = next;             // Move curr forward
    }
    
    return prev;  // New head
}

// Recursive approach
function reverseListRecursive(head: ListNode | null): ListNode | null {
    // Base case: empty list or single node
    if (head === null || head.next === null) {
        return head;
    }
    
    // Reverse the rest of the list
    const newHead = reverseListRecursive(head.next);
    
    // Make next node point back to current
    head.next.next = head;
    head.next = null;
    
    return newHead;
}`,
    dryRun: `Input: 1 -> 2 -> 3 -> 4 -> 5 -> null

Initial: prev=null, curr=1

Step 1: next=2, 1.next=null, prev=1, curr=2
        null <- 1  2 -> 3 -> 4 -> 5

Step 2: next=3, 2.next=1, prev=2, curr=3
        null <- 1 <- 2  3 -> 4 -> 5

Step 3: next=4, 3.next=2, prev=3, curr=4
        null <- 1 <- 2 <- 3  4 -> 5

Step 4: next=5, 4.next=3, prev=4, curr=5
        null <- 1 <- 2 <- 3 <- 4  5

Step 5: next=null, 5.next=4, prev=5, curr=null
        null <- 1 <- 2 <- 3 <- 4 <- 5

Output: 5 -> 4 -> 3 -> 2 -> 1 -> null`,
    commonMistakes: [
      'Forgetting to save next before overwriting',
      'Not returning prev (returning curr which is null)',
      'Stack overflow in recursive solution for long lists'
    ],
    relatedProblems: ['Reverse Linked List II', 'Reverse Nodes in k-Group', 'Palindrome Linked List'],
    tips: [
      'Draw it out! Visualize the pointer changes',
      'The order of operations is crucial',
      'Iterative is preferred in interviews (O(1) space)'
    ]
  },

  'lc-20': {
    id: 'lc-20',
    title: 'Valid Parentheses',
    difficulty: 'Easy',
    category: 'Stack',
    problemStatement: 'Given a string s containing just \'(\', \')\', \'{\', \'}\', \'[\' and \']\', determine if the input string is valid.',
    approach: 'Use a stack. Push opening brackets, pop and match for closing brackets. Stack should be empty at end.',
    intuition: 'Last opened bracket must be first closed (LIFO). Stack perfectly models this requirement.',
    algorithm: [
      'Create empty stack',
      'Create mapping: closing -> opening bracket',
      'For each character:',
      '  - If closing bracket:',
      '    - Check if stack top matches, pop if yes',
      '    - Return false if no match',
      '  - If opening bracket: push to stack',
      'Return true if stack is empty'
    ],
    timeComplexity: 'O(n) - single pass through string',
    spaceComplexity: 'O(n) - worst case all opening brackets',
    code: `function isValid(s: string): boolean {
    const stack: string[] = [];
    const pairs: Record<string, string> = {
        ')': '(',
        '}': '{',
        ']': '['
    };
    
    for (const char of s) {
        if (char in pairs) {
            // Closing bracket
            if (stack.length === 0 || stack.pop() !== pairs[char]) {
                return false;
            }
        } else {
            // Opening bracket
            stack.push(char);
        }
    }
    
    return stack.length === 0;
}

// Alternative with explicit handling
function isValidVerbose(s: string): boolean {
    const stack: string[] = [];
    
    for (const char of s) {
        switch (char) {
            case '(':
            case '{':
            case '[':
                stack.push(char);
                break;
            case ')':
                if (stack.pop() !== '(') return false;
                break;
            case '}':
                if (stack.pop() !== '{') return false;
                break;
            case ']':
                if (stack.pop() !== '[') return false;
                break;
        }
    }
    
    return stack.length === 0;
}`,
    dryRun: `Input: "{[()]}"

char='{': opening, push → stack=['{']
char='[': opening, push → stack=['{', '[']
char='(': opening, push → stack=['{', '[', '(']
char=')': closing, pop='(', matches pairs[')']='(' ✓ → stack=['{', '[']
char=']': closing, pop='[', matches pairs[']']='[' ✓ → stack=['{']
char='}': closing, pop='{', matches pairs['}']='{}' ✓ → stack=[]

stack.length === 0? true → return true

Input: "([)]"
char='(': push → stack=['(']
char='[': push → stack=['(', '[']
char=')': pop='[', pairs[')']='(' → '[' !== '(' → return false`,
    commonMistakes: [
      'Not checking for empty stack before pop',
      'Forgetting to check if stack is empty at end',
      'Using wrong bracket mapping direction'
    ],
    relatedProblems: ['Generate Parentheses', 'Longest Valid Parentheses', 'Remove Invalid Parentheses'],
    tips: [
      'Stack is perfect for matching nested structures',
      'Consider edge cases: empty string, only closing, only opening',
      'This pattern applies to HTML tags, expression parsing, etc.'
    ]
  },

  'lc-15': {
    id: 'lc-15',
    title: '3Sum',
    difficulty: 'Medium',
    category: 'Two Pointers',
    problemStatement: 'Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j != k and nums[i] + nums[j] + nums[k] == 0.',
    approach: 'Sort array. Fix one number, then use two pointers on the rest to find pairs that sum to negative of fixed number.',
    intuition: 'Sorting enables two-pointer approach. For each number a, find b + c = -a. Skip duplicates to avoid repeated triplets.',
    algorithm: [
      'Sort the array',
      'For each index i from 0 to n-3:',
      '  - Skip if nums[i] == nums[i-1] (avoid duplicates)',
      '  - Set left = i+1, right = n-1',
      '  - While left < right:',
      '    - Calculate sum = nums[i] + nums[left] + nums[right]',
      '    - If sum == 0: add triplet, skip duplicates, move both pointers',
      '    - If sum < 0: move left pointer right',
      '    - If sum > 0: move right pointer left'
    ],
    timeComplexity: 'O(n²) - sorting O(n log n) + two-pointer for each element',
    spaceComplexity: 'O(1) or O(n) depending on sorting implementation',
    code: `function threeSum(nums: number[]): number[][] {
    const result: number[][] = [];
    nums.sort((a, b) => a - b);  // Sort ascending
    
    for (let i = 0; i < nums.length - 2; i++) {
        // Skip duplicates for first number
        if (i > 0 && nums[i] === nums[i - 1]) continue;
        
        // Early termination: if smallest is positive, no solution
        if (nums[i] > 0) break;
        
        let left = i + 1;
        let right = nums.length - 1;
        
        while (left < right) {
            const sum = nums[i] + nums[left] + nums[right];
            
            if (sum === 0) {
                result.push([nums[i], nums[left], nums[right]]);
                
                // Skip duplicates for second number
                while (left < right && nums[left] === nums[left + 1]) left++;
                // Skip duplicates for third number
                while (left < right && nums[right] === nums[right - 1]) right--;
                
                left++;
                right--;
            } else if (sum < 0) {
                left++;  // Need larger sum
            } else {
                right--;  // Need smaller sum
            }
        }
    }
    
    return result;
}`,
    dryRun: `Input: [-1, 0, 1, 2, -1, -4]
Sorted: [-4, -1, -1, 0, 1, 2]

i=0, nums[i]=-4, target=4:
  left=1(-1), right=5(2), sum=-4-1+2=-3 < 0 → left++
  left=2(-1), right=5(2), sum=-4-1+2=-3 < 0 → left++
  left=3(0), right=5(2), sum=-4+0+2=-2 < 0 → left++
  left=4(1), right=5(2), sum=-4+1+2=-1 < 0 → left++
  left=5, left >= right, done

i=1, nums[i]=-1, target=1:
  left=2(-1), right=5(2), sum=-1-1+2=0 ✓
  result=[[-1,-1,2]]
  skip duplicates, left=3, right=4
  left=3(0), right=4(1), sum=-1+0+1=0 ✓
  result=[[-1,-1,2], [-1,0,1]]

i=2, nums[i]=-1, skip (duplicate)

Output: [[-1,-1,2], [-1,0,1]]`,
    commonMistakes: [
      'Not handling duplicates (returning duplicate triplets)',
      'Forgetting to sort the array first',
      'Off-by-one errors in pointer movement after finding solution'
    ],
    relatedProblems: ['Two Sum', '3Sum Closest', '4Sum'],
    tips: [
      'Sort + Two Pointers is the key pattern',
      'Handle duplicates carefully at all three positions',
      'Early termination optimizations can help'
    ]
  },

  'lc-33': {
    id: 'lc-33',
    title: 'Search in Rotated Sorted Array',
    difficulty: 'Medium',
    category: 'Binary Search',
    problemStatement: 'Given a rotated sorted array and a target, return the index of target, or -1 if not found. Must be O(log n).',
    approach: 'Modified binary search. At each step, one half is always sorted. Check if target is in sorted half, then decide which half to search.',
    intuition: 'Despite rotation, one half is always properly sorted. We can determine which half contains our target using this property.',
    algorithm: [
      'Initialize left = 0, right = n-1',
      'While left <= right:',
      '  - Calculate mid',
      '  - If nums[mid] == target, return mid',
      '  - Determine which half is sorted:',
      '    - If left half sorted (nums[left] <= nums[mid]):',
      '      - If target in left half, search left',
      '      - Else search right',
      '    - Else right half is sorted:',
      '      - If target in right half, search right',
      '      - Else search left',
      'Return -1 if not found'
    ],
    timeComplexity: 'O(log n) - binary search',
    spaceComplexity: 'O(1) - only pointers',
    code: `function search(nums: number[], target: number): number {
    let left = 0;
    let right = nums.length - 1;
    
    while (left <= right) {
        const mid = left + Math.floor((right - left) / 2);
        
        if (nums[mid] === target) {
            return mid;
        }
        
        // Determine which half is sorted
        if (nums[left] <= nums[mid]) {
            // Left half is sorted
            if (nums[left] <= target && target < nums[mid]) {
                // Target is in sorted left half
                right = mid - 1;
            } else {
                // Target is in right half
                left = mid + 1;
            }
        } else {
            // Right half is sorted
            if (nums[mid] < target && target <= nums[right]) {
                // Target is in sorted right half
                left = mid + 1;
            } else {
                // Target is in left half
                right = mid - 1;
            }
        }
    }
    
    return -1;
}`,
    dryRun: `Input: nums = [4,5,6,7,0,1,2], target = 0

left=0, right=6, mid=3, nums[mid]=7
nums[0]=4 <= nums[3]=7 → left half [4,5,6,7] is sorted
target=0 not in [4,7) → search right half
left = 4

left=4, right=6, mid=5, nums[mid]=1
nums[4]=0 <= nums[5]=1 → left half [0,1] is sorted
target=0 in [0,1) → search left half
right = 4

left=4, right=4, mid=4, nums[mid]=0
nums[mid] === target → return 4

Output: 4`,
    commonMistakes: [
      'Using < instead of <= in sorted half check',
      'Not handling the case when mid equals target first',
      'Incorrect boundary checks for target in sorted half'
    ],
    relatedProblems: ['Find Minimum in Rotated Sorted Array', 'Search in Rotated Sorted Array II'],
    tips: [
      'The key insight: one half is ALWAYS sorted',
      'Check which half is sorted, then check if target is there',
      'Be careful with <= vs < in comparisons'
    ]
  },

  'lc-70': {
    id: 'lc-70',
    title: 'Climbing Stairs',
    difficulty: 'Easy',
    category: 'Dynamic Programming',
    problemStatement: 'You can climb 1 or 2 steps at a time. How many distinct ways can you climb n stairs?',
    approach: 'Classic DP / Fibonacci. Ways to reach step n = ways to reach (n-1) + ways to reach (n-2).',
    intuition: 'From step n, I could have come from n-1 (one step) or n-2 (two steps). So total ways = sum of both.',
    algorithm: [
      'Base cases: dp[1] = 1, dp[2] = 2',
      'For i from 3 to n:',
      '  dp[i] = dp[i-1] + dp[i-2]',
      'Return dp[n]',
      'Optimize to O(1) space by only tracking last two values'
    ],
    timeComplexity: 'O(n) - single pass',
    spaceComplexity: 'O(1) - only tracking two variables',
    code: `// O(n) space solution
function climbStairs(n: number): number {
    if (n <= 2) return n;
    
    const dp = new Array(n + 1);
    dp[1] = 1;
    dp[2] = 2;
    
    for (let i = 3; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }
    
    return dp[n];
}

// O(1) space optimized
function climbStairsOptimized(n: number): number {
    if (n <= 2) return n;
    
    let prev2 = 1;  // dp[i-2]
    let prev1 = 2;  // dp[i-1]
    
    for (let i = 3; i <= n; i++) {
        const current = prev1 + prev2;
        prev2 = prev1;
        prev1 = current;
    }
    
    return prev1;
}

// Matrix exponentiation for O(log n) - advanced
function climbStairsMatrix(n: number): number {
    if (n <= 2) return n;
    
    const multiply = (a: number[][], b: number[][]): number[][] => {
        return [
            [a[0][0]*b[0][0] + a[0][1]*b[1][0], a[0][0]*b[0][1] + a[0][1]*b[1][1]],
            [a[1][0]*b[0][0] + a[1][1]*b[1][0], a[1][0]*b[0][1] + a[1][1]*b[1][1]]
        ];
    };
    
    let result = [[1, 0], [0, 1]];  // Identity
    let base = [[1, 1], [1, 0]];    // Fibonacci matrix
    let power = n;
    
    while (power > 0) {
        if (power & 1) result = multiply(result, base);
        base = multiply(base, base);
        power >>= 1;
    }
    
    return result[0][0];
}`,
    dryRun: `Input: n = 5

Using O(1) space:
prev2 = 1 (ways to step 1)
prev1 = 2 (ways to step 2)

i=3: current = 2 + 1 = 3, prev2 = 2, prev1 = 3
i=4: current = 3 + 2 = 5, prev2 = 3, prev1 = 5  
i=5: current = 5 + 3 = 8, prev2 = 5, prev1 = 8

Output: 8

The 8 ways:
1+1+1+1+1, 1+1+1+2, 1+1+2+1, 1+2+1+1, 2+1+1+1,
1+2+2, 2+1+2, 2+2+1`,
    commonMistakes: [
      'Wrong base cases (dp[0] confusion)',
      'Off-by-one in loop bounds',
      'Not optimizing space when asked'
    ],
    relatedProblems: ['Min Cost Climbing Stairs', 'Fibonacci Number', 'House Robber'],
    tips: [
      'This IS Fibonacci in disguise',
      'Recognize the recurrence pattern',
      'Master the space optimization technique'
    ]
  },

  'lc-141': {
    id: 'lc-141',
    title: 'Linked List Cycle',
    difficulty: 'Easy',
    category: 'Linked List',
    problemStatement: 'Given head of a linked list, determine if the list has a cycle.',
    approach: "Floyd's Cycle Detection (Tortoise and Hare). Use slow and fast pointers - if they meet, there's a cycle.",
    intuition: 'If there\'s a cycle, fast pointer will eventually catch up to slow pointer. Like running on a track - faster runner laps slower one.',
    algorithm: [
      'Initialize slow = head, fast = head',
      'While fast and fast.next exist:',
      '  - Move slow one step',
      '  - Move fast two steps',
      '  - If slow == fast, cycle found',
      'If loop ends, no cycle'
    ],
    timeComplexity: 'O(n) - fast pointer catches slow within n steps',
    spaceComplexity: 'O(1) - only two pointers',
    code: `function hasCycle(head: ListNode | null): boolean {
    if (!head || !head.next) return false;
    
    let slow = head;
    let fast = head;
    
    while (fast !== null && fast.next !== null) {
        slow = slow.next!;
        fast = fast.next.next;
        
        if (slow === fast) {
            return true;  // Cycle detected!
        }
    }
    
    return false;  // Fast reached end, no cycle
}

// Alternative: Using HashSet (O(n) space)
function hasCycleHashSet(head: ListNode | null): boolean {
    const seen = new Set<ListNode>();
    let current = head;
    
    while (current !== null) {
        if (seen.has(current)) {
            return true;
        }
        seen.add(current);
        current = current.next;
    }
    
    return false;
}`,
    dryRun: `Input: 3 -> 2 -> 0 -> -4 -> (back to 2)
              ^              |
              |______________|

Initial: slow=3, fast=3

Step 1: slow=2, fast=0
Step 2: slow=0, fast=2 (looped back)
Step 3: slow=-4, fast=0
Step 4: slow=2, fast=2

slow === fast → return true (cycle found!)

No cycle example: 1 -> 2 -> 3 -> null
Step 1: slow=2, fast=3
Step 2: slow=3, fast=null
fast is null → return false`,
    commonMistakes: [
      'Not checking fast.next before accessing fast.next.next',
      'Starting fast at head.next instead of head',
      'Comparing values instead of node references'
    ],
    relatedProblems: ['Linked List Cycle II', 'Happy Number', 'Find the Duplicate Number'],
    tips: [
      'Floyd\'s algorithm is fundamental - memorize it',
      'The O(1) space requirement rules out HashSet',
      'For finding cycle start point, see Linked List Cycle II'
    ]
  },

  'lc-200': {
    id: 'lc-200',
    title: 'Number of Islands',
    difficulty: 'Medium',
    category: 'Graph',
    problemStatement: 'Given a 2D grid of \'1\'s (land) and \'0\'s (water), count the number of islands.',
    approach: 'DFS/BFS from each unvisited land cell. Mark visited cells to avoid counting twice.',
    intuition: 'Each connected component of \'1\'s is an island. When we find a \'1\', explore all connected \'1\'s and mark them visited.',
    algorithm: [
      'Initialize count = 0',
      'For each cell in grid:',
      '  - If cell is \'1\':',
      '    - Increment count',
      '    - DFS/BFS to mark all connected \'1\'s as \'0\' (visited)',
      'Return count'
    ],
    timeComplexity: 'O(m * n) - visit each cell once',
    spaceComplexity: 'O(m * n) - recursion stack in worst case',
    code: `function numIslands(grid: string[][]): number {
    if (!grid.length || !grid[0].length) return 0;
    
    const rows = grid.length;
    const cols = grid[0].length;
    let count = 0;
    
    function dfs(r: number, c: number): void {
        // Boundary and water check
        if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] !== '1') {
            return;
        }
        
        // Mark as visited
        grid[r][c] = '0';
        
        // Explore all 4 directions
        dfs(r + 1, c);  // down
        dfs(r - 1, c);  // up
        dfs(r, c + 1);  // right
        dfs(r, c - 1);  // left
    }
    
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (grid[r][c] === '1') {
                count++;
                dfs(r, c);  // Sink the island
            }
        }
    }
    
    return count;
}

// BFS alternative
function numIslandsBFS(grid: string[][]): number {
    if (!grid.length) return 0;
    
    const rows = grid.length;
    const cols = grid[0].length;
    let count = 0;
    const directions = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (grid[r][c] === '1') {
                count++;
                const queue: [number, number][] = [[r, c]];
                grid[r][c] = '0';
                
                while (queue.length) {
                    const [cr, cc] = queue.shift()!;
                    for (const [dr, dc] of directions) {
                        const nr = cr + dr, nc = cc + dc;
                        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === '1') {
                            queue.push([nr, nc]);
                            grid[nr][nc] = '0';
                        }
                    }
                }
            }
        }
    }
    
    return count;
}`,
    dryRun: `Input:
1 1 0 0 0
1 1 0 0 0
0 0 1 0 0
0 0 0 1 1

Start at (0,0), grid[0][0]='1':
  count = 1
  DFS marks connected '1's as '0':
  (0,0)->(1,0)->(1,1)->(0,1)

After first island:
0 0 0 0 0
0 0 0 0 0
0 0 1 0 0
0 0 0 1 1

Continue to (2,2), grid[2][2]='1':
  count = 2
  DFS: just (2,2) as no neighbors

Continue to (3,3), grid[3][3]='1':
  count = 3
  DFS marks (3,3) and (3,4)

Output: 3`,
    commonMistakes: [
      'Not marking cells as visited before recursive call (infinite loop)',
      'Forgetting to check boundaries',
      'Modifying input (may need to restore or use separate visited array)'
    ],
    relatedProblems: ['Max Area of Island', 'Surrounded Regions', 'Pacific Atlantic Water Flow'],
    tips: [
      'DFS is cleaner, BFS uses more memory for queue',
      'Modifying input saves space but may not be allowed',
      'Union-Find is another valid approach'
    ]
  },

  // ============================================
  // MORE CLASSIC PROBLEMS
  // ============================================
  
  'lc-268': {
    id: 'lc-268',
    title: 'Missing Number',
    difficulty: 'Easy',
    category: 'Arrays',
    problemStatement: 'Given an array nums containing n distinct numbers in the range [0, n], return the only number in the range that is missing from the array.',
    approach: 'Use math formula: sum of 0 to n minus sum of array gives the missing number. Or use XOR - XOR all indices with all values, duplicates cancel out.',
    intuition: 'Sum of 0 to n is n*(n+1)/2. Any missing number means actual sum will differ by exactly that number.',
    algorithm: [
      'Calculate expected sum: n * (n + 1) / 2',
      'Calculate actual sum of array',
      'Return difference (expected - actual)',
      'Alternative: XOR approach - XOR all numbers 0 to n with all array elements'
    ],
    timeComplexity: 'O(n) - single pass through array',
    spaceComplexity: 'O(1) - only using variables',
    code: `function missingNumber(nums: number[]): number {
    const n = nums.length;
    const expectedSum = (n * (n + 1)) / 2;
    const actualSum = nums.reduce((a, b) => a + b, 0);
    return expectedSum - actualSum;
}

// XOR Approach (handles overflow better)
function missingNumberXOR(nums: number[]): number {
    let xor = nums.length;
    for (let i = 0; i < nums.length; i++) {
        xor ^= i ^ nums[i];
    }
    return xor;
}`,
    dryRun: `Input: [3, 0, 1]
n = 3

Math approach:
Expected sum = 3 * 4 / 2 = 6
Actual sum = 3 + 0 + 1 = 4
Missing = 6 - 4 = 2

XOR approach:
xor = 3
i=0: xor = 3 ^ 0 ^ 3 = 0
i=1: xor = 0 ^ 1 ^ 0 = 1
i=2: xor = 1 ^ 2 ^ 1 = 2
Missing = 2`,
    commonMistakes: [
      'Integer overflow with large n (use XOR instead)',
      'Off-by-one errors in sum formula',
      'Forgetting array is 0-indexed'
    ],
    relatedProblems: ['Find All Numbers Disappeared', 'Find the Duplicate Number', 'First Missing Positive'],
    tips: [
      'XOR trick: a ^ a = 0, so duplicates cancel',
      'Math approach is intuitive but watch for overflow',
      'Can also use index as hash (cyclic sort)'
    ]
  },

  'lc-49': {
    id: 'lc-49',
    title: 'Group Anagrams',
    difficulty: 'Medium',
    category: 'Hashing',
    problemStatement: 'Given an array of strings strs, group the anagrams together. You can return the answer in any order.',
    approach: 'Use a HashMap where key is the sorted string (or character count), value is list of anagrams.',
    intuition: 'Anagrams have the same characters, so when sorted they become identical. Use this as the grouping key.',
    algorithm: [
      'Create a HashMap<string, string[]>',
      'For each string, sort its characters to create key',
      'Add original string to the list at that key',
      'Return all values from the HashMap'
    ],
    timeComplexity: 'O(n * k log k) where n is number of strings, k is max string length',
    spaceComplexity: 'O(n * k) - storing all strings',
    code: `function groupAnagrams(strs: string[]): string[][] {
    const map = new Map<string, string[]>();
    
    for (const str of strs) {
        const key = str.split('').sort().join('');
        if (!map.has(key)) {
            map.set(key, []);
        }
        map.get(key)!.push(str);
    }
    
    return Array.from(map.values());
}

// Optimal: Character count as key (O(n * k))
function groupAnagramsOptimal(strs: string[]): string[][] {
    const map = new Map<string, string[]>();
    
    for (const str of strs) {
        const count = new Array(26).fill(0);
        for (const char of str) {
            count[char.charCodeAt(0) - 97]++;
        }
        const key = count.join('#');
        if (!map.has(key)) map.set(key, []);
        map.get(key)!.push(str);
    }
    
    return Array.from(map.values());
}`,
    dryRun: `Input: ["eat", "tea", "tan", "ate", "nat", "bat"]

Processing:
"eat" → sorted: "aet" → map["aet"] = ["eat"]
"tea" → sorted: "aet" → map["aet"] = ["eat", "tea"]
"tan" → sorted: "ant" → map["ant"] = ["tan"]
"ate" → sorted: "aet" → map["aet"] = ["eat", "tea", "ate"]
"nat" → sorted: "ant" → map["ant"] = ["tan", "nat"]
"bat" → sorted: "abt" → map["abt"] = ["bat"]

Output: [["eat","tea","ate"], ["tan","nat"], ["bat"]]`,
    commonMistakes: [
      'Not handling empty strings',
      'Using wrong key generation method',
      'Mutating input strings during sort'
    ],
    relatedProblems: ['Valid Anagram', 'Find All Anagrams in String', 'Permutation in String'],
    tips: [
      'Character count key is faster than sorting',
      'Prime number product can also work as key',
      'Consider unicode if not just lowercase letters'
    ]
  },

  'lc-11': {
    id: 'lc-11',
    title: 'Container With Most Water',
    difficulty: 'Medium',
    category: 'Two Pointers',
    problemStatement: 'Given n non-negative integers representing heights of vertical lines, find two lines that together with the x-axis forms a container containing the most water.',
    approach: 'Use two pointers starting from both ends. Move the pointer with smaller height inward, as this might find a taller line.',
    intuition: 'Width decreases as we move inward, so we need taller lines. Always move the shorter line because keeping it can only decrease area.',
    algorithm: [
      'Initialize left = 0, right = n - 1, maxArea = 0',
      'While left < right:',
      '  Calculate area = min(height[left], height[right]) * (right - left)',
      '  Update maxArea if current area is larger',
      '  Move pointer with smaller height inward'
    ],
    timeComplexity: 'O(n) - single pass with two pointers',
    spaceComplexity: 'O(1) - only using variables',
    code: `function maxArea(height: number[]): number {
    let left = 0;
    let right = height.length - 1;
    let maxArea = 0;
    
    while (left < right) {
        const width = right - left;
        const h = Math.min(height[left], height[right]);
        const area = width * h;
        maxArea = Math.max(maxArea, area);
        
        // Move the shorter line
        if (height[left] < height[right]) {
            left++;
        } else {
            right--;
        }
    }
    
    return maxArea;
}`,
    dryRun: `Input: [1, 8, 6, 2, 5, 4, 8, 3, 7]

left=0, right=8: area = min(1,7) * 8 = 8, maxArea=8
  height[0]=1 < height[8]=7, move left

left=1, right=8: area = min(8,7) * 7 = 49, maxArea=49
  height[1]=8 > height[8]=7, move right

left=1, right=7: area = min(8,3) * 6 = 18, maxArea=49
  height[1]=8 > height[7]=3, move right

left=1, right=6: area = min(8,8) * 5 = 40, maxArea=49
  height[1]=8 = height[6]=8, move right

... continue ...
Output: 49`,
    commonMistakes: [
      'Moving both pointers at once',
      'Using wrong area formula (width * height)',
      'Off-by-one in width calculation'
    ],
    relatedProblems: ['Trapping Rain Water', 'Largest Rectangle in Histogram'],
    tips: [
      'Think about why moving shorter line is optimal',
      'Area depends on shorter line, so keeping it is useless',
      'This greedy approach works because we start with max width'
    ]
  },

  'lc-198': {
    id: 'lc-198',
    title: 'House Robber',
    difficulty: 'Medium',
    category: 'Dynamic Programming',
    problemStatement: 'Given an array representing money in each house, determine the maximum money you can rob without robbing adjacent houses.',
    approach: 'DP where dp[i] = max money robbing houses 0 to i. At each house, choose max of: skip this house (dp[i-1]) or rob this house (dp[i-2] + nums[i]).',
    intuition: 'At each house, you have two choices: rob it (cant rob previous) or skip it (keep previous max). Track the best outcome.',
    algorithm: [
      'Handle base cases: empty array, single house',
      'dp[0] = nums[0], dp[1] = max(nums[0], nums[1])',
      'For each house i from 2 to n-1:',
      '  dp[i] = max(dp[i-1], dp[i-2] + nums[i])',
      'Return dp[n-1]'
    ],
    timeComplexity: 'O(n) - single pass through array',
    spaceComplexity: 'O(1) - only need previous two values',
    code: `function rob(nums: number[]): number {
    if (nums.length === 0) return 0;
    if (nums.length === 1) return nums[0];
    
    let prev2 = nums[0];
    let prev1 = Math.max(nums[0], nums[1]);
    
    for (let i = 2; i < nums.length; i++) {
        const current = Math.max(prev1, prev2 + nums[i]);
        prev2 = prev1;
        prev1 = current;
    }
    
    return prev1;
}`,
    dryRun: `Input: [2, 7, 9, 3, 1]

prev2 = 2 (house 0)
prev1 = max(2, 7) = 7 (best of first 2 houses)

i=2: current = max(7, 2+9) = 11, prev2=7, prev1=11
i=3: current = max(11, 7+3) = 11, prev2=11, prev1=11
i=4: current = max(11, 11+1) = 12, prev2=11, prev1=12

Output: 12 (rob houses 0, 2, 4: 2+9+1=12)`,
    commonMistakes: [
      'Forgetting base cases',
      'Wrong recurrence relation',
      'Using O(n) space when O(1) is possible'
    ],
    relatedProblems: ['House Robber II (circular)', 'House Robber III (tree)', 'Delete and Earn'],
    tips: [
      'This is a classic DP problem - understand the state transition',
      'Space can be optimized since we only need 2 previous values',
      'Think of it as "take or skip" decision at each step'
    ]
  },

  'lc-322': {
    id: 'lc-322',
    title: 'Coin Change',
    difficulty: 'Medium',
    category: 'Dynamic Programming',
    problemStatement: 'Given an array of coin denominations and a target amount, return the fewest number of coins needed to make up that amount. Return -1 if not possible.',
    approach: 'Bottom-up DP where dp[i] = minimum coins to make amount i. For each amount, try all coins and take minimum.',
    intuition: 'Build up from amount 0. For each amount, the answer is 1 + min(dp[amount - coin]) for all valid coins.',
    algorithm: [
      'Create dp array of size amount + 1, filled with Infinity',
      'dp[0] = 0 (0 coins needed for amount 0)',
      'For each amount from 1 to target:',
      '  For each coin, if coin <= amount:',
      '    dp[amount] = min(dp[amount], dp[amount - coin] + 1)',
      'Return dp[amount] if not Infinity, else -1'
    ],
    timeComplexity: 'O(amount * coins) - nested loops',
    spaceComplexity: 'O(amount) - dp array',
    code: `function coinChange(coins: number[], amount: number): number {
    const dp = new Array(amount + 1).fill(Infinity);
    dp[0] = 0;
    
    for (let i = 1; i <= amount; i++) {
        for (const coin of coins) {
            if (coin <= i) {
                dp[i] = Math.min(dp[i], dp[i - coin] + 1);
            }
        }
    }
    
    return dp[amount] === Infinity ? -1 : dp[amount];
}`,
    dryRun: `Input: coins = [1, 2, 5], amount = 11

dp = [0, inf, inf, inf, inf, inf, inf, inf, inf, inf, inf, inf]

i=1: try coins
  coin=1: dp[1] = min(inf, dp[0]+1) = 1
dp = [0, 1, inf, ...]

i=2: 
  coin=1: dp[2] = min(inf, dp[1]+1) = 2
  coin=2: dp[2] = min(2, dp[0]+1) = 1
dp = [0, 1, 1, ...]

... continue ...

Final dp = [0, 1, 1, 2, 2, 1, 2, 2, 3, 3, 2, 3]
Output: dp[11] = 3 (5+5+1)`,
    commonMistakes: [
      'Using -1 instead of Infinity (causes wrong min)',
      'Forgetting dp[0] = 0 base case',
      'Not checking if coin <= amount before using'
    ],
    relatedProblems: ['Coin Change 2 (count ways)', 'Perfect Squares', 'Minimum Cost For Tickets'],
    tips: [
      'Classic unbounded knapsack variant',
      'BFS can also solve this (level = number of coins)',
      'Greedy doesnt work here (counterexample: coins=[1,3,4], amount=6)'
    ]
  }
};

// Helper to get explanation by problem ID
export function getExplanation(id: string): ProblemExplanation | undefined {
  return LEETCODE_EXPLANATIONS[id];
}

// Get all problems for a pattern
export function getPatternProblems(patternId: string): ProblemExplanation[] {
  const prefix = patternId.split('-')[1]; // e.g., 'arr' from 'p-arr'
  return Object.values(LEETCODE_EXPLANATIONS).filter(p => 
    p.category.toLowerCase().includes(prefix) || 
    p.id.includes(patternId)
  );
}
