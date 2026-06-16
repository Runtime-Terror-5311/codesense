import { UserAnalytics, ProblemMetadata, Platform } from './types';

// Preloaded user profiles / personas for testing
export const PRELOADED_PERSONAS: Record<string, UserAnalytics> = {
  novice_coder: {
    handles: {
      leetcode: "junior_developer",
      codeforces: "newbie_cf",
      codechef: "chef_tester_1"
    },
    totalSolved: 120,
    highestRatingSolved: 1300,
    averageRatingSolved: 950,
    platformStats: {
      LeetCode: {
        platform: "LeetCode",
        username: "junior_developer",
        solvedCount: 85,
        highestRatingSolved: 1300,
        averageRatingSolved: 1050,
        contestRating: 1420
      },
      Codeforces: {
        platform: "Codeforces",
        username: "newbie_cf",
        solvedCount: 25,
        highestRatingSolved: 1000,
        averageRatingSolved: 850,
        contestRating: 980
      },
      CodeChef: {
        platform: "CodeChef",
        username: "chef_tester_1",
        solvedCount: 10,
        highestRatingSolved: 900,
        averageRatingSolved: 750,
        contestRating: 1150
      }
    },
    tagStats: [
      { tag: "Array", solved: 45, attempted: 50, successRate: 90 },
      { tag: "String", solved: 32, attempted: 40, successRate: 80 },
      { tag: "Math", solved: 20, attempted: 30, successRate: 66 },
      { tag: "Greedy", solved: 12, attempted: 28, successRate: 42 },
      { tag: "Two Pointers", solved: 8, attempted: 18, successRate: 44 },
      { tag: "Binary Search", solved: 3, attempted: 15, successRate: 20 },
      { tag: "Dynamic Programming", solved: 0, attempted: 12, successRate: 0 },
      { tag: "Graph Theory", solved: 0, attempted: 8, successRate: 0 },
      { tag: "Segment Tree", solved: 0, attempted: 3, successRate: 0 }
    ],
    recentSubmissions: [
      { id: "s1", problemName: "Two Sum", platform: "LeetCode", rating: 800, tags: ["Array", "Hash Table"], status: "AC", timestamp: "2026-06-14T14:30:00Z", submissionsCount: 1 },
      { id: "s2", problemName: "Watermelon", platform: "Codeforces", rating: 800, tags: ["brute force", "math"], status: "AC", timestamp: "2026-06-13T10:15:00Z", submissionsCount: 2 },
      { id: "s3", problemName: "Valid Parentheses", platform: "LeetCode", rating: 900, tags: ["String", "Stack"], status: "AC", timestamp: "2026-06-12T18:22:00Z", submissionsCount: 1 },
      { id: "s4", problemName: "Fibonacci Number", platform: "LeetCode", rating: 800, tags: ["Math", "Dynamic Programming"], status: "WA", timestamp: "2026-06-11T12:05:00Z", submissionsCount: 3 },
      { id: "s5", problemName: "Tiles for Segment", platform: "Codeforces", rating: 2500, tags: ["data structures", "dp"], status: "WA", timestamp: "2026-06-10T09:40:00Z", submissionsCount: 4 }
    ],
    heatmap: {
      "2026-06-14": 1,
      "2026-06-13": 1,
      "2026-06-12": 2,
      "2026-06-08": 3,
      "2026-06-07": 1,
      "2026-06-05": 2
    }
  },

  intermediate_coder: {
    handles: {
      leetcode: "byte_master_99",
      codeforces: "specialist_cf",
      codechef: "four_star_chef"
    },
    totalSolved: 450,
    highestRatingSolved: 1950,
    averageRatingSolved: 1510,
    platformStats: {
      LeetCode: {
        platform: "LeetCode",
        username: "byte_master_99",
        solvedCount: 260,
        highestRatingSolved: 1950,
        averageRatingSolved: 1550,
        contestRating: 1820
      },
      Codeforces: {
        platform: "Codeforces",
        username: "specialist_cf",
        solvedCount: 120,
        highestRatingSolved: 1700,
        averageRatingSolved: 1400,
        contestRating: 1530
      },
      CodeChef: {
        platform: "CodeChef",
        username: "four_star_chef",
        solvedCount: 70,
        highestRatingSolved: 1800,
        averageRatingSolved: 1480,
        contestRating: 1710
      }
    },
    tagStats: [
      { tag: "Array", solved: 130, attempted: 140, successRate: 92 },
      { tag: "String", solved: 95, attempted: 110, successRate: 86 },
      { tag: "Math", solved: 80, attempted: 92, successRate: 86 },
      { tag: "Binary Search", solved: 45, attempted: 60, successRate: 75 },
      { tag: "Greedy", solved: 55, attempted: 75, successRate: 73 },
      { tag: "Two Pointers", solved: 38, attempted: 48, successRate: 79 },
      { tag: "Dynamic Programming", solved: 22, attempted: 55, successRate: 40 },
      { tag: "Graph Theory", solved: 15, attempted: 38, successRate: 39 },
      { tag: "Segment Tree", solved: 2, attempted: 12, successRate: 16 }
    ],
    recentSubmissions: [
      { id: "s1", problemName: "Edit Distance", platform: "LeetCode", rating: 1600, tags: ["String", "Dynamic Programming"], status: "AC", timestamp: "2026-06-14T20:10:00Z", submissionsCount: 2 },
      { id: "s2", problemName: "Marbles", platform: "CodeChef", rating: 1500, tags: ["Combinatorics", "Math"], status: "AC", timestamp: "2026-06-14T11:45:00Z", submissionsCount: 1 },
      { id: "s3", problemName: "Saving the City", platform: "Codeforces", rating: 1400, tags: ["dp", "greedy"], status: "AC", timestamp: "2026-06-13T16:22:00Z", submissionsCount: 1 },
      { id: "s4", problemName: "Trapping Rain Water", platform: "LeetCode", rating: 1900, tags: ["Array", "Two Pointers", "Dynamic Programming"], status: "WA", timestamp: "2026-06-12T10:00:00Z", submissionsCount: 3 },
      { id: "s5", problemName: "Tiles for Segment", platform: "Codeforces", rating: 2500, tags: ["data structures", "dp"], status: "TLE", timestamp: "2026-06-11T19:12:00Z", submissionsCount: 2 }
    ],
    heatmap: {
      "2026-06-14": 4,
      "2026-06-13": 3,
      "2026-06-12": 2,
      "2026-06-11": 1,
      "2026-06-10": 5,
      "2026-06-09": 3,
      "2026-06-08": 4,
      "2026-06-05": 2,
      "2026-06-04": 3,
      "2026-06-02": 5,
      "2026-05-30": 6
    }
  },

  elite_programmer: {
    handles: {
      leetcode: "algorithm_legend",
      codeforces: "grandmaster_alex",
      codechef: "seven_star_god"
    },
    totalSolved: 1450,
    highestRatingSolved: 2800,
    averageRatingSolved: 2180,
    platformStats: {
      LeetCode: {
        platform: "LeetCode",
        username: "algorithm_legend",
        solvedCount: 410,
        highestRatingSolved: 2400,
        averageRatingSolved: 1980,
        contestRating: 2510
      },
      Codeforces: {
        platform: "Codeforces",
        username: "grandmaster_alex",
        solvedCount: 680,
        highestRatingSolved: 2800,
        averageRatingSolved: 2250,
        contestRating: 2480
      },
      CodeChef: {
        platform: "CodeChef",
        username: "seven_star_god",
        solvedCount: 360,
        highestRatingSolved: 2700,
        averageRatingSolved: 2160,
        contestRating: 2550
      }
    },
    tagStats: [
      { tag: "Array", solved: 350, attempted: 360, successRate: 97 },
      { tag: "String", solved: 290, attempted: 310, successRate: 93 },
      { tag: "Math", solved: 240, attempted: 260, successRate: 92 },
      { tag: "Binary Search", solved: 180, attempted: 195, successRate: 92 },
      { tag: "Greedy", solved: 220, attempted: 238, successRate: 92 },
      { tag: "Two Pointers", solved: 150, attempted: 160, successRate: 93 },
      { tag: "Dynamic Programming", solved: 190, attempted: 215, successRate: 88 },
      { tag: "Graph Theory", solved: 145, attempted: 165, successRate: 87 },
      { tag: "Segment Tree", solved: 68, attempted: 80, successRate: 85 }
    ],
    recentSubmissions: [
      { id: "s1", problemName: "Tiles for Segment", platform: "Codeforces", rating: 2500, tags: ["data structures", "dp"], status: "AC", timestamp: "2026-06-14T22:30:00Z", submissionsCount: 1 },
      { id: "s2", problemName: "Chef and Graph Queries", platform: "CodeChef", rating: 2400, tags: ["Graph Theory", "Segment Tree"], status: "AC", timestamp: "2026-06-14T15:10:00Z", submissionsCount: 1 },
      { id: "s3", problemName: "Trapping Rain Water", platform: "LeetCode", rating: 1900, tags: ["Array", "Two Pointers", "Dynamic Programming"], status: "AC", timestamp: "2026-06-13T21:40:00Z", submissionsCount: 1 },
      { id: "s4", problemName: "Edit Distance", platform: "LeetCode", rating: 1600, tags: ["String", "Dynamic Programming"], status: "AC", timestamp: "2026-06-13T11:00:00Z", submissionsCount: 1 },
      { id: "s5", problemName: "Non-Overlapping Segments", platform: "Codeforces", rating: 2700, tags: ["dp", "greedy"], status: "AC", timestamp: "2026-06-12T16:50:00Z", submissionsCount: 2 }
    ],
    heatmap: {
      "2026-06-14": 6,
      "2026-06-13": 5,
      "2026-06-12": 4,
      "2026-06-11": 7,
      "2026-06-10": 4,
      "2026-06-09": 8,
      "2026-06-08": 5,
      "2026-06-07": 3,
      "2026-06-06": 9,
      "2026-06-05": 4,
      "2026-06-04": 6,
      "2026-06-03": 7,
      "2026-06-02": 5,
      "2026-06-01": 8,
      "2026-05-31": 6,
      "2026-05-30": 4
    }
  }
};

