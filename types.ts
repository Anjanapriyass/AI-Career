
export interface UserProfile {
  name: string;
  education: string;
  major: string;
  interests: string[];
  skills: string[];
  experience: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface QuizResult {
  score: number;
  total: number;
  skillBreakdown: {
    category: string;
    value: number;
  }[];
}

export interface CareerPath {
  title: string;
  matchScore: number;
  description: string;
  roadmap: RoadmapStep[];
  skillsToAcquire: string[];
}

export interface RoadmapStep {
  phase: string;
  duration: string;
  tasks: string[];
  resources: { name: string; url: string }[];
}

export enum AppTab {
  WELCOME = 'welcome',
  PROFILE = 'profile',
  RESUME = 'resume',
  QUIZ = 'quiz',
  DASHBOARD = 'dashboard',
  ROADMAP = 'roadmap'
}
