import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Menu } from "@/components/Menu";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Viva Condo",
  description: "Gestão de Condomínios",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.className} bg-gray-50 text-gray-900`}>
        <div className="flex min-h-screen">
          
          {/* O Menu Lateral (ele controla internamente se deve aparecer ou não) */}
          <Menu />

          {/* Área do Conteúdo Principal */}
          {/* Adicionei 'ml-64' apenas se o menu estivesse visível, mas para simplificar
              neste estágio, vamos ajustar o CSS no próprio componente de Menu ou deixar fixo */}
          <main className="flex-1">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}