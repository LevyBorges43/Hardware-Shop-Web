import React from 'react';
import { ADMIN_NAV_ITEMS, DashboardShell } from '@/components/layout/DashboardShell';
import { AdminAiConfigView } from '@/components/admin/AdminAiConfigView';

export default function AdminAiConfigPage() {
  return (
    <DashboardShell
      areaLabel="Painel Admin"
      topbarSubtitle="Administração da Plataforma"
      navAriaLabel="Menu administrativo"
      navItems={ADMIN_NAV_ITEMS}
      roleBadge="Admin"
    >
      <AdminAiConfigView />
    </DashboardShell>
  );
}
