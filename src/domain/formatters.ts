export function formatBRL(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  const formatted = new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(safeAmount);
  return `R$ ${formatted}`;
}

export function parseBRLInput(value: string): number {
  const cleaned = value
    .replace(/R\$/gi, '')
    .replace(/\s+/g, '')
    .replace(/\./g, '')
    .replace(',', '.');
  const parsed = Number.parseFloat(cleaned);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}

export interface StockBadgeInfo {
  label: string;
  tone: 'success' | 'warning' | 'error';
}

export function formatStockStatus(stock: number): StockBadgeInfo {
  if (stock <= 0) {
    return { label: 'Indisponível', tone: 'error' };
  }
  if (stock <= 3) {
    return {
      label: stock === 1 ? 'Última 1 unidade' : `Últimas ${stock} unidades`,
      tone: 'warning',
    };
  }
  return {
    label: `${stock} em estoque`,
    tone: 'success',
  };
}

export function formatCountdown(seconds: number): string {
  if (seconds <= 0) {
    return 'Expirada';
  }
  const minutes = Math.ceil(seconds / 60);
  if (minutes >= 2) {
    return `Expira em ${minutes} min`;
  }
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `Expira em ${mins}:${String(secs).padStart(2, '0')}`;
}

export function formatDateBR(date: Date): string {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
}

export function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}
