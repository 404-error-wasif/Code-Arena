// Mock data for the competitive programming platform

export interface User {
  id: string;
  username: string;
  rating: number;
  maxRating: number;
  rank: string;
  country: string;
  university: string;
  solvedProblems: number;
  avatar?: string;
}

export interface Problem {
  id: string;
  code: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  tags: string[];
  solvedCount: number;
  timeLimit: string;
  memoryLimit: string;
  description: string;
  inputFormat: string;
  outputFormat: string;
  sampleInput: string;
  sampleOutput: string;
  explanation?: string;
}

export interface Contest {
  id: string;
  name: string;
  startTime: Date;
  duration: number; // in minutes
  registered: number;
  status: 'upcoming' | 'active' | 'ended';
  problems?: Problem[];
}

export interface Submission {
  id: string;
  problemId: string;
  problemName: string;
  userId: string;
  username: string;
  language: string;
  verdict: 'AC' | 'WA' | 'TLE' | 'MLE' | 'CE' | 'RE' | 'Running' | 'In Queue';
  time: string;
  memory: string;
  submittedAt: Date;
}

export interface RatingHistory {
  date: string;
  rating: number;
  contestName: string;
}

// Top ranked users
export const topUsers: User[] = [
  {
    id: '1',
    username: 'tourist',
    rating: 3822,
    maxRating: 3979,
    rank: 'Legendary Grandmaster',
    country: 'Belarus',
    university: 'ITMO University',
    solvedProblems: 2847,
  },
  {
    id: '2',
    username: 'jiangly',
    rating: 3739,
    maxRating: 3824,
    rank: 'Legendary Grandmaster',
    country: 'China',
    university: 'Tsinghua University',
    solvedProblems: 2563,
  },
  {
    id: '3',
    username: 'Benq',
    rating: 3656,
    maxRating: 3692,
    rank: 'Legendary Grandmaster',
    country: 'USA',
    university: 'MIT',
    solvedProblems: 2189,
  },
  {
    id: '4',
    username: 'Um_nik',
    rating: 3598,
    maxRating: 3645,
    rank: 'Legendary Grandmaster',
    country: 'Russia',
    university: 'Moscow State University',
    solvedProblems: 2034,
  },
  {
    id: '5',
    username: 'ksun48',
    rating: 3542,
    maxRating: 3621,
    rank: 'Legendary Grandmaster',
    country: 'Canada',
    university: 'MIT',
    solvedProblems: 1987,
  },
  {
    id: '6',
    username: 'scott_wu',
    rating: 3489,
    maxRating: 3567,
    rank: 'Legendary Grandmaster',
    country: 'USA',
    university: 'Stanford',
    solvedProblems: 1845,
  },
  {
    id: '7',
    username: 'maroonrk',
    rating: 3445,
    maxRating: 3512,
    rank: 'Legendary Grandmaster',
    country: 'Japan',
    university: 'University of Tokyo',
    solvedProblems: 1756,
  },
  {
    id: '8',
    username: 'Radewoosh',
    rating: 3398,
    maxRating: 3458,
    rank: 'Legendary Grandmaster',
    country: 'Poland',
    university: 'University of Warsaw',
    solvedProblems: 1689,
  },
  {
    id: '9',
    username: 'ecnerwala',
    rating: 3356,
    maxRating: 3421,
    rank: 'Legendary Grandmaster',
    country: 'USA',
    university: 'MIT',
    solvedProblems: 1634,
  },
  {
    id: '10',
    username: 'mnbvmar',
    rating: 3312,
    maxRating: 3389,
    rank: 'Legendary Grandmaster',
    country: 'Poland',
    university: 'University of Warsaw',
    solvedProblems: 1578,
  },
];

// Upcoming contests
export const upcomingContests: Contest[] = [
  {
    id: '1',
    name: 'Codeforces Round #925 (Div. 2)',
    startTime: new Date('2026-03-15T14:35:00'),
    duration: 120,
    registered: 12453,
    status: 'upcoming',
  },
  {
    id: '2',
    name: 'Educational Codeforces Round 163',
    startTime: new Date('2026-03-17T14:35:00'),
    duration: 135,
    registered: 8932,
    status: 'upcoming',
  },
  {
    id: '3',
    name: 'Codeforces Round #926 (Div. 1)',
    startTime: new Date('2026-03-19T14:35:00'),
    duration: 150,
    registered: 5678,
    status: 'upcoming',
  },
];

