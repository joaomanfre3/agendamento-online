"use client";

import {
  type Customer,
  type Selection,
  buildWhatsappBooking,
  formatDayLong,
} from "@/lib/agendamento";

interface ConfirmStepProps {
  selection: Selection;
  customer: Customer;
  onChange: (customer: Customer) => void;
}

export function ConfirmStep({ selection, customer, onChange }: ConfirmStepProps) {
  const ready = customer.name.trim().length > 1 && customer.phone.replace(/\D/g, "").length >= 10;
  const link = ready ? buildWhatsappBooking(selection, customer) : undefined;

  const field =
    "w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-base outline-none transition focus:border-accent";

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-lg font-bold">Confirme seu agendamento</h2>

      {/* Resumo */}
      <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5">
        <Row label="Serviço" value={`${selection.service.name} · R$ ${selection.service.price}`} />
        <Row label="Profissional" value={selection.professional.name} />
        <Row label="Dia" value={formatDayLong(selection.dateKey)} />
        <Row label="Horário" value={selection.time} last />
      </div>

      {/* Dados do cliente */}
      <div className="flex flex-col gap-2">
        <input className={field} placeholder="Seu nome" value={customer.name} onChange={(e) => onChange({ ...customer, name: e.target.value })} />
        <input className={field} placeholder="Seu telefone (com DDD)" inputMode="tel" value={customer.phone} onChange={(e) => onChange({ ...customer, phone: e.target.value })} />
      </div>

      {/* Confirmar */}
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        aria-disabled={!ready}
        className={`flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25d366] py-3.5 text-base font-bold text-white transition ${
          ready ? "active:scale-95" : "pointer-events-none opacity-40"
        }`}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-1.6-.8-2.6-1.4-3.7-3.2-.3-.5.3-.5.8-1.5.1-.2 0-.3 0-.5s-.7-1.7-1-2.3c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.3 5.2 4.6 2 .8 2.7.9 3.7.8.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3M12 2a10 10 0 0 0-8.6 15l-1.3 4.8 5-1.3A10 10 0 1 0 12 2"/></svg>
        Confirmar pelo WhatsApp
      </a>
      {!ready && <p className="text-center text-xs text-ink/40">Preencha nome e telefone pra confirmar.</p>}
    </div>
  );
}

function Row({ label, value, last }: { label: string; value: string; last?: boolean }) {
  return (
    <div className={`flex items-center justify-between py-2 ${last ? "" : "border-b border-black/5"}`}>
      <span className="text-sm text-ink/50">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
