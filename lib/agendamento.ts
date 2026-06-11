// Negócio, serviços, datas/horários e confirmação — lógica pura, sem React.

export interface Business {
  name: string;
  tagline: string;
  /** Telefone internacional, só dígitos. */
  phone: string;
  hours: string;
}

export const BUSINESS: Business = {
  name: "Studio Lume",
  tagline: "Beleza & Barbearia",
  phone: "5511999998888",
  hours: "Seg a Sáb · 9h às 19h",
};

export interface Service {
  id: string;
  name: string;
  duration: number; // minutos
  price: number;
  emoji: string;
}

export const SERVICES: Service[] = [
  { id: "corte", name: "Corte de Cabelo", duration: 30, price: 45, emoji: "✂️" },
  { id: "barba", name: "Barba", duration: 20, price: 35, emoji: "🧔" },
  { id: "combo", name: "Corte + Barba", duration: 50, price: 70, emoji: "💈" },
  { id: "coloracao", name: "Coloração", duration: 90, price: 150, emoji: "🎨" },
  { id: "hidratacao", name: "Hidratação", duration: 40, price: 80, emoji: "💧" },
  { id: "sobrancelha", name: "Sobrancelha", duration: 15, price: 25, emoji: "👁️" },
];

export interface Professional {
  id: string;
  name: string;
  role: string;
}

export const PROFESSIONALS: Professional[] = [
  { id: "any", name: "Qualquer profissional", role: "Primeiro disponível" },
  { id: "ana", name: "Ana", role: "Cabeleireira" },
  { id: "bruno", name: "Bruno", role: "Barbeiro" },
  { id: "carla", name: "Carla", role: "Coloração & tratamentos" },
];

export const WEEKDAYS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
export const MONTHS = [
  "jan", "fev", "mar", "abr", "mai", "jun",
  "jul", "ago", "set", "out", "nov", "dez",
];

export function toKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** Próximos `count` dias abertos (fecha aos domingos). */
export function nextOpenDays(today: Date, count = 14): Date[] {
  const days: Date[] = [];
  const cursor = new Date(today);
  while (days.length < count) {
    if (cursor.getDay() !== 0) days.push(new Date(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

/** Gera os horários do dia (9h às 19h, de 30 em 30 min). */
export function generateSlots(): string[] {
  const slots: string[] = [];
  for (let h = 9; h < 19; h++) {
    slots.push(`${String(h).padStart(2, "0")}:00`);
    slots.push(`${String(h).padStart(2, "0")}:30`);
  }
  return slots;
}

/**
 * Simula disponibilidade de forma estável: o mesmo dia/horário sempre dá o
 * mesmo resultado (sem backend, mas parecendo real). ~25% ocupados.
 */
export function isSlotTaken(dateKey: string, time: string): boolean {
  let hash = 0;
  const s = dateKey + time;
  for (let i = 0; i < s.length; i++) hash = (hash * 31 + s.charCodeAt(i)) >>> 0;
  return hash % 4 === 0;
}

/** Data por extenso, ex.: "Sex, 13 de jun". */
export function formatDayLong(dateKey: string): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return `${WEEKDAYS[date.getDay()]}, ${d} de ${MONTHS[m - 1]}`;
}

export interface Selection {
  service: Service;
  professional: Professional;
  dateKey: string;
  time: string;
}

export interface Customer {
  name: string;
  phone: string;
}

/** Monta a mensagem de confirmação e o link wa.me. */
export function buildWhatsappBooking(sel: Selection, customer: Customer): string {
  const parts = [
    `*Novo agendamento — ${BUSINESS.name}*`,
    "",
    `Serviço: ${sel.service.name} (${sel.service.duration} min · R$ ${sel.service.price})`,
    `Profissional: ${sel.professional.name}`,
    `Dia: ${formatDayLong(sel.dateKey)}`,
    `Horário: ${sel.time}`,
  ];
  if (customer.name.trim()) parts.push("", `Cliente: ${customer.name.trim()}`);
  if (customer.phone.trim()) parts.push(`Telefone: ${customer.phone.trim()}`);

  return `https://wa.me/${BUSINESS.phone}?text=${encodeURIComponent(parts.join("\n"))}`;
}
