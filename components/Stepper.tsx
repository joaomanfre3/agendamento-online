"use client";

import { Check } from "lucide-react";

const STEPS = ["Serviço", "Profissional", "Horário", "Confirmar"];

export function Stepper({ current }: { current: number }) {
  return (
    <div className="flex items-center justify-center gap-1.5">
      {STEPS.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <div key={label} className="flex items-center gap-1.5">
            <div className="flex flex-col items-center gap-1">
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition ${
                  done ? "text-white" : active ? "text-white" : "bg-black/10 text-ink/40"
                }`}
                style={done || active ? { backgroundColor: "var(--color-accent)" } : undefined}
              >
                {done ? <Check size={14} /> : i + 1}
              </span>
              <span className={`hidden text-[10px] font-semibold sm:block ${active ? "text-accent" : "text-ink/40"}`} style={active ? { color: "var(--color-accent)" } : undefined}>
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <span className={`h-0.5 w-6 rounded ${done ? "" : "bg-black/10"}`} style={done ? { backgroundColor: "var(--color-accent)" } : undefined} />
            )}
          </div>
        );
      })}
    </div>
  );
}
