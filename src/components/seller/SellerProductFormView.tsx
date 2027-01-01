'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  HARDWARE_CATEGORIES,
  type HardwareCategory,
  type Product,
  type ProductGalleryImage,
  type ProductSpec,
} from '@/domain/types';
import { formatBRL, formatStockStatus, parseBRLInput } from '@/domain/formatters';
import { validateProductForm, type ValidationErrors } from '@/domain/validation';
import { useShop } from '@/store/shop-store';
import { Badge, Button, Icon, SpecChip } from '@/components/ui';
import { cn } from '@/lib/cn';
import { MOTION_TRANSITION } from '@/lib/motion';

export interface SellerProductFormViewProps {
  existingProduct?: Product;
}

const DEFAULT_SPECS: ProductSpec[] = [
  { id: 'spec-1', key: 'Memória', value: '12GB GDDR6X' },
  { id: 'spec-2', key: 'Interface', value: 'PCIe 4.0' },
  { id: 'spec-3', key: 'TDP (W)', value: '220' },
  { id: 'spec-4', key: 'Ray Tracing', value: 'Sim' },
];

const DEFAULT_IMAGES: ProductGalleryImage[] = [
  { src: '/images/gpu_rtx_4070_super.jpg', alt: 'Imagem 1 enviada' },
  { src: '/images/gpu_rtx_4070_super_back.jpg', alt: 'Imagem 2 enviada' },
];

