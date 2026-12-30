import type { ProductQuestion } from '@/domain/types';

export const INITIAL_QUESTIONS: ProductQuestion[] = [
  {
    id: 'q-mobo-bios',
    productId: 'prod-mobo-b650m',
    productName: 'Placa-mãe B650M Pro WiFi',
    authorName: 'Lucas Andrade',
    isCurrentUser: false,
    createdAt: '24/12/2026',
    content:
      'A BIOS desta placa já vem atualizada de fábrica para reconhecer o Ryzen 7 7800X3D sem precisar usar BIOS Flashback?',
    answer: null,
  },
  {
    id: 'q-rtx-psu',
    productId: 'prod-rtx-4070-super',
    productName: 'Placa de Vídeo RTX 4070 Super',
    authorName: 'Levy',
    isCurrentUser: true,
    createdAt: '22/12/2026',
    content:
      'Uma fonte de 650W 80+ Gold dá conta dessa placa em conjunto com um Ryzen 7 7800X3D? O adaptador 12VHPWR vem na caixa?',
    answer: {
      id: 'ans-rtx-psu',
      authorName: 'TechCore Componentes (Vendedor)',
      createdAt: '22/12/2026',
      content:
        'Olá, Levy! Sim, uma fonte de 650W 80+ Gold de boa procedência atende com folga essa configuração. O adaptador duplo PCIe 8 pinos para 12VHPWR acompanha a caixa lacrada.',
    },
  },
  {
    id: 'q-rtx-length',
    productId: 'prod-rtx-4070-super',
    productName: 'Placa de Vídeo RTX 4070 Super',
    authorName: 'Camila Ferreira',
    isCurrentUser: false,
    createdAt: '19/12/2026',
    content:
      'Qual o comprimento exato da placa em milímetros? Meu gabinete suporta até 280mm.',
    answer: {
      id: 'ans-rtx-length',
      authorName: 'TechCore Componentes (Vendedor)',
      createdAt: '19/12/2026',
      content:
        'Este modelo dual fan possui exatamente 250mm de comprimento e ocupa 2 slots, cabendo perfeitamente no seu gabinete.',
    },
  },
  {
    id: 'q-rtx-warranty',
    productId: 'prod-rtx-4070-super',
    productName: 'Placa de Vídeo RTX 4070 Super',
    authorName: 'Rafael Mendes',
    isCurrentUser: false,
    createdAt: '15/12/2026',
    content: 'Acompanha nota fiscal e garantia nacional de 3 anos?',
    answer: {
      id: 'ans-rtx-warranty',
      authorName: 'TechCore Componentes (Vendedor)',
      createdAt: '15/12/2026',
      content:
        'Sim, emitimos NF-e no seu CPF ou CNPJ com garantia oficial do fabricante de 36 meses no Brasil.',
    },
  },
];
