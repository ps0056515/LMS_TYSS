/**
 * LeetCode-style coding problems for interview prep.
 * Each problem: id, title, description, difficulty, topic, hints, starterCode, testCases.
 * Supports Java and JavaScript for execution.
 */
module.exports = [
  // Arrays — Easy
  {
    id: 'cp1',
    title: 'Two Sum',
    track: 'DSA',
    topic: 'Arrays',
    difficulty: 'easy',
    description: 'Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`. You may assume each input has exactly one solution.',
    example: 'Input: nums = [2, 7, 11, 15], target = 9\nOutput: [0, 1]\nExplanation: nums[0] + nums[1] = 9',
    hints: ['Try brute force first: two nested loops.', 'Use a HashMap to store seen values and their indices.', 'For each num, check if (target - num) exists in the map.'],
    starterCode: {
      java: `public class Solution {
    public int[] twoSum(int[] nums, int target) {
        // TODO: implement - return indices of two numbers that add to target
        return new int[0];
    }
    public static void main(String[] args) {
        Solution s = new Solution();
        int[] r = s.twoSum(new int[]{2,7,11,15}, 9);
        System.out.println(java.util.Arrays.toString(r));
    }
}`,
      javascript: `function twoSum(nums, target) {
    // TODO: implement
    return [];
}`,
    },
    testCases: [
      { input: '[2,7,11,15], 9', expectedOutput: '[0,1]' },
      { input: '[3,2,4], 6', expectedOutput: '[1,2]' },
      { input: '[3,3], 6', expectedOutput: '[0,1]' },
    ],
    functionName: { java: 'twoSum', javascript: 'twoSum' },
  },
  {
    id: 'cp2',
    title: 'Best Time to Buy and Sell Stock',
    track: 'DSA',
    topic: 'Arrays',
    difficulty: 'easy',
    description: 'You are given an array `prices` where prices[i] is the price of a given stock on the ith day. Return the maximum profit you can achieve. You may complete at most one transaction. If no profit, return 0.',
    example: 'Input: prices = [7,1,5,3,6,4]\nOutput: 5\nExplanation: Buy day 2 (1), sell day 5 (6), profit = 5.',
    hints: ['Track the minimum price seen so far.', 'For each day, profit = price - minPrice. Track max profit.'],
    starterCode: {
      java: `public class Solution {
    public int maxProfit(int[] prices) {
        // TODO: implement - max profit from one buy and one sell
        return 0;
    }
    public static void main(String[] args) {
        Solution s = new Solution();
        System.out.println(s.maxProfit(new int[]{7,1,5,3,6,4}));
    }
}`,
      javascript: `function maxProfit(prices) {
    // TODO: implement
    return 0;
}`,
    },
    testCases: [
      { input: '[7,1,5,3,6,4]', expectedOutput: '5' },
      { input: '[7,6,4,3,1]', expectedOutput: '0' },
    ],
    functionName: { java: 'maxProfit', javascript: 'maxProfit' },
  },
  {
    id: 'cp3',
    title: 'Contains Duplicate',
    track: 'DSA',
    topic: 'Arrays',
    difficulty: 'easy',
    description: 'Given an integer array `nums`, return true if any value appears at least twice, otherwise false.',
    example: 'Input: nums = [1,2,3,1]\nOutput: true',
    hints: ['Use a HashSet to track seen elements.', 'If you see an element already in the set, return true.'],
    starterCode: {
      java: `public class Solution {
    public boolean containsDuplicate(int[] nums) {
        // TODO: implement
        return false;
    }
}`,
      javascript: `function containsDuplicate(nums) {
    // TODO: implement
    return false;
}`,
    },
    testCases: [
      { input: '[1,2,3,1]', expectedOutput: 'true' },
      { input: '[1,2,3,4]', expectedOutput: 'false' },
    ],
    functionName: { java: 'containsDuplicate', javascript: 'containsDuplicate' },
  },
  // Arrays — Medium
  {
    id: 'cp4',
    title: 'Product of Array Except Self',
    track: 'DSA',
    topic: 'Arrays',
    difficulty: 'medium',
    description: 'Given an integer array `nums`, return an array `answer` such that answer[i] equals the product of all elements of nums except nums[i]. Solve it without division and in O(n).',
    example: 'Input: nums = [1,2,3,4]\nOutput: [24,12,8,6]',
    hints: ['Use prefix and suffix product arrays.', 'Or: one pass for left products, one pass for right products.'],
    starterCode: {
      java: `public class Solution {
    public int[] productExceptSelf(int[] nums) {
        // TODO: implement
        return new int[0];
    }
}`,
      javascript: `function productExceptSelf(nums) {
    // TODO: implement
    return [];
}`,
    },
    testCases: [
      { input: '[1,2,3,4]', expectedOutput: '[24,12,8,6]' },
      { input: '[-1,1,0,-3,3]', expectedOutput: '[0,0,9,0,0]' },
    ],
    functionName: { java: 'productExceptSelf', javascript: 'productExceptSelf' },
  },
  // Strings
  {
    id: 'cp5',
    title: 'Valid Palindrome',
    track: 'DSA',
    topic: 'Strings',
    difficulty: 'easy',
    description: 'Given a string `s`, determine if it is a palindrome after converting to lowercase and removing non-alphanumeric characters.',
    example: 'Input: "A man, a plan, a canal: Panama"\nOutput: true',
    hints: ['Use two pointers (left and right).', 'Skip non-alphanumeric chars. Compare chars (case-insensitive).'],
    starterCode: {
      java: `public class Solution {
    public boolean isPalindrome(String s) {
        // TODO: implement
        return false;
    }
}`,
      javascript: `function isPalindrome(s) {
    // TODO: implement
    return false;
}`,
    },
    testCases: [
      { input: '"A man, a plan, a canal: Panama"', expectedOutput: 'true' },
      { input: '"race a car"', expectedOutput: 'false' },
    ],
    functionName: { java: 'isPalindrome', javascript: 'isPalindrome' },
  },
  // Linked List
  {
    id: 'cp6',
    title: 'Reverse Linked List',
    track: 'DSA',
    topic: 'Linked List',
    difficulty: 'easy',
    description: 'Given the head of a singly linked list, reverse the list and return the reversed head.',
    example: 'Input: 1 -> 2 -> 3 -> null\nOutput: 3 -> 2 -> 1 -> null',
    hints: ['Use three pointers: prev, curr, next.', 'Iterate: next = curr.next, curr.next = prev, advance prev and curr.'],
    starterCode: {
      java: `public class Solution {
    public ListNode reverseList(ListNode head) {
        // TODO: implement
        return null;
    }
}
class ListNode { int val; ListNode next; ListNode(int x) { val = x; } }`,
      javascript: `function reverseList(head) {
    // TODO: implement
    return null;
}`,
    },
    testCases: [],
    functionName: { java: 'reverseList', javascript: 'reverseList' },
  },
  // Trees
  {
    id: 'cp7',
    title: 'Maximum Depth of Binary Tree',
    track: 'DSA',
    topic: 'Trees',
    difficulty: 'easy',
    description: 'Given the root of a binary tree, return its maximum depth. The depth is the number of nodes along the longest path from root to leaf.',
    example: 'Input: [3,9,20,null,null,15,7]\nOutput: 3',
    hints: ['Base case: if root is null, return 0.', 'Otherwise: 1 + max(leftDepth, rightDepth).'],
    starterCode: {
      java: `public class Solution {
    public int maxDepth(TreeNode root) {
        // TODO: implement
        return 0;
    }
}
class TreeNode { int val; TreeNode left, right; TreeNode(int x) { val = x; } }`,
      javascript: `function maxDepth(root) {
    // TODO: implement
    return 0;
}`,
    },
    testCases: [],
    functionName: { java: 'maxDepth', javascript: 'maxDepth' },
  },
  // Graphs
  {
    id: 'cp8',
    title: 'Number of Islands',
    track: 'DSA',
    topic: 'Graphs',
    difficulty: 'medium',
    description: 'Given a 2D grid of "1" (land) and "0" (water), return the number of islands. An island is surrounded by water and formed by connecting adjacent lands horizontally or vertically.',
    example: 'Input: [["1","1","1"],["0","1","0"],["1","1","1"]]\nOutput: 1',
    hints: ['Use DFS or BFS. For each unvisited "1", run DFS/BFS and mark visited.', 'Count how many times you start a new DFS from an unvisited "1".'],
    starterCode: {
      java: `public class Solution {
    public int numIslands(char[][] grid) {
        // TODO: implement
        return 0;
    }
}`,
      javascript: `function numIslands(grid) {
    // TODO: implement
    return 0;
}`,
    },
    testCases: [],
    functionName: { java: 'numIslands', javascript: 'numIslands' },
  },
  // Java Full Stack
  {
    id: 'cp9',
    title: 'Implement Stack using Array',
    track: 'Java Full Stack',
    topic: 'Data Structures',
    difficulty: 'easy',
    description: 'Implement a Stack with push, pop, peek, and isEmpty. Use a fixed-size array (e.g. 100). Throw exception if pop/peek on empty stack.',
    example: 'push(1); push(2); pop() -> 2; peek() -> 1',
    hints: ['Use an array and an index (top).', 'push: arr[top++]=x; pop: return arr[--top]; check isEmpty before pop/peek.'],
    starterCode: {
      java: `public class MyStack {
    private int[] arr;
    private int top;
    public MyStack() { arr = new int[100]; top = 0; }
    public void push(int x) { /* TODO */ }
    public int pop() { /* TODO */ return 0; }
    public int peek() { /* TODO */ return 0; }
    public boolean isEmpty() { /* TODO */ return true; }
}`,
      javascript: `class MyStack {
    constructor() { this.arr = []; }
    push(x) { /* TODO */ }
    pop() { /* TODO */ return 0; }
    peek() { /* TODO */ return 0; }
    isEmpty() { /* TODO */ return true; }
}`,
    },
    testCases: [],
    functionName: { java: null, javascript: null },
  },
  {
    id: 'cp10',
    title: 'FizzBuzz',
    track: 'Java Full Stack',
    topic: 'Basics',
    difficulty: 'easy',
    description: 'For numbers 1 to n, print "Fizz" if divisible by 3, "Buzz" if divisible by 5, "FizzBuzz" if divisible by both, otherwise the number. Return as List<String>.',
    example: 'n=15 -> ["1","2","Fizz","4","Buzz","Fizz","7","8","Fizz","Buzz","11","Fizz","13","14","FizzBuzz"]',
    hints: ['Check divisibility by 15 first (FizzBuzz), then 5, then 3.', 'Use a loop from 1 to n.'],
    starterCode: {
      java: `public class Solution {
    public List<String> fizzBuzz(int n) {
        // TODO: implement
        return new ArrayList<>();
    }
}`,
      javascript: `function fizzBuzz(n) {
    // TODO: implement - return array of strings
    return [];
}`,
    },
    testCases: [
      { input: '15', expectedOutput: '1,2,Fizz,4,Buzz,Fizz,7,8,Fizz,Buzz,11,Fizz,13,14,FizzBuzz' },
    ],
    functionName: { java: 'fizzBuzz', javascript: 'fizzBuzz' },
  },
];
