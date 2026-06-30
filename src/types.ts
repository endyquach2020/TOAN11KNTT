export interface FocusPoint {
  title: string;
  content: string;
  formula?: string;
}

export interface Exercise {
  id: string;
  question: string;
  options?: string[]; // Multiple choice options if applicable
  answer?: string;    // Right answer for checking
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
