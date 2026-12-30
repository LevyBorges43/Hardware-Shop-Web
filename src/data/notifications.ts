import type { NotificationItem, UserProfile } from '@/domain/types';

export const INITIAL_USER: UserProfile = {
  id: 'user-levy',
  name: 'Levy Borges',
  firstName: 'Levy',
  initials: 'LB',
  email: 'levy@email.com',
  role: 'Cliente',
  memberSince: '10/2026',
};

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Sua pergunta foi respondida',
    eventType: 'ANSWER_QUESTION_CREATED',
    message: 'TechCore Componentes respondeu sua dúvida sobre a Placa de Vídeo RTX 4070 Super.',
    createdAt: '22/12/2026',
    audience: 'client',
    read: false,
  },
  {
    id: 'notif-2',
    title: 'Novo pedido registrado',
    eventType: 'ORDER_CREATED',
    message: 'Pedido #HS-8492 no valor de R$ 5.390,00 aguardando confirmação do vendedor.',
    createdAt: '24/12/2026',
    audience: 'client',
    read: false,
  },
  {
    id: 'notif-3',
    title: 'Nova pergunta no produto',
    eventType: 'QUESTION_CREATED',
    message: 'Um cliente enviou uma pergunta sobre compatibilidade na Placa-mãe B650M Pro WiFi.',
    createdAt: '19/12/2026',
    audience: 'seller',
    read: false,
  },
];
