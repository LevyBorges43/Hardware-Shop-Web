'use client';

import React from 'react';
import { AI_AGENT_TOOLS } from '@/data/ai-config';
import { Badge, Icon } from '@/components/ui';

export function AgentToolsPermissionsPanel() {
  const autoTools = AI_AGENT_TOOLS.filter((tool) => tool.permission === 'auto');
  const confirmationTools = AI_AGENT_TOOLS.filter((tool) => tool.permission === 'confirmation');

  return (
    <aside
      aria-label="Ferramentas do agente"
      className="lg:col-span-4 bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card overflow-hidden flex flex-col"
    >
      <div className="bg-[#10131c] text-white px-5 py-4 border-b border-white/10 flex flex-col gap-1">
        <h2 className="font-headline text-title-lg text-white">Ferramentas do Agente (Tools)</h2>
        <p className="font-body text-body-sm text-slate-300">
          Permissões habilitadas para o modelo DeepSeek na loja.
        </p>
      </div>

      <div className="p-6 flex flex-col gap-gutter-lg">
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-light-on-surface">
              Leitura automática
            </span>
            <Badge variant="neutral">Automática</Badge>
          </div>
          <ul className="flex flex-col gap-2">
            {autoTools.map((tool) => (
              <li
                key={tool.id}
                className="flex items-center gap-2.5 px-3 py-2 rounded bg-light-surface-container-low border border-light-outline-variant"
              >
                <Icon name={tool.icon} size={16} className="text-light-primary" />
                <span className="font-body text-body-sm text-light-on-surface">{tool.name}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-light-on-surface">
              Ações com confirmação obrigatória
            </span>
            <Badge variant="warning">Confirmação</Badge>
          </div>
          <ul className="flex flex-col gap-2">
            {confirmationTools.map((tool) => (
              <li
                key={tool.id}
                className="flex items-center gap-2.5 px-3 py-2 rounded bg-light-surface-container-low border border-light-outline-variant"
              >
                <Icon
                  name={tool.icon}
                  size={16}
                  className={tool.tone === 'error' ? 'text-light-error' : 'text-light-primary'}
                />
                <span className="font-body text-body-sm text-light-on-surface">{tool.name}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded bg-light-surface-container-low border border-light-outline-variant p-4 flex items-start gap-2.5">
          <Icon
            name="verified_user"
            size={18}
            className="text-light-on-surface-variant shrink-0 mt-0.5"
          />
          <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
            O checkout final e o pagamento nunca são executados pela IA — a finalização da compra é
            sempre feita pelo usuário.
          </p>
        </div>
      </div>
    </aside>
  );
}
