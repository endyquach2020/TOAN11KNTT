export interface FocusPoint {
  title: string;
  content: string;
  formula?: string;
}

export type QuestionType = "multiple_choice" | "true_false" | "fill_blank";

export interface Exercise {
  id: string;
  type?: QuestionType;
  question: string;
  options?: string[]; // Multiple choice options if applicable (usually 4 options)
  answer: string;     // Correct answer ("A. ...", "Đúng"/"Sai", or short text for fill_blank)
  hint: string;       // Quick hint
  solution: string;   // Detailed step-by-step solution
}

export interface Lesson {
  id: string;
  title: string;
  focusPoints: FocusPoint[];
  exercises: Exercise[];
}

export interface Chapter {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}
