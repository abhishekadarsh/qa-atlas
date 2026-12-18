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
  codeExample: {
    title: string;
    language: string;
    code: string;
    explanation: string;
  };
  assignment: {
    title: string;
    scenario: string;
    tasks: string[];
    expectedOutcome: string;
  };
  quiz: { question: string; options: string[]; answer: number; explanation: string };
}