// Problem archive
export const problems: Problem[] = [
  {
    id: '1',
    code: 'A',
    title: 'Watermelon',
    difficulty: 'Easy',
    tags: ['Math', 'Greedy'],
    solvedCount: 145623,
    timeLimit: '1.0s',
    memoryLimit: '256MB',
    description: 'One hot summer day Pete and his friend Billy decided to buy a watermelon. They chose the biggest and the ripest one, in their opinion. After that the watermelon was weighed, and the scales showed w kilos. They rushed home, dying of thirst, and decided to divide the berry, however they faced a hard problem.\n\nPete and Billy are great fans of even numbers, that\'s why they want to divide the watermelon in such a way that each of the two parts weighs even number of kilos, at the same time it is not obligatory that the parts are equal. The boys are extremely tired and want to start their meal as soon as possible, that\'s why you should help them and find out, if they can divide the watermelon in the way they want.',
    inputFormat: 'The first (and the only) input line contains integer number w (1 ≤ w ≤ 100) — the weight of the watermelon bought by the boys.',
    outputFormat: 'Print YES, if the boys can divide the watermelon into two parts, each of them weighing even number of kilos; and NO in the opposite case.',
    sampleInput: '8',
    sampleOutput: 'YES',
  },
  {
    id: '2',
    code: 'B',
    title: 'Maximum Subarray',
    difficulty: 'Medium',
    tags: ['Dynamic Programming', 'Greedy'],
    solvedCount: 87452,
    timeLimit: '2.0s',
    memoryLimit: '512MB',
    description: 'Given an integer array nums, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.\n\nA subarray is a contiguous part of an array.',
    inputFormat: 'The first line contains integer n (1 ≤ n ≤ 100000) — the length of the array.\n\nThe second line contains n integers a₁, a₂, ..., aₙ (-10⁹ ≤ aᵢ ≤ 10⁹) — the array elements.',
    outputFormat: 'Print a single integer — the maximum subarray sum.',
    sampleInput: '9\n-2 1 -3 4 -1 2 1 -5 4',
    sampleOutput: '6',
    explanation: 'The subarray [4,-1,2,1] has the largest sum = 6.',
  },
  {
    id: '3',
    code: 'C',
    title: 'Graph Traversal',
    difficulty: 'Hard',
    tags: ['Graph', 'DFS', 'BFS'],
    solvedCount: 23456,
    timeLimit: '2.0s',
    memoryLimit: '256MB',
    description: 'You are given an undirected graph with n vertices and m edges. Find the number of connected components in the graph.',
    inputFormat: 'The first line contains two integers n and m (1 ≤ n ≤ 100000, 0 ≤ m ≤ 200000) — the number of vertices and edges.\n\nThe next m lines each contain two integers u and v (1 ≤ u, v ≤ n, u ≠ v) — the endpoints of an edge.',
    outputFormat: 'Print a single integer — the number of connected components.',
    sampleInput: '5 3\n1 2\n2 3\n4 5',
    sampleOutput: '2',
  },
  {
    id: '4',
    code: 'D',
    title: 'Binary Search Tree',
    difficulty: 'Medium',
    tags: ['Binary Search', 'Trees', 'Data Structures'],
    solvedCount: 45678,
    timeLimit: '1.5s',
    memoryLimit: '256MB',
    description: 'Given a sorted array of distinct integers and a target value, return the index if the target is found. If not, return the index where it would be if it were inserted in order.',
    inputFormat: 'The first line contains two integers n and target (1 ≤ n ≤ 10000, -10⁹ ≤ target ≤ 10⁹).\n\nThe second line contains n sorted integers.',
    outputFormat: 'Print a single integer — the target index.',
    sampleInput: '4 5\n1 3 5 6',
    sampleOutput: '2',
  },
  {
    id: '5',
    code: 'E',
    title: 'String Matching',
    difficulty: 'Easy',
    tags: ['Strings', 'Implementation'],
    solvedCount: 98234,
    timeLimit: '1.0s',
    memoryLimit: '128MB',
    description: 'Given two strings s and t, determine if they are isomorphic. Two strings are isomorphic if the characters in s can be replaced to get t.',
    inputFormat: 'Two lines, each containing a string of lowercase English letters (1 ≤ length ≤ 50000).',
    outputFormat: 'Print "YES" if the strings are isomorphic, otherwise "NO".',
    sampleInput: 'egg\nadd',
    sampleOutput: 'YES',
  },
  {
    id: '6',
    code: 'F',
    title: 'Knapsack Problem',
    difficulty: 'Hard',
    tags: ['Dynamic Programming', 'Optimization'],
    solvedCount: 34567,
    timeLimit: '3.0s',
    memoryLimit: '512MB',
    description: 'You are given weights and values of n items. Put these items in a knapsack of capacity W to get the maximum total value in the knapsack.',
    inputFormat: 'First line: n and W. Next n lines: weight and value of each item.',
    outputFormat: 'Print the maximum value that can be obtained.',
    sampleInput: '3 50\n10 60\n20 100\n30 120',
    sampleOutput: '220',
  },
];

