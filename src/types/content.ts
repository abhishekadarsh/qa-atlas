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
  ui: {
    learningPaths: string;
    schoolLabel: string;
    lessonLabel: string;
    beginner: string;
    breadcrumbCategory: string;
    breadcrumbSection: string;
    learningOutcomeTitle: string;
    learningOutcome: string;
    diagramLabel: string;
    arrange: string;
    arrangeDescription: string;
    act: string;
    actDescription: string;
    assert: string;
    assertDescription: string;
    codeWalkthrough: string;
    practice: string;
    tryItYourself: string;
    expectedOutcome: string;
    quickCheck: string;
    checkAnswer: string;
    correct: string;
    incorrect: string;
    finished: string;
    lessonCompleted: string;
    progressSaved: string;
    markComplete: string;
    completed: string;
    readSuffix: string;
    progressStarted: string;
    progressDone: string;
  };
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