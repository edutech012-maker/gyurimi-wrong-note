"use client";

import { Subject } from "@/types";

const SUBJECTS: { label: Subject; emoji: string; color: string; bg: string }[] = [
  { label: "국어", emoji: "📖", color: "from-rose-400 to-pink-500", bg: "bg-rose-50" },
  { label: "영어", emoji: "🌍", color: "from-sky-400 to-blue-500", bg: "bg-sky-50" },
  { label: "수학", emoji: "📐", color: "from-violet-400 to-purple-500", bg: "bg-violet-50" },
  { label: "과학", emoji: "🔬", color: "from-emerald-400 to-green-500", bg: "bg-emerald-50" },
  { label: "역사", emoji: "🏛️", color: "from-amber-400 to-orange-500", bg: "bg-amber-50" },
];

interface Props {
  selected: Subject | null;
  onSelect: (subject: Subject) => void;
}

export default function SubjectSelector({ selected, onSelect }: Props) {
  return (
    <div className="flex flex-wrap gap-2.5 justify-center">
      {SUBJECTS.map(({ label, emoji, color, bg }) => (
        <button
          key={label}
          onClick={() => onSelect(label)}
          className={`
            relative px-5 py-2.5 rounded-2xl font-bold text-sm transition-all duration-200
            hover:scale-105 active:scale-95 overflow-hidden
            ${selected === label
              ? `bg-gradient-to-br ${color} text-white shadow-lg scale-105`
              : `${bg} text-amber-700 border-2 border-amber-200 hover:border-amber-300 shadow-sm`
            }
          `}
        >
          {selected === label && (
            <span className="absolute inset-0 bg-white/20 rounded-2xl" />
          )}
          <span className="relative flex items-center gap-1.5">
            <span>{emoji}</span>
            <span>{label}</span>
          </span>
        </button>
      ))}
    </div>
  );
}
