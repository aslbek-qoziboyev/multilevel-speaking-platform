"use client";

import { useEffect, useRef, useState } from "react";
import { ExamPartKey, ExamSet } from "@/types/exam";
import { SampleAnswerBox } from "./SampleAnswerBox";
import {
  Award,
  ChevronLeft,
  Loader2,
  ChevronRight,
  Clock,
  Mic,
  Play,
  RotateCcw,
  Square,
  Volume2
} from "lucide-react";

interface ExamSimulatorProps {
  examSet: ExamSet;
  activePart: ExamPartKey;
  onPartChange: (part: ExamPartKey) => void;
  practicePrepMode: boolean; // true = 10s prep for Part 1.1 & 1.2; false = 0s (Real Exam)
}

type TimerPhase = "idle" | "preparing" | "speaking" | "finished";

interface EvaluationResult {
  score: number;
  cefrLevel: "Below B1" | "B1" | "B2" | "C1";
  transcript: string;
  criteria: {
    lexical: { score: number; comment: string };
    grammar: { score: number; comment: string };
    fluency: { score: number; comment: string };
    taskFulfilment: { score: number; comment: string };
  };
  feedback: string;
}

export function ExamSimulator({
  examSet,
  activePart,
  onPartChange,
  practicePrepMode
}: ExamSimulatorProps) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [phase, setPhase] = useState<TimerPhase>("idle");
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [recordings, setRecordings] = useState<Record<string, string>>({});
  const [autoRunning, setAutoRunning] = useState(false);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [recordingBlobs, setRecordingBlobs] = useState<Record<string, Blob>>({});
  const [evaluations, setEvaluations] = useState<Record<string, EvaluationResult>>({});
  const [evaluating, setEvaluating] = useState(false);
  const [evalError, setEvalError] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  // Reset questionIndex when examSet changes
  useEffect(() => {
    setQuestionIndex(0);
    setPhase("idle");
    setSecondsLeft(0);
    setAutoRunning(false);
    stopRecording();
  }, [examSet.id]);

  // When user manually switches part while idle, reset questionIndex
  useEffect(() => {
    if (!autoRunning) {
      setQuestionIndex(0);
      setPhase("idle");
      setSecondsLeft(0);
      stopRecording();
    }
  }, [activePart]);

  const currentKey = `${examSet.id}-${activePart}-${questionIndex}`;

  const getTimings = (part: ExamPartKey = activePart, qIdx: number = questionIndex) => {
    if (part === "part1_1") {
      const q = examSet.part1_1[qIdx];
      return {
        prep: practicePrepMode ? q.prepSeconds : 0,
        speak: q.speakSeconds
      };
    }
    if (part === "part1_2") {
      const q = examSet.part1_2.questions[qIdx];
      return {
        prep: practicePrepMode ? q.prepSeconds : 0,
        speak: q.speakSeconds
      };
    }
    if (part === "part2") {
      return {
        prep: examSet.part2.prepSeconds,
        speak: examSet.part2.speakSeconds
      };
    }
    return {
      prep: examSet.part3.prepSeconds,
      speak: examSet.part3.speakSeconds
    };
  };

  const playBeep = (freq = 880, duration = 0.18) => {
    try {
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Ignore audio errors if blocked by browser
    }
  };

  const startRecording = async (recordKey: string) => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        const url = URL.createObjectURL(blob);
        setRecordings((prev) => ({ ...prev, [recordKey]: url }));
        setRecordingBlobs((prev) => ({ ...prev, [recordKey]: blob }));
        stream.getTracks().forEach((t) => t.stop());
      };
      recorder.start();
      mediaRecorderRef.current = recorder;
      setIsRecording(true);
    } catch {
      // Microphone permission denied or unavailable
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  };

  const advanceToNextStep = () => {
    let nextPart: ExamPartKey | null = activePart;
    let nextQIdx = questionIndex;

    if (activePart === "part1_1") {
      if (questionIndex < examSet.part1_1.length - 1) {
        nextQIdx = questionIndex + 1;
      } else {
        nextPart = "part1_2";
        nextQIdx = 0;
      }
    } else if (activePart === "part1_2") {
      if (questionIndex < examSet.part1_2.questions.length - 1) {
        nextQIdx = questionIndex + 1;
      } else {
        nextPart = "part2";
        nextQIdx = 0;
      }
    } else if (activePart === "part2") {
      nextPart = "part3";
      nextQIdx = 0;
    } else {
      nextPart = null; // Exam complete
    }

    if (!nextPart) {
      playBeep(523, 0.45);
      setAutoRunning(false);
      setPhase("finished");
      return;
    }

    if (nextPart !== activePart) {
      onPartChange(nextPart);
    }
    setQuestionIndex(nextQIdx);

    const { prep, speak } = getTimings(nextPart, nextQIdx);
    const nextKey = `${examSet.id}-${nextPart}-${nextQIdx}`;

    if (prep > 0) {
      playBeep(660, 0.15);
      setPhase("preparing");
      setSecondsLeft(prep);
    } else {
      playBeep(1046, 0.25);
      setPhase("speaking");
      setSecondsLeft(speak);
      startRecording(nextKey);
    }
  };

  useEffect(() => {
    if (phase !== "preparing" && phase !== "speaking") return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          if (phase === "preparing") {
            const { speak } = getTimings();
            playBeep(1046, 0.25);
            setPhase("speaking");
            startRecording(currentKey);
            return speak;
          } else {
            stopRecording();
            if (autoRunning) {
              setTimeout(() => advanceToNextStep(), 300);
            } else {
              playBeep(523, 0.35);
              setPhase("finished");
            }
            return 0;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [phase, activePart, questionIndex, practicePrepMode, autoRunning]);

  const handleStartExam = () => {
    setAutoRunning(true);
    const { prep, speak } = getTimings();
    if (prep > 0) {
      playBeep(660, 0.15);
      setPhase("preparing");
      setSecondsLeft(prep);
    } else {
      playBeep(1046, 0.25);
      setPhase("speaking");
      setSecondsLeft(speak);
      startRecording(currentKey);
    }
  };

  const handleReset = () => {
    setAutoRunning(false);
    stopRecording();
    setPhase("idle");
    setSecondsLeft(0);
  };

  const getCurrentQuestionText = () => {
    if (activePart === "part1_1") return examSet.part1_1[questionIndex].question;
    if (activePart === "part1_2") return examSet.part1_2.questions[questionIndex].question;
    if (activePart === "part2") return examSet.part2.prompt;
    return examSet.part3.statement;
  };

  const handleEvaluate = async () => {
    const blob = recordingBlobs[currentKey];
    if (!blob) return;
    setEvaluating(true);
    setEvalError(null);
    try {
      const formData = new FormData();
      formData.append("audio", blob, "recording.webm");
      formData.append("part", activePart.toUpperCase());
      formData.append("question", getCurrentQuestionText());

      const res = await fetch("/api/evaluate", {
        method: "POST",
        body: formData
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error || "Evaluation failed");
      setEvaluations((prev) => ({ ...prev, [currentKey]: result }));
    } catch (err) {
      setEvalError(err instanceof Error ? err.message : "Evaluation failed");
    } finally {
      setEvaluating(false);
    }
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const { prep, speak } = getTimings();

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
      {/* Header & Single Start Timer Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <span className="inline-block rounded-md bg-blue-700 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-white">
            {activePart === "part1_1" && "PART 1.1"}
            {activePart === "part1_2" && "PART 1.2"}
            {activePart === "part2" && "PART 2"}
            {activePart === "part3" && "PART 3"}
          </span>
          <p className="mt-1.5 text-xs text-slate-500">
            Preparation: <strong className="text-slate-700">{prep}s</strong> · Speaking:{" "}
            <strong className="text-slate-700">{speak}s</strong>
            {autoRunning && (
              <span className="ml-2 font-semibold text-blue-700">· Auto-Exam Active</span>
            )}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div
            className={`flex items-center gap-2 rounded-xl px-4 py-2 font-mono text-lg font-bold ${
              phase === "preparing"
                ? "bg-amber-50 text-amber-700 ring-1 ring-amber-200"
                : phase === "speaking"
                ? "bg-rose-50 text-rose-700 ring-1 ring-rose-200"
                : phase === "finished"
                ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                : "bg-slate-100 text-slate-700"
            }`}
          >
            <Clock className="h-4 w-4" />
            <span>
              {phase === "idle" ? formatTime(prep > 0 ? prep : speak) : formatTime(secondsLeft)}
            </span>
            <span className="ml-1 text-xs font-sans font-semibold uppercase">
              {phase === "idle" && "Ready"}
              {phase === "preparing" && "Prepare"}
              {phase === "speaking" && "Speak"}
              {phase === "finished" && "Exam Done"}
            </span>
          </div>

          {phase === "idle" || phase === "finished" ? (
            <button
              type="button"
              onClick={handleStartExam}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-800"
            >
              <Play className="h-4 w-4" />
              {phase === "finished" ? "Restart Exam" : "Start Timer"}
            </button>
          ) : (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-900"
            >
              <Square className="h-4 w-4" />
              Stop
            </button>
          )}

          {phase !== "idle" && (
            <button
              type="button"
              onClick={handleReset}
              title="Reset"
              className="rounded-xl border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Recording indicator & Playback */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 px-4 py-2.5 text-xs">
        <div className="flex items-center gap-2">
          <Mic className={`h-4 w-4 ${isRecording ? "animate-pulse text-rose-600" : "text-slate-400"}`} />
          <span className={isRecording ? "font-semibold text-rose-600" : "text-slate-500"}>
            {isRecording
              ? "Recording your answer..."
              : "Microphone records automatically during Speaking phase"}
          </span>
        </div>
        {recordings[currentKey] && (
          <div className="flex flex-wrap items-center gap-2">
            <Volume2 className="h-4 w-4 text-blue-600" />
            <audio controls src={recordings[currentKey]} className="h-8" />
            <button
              type="button"
              disabled={evaluating}
              onClick={handleEvaluate}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
            >
              {evaluating ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Award className="h-3.5 w-3.5" />
              )}
              {evaluating ? "Checking..." : "Check My Level"}
            </button>
          </div>
        )}
      </div>

      {evalError && (
        <div className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs text-rose-700">
          {evalError}
        </div>
      )}

      {evaluations[currentKey] && (
        <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-emerald-700" />
              <span className="text-sm font-bold text-slate-900">
                UzBMB Multi-Level Result:
              </span>
              <span className="rounded-lg bg-emerald-700 px-2.5 py-0.5 text-xs font-bold text-white">
                {evaluations[currentKey].cefrLevel}
              </span>
            </div>
            <span className="text-sm font-bold text-emerald-800">
              {evaluations[currentKey].score} / 75
            </span>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
            <div className="rounded-lg bg-white p-2.5 border border-emerald-100">
              <strong>Lexical ({evaluations[currentKey].criteria.lexical.score}/75):</strong>{" "}
              {evaluations[currentKey].criteria.lexical.comment}
            </div>
            <div className="rounded-lg bg-white p-2.5 border border-emerald-100">
              <strong>Grammar ({evaluations[currentKey].criteria.grammar.score}/75):</strong>{" "}
              {evaluations[currentKey].criteria.grammar.comment}
            </div>
            <div className="rounded-lg bg-white p-2.5 border border-emerald-100">
              <strong>Fluency ({evaluations[currentKey].criteria.fluency.score}/75):</strong>{" "}
              {evaluations[currentKey].criteria.fluency.comment}
            </div>
            <div className="rounded-lg bg-white p-2.5 border border-emerald-100">
              <strong>Task ({evaluations[currentKey].criteria.taskFulfilment.score}/75):</strong>{" "}
              {evaluations[currentKey].criteria.taskFulfilment.comment}
            </div>
          </div>

          <p className="mt-3 text-xs text-slate-700">
            <strong>Feedback:</strong> {evaluations[currentKey].feedback}
          </p>
        </div>
      )}

      {/* PART 1.1 */}
      {activePart === "part1_1" && (
        <div className="mt-6">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              Question {questionIndex + 1} of {examSet.part1_1.length} · Topic:{" "}
              {examSet.part1_1[questionIndex].topic}
            </span>
            {!autoRunning && (
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={questionIndex === 0}
                  onClick={() => setQuestionIndex((i) => i - 1)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 disabled:opacity-40"
                >
                  <ChevronLeft className="h-3.5 w-3.5" /> Prev
                </button>
                <button
                  type="button"
                  disabled={questionIndex === examSet.part1_1.length - 1}
                  onClick={() => setQuestionIndex((i) => i + 1)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 disabled:opacity-40"
                >
                  Next <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          <h3 className="text-xl font-bold text-slate-900">
            Q{questionIndex + 1} — {examSet.part1_1[questionIndex].question}
          </h3>

          <SampleAnswerBox
            answer={examSet.part1_1[questionIndex].sampleAnswer}
            keyPhrases={examSet.part1_1[questionIndex].keyPhrases}
          />
        </div>
      )}

      {/* PART 1.2 */}
      {activePart === "part1_2" && (
        <div className="mt-6">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              Topic: {examSet.part1_2.topic} · Question {questionIndex + 1} of{" "}
              {examSet.part1_2.questions.length}
            </span>
            {!autoRunning && (
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={questionIndex === 0}
                  onClick={() => setQuestionIndex((i) => i - 1)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 disabled:opacity-40"
                >
                  <ChevronLeft className="h-3.5 w-3.5" /> Prev
                </button>
                <button
                  type="button"
                  disabled={questionIndex === examSet.part1_2.questions.length - 1}
                  onClick={() => setQuestionIndex((i) => i + 1)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 disabled:opacity-40"
                >
                  Next <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="overflow-hidden rounded-xl border border-slate-200">
              <img
                src={examSet.part1_2.picture1.imageUrl}
                alt={examSet.part1_2.picture1.alt}
                className="h-52 w-full object-cover"
              />
              <div className="bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700">
                {examSet.part1_2.picture1.label}
              </div>
            </div>
            <div className="overflow-hidden rounded-xl border border-slate-200">
              <img
                src={examSet.part1_2.picture2.imageUrl}
                alt={examSet.part1_2.picture2.alt}
                className="h-52 w-full object-cover"
              />
              <div className="bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700">
                {examSet.part1_2.picture2.label}
              </div>
            </div>
          </div>

          <h3 className="mt-5 text-xl font-bold text-slate-900">
            Q{questionIndex + 1} — {examSet.part1_2.questions[questionIndex].question}
          </h3>

          <SampleAnswerBox
            answer={examSet.part1_2.questions[questionIndex].sampleAnswer}
            keyPhrases={examSet.part1_2.questions[questionIndex].keyPhrases}
          />
        </div>
      )}

      {/* PART 2 */}
      {activePart === "part2" && (
        <div className="mt-6">
          <div className="rounded-xl border-2 border-slate-800 bg-white p-5">
            <h3 className="text-lg font-bold text-slate-900">{examSet.part2.prompt}</h3>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
              {examSet.part2.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>

          <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
            <img
              src={examSet.part2.imageUrl}
              alt={examSet.part2.imageAlt}
              className="mx-auto h-52 w-full max-w-md object-cover"
            />
          </div>

          <SampleAnswerBox
            answer={examSet.part2.sampleAnswer}
            keyPhrases={examSet.part2.keyPhrases}
          />
        </div>
      )}

      {/* PART 3 */}
      {activePart === "part3" && (
        <div className="mt-6">
          <h3 className="text-center text-xl font-bold text-slate-900">
            &ldquo;{examSet.part3.statement}&rdquo;
          </h3>

          <div className="mt-4 grid grid-cols-1 overflow-hidden rounded-xl border border-slate-300 md:grid-cols-2">
            <div className="border-b border-slate-300 md:border-b-0 md:border-r">
              <div className="bg-emerald-600 px-4 py-2 text-center text-xs font-bold uppercase tracking-wider text-white">
                FOR
              </div>
              <ul className="divide-y divide-slate-200 bg-white text-sm text-slate-700">
                {examSet.part3.forPoints.map((pt, i) => (
                  <li key={i} className="px-4 py-3">
                    • {pt}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="bg-rose-600 px-4 py-2 text-center text-xs font-bold uppercase tracking-wider text-white">
                AGAINST
              </div>
              <ul className="divide-y divide-slate-200 bg-white text-sm text-slate-700">
                {examSet.part3.againstPoints.map((pt, i) => (
                  <li key={i} className="px-4 py-3">
                    • {pt}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <SampleAnswerBox
            answer={examSet.part3.sampleAnswer}
            keyPhrases={examSet.part3.keyPhrases}
          />
        </div>
      )}

      </div>

      {/* Right-Side Notes Panel */}
      <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-6">
        <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3">
          <label
            htmlFor="exam-notes"
            className="text-xs font-bold uppercase tracking-wider text-slate-700"
          >
            Notes / Eslatmalar
          </label>
          {notes[currentKey] && (
            <button
              type="button"
              onClick={() => setNotes((prev) => ({ ...prev, [currentKey]: "" }))}
              className="text-xs font-medium text-slate-500 hover:text-slate-700"
            >
              Clear
            </button>
          )}
        </div>
        <textarea
          id="exam-notes"
          rows={14}
          value={notes[currentKey] ?? ""}
          onChange={(e) =>
            setNotes((prev) => ({ ...prev, [currentKey]: e.target.value }))
          }
          placeholder="Write quick bullet points or ideas while preparing..."
          className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
        />
      </aside>
    </div>
  );
}
