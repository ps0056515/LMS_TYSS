/**
 * DSA — Data Structures & Algorithms
 * Curriculum based on Abdul Bari's DSA playlist (C/C++)
 * https://www.youtube.com/playlist?list=PLAXnLdrLnQpRcveZTtD644gM9uzYqJCwr
 *
 * Topics, subtopics, term-definitions, and whiteboard content for portal display.
 * Videos embedded per lesson; full playlist available throughout.
 */
const DSA_PLAYLIST = 'https://www.youtube.com/playlist?list=PLAXnLdrLnQpRcveZTtD644gM9uzYqJCwr';

const abdulBariDsaCurriculum = [
  {
    day: 300,
    week: 60,
    title: 'Introduction to Algorithms & Time Complexity',
    skillPath: 'DSA - Data Structures & Algorithms',
    technology: 'DSA',
    moduleOverview: 'What is an algorithm? Priori vs Posteriori analysis. Frequency count method. Time and space complexity. Asymptotic notation (Big O, Omega, Theta).',
    lessons: [
      {
        id: '300-1',
        title: 'What is an Algorithm?',
        duration: '20 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'You\'re optimizing a search feature that scans millions of records. Before changing code, you need to measure and compare approaches. Understanding what an algorithm is and how to analyze it is the first step.',
        description: 'Define algorithms, characteristics, and analysis methods',
        descriptionLong: 'An algorithm is a finite set of well-defined instructions to solve a problem. Learn algorithm characteristics, Priori vs Posteriori analysis, and the frequency count method for analyzing time complexity.',
        keyPoints: [
          'Algorithm = finite, definite, effective procedure',
          'Priori analysis: theoretical, machine-independent',
          'Posteriori analysis: run on actual machine',
          'Frequency count: count key operations'
        ],
        summary: 'Algorithms are step-by-step procedures. Analysis can be theoretical (Priori) or empirical (Posteriori). Frequency count helps compare algorithms.',
        tableContent: [
          'Algorithm | A finite set of well-defined instructions to accomplish a task. Must terminate and produce correct output.\n--- | ---\nPriori Analysis | Theoretical analysis before running. Independent of hardware. Uses asymptotic notation.\nPosteriori Analysis | Empirical analysis by running on a machine. Depends on CPU, compiler, input size.\nFrequency Count | Count how many times the basic/significant operation executes. Used to derive time complexity.\nBest Case | Minimum time for best possible input (e.g. element at start in linear search).\nWorst Case | Maximum time for worst input (e.g. element at end or not present).\nAverage Case | Expected time over all inputs. Often same as worst case for analysis.'
        ],
        videoUrl: DSA_PLAYLIST,
        videoPlaylistIndex: 0,
        resources: [{ title: 'DSA Playlist - Abdul Bari', url: DSA_PLAYLIST }],
        quiz: [
          { q: 'Priori analysis is?', options: ['Hardware-dependent', 'Theoretical', 'Runtime only', 'Input-specific'], correct: 1 },
          { q: 'Frequency count measures?', options: ['Lines of code', 'Key operations', 'Memory bytes', 'Function calls'], correct: 1 }
        ]
      },
      {
        id: '300-2',
        title: 'Asymptotic Notation — Big O, Omega, Theta',
        duration: '35 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'Interviewer asks: "What\'s the time complexity of your solution?" You need to express how your algorithm scales with input size. Big O notation is the language every engineer uses.',
        description: 'Big O, Big Omega, Big Theta. Upper, lower, tight bounds.',
        descriptionLong: 'Asymptotic notation describes how algorithm time grows with input size. Big O is upper bound (worst case), Omega is lower bound (best case), Theta is tight bound.',
        keyPoints: [
          'Big O: upper bound — f(n) = O(g(n)) means f grows at most as fast as g',
          'Big Ω: lower bound — f(n) = Ω(g(n)) means f grows at least as fast as g',
          'Big Θ: tight bound — f(n) = Θ(g(n)) means f and g grow at same rate',
          'Drop constants and lower-order terms'
        ],
        summary: 'Big O = worst case. Omega = best case. Theta = exact growth rate. We use Big O for algorithm comparison.',
        tableContent: [
          'Big O (O) | Upper bound. f(n) ≤ c·g(n) for n ≥ n0. Worst-case growth rate.\n--- | ---\nBig Omega (Ω) | Lower bound. f(n) ≥ c·g(n) for n ≥ n0. Best-case growth rate.\nBig Theta (Θ) | Tight bound. c1·g(n) ≤ f(n) ≤ c2·g(n). Exact growth rate.\nO(1) | Constant time. Same time regardless of input size.\nO(n) | Linear. Time grows proportionally with input.\nO(n²) | Quadratic. Common in nested loops.\nO(log n) | Logarithmic. Binary search, balanced trees.'
        ],
        whiteboardDiagram: `Big O, Omega, Theta — Growth Bounds
─────────────────────────────────────
         Omega ≤ Theta ≤ Big O
         (lower)  (tight)  (upper)

  f(n) = 3n² + 2n + 1
  O(n²) ✓    Θ(n²) ✓    Ω(n²) ✓

  Linear Search: O(n), Ω(1), Θ(n) avg
  Binary Search: O(log n), Ω(1), Θ(log n)`,
        videoUrl: DSA_PLAYLIST,
        videoPlaylistIndex: 1,
        resources: [{ title: 'DSA Playlist - Abdul Bari', url: DSA_PLAYLIST }],
        quiz: [
          { q: 'Big O represents?', options: ['Best case', 'Upper bound', 'Exact time', 'Average case'], correct: 1 },
          { q: 'Binary search is O(log n) because?', options: ['It sorts first', 'It halves search space each step', 'It uses arrays', 'It compares once'], correct: 1 }
        ]
      }
    ]
  },
  {
    day: 301,
    week: 60,
    title: 'Recursion',
    skillPath: 'DSA - Data Structures & Algorithms',
    technology: 'DSA',
    moduleOverview: 'Recursive thinking. Base case and recursive case. Recurrence relations. Applications: factorial, Fibonacci, Tower of Hanoi, tree traversals.',
    lessons: [
      {
        id: '301-1',
        title: 'Recursion Basics',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'You need to traverse a folder structure or build a tree. The problem naturally splits into smaller, identical subproblems. Recursion lets you solve it elegantly—define the base case and let the function call itself.',
        description: 'Recursive definition, base case, recursive case',
        descriptionLong: 'Recursion is when a function calls itself. Every recursive function needs a base case (to stop) and a recursive case (to reduce the problem).',
        keyPoints: [
          'Base case: stops recursion; no further calls',
          'Recursive case: function calls itself with smaller input',
          'Recursion uses call stack; can overflow for deep recursion',
          'Tail recursion can be optimized by compiler'
        ],
        summary: 'Recursion = base case + recursive case. Ensure base case is reachable.',
        tableContent: [
          'Recursion | A function that calls itself. Needs base case to terminate.\n--- | ---\nBase Case | Condition where recursion stops. Must be reachable.\nRecursive Case | Part where function calls itself with modified (usually smaller) arguments.\nCall Stack | Each call pushes a frame; return pops. Stack overflow if too deep.\nTail Recursion | Recursive call is last operation. Can be converted to loop by compiler.\nRecurrence | T(n) = T(n-1) + c for factorial. T(n) = 2T(n/2) + n for merge sort.'
        ],
        videoUrl: DSA_PLAYLIST,
        videoPlaylistIndex: 2,
        codeExample: `// Factorial: n! = n * (n-1)!
int fact(int n) {
  if (n <= 1) return 1;  // base case
  return n * fact(n - 1); // recursive case
}`,
        quiz: [
          { q: 'Base case in recursion?', options: ['First call', 'Stopping condition', 'Loop variable', 'Return type'], correct: 1 },
          { q: 'Tail recursion?', options: ['First statement', 'Last operation before return', 'Middle of function', 'After loop'], correct: 1 }
        ]
      },
      {
        id: '301-2',
        title: 'Recurrence Relations & Master Theorem',
        duration: '40 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        scenario: 'Merge sort splits the array in half and recurses. You need to prove it\'s O(n log n) without running it. Recurrence relations and the Master Theorem give you a systematic way to analyze divide-and-conquer algorithms.',
        description: 'T(n) = aT(n/b) + f(n). Master theorem for divide-and-conquer.',
        descriptionLong: 'Recurrence relations express algorithm time recursively. Master theorem gives closed-form solution for T(n) = aT(n/b) + f(n) common in divide-and-conquer.',
        keyPoints: [
          'Recurrence: T(n) = aT(n/b) + f(n)',
          'Master theorem: compare n^(log_b a) with f(n)',
          'Tree method: draw recursion tree, sum levels',
          'Substitution method: guess and verify'
        ],
        tableContent: [
          'Recurrence | Equation expressing T(n) in terms of smaller inputs. E.g. T(n) = 2T(n/2) + n.\n--- | ---\nMaster Theorem | If T(n) = aT(n/b) + Θ(n^k), solution depends on comparing log_b(a) with k.\nCase 1 | If log_b(a) > k: T(n) = Θ(n^(log_b a)).\nCase 2 | If log_b(a) = k: T(n) = Θ(n^k log n).\nCase 3 | If log_b(a) < k: T(n) = Θ(n^k).\nTree Method | Draw recursion tree; sum work at each level.'
        ],
        videoUrl: DSA_PLAYLIST,
        videoPlaylistIndex: 3,
        quiz: [
          { q: 'Merge sort T(n) = 2T(n/2) + n gives?', options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'], correct: 1 },
          { q: 'Master theorem applies to?', options: ['Any recurrence', 'Divide-and-conquer form', 'Only linear', 'Only sorting'], correct: 1 }
        ]
      }
    ]
  },
  {
    day: 302,
    week: 60,
    title: 'Arrays & ADT',
    skillPath: 'DSA - Data Structures & Algorithms',
    technology: 'DSA',
    moduleOverview: 'Array representation, Array ADT operations, sparse matrices, polynomial representation. Implementation in C/C++.',
    lessons: [
      {
        id: '302-1',
        title: 'Array Representation & ADT',
        duration: '35 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'You\'re storing sensor readings in order. Arrays give you O(1) access by index—perfect when you need random access. Understanding how arrays work in memory helps you choose the right structure for your data.',
        description: 'Array in memory, index formula. Array as Abstract Data Type.',
        descriptionLong: 'Arrays store elements contiguously. Address = base + (index × size). Array ADT provides operations: get, set, append, insert, delete, search.',
        keyPoints: [
          'Contiguous memory; address = base + i × size',
          'Random access O(1) by index',
          'ADT: get, set, append, insert, delete, search',
          'Insert/delete in middle: O(n) shift'
        ],
        tableContent: [
          'Array | Contiguous block of memory. Same type. Indexed from 0 (or 1).\n--- | ---\nRandom Access | Access any element in O(1) using index. address = base + i × sizeof(type).\nArray ADT | Abstract Data Type: create, display, add, insert, delete, search, get, set.\nInsert | Shift elements right; O(n) for middle insert. Append is O(1) if space exists.\nDelete | Shift elements left; O(n).\nDynamic Array | Resize when full. Amortized O(1) append.'
        ],
        videoUrl: DSA_PLAYLIST,
        videoPlaylistIndex: 4,
        whiteboardDiagram: `Array in Memory (int arr[5])
────────────────────────────
Base: 1000   Each int: 4 bytes

Index:  0    1    2    3    4
Addr: 1000 1004 1008 1012 1016
       ┌───┬───┬───┬───┬───┐
       │ 10│ 20│ 30│ 40│ 50│
       └───┴───┴───┴───┴───┘

arr[i] → address = 1000 + i*4`,
        quiz: [
          { q: 'Array random access is?', options: ['O(log n)', 'O(1)', 'O(n)', 'O(n²)'], correct: 1 },
          { q: 'Insert at beginning of array?', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n log n)'], correct: 1 }
        ]
      },
      {
        id: '302-2',
        title: 'Sparse Matrices & Polynomials',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        scenario: 'Your ML model has a 10,000×10,000 matrix where 99% of elements are zero. Storing it as a normal array wastes memory. Sparse representation stores only non-zero entries—a common optimization in scientific computing.',
        description: 'Sparse matrix representation. Polynomial as array of coefficients.',
        descriptionLong: 'Sparse matrices have few non-zero elements. Store only non-zero (row, col, value). Polynomial: array of (coefficient, exponent) pairs.',
        keyPoints: [
          'Sparse: most elements zero; store only non-zero',
          'Triplet: (row, col, value) for each non-zero',
          'Polynomial: coeff[i] for x^i or (coeff, exp) pairs',
          'Saves space when sparsity > ~1/3'
        ],
        videoUrl: DSA_PLAYLIST,
        videoPlaylistIndex: 5,
        quiz: [
          { q: 'Sparse matrix stores?', options: ['All elements', 'Only non-zero', 'Diagonal only', 'First row'], correct: 1 },
          { q: 'Polynomial 3x² + 2x + 1 as array?', options: ['[3,2,1]', '[1,2,3]', '[3,2,1,0...]', 'Depends on convention'], correct: 3 }
        ]
      }
    ]
  },
  {
    day: 303,
    week: 60,
    title: 'Linked Lists',
    skillPath: 'DSA - Data Structures & Algorithms',
    technology: 'DSA',
    moduleOverview: 'Singly linked list, doubly linked list. Insert, delete, reverse. Advantages over arrays for dynamic size.',
    lessons: [
      {
        id: '303-1',
        title: 'Singly Linked List',
        duration: '40 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'You\'re building a playlist where users add and remove songs frequently. Arrays require shifting when you insert in the middle. A linked list lets you rearrange by changing pointers—no mass copy.',
        description: 'Node structure, traversal. Insert at head, tail, position.',
        descriptionLong: 'Each node has data and next pointer. Head points to first node. Traverse by following next. Insert/delete by adjusting pointers—no shifting.',
        keyPoints: [
          'Node: data + next pointer',
          'No random access; traverse from head O(n)',
          'Insert at head: O(1). Insert at tail: O(1) with tail ptr',
          'Delete: adjust pointers; no shift'
        ],
        tableContent: [
          'Linked List | Linear structure. Each node has data and pointer to next.\n--- | ---\nNode | struct Node { data; Node* next; }. Allocated dynamically.\nHead | Pointer to first node. Empty list: head = NULL.\nSingly Linked | One pointer per node. Traverse forward only.\nInsert Head | Create node; node->next = head; head = node. O(1).\nInsert Tail | Traverse to last (or use tail ptr); last->next = new. O(1) with tail.\nDelete | Find prev; prev->next = curr->next; free(curr). O(n) to find.'
        ],
        whiteboardDiagram: `Singly Linked List
───────────────────
  head
   │
   ▼
┌─────┬───┐   ┌─────┬───┐   ┌─────┬───┐
│ 10  │ ●─┼──►│ 20  │ ●─┼──►│ 30  │ ∅ │
└─────┴───┘   └─────┴───┘   └─────┴───┘
   data next      data next      data next

Insert 5 at head: new->next = head; head = new;`,
        videoUrl: DSA_PLAYLIST,
        videoPlaylistIndex: 6,
        quiz: [
          { q: 'Linked list access by index is?', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], correct: 2 },
          { q: 'Insert at head in SLL?', options: ['O(n)', 'O(1)', 'O(log n)', 'O(n log n)'], correct: 1 }
        ]
      },
      {
        id: '303-2',
        title: 'Doubly Linked List & Reverse',
        duration: '35 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'Your browser history needs back and forward navigation. A doubly linked list lets you move both ways. Reversing a list in-place is a classic interview question—and a practical skill.',
        description: 'prev and next pointers. Reverse list in-place.',
        descriptionLong: 'Doubly linked: each node has prev and next. Can traverse backward. Reverse: swap prev/next for each node. O(n) time, O(1) extra space.',
        keyPoints: [
          'Doubly: prev + next. Can traverse backward',
          'More memory; easier delete at known node',
          'Reverse: swap prev/next while traversing',
          'Circular: last->next = head; head->prev = last'
        ],
        videoUrl: DSA_PLAYLIST,
        videoPlaylistIndex: 7,
        quiz: [
          { q: 'Doubly linked list has?', options: ['One pointer', 'Two pointers', 'Array link', 'No pointers'], correct: 1 },
          { q: 'Reverse SLL in O(1) space?', options: ['Impossible', 'Yes, iterative', 'Only with stack', 'Only recursive'], correct: 1 }
        ]
      }
    ]
  },
  {
    day: 304,
    week: 60,
    title: 'Stack & Queue',
    skillPath: 'DSA - Data Structures & Algorithms',
    technology: 'DSA',
    moduleOverview: 'Stack: LIFO. Queue: FIFO. Array and linked list implementations. Applications: parentheses matching, expression evaluation.',
    lessons: [
      {
        id: '304-1',
        title: 'Stack — LIFO',
        duration: '35 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'Your code editor needs undo. Every action gets pushed onto a stack; undo pops the last one. Stacks power undo/redo, expression evaluation, and the call stack behind every recursive function.',
        description: 'Push, pop, peek. Array vs linked list implementation.',
        descriptionLong: 'Stack: Last In First Out. Operations: push (add top), pop (remove top), peek (view top). Can use array (top index) or linked list (head as top).',
        keyPoints: [
          'LIFO: last in, first out',
          'push, pop, peek — all O(1) with array or list',
          'Array: need max size. List: dynamic',
          'Applications: undo, recursion, expression evaluation'
        ],
        tableContent: [
          'Stack | LIFO structure. Insert and delete at same end (top).\n--- | ---\nPush | Add element at top. O(1).\nPop | Remove top element. O(1).\nPeek/Top | View top without removing. O(1).\nArray Stack | int top = -1; push: arr[++top]=x; pop: return arr[top--].\nLinked Stack | Head = top. push: insert at head. pop: delete head.\nUnderflow | Pop from empty stack. Overflow: push to full array stack.'
        ],
        whiteboardDiagram: `Stack (Array)
─────────────
  top
   │
   ▼
┌───┐
│ 3 │  ← pop/push here
├───┤
│ 2 │
├───┤
│ 1 │
└───┘
  push(3) → top++; arr[top]=3
  pop()   → return arr[top--];`,
        videoUrl: DSA_PLAYLIST,
        videoPlaylistIndex: 8,
        quiz: [
          { q: 'Stack is?', options: ['FIFO', 'LIFO', 'Random', 'Priority'], correct: 1 },
          { q: 'Expression (a+b)*c uses stack for?', options: ['Variables', 'Operators', 'Parentheses', 'Numbers'], correct: 2 }
        ]
      },
      {
        id: '304-2',
        title: 'Queue — FIFO',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'Print jobs, HTTP requests, and task schedulers process items in order. First submitted, first served. Queues ensure fair ordering—and BFS graph traversal relies on them.',
        description: 'Enqueue, dequeue. Circular queue. Array implementation.',
        descriptionLong: 'Queue: First In First Out. Enqueue at rear, dequeue from front. Circular queue reuses space. Array: front, rear indices.',
        keyPoints: [
          'FIFO: first in, first out',
          'Enqueue rear, dequeue front',
          'Circular queue: (rear+1)%size for wraparound',
          'Linked queue: front and rear pointers'
        ],
        tableContent: [
          'Queue | FIFO. Insert at rear, delete from front.\n--- | ---\nEnqueue | Add at rear. O(1).\nDequeue | Remove from front. O(1).\nCircular Queue | (rear+1) % size. Reuse freed space.\nFront/Rear | Indices or pointers. Empty: front==rear or front>rear.\nArray Queue | front=0, rear=-1 initially. Enqueue: rear++; arr[rear]=x.'
        ],
        videoUrl: DSA_PLAYLIST,
        videoPlaylistIndex: 9,
        quiz: [
          { q: 'Queue is?', options: ['LIFO', 'FIFO', 'Priority', 'Stack'], correct: 1 },
          { q: 'Circular queue helps?', options: ['Sorting', 'Reuse space', 'Faster access', 'Less memory'], correct: 1 }
        ]
      }
    ]
  },
  {
    day: 305,
    week: 61,
    title: 'Trees — Binary Tree, BST, AVL',
    skillPath: 'DSA - Data Structures & Algorithms',
    technology: 'DSA',
    moduleOverview: 'Binary tree, traversal (inorder, preorder, postorder). BST: search, insert, delete. AVL: balanced BST with rotations.',
    lessons: [
      {
        id: '305-1',
        title: 'Binary Tree & Traversals',
        duration: '40 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'File systems, DOM trees, and expression parsers are tree-shaped. You need to visit every node—in different orders for different tasks. Inorder gives sorted output for BST; preorder helps serialize.',
        description: 'Binary tree structure. Inorder, preorder, postorder, level order.',
        descriptionLong: 'Binary tree: each node has at most 2 children (left, right). Traversals: inorder (L root R), preorder (root L R), postorder (L R root), level order (BFS).',
        keyPoints: [
          'Node: data, left, right pointers',
          'Inorder: Left, Root, Right — gives sorted for BST',
          'Preorder: Root, Left, Right — copy tree',
          'Postorder: Left, Right, Root — delete tree'
        ],
        tableContent: [
          'Binary Tree | Each node has at most 2 children: left and right.\n--- | ---\nInorder | L-root-R. For BST: gives ascending order.\nPreorder | Root-L-R. Used to copy/serialize.\nPostorder | L-R-root. Used when children before parent (e.g. delete).\nLevel Order | BFS. Use queue. Visit level by level.\nHeight | Max edges root to leaf. Empty: -1. Leaf: 0.'
        ],
        whiteboardDiagram: `Binary Tree
───────────
        10
       /  \\
      5    20
     / \\     \\
    3   7    25

Inorder:   3, 5, 7, 10, 20, 25
Preorder:  10, 5, 3, 7, 20, 25
Postorder: 3, 7, 5, 25, 20, 10`,
        videoUrl: DSA_PLAYLIST,
        videoPlaylistIndex: 10,
        quiz: [
          { q: 'Inorder of BST gives?', options: ['Random order', 'Descending', 'Ascending', 'Level order'], correct: 2 },
          { q: 'Postorder used for?', options: ['Search', 'Delete tree', 'Sort', 'Insert'], correct: 1 }
        ]
      },
      {
        id: '305-2',
        title: 'Binary Search Tree & AVL',
        duration: '45 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        scenario: 'You\'re storing searchable data. A BST gives O(log n) lookups—unless the tree becomes a linked list from skewed inserts. AVL trees keep it balanced so performance stays guaranteed.',
        description: 'BST operations. AVL rotations: LL, RR, LR, RL.',
        descriptionLong: 'BST: left < root < right. Search O(h). AVL: height-balanced; |height(L)-height(R)| ≤ 1. Rotations: LL, RR, LR, RL to restore balance.',
        keyPoints: [
          'BST: left < root < right. Search O(h)',
          'AVL: balanced BST. |balance factor| ≤ 1',
          'Rotations: LL, RR (single), LR, RL (double)',
          'AVL guarantees O(log n) height'
        ],
        tableContent: [
          'BST | Left subtree < root < right subtree. No duplicates (or define).\n--- | ---\nAVL | BST where |height(L)-height(R)| ≤ 1 for every node.\nBalance Factor | height(left) - height(right). AVL: -1, 0, or 1.\nLL Rotation | Single right rotate. Left-left case.\nRR Rotation | Single left rotate. Right-right case.\nLR/RL | Double rotation: first child, then node.'
        ],
        videoUrl: DSA_PLAYLIST,
        videoPlaylistIndex: 11,
        quiz: [
          { q: 'AVL ensures?', options: ['O(n) height', 'O(log n) height', 'O(1) access', 'Sorted leaves'], correct: 1 },
          { q: 'LL imbalance needs?', options: ['Left rotate', 'Right rotate', 'Double rotate', 'No change'], correct: 1 }
        ]
      }
    ]
  },
  {
    day: 306,
    week: 61,
    title: 'Heaps, Hashing & Graphs',
    skillPath: 'DSA - Data Structures & Algorithms',
    technology: 'DSA',
    moduleOverview: 'Heap: max-heap, min-heap, heapify, heapsort. Hashing: collision resolution. Graphs: adjacency list, BFS, DFS.',
    lessons: [
      {
        id: '306-1',
        title: 'Heap & Heapsort',
        duration: '40 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        scenario: 'Your task scheduler needs to always run the highest-priority job. A heap lets you extract the max (or min) in O(log n) and add new items efficiently. Heapsort leverages this for in-place sorting.',
        description: 'Complete binary tree. Heap property. Heapify. Heapsort O(n log n).',
        descriptionLong: 'Heap: complete binary tree. Max-heap: parent ≥ children. Stored in array: parent(i)=i/2, left(i)=2i, right(i)=2i+1. Heapify O(log n). Heapsort O(n log n) in-place.',
        keyPoints: [
          'Complete binary tree in array',
          'Max-heap: parent ≥ children. Min-heap: parent ≤ children',
          'Heapify: bubble down. Build heap: O(n)',
          'Heapsort: extract max repeatedly. O(n log n)'
        ],
        tableContent: [
          'Heap | Complete binary tree. Max-heap: parent ≥ children.\n--- | ---\nArray Index | parent=i/2, left=2i, right=2i+1 (1-indexed).\nHeapify | Restore heap property at node. O(log n).\nBuild Heap | Heapify from last non-leaf up. O(n) total.\nHeapsort | Build max-heap; swap root with last; heapify. O(n log n) in-place.\nPriority Queue | Heap: extract-max O(log n), insert O(log n).'
        ],
        videoUrl: DSA_PLAYLIST,
        videoPlaylistIndex: 12,
        quiz: [
          { q: 'Heap is stored as?', options: ['Linked list', 'Array', 'Graph', 'Stack'], correct: 1 },
          { q: 'Heapsort is?', options: ['Stable', 'In-place', 'O(n)', 'Comparison-free'], correct: 1 }
        ]
      },
      {
        id: '306-2',
        title: 'Graphs — BFS & DFS',
        duration: '45 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        scenario: 'You\'re building a social network "people you may know" feature or finding the shortest path in a maze. Graphs model connections; BFS gives shortest path, DFS explores deep first for cycles and connectivity.',
        description: 'Adjacency list/matrix. BFS (queue). DFS (stack/recursion).',
        descriptionLong: 'Graph: vertices and edges. Adjacency list: array of lists. BFS uses queue, visits level by level. DFS uses stack/recursion, goes deep first.',
        keyPoints: [
          'Vertices V, edges E. Directed vs undirected',
          'Adjacency list: O(V+E) space. Matrix: O(V²)',
          'BFS: queue. DFS: stack or recursion',
          'BFS shortest path in unweighted graph'
        ],
        tableContent: [
          'Graph | G(V,E). Vertices and edges. Directed or undirected.\n--- | ---\nAdjacency List | Each vertex has list of neighbors. O(V+E) space.\nAdjacency Matrix | A[i][j]=1 if edge. O(V²) space. O(1) lookup.\nBFS | Queue. Level-order. Shortest path in unweighted graph.\nDFS | Stack/recursion. Visit deep before wide. Cycle detection.'
        ],
        videoUrl: DSA_PLAYLIST,
        videoPlaylistIndex: 13,
        quiz: [
          { q: 'BFS uses?', options: ['Stack', 'Queue', 'Heap', 'Array'], correct: 1 },
          { q: 'Shortest path in unweighted graph?', options: ['DFS', 'BFS', 'Both', 'Neither'], correct: 1 }
        ]
      }
    ]
  },
  {
    day: 307,
    week: 61,
    title: 'Sorting, Searching & Dynamic Programming',
    skillPath: 'DSA - Data Structures & Algorithms',
    technology: 'DSA',
    moduleOverview: 'Sorting: merge, quick. Searching: linear, binary. DP: overlapping subproblems, memoization.',
    lessons: [
      {
        id: '307-1',
        title: 'Merge Sort & Quick Sort',
        duration: '45 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        scenario: 'You need to sort a large dataset. Bubble sort is too slow. Merge sort and quick sort both achieve O(n log n)—one is stable and predictable, the other is in-place and often faster in practice.',
        description: 'Merge sort: divide-and-conquer O(n log n). Quick sort: pivot, partition O(n log n) avg.',
        descriptionLong: 'Merge sort: divide array, merge sorted halves. O(n log n) stable. Quick sort: choose pivot, partition, recurse. O(n log n) average, O(n²) worst. In-place.',
        keyPoints: [
          'Merge sort: divide, merge. O(n log n). Stable.',
          'Quick sort: pivot, partition. O(n log n) avg.',
          'Merge needs O(n) extra. Quick in-place',
          'Worst: merge O(n log n), quick O(n²)'
        ],
        tableContent: [
          'Merge Sort | Divide into halves, sort, merge. O(n log n). Stable. O(n) extra.\n--- | ---\nQuick Sort | Pivot (e.g. last), partition, recurse. O(n log n) avg. In-place.\nStable | Equal elements keep relative order. Merge yes, quick no.\nPartition | Arrange so left ≤ pivot, right > pivot. O(n).'
        ],
        videoUrl: DSA_PLAYLIST,
        videoPlaylistIndex: 14,
        quiz: [
          { q: 'Merge sort is?', options: ['Unstable', 'Stable', 'In-place', 'O(n²)'], correct: 1 },
          { q: 'Quick sort worst case?', options: ['O(n log n)', 'O(n²)', 'O(n)', 'O(log n)'], correct: 1 }
        ]
      },
      {
        id: '307-2',
        title: 'Dynamic Programming Basics',
        duration: '45 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        scenario: 'Naive Fibonacci recomputes the same values millions of times. Dynamic programming stores solutions to subproblems—turning exponential time into linear. It\'s the key to many optimization problems.',
        description: 'Overlapping subproblems. Memoization vs tabulation.',
        descriptionLong: 'DP: optimal substructure + overlapping subproblems. Memoization: top-down, cache results. Tabulation: bottom-up, fill table. Example: Fibonacci, LCS.',
        keyPoints: [
          'Overlapping subproblems: same subproblem repeated',
          'Optimal substructure: optimal solution uses optimal subproblems',
          'Memoization: recursive + cache',
          'Tabulation: iterative, fill table'
        ],
        tableContent: [
          'DP | Optimize by storing solutions to subproblems. Avoid recomputation.\n--- | ---\nOverlapping Subproblems | Same subproblem solved many times (e.g. Fibonacci).\nOptimal Substructure | Optimal solution = optimal subproblem solutions.\nMemoization | Top-down. Cache when first computed. Recursive.\nTabulation | Bottom-up. Fill table from smallest subproblems up.'
        ],
        videoUrl: DSA_PLAYLIST,
        videoPlaylistIndex: 15,
        quiz: [
          { q: 'DP needs?', options: ['No subproblems', 'Overlapping subproblems', 'Only recursion', 'No storage'], correct: 1 },
          { q: 'Memoization is?', options: ['Bottom-up', 'Top-down', 'Iterative only', 'No cache'], correct: 1 }
        ]
      }
    ]
  }
];

module.exports = { abdulBariDsaCurriculum };
