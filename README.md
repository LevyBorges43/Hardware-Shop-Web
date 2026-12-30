# Hardware Shop — Web (Next.js)

Marketplace minimalista de componentes de hardware (GPUs, CPUs, placas-mãe, memórias RAM, SSDs e fontes), convertido diretamente do projeto **Hardware Shop** no Google Stitch via Stitch MCP para **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion** e **Vitest**.

## Arquitetura & Princípios

- **Design System fiel ao Stitch (`DESIGN.md`)**: tokens de cores semânticas (Deep Cobalt `#00288E`, superfícies neutras `#FBF8FF`/`#FFFFFF`, bordas hairline `#C4C5D5`), tipografia local (`Red Hat Text`, `Instrument Sans`, `Source Code Pro`) com `tabular-nums`, ícones `Material Symbols Outlined` e tempos de transição padronizados (`120ms` / `200ms` / `150ms`).
- **Separação de responsabilidades**:
  - `src/domain/`: tipos, formatadores (`formatBRL`, `formatStockStatus`, `formatCountdown`), filtros de catálogo, cálculos de carrinho/split por vendedor, validações e utilitários do Assistente de IA — 100% puros e independentes de React.
  - `src/services/`: cliente HTTP tipado (`ApiClient`, `ApiError`) e repositório `HttpHardwareShopService` prontos para integração direta com a sua API externa.
  - `src/store/`: estado reativo (`ShopProvider` + `shopReducer`) sincronizado com o serviço externo quando configurado, com fallback local em memória para visualização imediata.
  - `src/components/`: primitivos do Design System (`ui/`), layouts compartilhados (`layout/`) e módulos por domínio (`catalog/`, `product/`, `auth/`, `cart/`, `orders/`, `account/`, `seller/`, `ai/`, `admin/`).
- **Motion Design**: animações funcionais e contidas via Framer Motion (`<MotionConfig reducedMotion="user">`) no chat com IA (entrada direcional das mensagens, indicador animado de pensamento com etapas das tools, revelação escalonada da build em lote e confirmação ao vivo no carrinho), abas segmentadas (`layoutId`), filtros de categoria, galeria de produto e badges numéricos.

## Integração com a API Externa

Copie `.env.example` para `.env.local` e configure a URL base da sua API:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:3333
```

Quando `NEXT_PUBLIC_API_BASE_URL` está definida, `HttpHardwareShopService` (`src/services/hardware-shop-service.ts`) direciona automaticamente as chamadas REST (com suporte a `Authorization: Bearer <token>`) para o backend externo.

## Rotas Implementadas (12 telas do Stitch)

| Rota | Tela |
| :--- | :--- |
| `/` | Catálogo / Home |
| `/produtos/[slug]` | Detalhe do Produto (Galeria, Specs e Q&A) |
| `/login` | Login & Cadastro |
| `/carrinho` | Carrinho & Checkout Stripe |
| `/pedidos` | Meus Pedidos |
| `/perfil` | Perfil & Segurança (Dados, E-mail, Senha e Tornar-se Vendedor) |
| `/notificacoes` | Central de Notificações |
| `/assistente-ia` | Assistente de IA & Montador de PC (Chat animado + lote) |
| `/vendedor/produtos` | Painel do Vendedor — Meus Produtos |
| `/vendedor/produtos/novo` | Painel do Vendedor — Cadastrar Produto |
| `/vendedor/produtos/[slug]/editar` | Painel do Vendedor — Editar Produto |
| `/vendedor/pedidos` | Painel do Vendedor — Pedidos Recebidos |
| `/vendedor/duvidas` | Painel do Vendedor — Central de Dúvidas |
| `/admin/ia` | Painel Admin — Configuração do Assistente de IA |

## Comandos

```bash
npm install
npm run dev        # Servidor de desenvolvimento
npm run build      # Build de produção
npm run test       # Testes unitários e de componentes (Vitest)
npm run typecheck  # Verificação estrita TypeScript
npm run lint       # ESLint
```
