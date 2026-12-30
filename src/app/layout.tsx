import type { Metadata } from 'next';
import './globals.css';
import { MotionProvider } from '@/components/ui';
import { ShopProvider } from '@/store/shop-store';

export const metadata: Metadata = {
  title: 'Hardware Shop — Catálogo de Componentes',
  description:
    'Marketplace minimalista de componentes de hardware (GPUs, CPUs, placas-mãe, memórias RAM, SSDs e fontes) com Assistente de IA e Montador de PC.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="bg-light-surface text-light-on-surface font-body antialiased">
        <MotionProvider>
          <ShopProvider>{children}</ShopProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
