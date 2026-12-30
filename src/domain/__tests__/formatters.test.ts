import { describe, expect, it } from 'vitest';
import {
  formatBRL,
  formatCountdown,
  formatDateBR,
  formatStockStatus,
  parseBRLInput,
  slugify,
} from '@/domain/formatters';

describe('formatters', () => {
  it('formats currency values in Brazilian Real (pt-BR)', () => {
    expect(formatBRL(4500)).toBe('R$ 4.500,00');
    expect(formatBRL(10858)).toBe('R$ 10.858,00');
    expect(formatBRL(0)).toBe('R$ 0,00');
    expect(formatBRL(Number.NaN)).toBe('R$ 0,00');
  });

  it('parses Brazilian currency strings safely into numbers', () => {
    expect(parseBRLInput('4500,00')).toBe(4500);
    expect(parseBRLInput('R$ 4.500,50')).toBe(4500.5);
    expect(parseBRLInput('invalid')).toBe(0);
    expect(parseBRLInput('-100')).toBe(0);
  });

  it('classifies stock status thresholds accurately', () => {
    expect(formatStockStatus(0)).toEqual({ label: 'Indisponível', tone: 'error' });
    expect(formatStockStatus(1)).toEqual({ label: 'Última 1 unidade', tone: 'warning' });
    expect(formatStockStatus(3)).toEqual({ label: 'Últimas 3 unidades', tone: 'warning' });
    expect(formatStockStatus(12)).toEqual({ label: '12 em estoque', tone: 'success' });
  });

  it('formats pending action countdowns and dates', () => {
    expect(formatCountdown(0)).toBe('Expirada');
    expect(formatCountdown(14 * 60)).toBe('Expira em 14 min');
    expect(formatCountdown(45)).toBe('Expira em 0:45');
    expect(formatDateBR(new Date(2026, 11, 24))).toBe('24/12/2026');
  });

  it('creates clean ASCII slugs from pt-BR titles', () => {
    expect(slugify('Placa-mãe B650M Pro WiFi')).toBe('placa-mae-b650m-pro-wifi');
    expect(slugify('Placa de Vídeo RTX 4070 Super')).toBe('placa-de-video-rtx-4070-super');
  });
});
