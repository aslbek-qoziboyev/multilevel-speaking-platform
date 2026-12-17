"use client";

import { useState } from "react";
import { Eye, EyeOff, Sparkles } from "lucide-react";

interface SampleAnswerBoxProps {
  answer: string;
  keyPhrases: string[];
}

export function SampleAnswerBox({ answer, keyPhrases }: SampleAnswerBoxProps) {
  const [visible, setVisible] = useState(false);

  const highlightText = (text: string) => {
    if (!keyPhrases.length) return text;
    const escaped = keyPhrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const regex = new RegExp(`(${escaped.join("|")})`, "gi");
    const parts = text.split(regex);
    return parts.map((part, idx) => {
      const isMatch = keyPhrases.some((p) => p.toLowerCase() === part.toLowerCase());
      return isMatch ? (
        <span
          key={idx}
          className="font-semibold text-blue-700 underline decoration-blue-400 decoration-2 underline-offset-2"
        >
          {part}
        </span>
      ) : (
        <span key={idx}>{part}</span>
      );
    });
  };

  return (
    <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <Sparkles className="h-4 w-4 text-blue-600" />
          B2 Sample Answer
        </div>
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm ring-1 ring-slate-200 hover:bg-slate-100"
        >
          {visible ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
          {visible ? "Hide Sample" : "Show Sample"}
        </button>
      </div>

      {visible && (
        <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700">
          {answer.split("\n\n").map((para, i) => (
            <p key={i}>{highlightText(para)}</p>
          ))}
        </div>
      )}
    </div>
  );
}
