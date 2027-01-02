'use client';

import React from 'react';
import { HARDWARE_CATEGORIES, type HardwareCategory } from '@/domain/types';
import type { ValidationErrors } from '@/domain/validation';
import {
  FormField,
  Icon,
  SELECT_BASE_CLASSES,
  TextareaField,
  TextInput,
} from '@/components/ui';

export interface ProductBasicInfoSectionProps {
  name: string;
  category: HardwareCategory;
  priceInput: string;
  stockInput: string;
  description: string;
  errors: ValidationErrors<'name' | 'price' | 'stock' | 'description' | 'specs'>;
  onNameChange: (value: string) => void;
  onCategoryChange: (value: HardwareCategory) => void;
  onPriceChange: (value: string) => void;
  onStockChange: (value: string) => void;
  onDescriptionChange: (value: string) => void;
}

export function ProductBasicInfoSection({
  name,
  category,
  priceInput,
  stockInput,
  description,
  errors,
  onNameChange,
  onCategoryChange,
  onPriceChange,
  onStockChange,
  onDescriptionChange,
}: ProductBasicInfoSectionProps) {
  return (
    <>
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
          <FormField
            htmlFor="prod-name"
            label="Nome do produto"
            meta={`${name.length}/50 caracteres`}
            error={errors.name}
            className="sm:col-span-2"
          >
            <TextInput
              id="prod-name"
              type="text"
              maxLength={50}
              hasError={Boolean(errors.name)}
              value={name}
              onChange={(e) => onNameChange(e.target.value)}
            />
          </FormField>

          <FormField htmlFor="prod-category" label="Categoria">
            <select
              id="prod-category"
              value={category}
              onChange={(e) => onCategoryChange(e.target.value as HardwareCategory)}
              className={SELECT_BASE_CLASSES}
            >
              {HARDWARE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </FormField>

          <div className="grid grid-cols-2 gap-gutter-md">
            <FormField htmlFor="prod-price" label="Preço (R$)" error={errors.price}>
              <TextInput
                id="prod-price"
                type="text"
                tabular
                hasError={Boolean(errors.price)}
                value={priceInput}
                onChange={(e) => onPriceChange(e.target.value)}
              />
            </FormField>

            <FormField htmlFor="prod-stock" label="Estoque" error={errors.stock}>
              <TextInput
                id="prod-stock"
                type="number"
                min={1}
                tabular
                hasError={Boolean(errors.stock)}
                value={stockInput}
                onChange={(e) => onStockChange(e.target.value)}
              />
            </FormField>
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
        <TextareaField
          id="prod-desc"
          rows={4}
          maxLength={500}
          value={description}
          onChange={(e) => onDescriptionChange(e.target.value)}
          placeholder="Descreva os principais recursos, compatibilidade e itens inclusos na caixa..."
        />
      </section>
    </>
  );
}
