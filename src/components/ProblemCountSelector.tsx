"use client";

const COUNTS = [1, 3, 5, 10];

interface Props {
  count: number;
  onChange: (count: number) => void;
}

export default function ProblemCountSelector({ count, onChange }: Props) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-amber-700 font-bold text-sm whitespace-nowrap">문제 수</span>
      <div className="flex gap-2">
        {COUNTS.map((n) => (
          <button
            key={n}
            onClick={() => onChange(n)}
            className={`
              w-12 h-12 rounded-2xl font-bold text-base transition-all duration-200
              border-2 hover:scale-110 active:scale-95 shadow-sm
              ${count === n
                ? "bg-yellow-400 border-yellow-500 text-white shadow-yellow-300/60 scale-105"
                : "bg-white border-yellow-200 text-amber-600 hover:border-yellow-400 hover:bg-yellow-50"
              }
            `}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}
