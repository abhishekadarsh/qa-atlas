export type Language = "en" | "hi" | "hing";
export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface School {
  slug: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  icon: string;
  lessons: number;
  status: "available" | "coming-soon";
}

export interface LessonContent {
  title: string;
  subtitle: string;
  estimatedTime: string;
  sections: { heading: string; body: string }[];
  quiz: { question: string; options: string[]; answer: number; explanation: string };
}