"use client";

import { VocabItem } from "@/types/exam";
import { BookOpen, X } from "lucide-react";

interface VocabularyModalProps {
  open: boolean;
  onClose: () => void;
  vocabulary: VocabItem[];
}

export function VocabularyModal({ open, onClose, vocabulary }: VocabularyModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
      <div className="flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 bg-blue-700 px-6 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-5 w-5" />
            <div>
              <h2 className="text-base font-bold">VOCABULARY TABLE</h2>
              <p className="text-xs text-blue-100">Eng foydali so&apos;z va iboralar (English ↔ O&apos;zbekcha)</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-blue-100 hover:bg-blue-600 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b-2 border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="py-2.5 pr-3">#</th>
                <th className="py-2.5 pr-3">Part</th>
                <th className="py-2.5 pr-3">English</th>
                <th className="py-2.5">O&apos;zbekcha</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {vocabulary.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50">
                  <td className="py-2.5 pr-3 text-xs text-slate-400">{item.id}</td>
                  <td className="py-2.5 pr-3">
                    <span className="rounded bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700">
                      {item.part}
                    </span>
                  </td>
                  <td className="py-2.5 pr-3 font-semibold text-blue-700">{item.english}</td>
                  <td className="py-2.5 text-slate-700">{item.uzbek}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
