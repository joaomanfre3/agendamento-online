"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, Scissors } from "lucide-react";
import {
  type Customer,
  type Professional,
  type Service,
  BUSINESS,
} from "@/lib/agendamento";
import { Stepper } from "@/components/Stepper";
import { ServiceStep } from "@/components/ServiceStep";
import { ProfessionalStep } from "@/components/ProfessionalStep";
import { DateTimeStep } from "@/components/DateTimeStep";
import { ConfirmStep } from "@/components/ConfirmStep";

export default function Home() {
  const [step, setStep] = useState(0);
  const [now, setNow] = useState<Date | null>(null);

  const [service, setService] = useState<Service | undefined>();
  const [professional, setProfessional] = useState<Professional | undefined>();
  const [dateKey, setDateKey] = useState("");
  const [time, setTime] = useState("");
  const [customer, setCustomer] = useState<Customer>({ name: "", phone: "" });

  useEffect(() => {
    setNow(new Date());
  }, []);

  if (!now) return null;

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col px-4 pb-10">
      {/* Cabeçalho */}
      <header className="flex items-center gap-2 py-5">
        {step > 0 ? (
          <button
            onClick={() => setStep((s) => s - 1)}
            aria-label="Voltar"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-black/5 transition hover:bg-black/10"
          >
            <ChevronLeft size={20} />
          </button>
        ) : (
          <span className="flex h-9 w-9 items-center justify-center rounded-full text-white" style={{ backgroundColor: "var(--color-accent)" }}>
            <Scissors size={18} />
          </span>
        )}
        <div className="min-w-0 flex-1">
          <h1 className="truncate font-bold leading-tight">{BUSINESS.name}</h1>
          <p className="truncate text-xs text-ink/50">{BUSINESS.tagline} · {BUSINESS.hours}</p>
        </div>
      </header>

      <div className="mb-5">
        <Stepper current={step} />
      </div>

      {/* Passos */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          {step === 0 && (
            <ServiceStep
              selected={service}
              onSelect={(s) => {
                setService(s);
                setStep(1);
              }}
            />
          )}

          {step === 1 && (
            <ProfessionalStep
              selected={professional}
              onSelect={(p) => {
                setProfessional(p);
                setStep(2);
              }}
            />
          )}

          {step === 2 && (
            <DateTimeStep
              now={now}
              dateKey={dateKey}
              time={time}
              onPickDate={(key) => {
                setDateKey(key);
                setTime("");
              }}
              onPickTime={(t) => {
                setTime(t);
                setStep(3);
              }}
            />
          )}

          {step === 3 && service && professional && (
            <ConfirmStep
              selection={{ service, professional, dateKey, time }}
              customer={customer}
              onChange={setCustomer}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
