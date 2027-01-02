'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type {
  HardwareCategory,
  Product,
  ProductGalleryImage,
  ProductSpec,
} from '@/domain/types';
import { parseBRLInput } from '@/domain/formatters';
import { validateProductForm, type ValidationErrors } from '@/domain/validation';
import { useShop } from '@/store/shop-store';
import { Button, Icon } from '@/components/ui';
import { ClickSpark } from '@/components/reactbits';
import { ProductBasicInfoSection } from './ProductBasicInfoSection';
import { ProductSpecsEditor } from './ProductSpecsEditor';
import { ProductImagesUploader } from './ProductImagesUploader';
import { ProductPreviewSidebar } from './ProductPreviewSidebar';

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
    <ClickSpark sparkColor="#1e40af" sparkRadius={18} className="flex flex-col gap-6 w-full">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <nav
            aria-label="Navegação estrutural"
            className="flex items-center gap-1.5 text-light-on-surface-variant"
          >
            <Link
              href="/vendedor/produtos"
              className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded px-0.5 transition-colors duration-state-change"
            >
              Meus Produtos
            </Link>
            <Icon name="chevron_right" size={14} />
            <span className="font-label text-label-sm text-light-on-surface" aria-current="page">
              {existingProduct ? 'Editar Produto' : 'Novo Produto'}
            </span>
          </nav>
          <h1 className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface tracking-[-0.02em]">
            {existingProduct ? 'Editar Produto' : 'Cadastrar Produto'}
          </h1>
        </div>

        <Link href="/vendedor/produtos">
          <Button variant="secondary" size="sm">
            <Icon name="arrow_back" size={16} />
            <span>Voltar para lista</span>
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <form
          noValidate
          onSubmit={handleSubmit}
          className="lg:col-span-8 flex flex-col gap-gutter-lg"
        >
          <ProductBasicInfoSection
            name={name}
            category={category}
            priceInput={priceInput}
            stockInput={stockInput}
            description={description}
            errors={errors}
            onNameChange={setName}
            onCategoryChange={setCategory}
            onPriceChange={setPriceInput}
            onStockChange={setStockInput}
            onDescriptionChange={setDescription}
          />

          <ProductSpecsEditor
            specs={specs}
            error={errors.specs}
            onAddSpec={handleAddSpec}
            onUpdateSpec={handleUpdateSpec}
            onRemoveSpec={handleRemoveSpec}
          />

          <ProductImagesUploader
            images={images}
            onAddFiles={handleImageFiles}
            onRemoveImage={handleRemoveImage}
          />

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

        <ProductPreviewSidebar
          name={name}
          category={category}
          price={parsedPrice}
          stock={safeStock}
          coverImage={images[0]}
          previewSpecs={previewSpecs}
          checklistItems={checklistItems}
        />
      </div>
    </ClickSpark>
  );
}
