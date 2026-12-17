"use client";

import { useState } from "react";
import { EXAM_SETS } from "@/data/examSets";
import { ExamPartKey, ExamSet } from "@/types/exam";
import { ExamSimulator } from "@/components/ExamSimulator";
import { VocabularyModal } from "@/components/VocabularyModal";
import { BookOpen, GraduationCap, Loader2, Settings2, Sparkles } from "lucide-react";

const PARTS: { key: ExamPartKey; label: string; desc: string }[] = [
  { key: "part1_1", label: "Part 1.1", desc: "3 Questions · 30s each" },
  { key: "part1_2", label: "Part 1.2", desc: "2 Pictures · 45s / 30s" },
  { key: "part2", label: "Part 2", desc: "1m Prep · 2m Speak" },
  { key: "part3", label: "Part 3", desc: "FOR/AGAINST · 1m / 2m" }
];

export default function HomePage() {
  const [examSets, setExamSets] = useState<ExamSet[]>(EXAM_SETS);
  const [selectedSetId, setSelectedSetId] = useState(EXAM_SETS[0].id);
  const [activePart, setActivePart] = useState<ExamPartKey>("part1_1");
  const [practicePrepMode, setPracticePrepMode] = useState(true);
  const [vocabOpen, setVocabOpen] = useState(false);
  const [topicInput, setTopicInput] = useState("");
  const [generating, setGenerating] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);

  const currentSet = examSets.find((s) => s.id === selectedSetId) ?? examSets[0];

  const handleGenerate = async () => {
    setGenerating(true);
    setGenError(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: topicInput })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to generate exam");
      }
      setExamSets((prev) => [data, ...prev]);
      setSelectedSetId(data.id);
      setActivePart("part1_1");
      setTopicInput("");
    } catch (err) {
      setGenError(err instanceof Error ? err.message : "Error generating exam");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Navbar */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 text-white">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900">
                Multi-Level Speaking Practice
              </h1>
              <p className="text-xs text-slate-500">
                Real Exam & Practice Simulator · Parts 1.1, 1.2, 2 & 3
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setPracticePrepMode((v) => !v)}
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                practicePrepMode
                  ? "bg-amber-50 text-amber-800 ring-1 ring-amber-200"
                  : "bg-blue-50 text-blue-800 ring-1 ring-blue-200"
              }`}
            >
              <Settings2 className="h-4 w-4" />
              {practicePrepMode
                ? "Practice Mode (10s Prep in Part 1)"
                : "Real Exam Mode (0s Prep in Part 1)"}
            </button>

            <button
              type="button"
              onClick={() => setVocabOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800"
            >
              <BookOpen className="h-4 w-4" />
              Vocabulary ({currentSet.vocabulary.length})
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6">
        {/* AI Exam Generator Bar */}
        <div className="mb-6 rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50 p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex-1">
              <label className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-800">
                <Sparkles className="h-3.5 w-3.5" />
                Generate New Exam with Gemini AI
              </label>
              <input
                type="text"
                value={topicInput}
                onChange={(e) => setTopicInput(e.target.value)}
                placeholder="Optional topic (e.g., Technology, Environment, Sports, Online Shopping)..."
                className="w-full rounded-xl border border-blue-200 bg-white px-3.5 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
              />
            </div>
            <button
              type="button"
              disabled={generating}
              onClick={handleGenerate}
              className="inline-flex items-center justify-center gap-2 self-end rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-800 disabled:opacity-60"
            >
              {generating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Generate Exam
                </>
              )}
            </button>
          </div>
          {genError && <p className="mt-2 text-xs font-medium text-rose-600">{genError}</p>}
        </div>

        {/* Exam Set Selector */}
        <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {examSets.map((set) => (
            <button
              key={set.id}
              type="button"
              onClick={() => setSelectedSetId(set.id)}
              className={`rounded-2xl border p-4 text-left transition ${
                selectedSetId === set.id
                  ? "border-blue-600 bg-blue-50/50 ring-2 ring-blue-600/20"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-900">{set.title}</span>
                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                  {set.level}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500">{set.subtitle}</p>
            </button>
          ))}
        </div>

        {/* Part Tabs */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {PARTS.map((p) => (
            <button
              key={p.key}
              type="button"
              onClick={() => setActivePart(p.key)}
              className={`rounded-xl border p-3 text-left transition ${
                activePart === p.key
                  ? "border-blue-700 bg-blue-700 text-white shadow-sm"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <div className="text-sm font-bold">{p.label}</div>
              <div
                className={`mt-0.5 text-xs ${
                  activePart === p.key ? "text-blue-100" : "text-slate-500"
                }`}
              >
                {p.desc}
              </div>
            </button>
          ))}
        </div>

        {/* Simulator */}
        <ExamSimulator
          examSet={currentSet}
          activePart={activePart}
          onPartChange={setActivePart}
          practicePrepMode={practicePrepMode}
        />
      </main>

      <VocabularyModal
        open={vocabOpen}
        onClose={() => setVocabOpen(false)}
        vocabulary={currentSet.vocabulary}
      />
    </div>
  );
}