// Canonical problems preloaded on the platform
export const CANONICAL_PROBLEMS: ProblemMetadata[] = [
  {
    id: "leetcode-1",
    originalId: "1",
    name: "Two Sum",
    platform: "LeetCode",
    rating: 800,
    tags: ["Array", "Hash Table"],
    contestInfo: "LeetCode Practice",
    description: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`."
  },
  {
    id: "leetcode-42",
    originalId: "42",
    name: "Trapping Rain Water",
    platform: "LeetCode",
    rating: 1900,
    tags: ["Array", "Two Pointers", "Dynamic Programming", "Stack"],
    contestInfo: "Google Onsite Interview",
    description: "Given `n` non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining."
  },
  {
    id: "leetcode-72",
    originalId: "72",
    name: "Edit Distance",
    platform: "LeetCode",
    rating: 1600,
    tags: ["String", "Dynamic Programming"],
    contestInfo: "Microsoft Interview Prep",
    description: "Given two strings `word1` and `word2`, return the minimum number of operations required to convert `word1` to `word2`."
  },
  {
    id: "codeforces-4A",
    originalId: "4A",
    name: "Watermelon",
    platform: "Codeforces",
    rating: 800,
    tags: ["brute force", "math"],
    contestInfo: "CF Beta Round #4 (Div. 2)",
    description: "Two friends want to divide a watermelon of weight `w` into two parts, each with an even weight. Output YES if they can, and NO otherwise."
  },
  {
    id: "codeforces-1800C",
    originalId: "1800C",
    name: "Saving the City",
    platform: "Codeforces",
    rating: 1400,
    tags: ["Dynamic Programming", "Greedy"],
    contestInfo: "CF Rounded #185 (Div. 1)",
    description: "There is a city consisting of building layers which contain mines. You must choose sections to activate detonators in order to defuse them safely."
  },
  {
    id: "codeforces-1500D",
    originalId: "1500D",
    name: "Tiles for Segment",
    platform: "Codeforces",
    rating: 2500,
    tags: ["Segment Tree", "Dynamic Programming", "Greedy"],
    contestInfo: "CF Round #707 (Div. 1)",
    description: "You are given a sequence of grid colors. Determine if you can tile them perfectly using specified sequence operations with segment queries."
  },
  {
    id: "codechef-FLOW001",
    originalId: "FLOW001",
    name: "Add Two Numbers",
    platform: "CodeChef",
    rating: 600,
    tags: ["Basic Math"],
    contestInfo: "CodeChef Beginners Practice",
    description: "Read two integers `A` and `B` from input and output their sum."
  },
  {
    id: "codechef-MARBLES",
    originalId: "MARBLES",
    name: "Marbles",
    platform: "CodeChef",
    rating: 1500,
    tags: ["Math", "Combinatorics"],
    contestInfo: "CodeChef MARBLES Challenge",
    description: "Rohit wants to buy `k` marbles from a shop. There are marbles of `n` different colors. He wants to purchase at least one marble of each color. How many combinations are possible?"
  },
  {
    id: "codechef-GERALD07",
    originalId: "GERALD07",
    name: "Chef and Graph Queries",
    platform: "CodeChef",
    rating: 2400,
    tags: ["Graph Theory", "Segment Tree"],
    contestInfo: "CodeChef Cook-Off Special",
    description: "You of given an undirected graph. Given `Q` queries of format `[L, R]`, count the number of connected components if only edges from index `L` to `R` are kept."
  }
];

// Reusable function to predict difficulty and probability locally with XGBoost-like logic.
// This is combined with LLM API to generate reasoning.
export function calculateXGBoostPrediction(avatar: UserAnalytics, problem: ProblemMetadata) {
  const ratingDelta = problem.rating - avatar.averageRatingSolved;
  const highestSolved = avatar.highestRatingSolved;

  // 1. Calculate general baseline solve probability based on target rating relative to average solved rating and highest rating solved
  let baselineProb = 0.50; // default 50%

  if (ratingDelta <= -400) {
    baselineProb = 0.95;
  } else if (ratingDelta >= 600) {
    baselineProb = 0.05;
  } else {
    // logistic function approximation: P = 1 / (1 + exp(alpha * delta))
    // We adjust by highestSolved to skew probability positively for things below user max
    const alpha = 0.004;
    baselineProb = 1 / (1 + Math.exp(alpha * ratingDelta));
  }

  // Boost or damp baseline based on highest rating solved
  if (problem.rating <= highestSolved) {
    // If it's below user's peak, boost the baseline slightly
    baselineProb += (1 - baselineProb) * 0.15;
  } else {
    // If it's above peak, damp it
    const peakDelta = problem.rating - highestSolved;
    baselineProb -= baselineProb * Math.min(0.8, (peakDelta / 1000));
  }

  // 2. Adjust for Tag-specific performances
  let tagBoostSum = 0;
  let matchingTagsCount = 0;
  const strengths: string[] = [];
  const weaknesses: string[] = [];

  problem.tags.forEach((ptag) => {
    // Look up in tagStats
    const foundStats = avatar.tagStats.find(t => t.tag.toLowerCase() === ptag.toLowerCase() || ptag.toLowerCase().includes(t.tag.toLowerCase()));
    if (foundStats) {
      matchingTagsCount++;
      const rate = foundStats.successRate;
      if (rate >= 75) {
        tagBoostSum += 0.12; 
        strengths.push(foundStats.tag);
      } else if (rate > 0 && rate < 45) {
        tagBoostSum -= 0.15;
        weaknesses.push(foundStats.tag);
      } else if (rate === 0) {
        tagBoostSum -= 0.25;
        weaknesses.push(foundStats.tag);
      } else {
        // moderately positive
        tagBoostSum += 0.02;
      }
    } else {
      // Unseen tag is slightly challenging but neutral-negative
      tagBoostSum -= 0.05;
      weaknesses.push(ptag);
    }
  });

  if (matchingTagsCount > 0) {
    // Cap tag boost adjustments safely
    const avgTagAdjustment = tagBoostSum;
    baselineProb += avgTagAdjustment;
  }

  // Absolute bounds safety
  const finalProb = Math.max(0.01, Math.min(0.99, baselineProb));
  const probabilityPercent = Math.round(finalProb * 100);

  // 3. Classify Difficulty
  let difficultyCategory: 'Easy' | 'Medium' | 'Hard' = 'Medium';
  let color: 'green' | 'yellow' | 'red' = 'yellow';

  if (probabilityPercent >= 75) {
    difficultyCategory = 'Easy';
    color = 'green';
  } else if (probabilityPercent <= 35) {
    difficultyCategory = 'Hard';
    color = 'red';
  }

  // Find some fallback strengths or weaknesses if arrays empty
  if (strengths.length === 0) {
    // default to top tags
    const top = avatar.tagStats.filter(t => t.successRate >= 65).slice(0, 2).map(t => t.tag);
    strengths.push(...(top.length > 0 ? top : ["Arrays", "Basic Math"]));
  }
  if (weaknesses.length === 0) {
    const btm = avatar.tagStats.filter(t => t.successRate < 50).slice(0, 2).map(t => t.tag);
    weaknesses.push(...(btm.length > 0 ? btm : ["Dynamic Programming", "Trees"]));
  }

  // Deduplicate and filter out
  const uniqueStrengths = Array.from(new Set(strengths)).slice(0, 3);
  const uniqueWeaknesses = Array.from(new Set(weaknesses)).slice(0, 3);

  // Generate recommendation engine suggestions
  const recommendations = CANONICAL_PROBLEMS
    .filter(p => p.id !== problem.id)
    .map(p => {
      // Determine if it is a good prep problem
      // A prep problem is: on the same platform/tags, but with easier rating
      const sharesTag = p.tags.some(t => problem.tags.includes(t));
      const isEasier = p.rating < problem.rating;
      let score = 0;
      if (sharesTag) score += 10;
      if (isEasier) score += 5;
      return { p, score };
    })
    .sort((a,b) => b.score - a.score)
    .slice(0, 2)
    .map(({ p }) => {
      return {
        name: p.name,
        platform: p.platform,
        rating: p.rating,
        reason: p.rating < problem.rating
          ? `Easier rating (${p.rating}) helps consolidate ${p.tags[0] || 'concepts'}`
          : `High-quality practice covering shared topics: ${p.tags.join(', ')}`,
        url: p.platform === 'LeetCode'
          ? `https://leetcode.com/problems/${p.name.toLowerCase().replace(/\s+/g, '-')}`
          : `https://codeforces.com/problemset/problem/${p.originalId}`
      };
    });

  return {
    solveProbability: probabilityPercent,
    difficultyCategory,
    color,
    strengths: uniqueStrengths,
    weaknesses: uniqueWeaknesses,
    recommendedPrep: recommendations
  };
}
