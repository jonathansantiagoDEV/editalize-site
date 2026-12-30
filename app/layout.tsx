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
      <body className="bg-[#0b0618] text-white antialiased">{children}</body>
    </html>
  );
}
