
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Isabel Almeida | Liderança e Propósito",
  description:
    "Uma jornada de identidade, fortalecimento emocional e liderança feminina. Conheça o Método Blindadas 3D.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
