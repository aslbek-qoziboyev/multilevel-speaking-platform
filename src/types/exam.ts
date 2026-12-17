export type ExamPartKey = "part1_1" | "part1_2" | "part2" | "part3";

export interface Part11Question {
  id: string;
  topic: string;
  question: string;
  prepSeconds: number;
  speakSeconds: number;
  sampleAnswer: string;
  keyPhrases: string[];
}

export interface Part12Question {
  id: string;
  question: string;
  prepSeconds: number;
  speakSeconds: number;
  sampleAnswer: string;
  keyPhrases: string[];
}

export interface Part12Data {
  topic: string;
  picture1: {
    label: string;
    imageUrl: string;
    alt: string;
  };
  picture2: {
    label: string;
    imageUrl: string;
    alt: string;
  };
  questions: Part12Question[];
}

export interface Part2Data {
  prompt: string;
  bullets: string[];
  imageUrl: string;
  imageAlt: string;
  prepSeconds: number;
  speakSeconds: number;
  sampleAnswer: string;
  keyPhrases: string[];
}

export interface Part3Data {
  statement: string;
  forPoints: string[];
  againstPoints: string[];
  prepSeconds: number;
  speakSeconds: number;
  sampleAnswer: string;
  keyPhrases: string[];
}

export interface VocabItem {
  id: number;
  part: "PART 1.1" | "PART 1.2" | "PART 2" | "PART 3";
  english: string;
  uzbek: string;
}

export interface ExamSet {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  level: string;
  part1_1: Part11Question[];
  part1_2: Part12Data;
  part2: Part2Data;
  part3: Part3Data;
  vocabulary: VocabItem[];
}