// Recent submissions
export const recentSubmissions: Submission[] = [
  {
    id: '1001',
    problemId: '1',
    problemName: 'Watermelon',
    userId: '101',
    username: 'coder123',
    language: 'C++17',
    verdict: 'AC',
    time: '15ms',
    memory: '2048KB',
    submittedAt: new Date('2026-03-12T10:23:45'),
  },
  {
    id: '1002',
    problemId: '2',
    problemName: 'Maximum Subarray',
    userId: '102',
    username: 'pythonpro',
    language: 'Python 3',
    verdict: 'WA',
    time: '124ms',
    memory: '8192KB',
    submittedAt: new Date('2026-03-12T10:24:12'),
  },
  {
    id: '1003',
    problemId: '3',
    problemName: 'Graph Traversal',
    userId: '103',
    username: 'javaguru',
    language: 'Java 11',
    verdict: 'TLE',
    time: '2000ms',
    memory: '16384KB',
    submittedAt: new Date('2026-03-12T10:25:33'),
  },
  {
    id: '1004',
    problemId: '1',
    problemName: 'Watermelon',
    userId: '104',
    username: 'newbie42',
    language: 'C++17',
    verdict: 'AC',
    time: '31ms',
    memory: '2048KB',
    submittedAt: new Date('2026-03-12T10:26:01'),
  },
  {
    id: '1005',
    problemId: '4',
    problemName: 'Binary Search Tree',
    userId: '105',
    username: 'algowiz',
    language: 'C++17',
    verdict: 'Running',
    time: '-',
    memory: '-',
    submittedAt: new Date('2026-03-12T10:26:45'),
  },
];

// Current user data
export const currentUser: User = {
  id: '999',
  username: 'CodeMaster',
  rating: 1856,
  maxRating: 1923,
  rank: 'Expert',
  country: 'USA',
  university: 'Stanford University',
  solvedProblems: 487,
};

// Rating history for chart
export const ratingHistory: RatingHistory[] = [
  { date: '2025-09-01', rating: 1200, contestName: 'Round 890' },
  { date: '2025-10-15', rating: 1345, contestName: 'Round 895' },
  { date: '2025-11-03', rating: 1298, contestName: 'Round 900' },
  { date: '2025-11-28', rating: 1456, contestName: 'Round 905' },
  { date: '2025-12-15', rating: 1523, contestName: 'Round 910' },
  { date: '2026-01-08', rating: 1689, contestName: 'Round 915' },
  { date: '2026-01-29', rating: 1734, contestName: 'Round 918' },
  { date: '2026-02-14', rating: 1823, contestName: 'Round 920' },
  { date: '2026-02-28', rating: 1923, contestName: 'Round 923' },
  { date: '2026-03-10', rating: 1856, contestName: 'Round 924' },
];

// Problem tags breakdown for current user
export const problemTagsBreakdown = [
  { name: 'Dynamic Programming', value: 87 },
  { name: 'Graph Theory', value: 65 },
  { name: 'Greedy', value: 92 },
  { name: 'Math', value: 78 },
  { name: 'Strings', value: 54 },
  { name: 'Data Structures', value: 71 },
  { name: 'Implementation', value: 40 },
];
