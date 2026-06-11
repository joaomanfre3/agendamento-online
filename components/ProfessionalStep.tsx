"use client";

import { motion } from "framer-motion";
import { type Professional, PROFESSIONALS } from "@/lib/agendamento";

interface ProfessionalStepProps {
  selected?: Professional;
  onSelect: (professional: Professional) => void;
}

/** Iniciais pro avatar do profissional. */
function initials(name: string): string {
  return name === "Qualquer profissional" ? "★" : name.slice(0, 2).toUpperCase();
}

export function ProfessionalStep({ selected, onSelect }: ProfessionalStepProps) {
  return (
    <div className="flex flex-col gap-2.5">
      <h2 className="mb-1 text-lg font-bold">Escolha o profissional</h2>
      {PROFESSIONALS.map((p) => {
        const active = selected?.id === p.id;
        return (
          <motion.button
            key={p.id}
            whileTap={{ scale: 0.99 }}
            onClick={() => onSelect(p)}
            className={`flex items-center gap-3 rounded-2xl bg-white p-4 text-left shadow-sm ring-1 transition ${
              active ? "" : "ring-black/5 hover:ring-accent/30"
            }`}
            style={active ? { boxShadow: "0 0 0 2px var(--color-accent)" } : undefined}
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white" style={{ backgroundColor: "var(--color-accent)" }}>
              {initials(p.name)}
            </span>
            <div className="flex-1">
              <p className="font-bold">{p.name}</p>
              <p className="text-sm text-ink/50">{p.role}</p>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
