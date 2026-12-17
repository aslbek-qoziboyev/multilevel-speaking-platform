# Multi-Level Speaking Practice Platform

Full-stack **Next.js (App Router) + TypeScript + Tailwind CSS** platform for practicing the **Multi-Level Speaking Exam** (Parts 1.1, 1.2, 2, and 3).

## Exam Structure & Timers
- **Part 1.1**: 3 questions on different topics · **30s** speaking each (toggleable **10s** Practice Prep or **0s** Real Exam Prep)
- **Part 1.2**: 2 contrasting pictures on 1 topic · **Q1: 45s**, **Q2–Q3: 30s** (toggleable **10s** Practice Prep or **0s** Real Exam Prep)
- **Part 2**: Cue card + illustrative image · **1 min** preparation · **2 min** speaking
- **Part 3**: Discussion statement with **FOR / AGAINST** table · **1 min** preparation · **2 min** speaking

## Features
- Real-time countdown timers with Web Audio API sound cues
- Automatic microphone recording & instant playback (`MediaRecorder` API)
- Toggleable **B2 Sample Answers** with highlighted key phrases
- **Vocabulary Table** (English ↔ O'zbekcha)
- `/api/exams` REST endpoint serving exam sets
