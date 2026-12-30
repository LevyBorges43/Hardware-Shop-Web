import type { AiAgentTool, AiAssistantConfig } from '@/domain/types';

export const INITIAL_AI_CONFIG: AiAssistantConfig = {
  enabled: true,
  provider: 'DeepSeek Platform (OpenAI-compatible)',
  baseUrl: 'https://api.deepseek.com',
  model: 'deepseek-chat',
  maskedApiKey: 'sk-••••••••••••4f9a',
  encryptionLabel: 'Criptografada (AES-256-GCM)',
  systemPrompt:
    'Você é o consultor técnico oficial da Hardware Shop. Ajude clientes a escolher componentes de hardware com base exclusivamente em produtos disponíveis em estoque. Priorize o melhor custo-benefício por preço, valide sempre a compatibilidade entre socket da placa-mãe, processador, geração de memória RAM e potência da fonte, e proponha adições em lote ao carrinho aguardando confirmação explícita do cliente.',
};

export const AI_AGENT_TOOLS: readonly AiAgentTool[] = [
  {
    id: 'tool-search-price',
    name: 'Buscar produtos por preço',
    icon: 'search',
    permission: 'auto',
    tone: 'primary',
  },
  {
    id: 'tool-product-specs',
    name: 'Detalhes e specs',
    icon: 'tune',
    permission: 'auto',
    tone: 'primary',
  },
  {
    id: 'tool-read-cart',
    name: 'Consultar carrinho',
    icon: 'shopping_cart',
    permission: 'auto',
    tone: 'primary',
  },
  {
    id: 'tool-batch-add',
    name: 'Adicionar itens em lote ao carrinho',
    icon: 'add_shopping_cart',
    permission: 'confirmation',
    tone: 'primary',
  },
  {
    id: 'tool-remove-cart',
    name: 'Remover itens do carrinho',
    icon: 'remove_shopping_cart',
    permission: 'confirmation',
    tone: 'error',
  },
] as const;
