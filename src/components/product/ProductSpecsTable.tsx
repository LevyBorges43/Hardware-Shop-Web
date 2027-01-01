import React from 'react';
import type { ProductSpec } from '@/domain/types';

export interface ProductSpecsTableProps {
  specs: ProductSpec[];
}

export function ProductSpecsTable({ specs }: ProductSpecsTableProps) {
  return (
    <section aria-labelledby="specs-heading" className="flex flex-col gap-gutter-md">
      <h2 id="specs-heading" className="font-headline text-headline-md text-light-on-surface">
        Especificações Técnicas
      </h2>

      <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card overflow-hidden">
        <table className="w-full text-left border-collapse">
          <tbody className="divide-y divide-light-outline-variant/80">
            {specs.map((spec) => (
              <tr
                key={spec.id}
                className="bg-light-surface-container-lowest hover:bg-light-surface-container-low/40 transition-colors duration-state-change"
              >
                <th
                  scope="row"
                  className="w-2/5 sm:w-1/3 px-4 sm:px-6 py-3.5 font-label text-label-md sm:text-label-lg text-light-on-surface-variant bg-light-surface-container-low/80 border-r border-light-outline-variant/60"
                >
                  {spec.key}
                </th>
                <td className="px-4 sm:px-6 py-3.5 font-mono text-mono-sm text-light-on-surface tabular-nums">
                  {spec.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
