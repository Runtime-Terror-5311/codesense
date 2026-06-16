export type Platform = 'LeetCode' | 'Codeforces' | 'CodeChef';

export interface UserHandles {
  leetcode: string;
  codeforces: string;
  codechef: string;
}

export interface TagStats {
  tag: string;
  solved: number;
  attempted: number;
  successRate: number; // 0 to 100
}

export interface PlatformStats {
  platform: Platform;
  username: string;
  solvedCount: number;
  highestRatingSolved: number;
  averageRatingSolved: number;
  contestRating?: number;
}

export interface UserAnalytics {
  handles: UserHandles;
  totalSolved: number;
  highestRatingSolved: number;
  averageRatingSolved: number;
  tagStats: TagStats[];
  platformStats: Record<Platform, PlatformStats>;
  recentSubmissions: {
    id: string;
    problemName: string;
    platform: Platform;
    rating: number;
    tags: string[];
    status: 'AC' | 'WA' | 'TLE' | 'RE';
    timestamp: string;
    submissionsCount: number;
  }[];
  heatmap: Record<string, number>; // yyyy-mm-dd -> solve count
}

export interface ProblemMetadata {
  id: string; // e.g. "leetcode-42", "cf-1500D"
  originalId: string; // e.g. "42", "1500D"
  name: string;
  platform: Platform;
  rating: number; // For LeetCode: approx rating or Easy=1000, Medium=1500, Hard=2200
  tags: string[];
  contestInfo?: string;
  description?: string;
}

export interface ProblemPrediction {
  problemId: string;
  solveProbability: number; // 0 to 100
  difficultyCategory: 'Easy' | 'Medium' | 'Hard';
  color: 'green' | 'yellow' | 'red';
  strengths: string[];
  weaknesses: string[];
  explanation: string;
  recommendedPrep: {
    name: string;
    platform: Platform;
    rating: number;
    reason: string;
    url: string;
  }[];
  fallbackMode?: boolean;
  fallbackReason?: string;
}