export function SellerProductFormView({ existingProduct }: SellerProductFormViewProps) {
  const router = useRouter();
  const { saveProduct } = useShop();

  const [name, setName] = useState(existingProduct?.name ?? 'Placa de Vídeo RTX 4070 Super');
  const [category, setCategory] = useState<HardwareCategory>(existingProduct?.category ?? 'GPU');
  const [priceInput, setPriceInput] = useState(
    existingProduct ? existingProduct.price.toFixed(2).replace('.', ',') : '4500,00'
  );
  const [stockInput, setStockInput] = useState(String(existingProduct?.stock ?? 12));
  const [description, setDescription] = useState(existingProduct?.description ?? '');
  const [specs, setSpecs] = useState<ProductSpec[]>(existingProduct?.specs ?? DEFAULT_SPECS);
  const [images, setImages] = useState<ProductGalleryImage[]>(
    existingProduct?.images ?? DEFAULT_IMAGES
  );
  const [errors, setErrors] = useState<
    ValidationErrors<'name' | 'price' | 'stock' | 'description' | 'specs'>
  >({});

  const parsedPrice = parseBRLInput(priceInput);
  const parsedStock = Number.parseInt(stockInput, 10);
  const safeStock = Number.isNaN(parsedStock) ? 0 : Math.max(0, parsedStock);
  const previewStock = formatStockStatus(safeStock);
  const previewSpecs = useMemo(
    () =>
      specs
        .map((spec) => spec.value.trim())
        .filter(Boolean)
        .slice(0, 3),
    [specs]
  );

  const checklistItems = useMemo(
    () => [
      { label: 'Nome do produto', done: name.trim().length >= 3 },
      { label: 'Preço e estoque definidos', done: parsedPrice > 0 && safeStock > 0 },
      { label: 'Descrição preenchida', done: description.trim().length >= 10 },
      {
        label: 'Especificações técnicas',
        done: specs.some((s) => s.key.trim().length > 0 && s.value.trim().length > 0),
      },
      { label: 'Ao menos 1 imagem', done: images.length > 0 },
    ],
    [name, parsedPrice, safeStock, description, specs, images.length]
  );

  const completedCount = checklistItems.filter((item) => item.done).length;

  const handleAddSpec = () => {
    if (specs.length >= 20) return;
    setSpecs((prev) => [...prev, { id: `spec-${Date.now()}`, key: '', value: '' }]);
  };

  const handleUpdateSpec = (id: string, field: 'key' | 'value', val: string) => {
    setSpecs((prev) => prev.map((spec) => (spec.id === id ? { ...spec, [field]: val } : spec)));
  };

  const handleRemoveSpec = (id: string) => {
    if (specs.length <= 1) return;
    setSpecs((prev) => prev.filter((spec) => spec.id !== id));
  };

  const handleRemoveImage = (src: string) => {
    setImages((prev) => prev.filter((img) => img.src !== src));
  };

  const handleImageFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const remainingSlots = Math.max(0, 10 - images.length);
    if (remainingSlots === 0) return;
    const nextImages: ProductGalleryImage[] = Array.from(files)
      .slice(0, remainingSlots)
      .map((file, idx) => ({
        src: URL.createObjectURL(file),
        alt: file.name || `Imagem ${images.length + idx + 1}`,
      }));
    setImages((prev) => [...prev, ...nextImages]);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const payload = {
      id: existingProduct?.id,
      name,
      category,
      price: parsedPrice,
      stock: parsedStock,
      description,
      specs,
      images,
    };

    const validationErrors = validateProductForm(payload);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    saveProduct(payload);
    router.push('/vendedor/produtos');
  };

  return (
    <div className="flex flex-col gap-gutter-lg max-w-6xl w-full">
      <div className="flex flex-col gap-2">
        <nav
          aria-label="Navegação estrutural"
          className="flex items-center gap-2 text-light-on-surface-variant"
        >
          <Link
            href="/vendedor/produtos"
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded px-0.5 transition-colors duration-state-change"
          >
            Meus Produtos
          </Link>
          <Icon name="chevron_right" size={16} />
          <span className="font-label text-label-lg text-light-on-surface" aria-current="page">
            {existingProduct ? 'Editar Produto' : 'Novo Produto'}
          </span>
        </nav>
        <h1 className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface">
          {existingProduct ? 'Editar Produto' : 'Cadastrar Produto'}
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <form
          noValidate
          onSubmit={handleSubmit}
          className="lg:col-span-8 flex flex-col gap-gutter-lg"
        >
          <section className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card p-5 sm:p-6 flex flex-col gap-gutter-md">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-light-surface-container-low text-light-primary border border-light-outline-variant/60">
                <Icon name="inventory_2" size={18} />
              </span>
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Informações básicas
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="sm:col-span-2 flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="prod-name"
                    className="font-label text-label-lg text-light-on-surface"
                  >
                    Nome do produto
                  </label>
                  <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    {name.length}/50 caracteres
                  </span>
                </div>
                <input
                  id="prod-name"
                  type="text"
                  maxLength={50}
                  aria-invalid={errors.name ? 'true' : undefined}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-10 px-3.5 rounded bg-light-surface-container-low text-light-on-surface font-body text-body-md border border-light-outline-variant focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 transition-colors duration-state-change"
                />
                {errors.name && (
                  <p role="alert" className="font-body text-body-sm text-light-error">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="prod-category"
                  className="font-label text-label-lg text-light-on-surface"
                >
                  Categoria
                </label>
                <select
                  id="prod-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as HardwareCategory)}
                  className="bg-none w-full h-10 px-3.5 rounded bg-light-surface-container-low text-light-on-surface font-body text-body-md border border-light-outline-variant focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 transition-colors duration-state-change"
                >
                  {HARDWARE_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="prod-price"
                    className="font-label text-label-lg text-light-on-surface"
                  >
                    Preço (R$)
                  </label>
                  <input
                    id="prod-price"
                    type="text"
                    aria-invalid={errors.price ? 'true' : undefined}
                    value={priceInput}
                    onChange={(e) => setPriceInput(e.target.value)}
                    className="w-full h-10 px-3.5 rounded bg-light-surface-container-low text-light-on-surface font-body text-body-md tabular-nums border border-light-outline-variant focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 transition-colors duration-state-change"
                  />
                  {errors.price && (
                    <p role="alert" className="font-body text-body-sm text-light-error">
                      {errors.price}
                    </p>
                  )}
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="prod-stock"
                    className="font-label text-label-lg text-light-on-surface"
                  >
                    Estoque
                  </label>
                  <input
                    id="prod-stock"
                    type="number"
                    min={1}
                    aria-invalid={errors.stock ? 'true' : undefined}
                    value={stockInput}
                    onChange={(e) => setStockInput(e.target.value)}
                    className="w-full h-10 px-3.5 rounded bg-light-surface-container-low text-light-on-surface font-body text-body-md tabular-nums border border-light-outline-variant focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 transition-colors duration-state-change"
                  />
                  {errors.stock && (
                    <p role="alert" className="font-body text-body-sm text-light-error">
                      {errors.stock}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </section>

          <section className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card p-5 sm:p-6 flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-light-surface-container-low text-light-primary border border-light-outline-variant/60">
                  <Icon name="description" size={18} />
                </span>
                <label
                  htmlFor="prod-desc"
                  className="font-headline text-title-lg text-light-on-surface"
                >
                  Descrição
                </label>
              </div>
              <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                {description.length}/500
              </span>
            </div>
            <textarea
              id="prod-desc"
              rows={4}
              maxLength={500}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Descreva os principais recursos, compatibilidade e itens inclusos na caixa..."
              className="w-full rounded bg-light-surface-container-low text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md border border-light-outline-variant p-3.5 focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 transition-colors duration-state-change"
            />
          </section>

          <section className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card p-5 sm:p-6 flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-light-surface-container-low text-light-primary border border-light-outline-variant/60">
                  <Icon name="tune" size={18} />
                </span>
                <div className="flex flex-col gap-0.5">
                  <h2 className="font-headline text-title-lg text-light-on-surface">
                    Especificações Técnicas
                  </h2>
                  <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    1 a 20 campos (texto, número ou booleano)
                  </span>
                </div>
              </div>
              <button
                type="button"
                disabled={specs.length >= 20}
                onClick={handleAddSpec}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary shadow-card hover:border-light-primary hover:bg-light-secondary-container/30 font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change disabled:opacity-50"
              >
                + Adicionar especificação
              </button>
            </div>

            {errors.specs && (
              <p role="alert" className="font-body text-body-sm text-light-error">
                {errors.specs}
              </p>
            )}

            <div className="hidden sm:grid sm:grid-cols-12 gap-3 px-0.5">
              <span className="sm:col-span-5 font-label text-label-sm text-light-on-surface-variant">
                Atributo
              </span>
              <span className="sm:col-span-7 font-label text-label-sm text-light-on-surface-variant">
                Valor técnico
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
              <AnimatePresence initial={false}>
                {specs.map((spec, idx) => (
                  <motion.div
                    key={spec.id}
                    layout
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
                    transition={MOTION_TRANSITION.surfaceEnter}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-3 items-center p-2.5 sm:p-0 rounded sm:rounded-none border border-light-outline-variant sm:border-0 bg-light-surface-container-low sm:bg-transparent"
                  >
                    <input
                      type="text"
                      value={spec.key}
                      onChange={(e) => handleUpdateSpec(spec.id, 'key', e.target.value)}
                      placeholder="Ex.: Memória"
                      aria-label={`Chave da especificação ${idx + 1}`}
                      className="sm:col-span-5 h-10 px-3 rounded bg-light-surface-container-lowest sm:bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                    />
                    <div className="sm:col-span-7 flex items-center gap-2 sm:grid sm:grid-cols-7 sm:gap-3">
                      <input
                        type="text"
                        value={spec.value}
                        onChange={(e) => handleUpdateSpec(spec.id, 'value', e.target.value)}
                        placeholder="Ex.: 12GB GDDR6X"
                        aria-label={`Valor da especificação ${idx + 1}`}
                        className="flex-1 sm:col-span-6 h-10 px-3 rounded bg-light-surface-container-lowest sm:bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-sm text-light-on-surface focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                      />
                      <button
                        type="button"
                        disabled={specs.length <= 1}
                        onClick={() => handleRemoveSpec(spec.id)}
                        aria-label={`Remover especificação ${idx + 1}`}
                        className="w-10 sm:w-auto sm:col-span-1 h-10 inline-flex items-center justify-center rounded text-light-on-surface-variant hover:text-light-error hover:bg-light-error-container/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-error disabled:opacity-40 transition-colors duration-state-change ease-state-change shrink-0"
                      >
                        <Icon name="delete" size={18} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </section>

          <section className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card p-5 sm:p-6 flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-light-surface-container-low text-light-primary border border-light-outline-variant/60">
                  <Icon name="photo_library" size={18} />
                </span>
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  Imagens do Produto
                </h2>
              </div>
              <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                {images.length} de 10 imagens
              </span>
            </div>

            <label
              htmlFor="product-image-upload"
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => {
                event.preventDefault();
                handleImageFiles(event.dataTransfer.files);
              }}
              className="rounded border border-dashed border-light-outline bg-light-surface-container-low hover:border-light-primary hover:bg-light-secondary-container/25 focus-within:ring-2 focus-within:ring-light-primary p-6 flex flex-col items-center justify-center gap-2 text-center cursor-pointer transition-colors duration-state-change ease-state-change"
            >
              <input
                id="product-image-upload"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                multiple
                disabled={images.length >= 10}
                onChange={(event) => {
                  handleImageFiles(event.target.files);
                  event.target.value = '';
                }}
                className="sr-only"
              />
              <Icon name="cloud_upload" size={28} className="text-light-primary" />
              <p className="font-label text-label-lg text-light-on-surface">
                Arraste e solte imagens aqui ou clique para selecionar
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Formatos aceitos: JPEG, PNG, WEBP (máx. 10 imagens)
              </p>
            </label>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              <AnimatePresence initial={false}>
                {images.map((img, idx) => (
                  <motion.div
                    key={img.src}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={MOTION_TRANSITION.surfaceEnter}
                    className="relative rounded bg-light-surface-container-low border border-light-outline-variant aspect-[4/3] overflow-hidden"
                  >
                    <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
                    {idx === 0 && (
                      <span className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded-sm bg-light-primary text-light-on-primary font-label text-label-sm shadow-card">
                        Capa
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(img.src)}
                      aria-label={`Remover imagem ${idx + 1}`}
                      className="absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-error inline-flex items-center justify-center hover:bg-light-error-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-error transition-colors duration-state-change ease-state-change"
                    >
                      <Icon name="close" size={16} />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </section>

          <div className="flex items-center justify-end gap-3 pt-1">
            <Link href="/vendedor/produtos">
              <Button variant="secondary" size="lg">
                Cancelar
              </Button>
            </Link>
            <Button type="submit" variant="primary" size="lg">
              Salvar produto
            </Button>
          </div>
        </form>

        <aside
          aria-label="Pré-visualização e checklist do anúncio"
          className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-gutter-lg"
        >
          <section className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card overflow-hidden flex flex-col">
            <div className="px-4 py-3 bg-light-surface-container-low border-b border-light-outline-variant flex items-center justify-between gap-2">
              <span className="font-label text-label-md text-light-on-surface">
                Pré-visualização na vitrine
              </span>
              <Badge variant="neutral">Ao vivo</Badge>
            </div>

            <div className="p-4 flex flex-col gap-3.5">
              <div className="relative bg-light-surface-container-low rounded border border-light-outline-variant/80 aspect-[4/3] overflow-hidden flex items-center justify-center">
                {images[0] ? (
                  <img
                    src={images[0].src}
                    alt={name || 'Prévia do produto'}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Icon name="image" size={28} className="text-light-on-surface-variant" />
                )}
                <Badge variant="category" className="absolute top-2.5 left-2.5 shadow-card">
                  {category}
                </Badge>
              </div>

              <div className="flex flex-col gap-2">
                <p className="font-title text-title-md text-light-on-surface text-balance">
                  {name.trim() || 'Nome do componente'}
                </p>
                {previewSpecs.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {previewSpecs.map((spec) => (
                      <SpecChip key={spec} label={spec} />
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-light-outline-variant/70 flex items-center justify-between gap-2">
                <span className="font-headline text-title-lg text-light-on-surface tabular-nums whitespace-nowrap">
                  {formatBRL(parsedPrice > 0 ? parsedPrice : 0)}
                </span>
                <Badge variant={previewStock.tone}>{previewStock.label}</Badge>
              </div>
            </div>
          </section>

          <section className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-title-sm text-light-on-surface">
                Checklist de publicação
              </h2>
              <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                {completedCount}/{checklistItems.length}
              </span>
            </div>

            <ul className="flex flex-col gap-2">
              {checklistItems.map((item) => (
                <li key={item.label} className="flex items-center gap-2">
                  <Icon
                    name={item.done ? 'check_circle' : 'radio_button_unchecked'}
                    size={16}
                    className={cn(
                      'shrink-0',
                      item.done ? 'text-success' : 'text-light-outline'
                    )}
                  />
                  <span
                    className={cn(
                      'font-body text-body-sm',
                      item.done ? 'text-light-on-surface' : 'text-light-on-surface-variant'
                    )}
                  >
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
