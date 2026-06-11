import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { BUSINESS } from "@/lib/agendamento";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: `${BUSINESS.name} · Agendamento Online`,
  description: `Agende seu horário no ${BUSINESS.name} em poucos toques: escolha o serviço, o profissional e o melhor horário, e confirme pelo WhatsApp.`,
  openGraph: {
    title: `${BUSINESS.name} · Agendamento`,
    description: "Agende seu horário online e confirme pelo WhatsApp.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0e7490",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
