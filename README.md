# 📅 Agendamento Online

Um sistema de agendamento completo para salões, barbearias e clínicas: o cliente escolhe o serviço, o profissional e o horário em poucos toques e **confirma pelo WhatsApp** — sem app e sem cadastro.

![Next.js](https://img.shields.io/badge/Next.js-000?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?logo=framer&logoColor=white)

## O que faz

- **Assistente em 4 passos** (serviço → profissional → dia e horário → confirmação) com indicador de progresso
- **Serviços** com duração e preço; **profissionais** com função
- **Calendário** dos próximos dias (fechado aos domingos) e **grade de horários** de 30 em 30 minutos
- **Disponibilidade simulada** de forma estável — horários ocupados aparecem riscados (o mesmo dia sempre mostra os mesmos)
- **Resumo** do agendamento + dados do cliente
- **Confirmação no WhatsApp**: monta a mensagem com serviço, profissional, dia, horário, nome e telefone, e abre o `wa.me`
- 100% **responsivo**

## Por que isso vende

Salão/clínica recebe o agendamento **direto no WhatsApp**, formatado, sem precisar de plataforma paga nem o cliente instalar nada. É um produto pronto pra colocar no Instagram ou no Google da empresa.

## Personalizar

Negócio, serviços, profissionais e horário ficam em `lib/agendamento.ts` — basta editar `BUSINESS`, `SERVICES` e `PROFESSIONALS`. É um **template** pronto pra cada cliente.

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide. Sem banco e sem API — a confirmação vai pelo link `wa.me`.

## Rodar localmente

```bash
npm install
npm run dev
```

Abre em `http://localhost:3000`.

## Deploy

Pronto pra Vercel — importe o repositório, build padrão (`next build`), zero variáveis de ambiente.

---

Feito por [@joaomanfre3](https://github.com/joaomanfre3).
