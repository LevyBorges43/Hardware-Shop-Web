'use client';

import React from 'react';
import Link from 'next/link';
import { findProductBySlug } from '@/domain/catalog';
import { useShop } from '@/store/shop-store';
import { Button, Icon, SurfaceEntrance } from '@/components/ui';
import { ClickSpark } from '@/components/reactbits';
import { ProductGallery } from './ProductGallery';
import { ProductPurchaseCard } from './ProductPurchaseCard';
import { ProductSpecsTable } from './ProductSpecsTable';
import { ProductQASection } from './ProductQASection';

export interface ProductDetailViewProps {
  slug: string;
}

export function ProductDetailView({ slug }: ProductDetailViewProps) {
  const {
    state,
    addToCart,
    addQuestion,
    editQuestion,
    deleteQuestion,
    answerQuestion,
    deleteAnswer,
  } = useShop();

  const product = findProductBySlug(state.products, slug);

  if (!product) {
    return (
      <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-12 flex flex-col items-center justify-center gap-4 text-center">
        <Icon name="inventory_2" size={48} className="text-light-on-surface-variant" />
        <h1 className="font-headline text-headline-md text-light-on-surface">
          Produto não encontrado
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          O componente solicitado pode ter sido removido ou alterado no catálogo.
        </p>
        <Link href="/">
          <Button variant="primary">Voltar ao catálogo</Button>
        </Link>
      </div>
    );
  }

  const productQuestions = state.questions.filter((q) => q.productId === product.id);

  return (
    <ClickSpark sparkColor="#1e40af" sparkRadius={20}>
      <SurfaceEntrance className="flex flex-col gap-section">
        <nav
          aria-label="Navegação estrutural"
          className="inline-flex flex-wrap items-center gap-2 px-3.5 py-2 rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-card text-light-on-surface-variant self-start"
        >
        <Link
          href="/"
          className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded px-0.5 transition-colors duration-state-change ease-state-change"
        >
          Início
        </Link>
        <Icon name="chevron_right" size={16} />
        <Link
          href="/"
          className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded px-0.5 transition-colors duration-state-change ease-state-change"
        >
          {product.category}
        </Link>
        <Icon name="chevron_right" size={16} />
        <span className="font-label text-label-lg text-light-on-surface" aria-current="page">
          {product.name}
        </span>
      </nav>

      <section
        aria-label="Visão geral do produto"
        className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"
      >
        <div className="lg:col-span-6">
          <ProductGallery images={product.images} />
        </div>
        <div className="lg:col-span-6">
          <ProductPurchaseCard
            product={product}
            onAddToCart={(qty) => addToCart(product.id, qty)}
          />
        </div>
      </section>

      <ProductSpecsTable specs={product.specs} />

      <ProductQASection
        productId={product.id}
        productName={product.name}
        questions={productQuestions}
        onAddQuestion={(text) => addQuestion(product.id, product.name, text)}
        onEditQuestion={editQuestion}
        onDeleteQuestion={deleteQuestion}
        onEditAnswer={answerQuestion}
        onDeleteAnswer={deleteAnswer}
      />
      </SurfaceEntrance>
    </ClickSpark>
  );
}
