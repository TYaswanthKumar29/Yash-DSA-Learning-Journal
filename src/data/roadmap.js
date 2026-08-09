// Striver's A2Z DSA Sheet - section + topic definitions.
// Each section has a `key` (used for filtering in My Learning) and a list of items.
// Each item has a stable `id` used as the localStorage key for progress + as the
// dropdown value on the Add Learning form.

export const ROADMAP = [
  {
    key: 'basics',
    title: 'Learn the Basics',
    emoji: '🧩',
    items: [
      { id: 'basics-cpp', name: 'Things to Know in C++' },
      { id: 'basics-logic', name: 'Build-up Logical Thinking' },
      { id: 'basics-stl', name: 'Learn STL' },
      { id: 'basics-maths', name: 'Basic Maths' },
      { id: 'basics-recursion', name: 'Basic Recursion' },
      { id: 'basics-hashing', name: 'Basic Hashing' },
    ],
  },
  {
    key: 'sorting',
    title: 'Sorting',
    emoji: '🔀',
    items: [
      { id: 'sort-selection', name: 'Selection Sort' },
      { id: 'sort-bubble', name: 'Bubble Sort' },
      { id: 'sort-insertion', name: 'Insertion Sort' },
      { id: 'sort-merge', name: 'Merge Sort' },
      { id: 'sort-quick', name: 'Quick Sort' },
      { id: 'sort-rec-bubble', name: 'Recursive Bubble Sort' },
      { id: 'sort-rec-insertion', name: 'Recursive Insertion Sort' },
    ],
  },
  {
    key: 'arrays',
    title: 'Arrays',
    emoji: '📦',
    items: [
      { id: 'arrays-easy', name: 'Easy' },
      { id: 'arrays-medium', name: 'Medium' },
      { id: 'arrays-hard', name: 'Hard' },
    ],
  },
  {
    key: 'binary-search',
    title: 'Binary Search',
    emoji: '🔍',
    items: [
      { id: 'bs-basic', name: 'Binary Search' },
      { id: 'bs-answers', name: 'Binary Search on Answers' },
    ],
  },
  {
    key: 'strings',
    title: 'Strings',
    emoji: '🔤',
    items: [
      { id: 'strings-basic', name: 'Basic Strings' },
      { id: 'strings-medium', name: 'Medium Strings' },
      { id: 'strings-hard', name: 'Hard Strings' },
    ],
  },
  {
    key: 'linked-list',
    title: 'Linked List',
    emoji: '🔗',
    items: [
      { id: 'll-singly', name: 'Singly Linked List' },
      { id: 'll-doubly', name: 'Doubly Linked List' },
      { id: 'll-medium', name: 'Medium Problems' },
      { id: 'll-hard', name: 'Hard Problems' },
    ],
  },
  {
    key: 'recursion',
    title: 'Recursion',
    emoji: '🌀',
    items: [
      { id: 'rec-basics', name: 'Recursion Basics' },
      { id: 'rec-subsequences', name: 'Subsequences' },
      { id: 'rec-backtracking', name: 'Backtracking' },
    ],
  },
  {
    key: 'bit-manipulation',
    title: 'Bit Manipulation',
    emoji: '💾',
    items: [
      { id: 'bit-basics', name: 'Bit Basics' },
      { id: 'bit-problems', name: 'Important Problems' },
    ],
  },
  {
    key: 'stack-queue',
    title: 'Stack and Queue',
    emoji: '📚',
    items: [
      { id: 'sq-stack', name: 'Stack' },
      { id: 'sq-queue', name: 'Queue' },
      { id: 'sq-monotonic', name: 'Monotonic Stack' },
    ],
  },
  {
    key: 'sliding-window',
    title: 'Sliding Window / Two Pointer',
    emoji: '🪟',
    items: [
      { id: 'sw-basic', name: 'Basic Problems' },
      { id: 'sw-medium', name: 'Medium Problems' },
      { id: 'sw-hard', name: 'Hard Problems' },
    ],
  },
  {
    key: 'heaps',
    title: 'Heaps',
    emoji: '🏔️',
    items: [
      { id: 'heap-basics', name: 'Heap Basics' },
      { id: 'heap-pq', name: 'Priority Queue' },
      { id: 'heap-problems', name: 'Heap Problems' },
    ],
  },
  {
    key: 'greedy',
    title: 'Greedy',
    emoji: '🎯',
    items: [
      { id: 'greedy-easy', name: 'Easy' },
      { id: 'greedy-medium', name: 'Medium' },
      { id: 'greedy-hard', name: 'Hard' },
    ],
  },
  {
    key: 'trees',
    title: 'Binary Trees',
    emoji: '🌳',
    items: [
      { id: 'tree-traversals', name: 'Traversals' },
      { id: 'tree-medium', name: 'Medium Problems' },
      { id: 'tree-hard', name: 'Hard Problems' },
    ],
  },
  {
    key: 'trees',
    title: 'Binary Search Trees',
    emoji: '🌲',
    items: [
      { id: 'bst-basics', name: 'BST Basics' },
      { id: 'bst-medium', name: 'Medium Problems' },
      { id: 'bst-hard', name: 'Hard Problems' },
    ],
  },
  {
    key: 'graphs',
    title: 'Graphs',
    emoji: '🕸️',
    items: [
      { id: 'graph-bfs-dfs', name: 'BFS / DFS' },
      { id: 'graph-topo', name: 'Topological Sort' },
      { id: 'graph-shortest', name: 'Shortest Path' },
      { id: 'graph-mst', name: 'MST' },
      { id: 'graph-dsu', name: 'DSU' },
    ],
  },
  {
    key: 'dp',
    title: 'Dynamic Programming',
    emoji: '🧠',
    items: [
      { id: 'dp-basics', name: 'DP Basics' },
      { id: 'dp-1d', name: '1D DP' },
      { id: 'dp-2d', name: '2D DP' },
      { id: 'dp-subsequences', name: 'Subsequences' },
      { id: 'dp-advanced', name: 'Advanced DP' },
    ],
  },
  {
    key: 'tries',
    title: 'Tries',
    emoji: '🔡',
    items: [
      { id: 'trie-basics', name: 'Trie Basics' },
      { id: 'trie-problems', name: 'Trie Problems' },
    ],
  },
];

