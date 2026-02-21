/**
 * DSA (Data Structures & Algorithms) cheat sheets.
 */
export default [
  {
    id: 'dsa-complexity',
    title: 'Big O & Complexity',
    topic: 'DSA',
    content: `# Big O & Complexity

## Notation
| Notation | Name | Example |
|----------|------|---------|
| O(1) | Constant | Array access, hash lookup |
| O(log n) | Logarithmic | Binary search, BST |
| O(n) | Linear | Single loop, linear search |
| O(n log n) | Linearithmic | Merge sort, heap sort |
| O(n²) | Quadratic | Nested loops |
| O(2ⁿ) | Exponential | Recursive fib (naive) |

## Common Operations
| Structure | Access | Search | Insert | Delete |
|-----------|--------|--------|--------|--------|
| Array | O(1) | O(n) | O(n) | O(n) |
| Linked List | O(n) | O(n) | O(1)* | O(1)* |
| Hash Table | O(1) | O(1) | O(1) | O(1) |
| BST | O(log n) | O(log n) | O(log n) | O(log n) |
| Heap | O(1) peek | — | O(log n) | O(log n) |

*at known position
`
  },
  {
    id: 'dsa-arrays-lists',
    title: 'Arrays & Linked Lists',
    topic: 'DSA',
    content: `# Arrays & Linked Lists

## Array
- Contiguous memory
- Random access O(1)
- Insert/delete middle O(n)
- Fixed or dynamic size

## Singly Linked List
\`\`\`
Node: data | next
\`\`\`
- Insert at head O(1)
- Access by index O(n)
- No random access

## Doubly Linked List
\`\`\`
Node: prev | data | next
\`\`\`
- Delete at known node O(1)
- Bidirectional traversal

## Dummy Head
- Simplifies edge cases (empty list, single node)
`
  },
  {
    id: 'dsa-stack-queue',
    title: 'Stack & Queue',
    topic: 'DSA',
    content: `# Stack & Queue

## Stack (LIFO)
- push, pop, peek — O(1)
- Use: undo, recursion, DFS, expression parsing
- Implement: array or linked list

## Queue (FIFO)
- enqueue, dequeue — O(1)
- Use: BFS, task scheduling
- Implement: circular array or linked list

## Deque
- push/pop front and back
- Use: sliding window, some BFS

## Priority Queue / Heap
- Extract min/max O(log n)
- Use: Dijkstra, merge k sorted
`
  },
  {
    id: 'dsa-hash',
    title: 'Hash Tables',
    topic: 'DSA',
    content: `# Hash Tables

## Concept
- Key → hash function → index
- Collision: chaining or open addressing
- Load factor α = n/m; keep < 1 for good perf

## Operations
- get, put, delete — O(1) average
- Worst O(n) if many collisions

## Hash Function
- Uniform distribution
- Deterministic
- Fast to compute

## Use Cases
- Count frequency
- Deduplication
- Cache (LRU)
- Two Sum style
`
  },
  {
    id: 'dsa-trees',
    title: 'Trees & BST',
    topic: 'DSA',
    content: `# Trees & BST

## Binary Tree
- Node: data, left, right
- Full: every node has 0 or 2 children
- Complete: all levels full except last, filled L→R

## Traversals
| Order | Sequence | Use |
|-------|----------|-----|
| Inorder | L Root R | BST → sorted |
| Preorder | Root L R | Copy tree |
| Postorder | L R Root | Delete tree |

## BST
- left < root < right
- Search, insert, delete: O(h)
- Balanced (AVL, Red-Black): h = O(log n)

## AVL
- |balance| ≤ 1
- Rotations: LL, RR, LR, RL
`
  },
  {
    id: 'dsa-heaps',
    title: 'Heaps',
    topic: 'DSA',
    content: `# Heaps

## Binary Heap
- Complete binary tree
- Min-heap: parent ≤ children
- Max-heap: parent ≥ children
- Stored as array: parent i → children 2i+1, 2i+2

## Operations
- peek: O(1)
- insert: O(log n) — bubble up
- extract: O(log n) — bubble down
- heapify: O(n)

## Use Cases
- Priority queue
- Top K
- Heapsort
- Merge k sorted lists
`
  },
  {
    id: 'dsa-graphs',
    title: 'Graphs (BFS & DFS)',
    topic: 'DSA',
    content: `# Graphs

## Representation
| Structure | Space | Check edge |
|-----------|-------|------------|
| Adjacency list | O(V+E) | O(deg) |
| Adjacency matrix | O(V²) | O(1) |

## BFS
- Uses **queue**
- Level-order
- Shortest path (unweighted)
- O(V+E)

## DFS
- Uses **stack** or recursion
- Path finding, cycle detection, topological sort
- O(V+E)

## Topological Sort
- DFS + reverse finish order
- Or Kahn's (in-degree 0 queue)
`
  },
  {
    id: 'dsa-sorting',
    title: 'Sorting',
    topic: 'DSA',
    content: `# Sorting

## Comparison Sorts
| Algorithm | Time | Space | Stable |
|-----------|------|-------|--------|
| Merge Sort | O(n log n) | O(n) | yes |
| Quick Sort | O(n log n) avg | O(log n) | no |
| Heap Sort | O(n log n) | O(1) | no |
| Tim Sort | O(n log n) | O(n) | yes |

## Merge Sort
- Divide & conquer
- Stable, predictable

## Quick Sort
- Pivot, partition
- In-place, cache-friendly
- Worst O(n²) for bad pivot

## Non-Comparison
- Counting, Radix, Bucket — O(n) with constraints
`
  },
  {
    id: 'dsa-dp',
    title: 'Dynamic Programming',
    topic: 'DSA',
    content: `# Dynamic Programming

## Requirements
- **Overlapping subproblems**
- **Optimal substructure**

## Steps
1. Define state
2. Recurrence relation
3. Base case
4. Tabulation (bottom-up) or memoization (top-down)

## Patterns
- 1D: Fibonacci, climbing stairs
- 2D: LCS, edit distance, grid
- Knapsack: 0/1, unbounded
- Intervals: merge, partition

## Optimization
- Space: often O(n) → O(1) if recurrence uses limited history
`
  },
  {
    id: 'dsa-sliding-window',
    title: 'Sliding Window & Two Pointers',
    topic: 'DSA',
    content: `# Sliding Window & Two Pointers

## Sliding Window
- Fixed size: max subarray of size k
- Variable: smallest subarray with sum ≥ target
- Use when: contiguous subarray/substring

## Two Pointers
- Sorted array: pair with sum
- Sorted array: remove duplicates in-place
- Palindrome check
- Merge two sorted arrays

## Fast & Slow (LinkedList)
- Cycle detection
- Middle of list
`
  },
  {
    id: 'dsa-tries',
    title: 'Tries',
    topic: 'DSA',
    content: `# Tries (Prefix Tree)

## Structure
- Node: children map, isEnd flag
- Root to leaf = one word

## Operations
- insert: O(m) m = word length
- search: O(m)
- startsWith: O(m)

## Use Cases
- Autocomplete
- Word search
- IP routing (compact)
`
  }
];
