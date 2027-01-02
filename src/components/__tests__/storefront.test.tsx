import React from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MotionProvider } from '@/components/ui';
import { ShopProvider } from '@/store/shop-store';
import { CatalogView } from '@/components/catalog/CatalogView';
import { ProductDetailView } from '@/components/product/ProductDetailView';
import { AuthFormCard } from '@/components/auth/AuthFormCard';
import { CartCheckoutView } from '@/components/cart/CartCheckoutView';
import { CustomerOrdersView } from '@/components/orders/CustomerOrdersView';

function renderWithProviders(ui: React.ReactElement) {
  return render(
    <MotionProvider>
      <ShopProvider>{ui}</ShopProvider>
    </MotionProvider>
  );
}

describe('Storefront & Checkout components', () => {
  it('filters catalog products by category pill and adds item to cart', async () => {
    const user = userEvent.setup();
    renderWithProviders(<CatalogView />);

    expect(screen.getByText('Componentes de Hardware')).toBeInTheDocument();
    expect(screen.getByText('8 produtos exibidos de 24 disponíveis no catálogo')).toBeInTheDocument();

    const gpuPill = screen.getByRole('button', { name: 'GPU' });
    await user.click(gpuPill);

    expect(gpuPill).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('2 produtos encontrados')).toBeInTheDocument();
    expect(screen.getByText('Placa de Vídeo RTX 4070 Super')).toBeInTheDocument();
    expect(screen.getByText('Placa de Vídeo RX 7800 XT')).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.queryByText('SSD NVMe 2TB PCIe 4.0')).not.toBeInTheDocument();
    });

    const addButtons = screen.getAllByRole('button', { name: /Adicionar ao carrinho/i });
    await user.click(addButtons[0]);
    expect(await screen.findByText('Adicionado!')).toBeInTheDocument();
  });

  it('switches product gallery thumbnails, increments quantity, and posts Q&A', async () => {
    const user = userEvent.setup();
    renderWithProviders(<ProductDetailView slug="placa-de-video-rtx-4070-super" />);

    expect(
      screen.getByRole('heading', { name: 'Placa de Vídeo RTX 4070 Super' })
    ).toBeInTheDocument();

    const backThumb = screen.getByRole('button', {
      name: /Backplate em alumínio/i,
    });
    await user.click(backThumb);
    expect(backThumb).toHaveAttribute('aria-pressed', 'true');

    await user.click(screen.getByRole('button', { name: 'Aumentar quantidade' }));
    await waitFor(() => {
      expect(screen.getByTestId('detail-quantity-value')).toHaveTextContent('2');
    });

    const textarea = screen.getByLabelText('Tire sua dúvida com o vendedor');
    await user.type(textarea, 'Funciona bem em resolução 4K com DLSS?');
    expect(screen.getByText('38/500')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Enviar pergunta' }));
    expect(await screen.findByText('Funciona bem em resolução 4K com DLSS?')).toBeInTheDocument();
  });

  it('toggles login and registration tabs and validates fields', async () => {
    const user = userEvent.setup();
    renderWithProviders(<AuthFormCard />);

    expect(screen.getByRole('heading', { name: 'Acesse sua conta' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Entrar' }));
    expect(screen.getByText('Informe um e-mail válido.')).toBeInTheDocument();
    expect(screen.getByText('A senha deve ter no mínimo 6 caracteres.')).toBeInTheDocument();

    const registerTab = screen.getByRole('tab', { name: 'Criar conta' });
    await user.click(registerTab);
    expect(registerTab).toHaveAttribute('aria-selected', 'true');
    expect(await screen.findByRole('heading', { name: 'Crie sua conta' })).toBeInTheDocument();
  });

  it('recalculates cart totals when quantity changes and supports removing items', async () => {
    const user = userEvent.setup();
    renderWithProviders(<CartCheckoutView />);

    expect(screen.getByTestId('checkout-total')).toHaveTextContent('R$ 5.390,00');

    await user.click(
      screen.getByRole('button', { name: 'Aumentar quantidade de Placa de Vídeo RTX 4070 Super' })
    );
    expect(screen.getByTestId('checkout-total')).toHaveTextContent('R$ 9.890,00');

    const removeButtons = screen.getAllByRole('button', { name: 'Remover' });
    await user.click(removeButtons[1]);
    expect(screen.getByTestId('checkout-total')).toHaveTextContent('R$ 9.000,00');
  });

  it('allows cancelling a pending customer order', async () => {
    const user = userEvent.setup();
    renderWithProviders(<CustomerOrdersView />);

    expect(screen.getByText('#HS-8492')).toBeInTheDocument();
    expect(screen.getByText('PENDENTE')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Cancelar pedido' }));
    expect(screen.queryByRole('button', { name: 'Cancelar pedido' })).not.toBeInTheDocument();
  });

  it('renders React Bits Hero showcase and LogoLoop brands', () => {
    renderWithProviders(<CatalogView />);

    expect(
      screen.getByRole('region', { name: /Destaque Hardware Shop e Montador de PC com IA/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('region', { name: /Arquiteturas e marcas homologadas/i })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Abrir Montador de PC com IA/i })).toBeInTheDocument();

    expect(
      screen.queryByRole('button', { name: 'Próximo destaque' })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Destaque anterior' })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('tablist', { name: 'Selecionar destaque' })
    ).not.toBeInTheDocument();
  });
});