// Flat list of every topic, each carrying its section's key + title.
export const ALL_TOPICS = ROADMAP.flatMap((section) =>
  section.items.map((item) => ({
    ...item,
    sectionKey: section.key,
    sectionTitle: section.title,
  }))
);

export const TOPIC_BY_ID = Object.fromEntries(ALL_TOPICS.map((t) => [t.id, t]));

// Filter chips used on the My Learning page.
export const FILTER_SECTIONS = [
  { key: 'all', label: 'All' },
  { key: 'basics', label: 'Basics' },
  { key: 'sorting', label: 'Sorting' },
  { key: 'arrays', label: 'Arrays' },
  { key: 'binary-search', label: 'Binary Search' },
  { key: 'strings', label: 'Strings' },
  { key: 'linked-list', label: 'Linked List' },
  { key: 'recursion', label: 'Recursion' },
  { key: 'stack-queue', label: 'Stack & Queue' },
  { key: 'trees', label: 'Trees' },
  { key: 'graphs', label: 'Graphs' },
  { key: 'dp', label: 'DP' },
  { key: 'other', label: 'Other' },
];

export const STATUS = {
  NOT_STARTED: 'not_started',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
};

export const STATUS_META = {
  [STATUS.NOT_STARTED]: { label: 'Not Started', emoji: '⬜' },
  [STATUS.IN_PROGRESS]: { label: 'In Progress', emoji: '🟡' },
  [STATUS.COMPLETED]: { label: 'Completed', emoji: '✅' },
};
