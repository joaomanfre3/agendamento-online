"use client";

import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import { type Service, SERVICES } from "@/lib/agendamento";

interface ServiceStepProps {
  selected?: Service;
  onSelect: (service: Service) => void;
}

export function ServiceStep({ selected, onSelect }: ServiceStepProps) {
  return (
    <div className="flex flex-col gap-2.5">
      <h2 className="mb-1 text-lg font-bold">Escolha o serviço</h2>
      {SERVICES.map((s) => {
        const active = selected?.id === s.id;
        return (
          <motion.button
            key={s.id}
            whileTap={{ scale: 0.99 }}
            onClick={() => onSelect(s)}
            className={`flex items-center gap-3 rounded-2xl bg-white p-4 text-left shadow-sm ring-1 transition ${
              active ? "ring-2 ring-accent" : "ring-black/5 hover:ring-accent/30"
            }`}
            style={active ? { boxShadow: "0 0 0 2px var(--color-accent)" } : undefined}
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl" style={{ backgroundColor: "color-mix(in srgb, var(--color-accent) 10%, transparent)" }}>
              {s.emoji}
            </span>
            <div className="flex-1">
              <p className="font-bold">{s.name}</p>
              <p className="flex items-center gap-1 text-sm text-ink/50">
                <Clock size={13} /> {s.duration} min
              </p>
            </div>
            <span className="font-bold" style={{ color: "var(--color-accent)" }}>R$ {s.price}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
