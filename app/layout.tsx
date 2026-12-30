import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Editalize — Seu estudo, organizado na sua frente",
  description:
    "Você estuda. O Editalize cuida do resto. Questões comentadas, lei seca com grifo, revisões em 1, 3, 7 e 15 dias, simulados e cronograma do seu edital. Pro por R$ 50, pagamento único.",
  openGraph: {
    title: "Editalize — Seu estudo, organizado na sua frente",
    description:
      "Você estuda. O Editalize cuida do resto. Pro por R$ 50, pagamento único.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@500;700;800&family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
