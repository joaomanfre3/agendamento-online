"use client";

import { motion } from "framer-motion";
import {
  MONTHS,
  WEEKDAYS,
  generateSlots,
  isSlotTaken,
  nextOpenDays,
  toKey,
} from "@/lib/agendamento";

interface DateTimeStepProps {
  now: Date;
  dateKey: string;
  time: string;
  onPickDate: (key: string) => void;
  onPickTime: (time: string) => void;
}

export function DateTimeStep({ now, dateKey, time, onPickDate, onPickTime }: DateTimeStepProps) {
  const days = nextOpenDays(now);
  const todayKey = toKey(now);
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  const slots = generateSlots();

  function slotPast(slot: string): boolean {
    if (dateKey !== todayKey) return false;
    const [h, m] = slot.split(":").map(Number);
    return h * 60 + m <= nowMinutes;
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Dias */}
      <div>
        <h2 className="mb-2 text-lg font-bold">Escolha o dia</h2>
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {days.map((d) => {
            const key = toKey(d);
            const active = key === dateKey;
            return (
              <button
                key={key}
                onClick={() => onPickDate(key)}
                className={`flex w-14 shrink-0 flex-col items-center rounded-2xl py-2.5 transition ${
                  active ? "text-white" : "bg-white text-ink shadow-sm ring-1 ring-black/5 hover:ring-accent/30"
                }`}
                style={active ? { backgroundColor: "var(--color-accent)" } : undefined}
              >
                <span className="text-[11px] font-medium uppercase opacity-70">{WEEKDAYS[d.getDay()]}</span>
                <span className="text-xl font-extrabold leading-tight">{d.getDate()}</span>
                <span className="text-[10px] opacity-70">{MONTHS[d.getMonth()]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Horários */}
      {dateKey && (
        <div>
          <h2 className="mb-2 text-lg font-bold">Escolha o horário</h2>
          <div className="grid grid-cols-4 gap-2">
            {slots.map((slot) => {
              const taken = isSlotTaken(dateKey, slot) || slotPast(slot);
              const active = slot === time;
              return (
                <motion.button
                  key={slot}
                  whileTap={taken ? undefined : { scale: 0.94 }}
                  disabled={taken}
                  onClick={() => onPickTime(slot)}
                  className={`rounded-xl py-2.5 text-sm font-bold tabular-nums transition ${
                    active
                      ? "text-white"
                      : taken
                        ? "cursor-not-allowed bg-black/[0.04] text-ink/25 line-through"
                        : "bg-white text-ink shadow-sm ring-1 ring-black/5 hover:ring-accent/40"
                  }`}
                  style={active ? { backgroundColor: "var(--color-accent)" } : undefined}
                >
                  {slot}
                </motion.button>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-ink/40">Horários riscados já estão ocupados.</p>
        </div>
      )}
    </div>
  );
}
