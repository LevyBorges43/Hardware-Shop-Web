import React from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MotionProvider } from '@/components/ui';
import { ShopProvider } from '@/store/shop-store';
import { AiAssistantView } from '@/components/ai/AiAssistantView';
import { SellerOrdersView } from '@/components/seller/SellerOrdersView';
import { SellerProductFormView } from '@/components/seller/SellerProductFormView';
import { AdminAiConfigView } from '@/components/admin/AdminAiConfigView';
import { AccountView } from '@/components/account/AccountView';
import { NotificationsView } from '@/components/account/NotificationsView';

function renderWithProviders(ui: React.ReactElement) {
  return render(
    <MotionProvider>
      <ShopProvider>{ui}</ShopProvider>
    </MotionProvider>
  );
}

describe('AI Assistant, Account, Seller, and Admin flows', () => {
  it('confirms the 6-part AI PC build batch and updates the live sidebar cart summary', async () => {
    const user = userEvent.setup();
    renderWithProviders(<AiAssistantView replyDelayMs={0} />);

    expect(screen.getByText('Ação pendente: adicionar 6 peças ao carrinho')).toBeInTheDocument();
    expect(screen.getByText('R$ 10.858,00')).toBeInTheDocument();
    expect(screen.getByText('2 itens')).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', { name: 'Confirmar e adicionar tudo ao carrinho' })
    );

    expect(await screen.findByText('6 peças adicionadas ao carrinho')).toBeInTheDocument();
    expect(screen.getByText('8 itens')).toBeInTheDocument();
  });

  it('sends quick suggestion prompts and renders animated AI responses', async () => {
    const user = userEvent.setup();
    renderWithProviders(<AiAssistantView replyDelayMs={20} />);

    await user.click(screen.getByRole('button', { name: 'Comparar placas de vídeo' }));

    await waitFor(() => {
      expect(screen.getByText(/Comparativo em estoque/i)).toBeInTheDocument();
    });

    await user.click(screen.getByRole('button', { name: '+ Nova conversa' }));
    expect(
      await screen.findByText(/Sou o consultor técnico da Hardware Shop/i)
    ).toBeInTheDocument();
  });

  it('approves seller pending orders and updates tab counters', async () => {
    const user = userEvent.setup();
    renderWithProviders(<SellerOrdersView />);

    expect(screen.getByRole('tab', { name: 'Pendentes (3)' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Confirmados (2)' })).toBeInTheDocument();

    const approveButtons = screen.getAllByRole('button', { name: 'Aprovar pedido' });
    await user.click(approveButtons[0]);

    expect(screen.getByRole('tab', { name: 'Pendentes (2)' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Confirmados (3)' })).toBeInTheDocument();
  });

  it('adds dynamic spec rows and updates character counter in SellerProductFormView', async () => {
    const user = userEvent.setup();
    renderWithProviders(<SellerProductFormView />);

    expect(screen.getAllByLabelText(/Chave da especificação/i)).toHaveLength(4);
    await user.click(screen.getByRole('button', { name: '+ Adicionar especificação' }));
    expect(screen.getAllByLabelText(/Chave da especificação/i)).toHaveLength(5);

    const desc = screen.getByLabelText('Descrição');
    await user.type(desc, 'Placa silenciosa');
    expect(screen.getByText('16/500')).toBeInTheDocument();
  });

  it('toggles AI assistant availability and saves Admin AI config', async () => {
    const user = userEvent.setup();
    renderWithProviders(<AdminAiConfigView />);

    const toggle = screen.getByRole('checkbox', { name: 'Assistente ativo na loja' });
    expect(toggle).toBeChecked();
    await user.click(toggle);
    expect(toggle).not.toBeChecked();

    await user.click(screen.getByRole('button', { name: 'Alterar chave' }));
    const keyInput = screen.getByLabelText('API Key');
    await user.type(keyInput, 'sk-test-9999');

    await user.click(screen.getByRole('button', { name: 'Salvar configurações' }));
    expect(
      await screen.findByText('Configurações do assistente salvas com sucesso.')
    ).toBeInTheDocument();
  });

  it('promotes account to seller in AccountView without inline notifications', async () => {
    const user = userEvent.setup();
    renderWithProviders(<AccountView />);

    expect(screen.queryByText('Central de Notificações')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Ativar conta de Vendedor' }));
    expect(screen.getByText('Perfil de Vendedor ativo')).toBeInTheDocument();
  });

  it('renders dedicated Central de Notificações screen and switches notification tabs', async () => {
    const user = userEvent.setup();
    renderWithProviders(<NotificationsView />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Central de Notificações' })
    ).toBeInTheDocument();
    expect(screen.getByText('Sua pergunta foi respondida')).toBeInTheDocument();

    const sellerTab = screen.getByRole('tab', { name: 'Perguntas Recebidas' });
    await user.click(sellerTab);
    expect(await screen.findByText('Nova pergunta no produto')).toBeInTheDocument();
    expect(screen.queryByText('QUESTION_CREATED')).not.toBeInTheDocument();
  });
});
