// components/index.ts

// ─── Layout ──────────────────────────────────────────────
export { default as Sidebar } from './ui/Sidebar';
export type { SidebarProps } from './ui/Sidebar';

export { default as Header } from './ui/Header';
export type { HeaderProps } from './ui/Header';

// ─── Data Display ────────────────────────────────────────
export { default as StatCard } from './ui/StatCard';
export type { StatCardProps } from './ui/StatCard';

export { default as ChartCard } from './ui/ChartCard';
export type { ChartCardProps } from './ui/ChartCard';

// ─── Tables ─────────────────────────────────────────────
export { default as SupplierTable } from './supplier/SupplierTable';
export type { SupplierTableProps } from './supplier/SupplierTable';

// ─── Charts & Visualizations ───────────────────────────
export { default as HealthOverview } from './supplier/SupplierHealth';
export type { HealthOverviewProps } from './supplier/SupplierHealth';

export { default as SpendByCategory } from './supplier/SpendByCategory';
export type { SpendByCategoryProps } from './supplier/SpendByCategory';

export { default as MaterialRiskMonitor } from './supplier/MaterialRiskMonitor';
export type { MaterialRiskMonitorProps } from './supplier/MaterialRiskMonitor';

// ─── Lists & Feeds ─────────────────────────────────────
export { default as ContractRenewals } from './supplier/ContractRenewals';
export type { ContractRenewalsProps } from './supplier/ContractRenewals';

export { default as PriceChangeAlert } from './supplier/PriceChangeAlert';
export type { PriceChangeAlertProps } from './supplier/PriceChangeAlert';

export { default as RecentActivity } from './ui/ActivityFeed';
export type { RecentActivityProps } from './ui/ActivityFeed';

// ─── Actions ───────────────────────────────────────────
export { default as QuickActions } from './supplier/QuickActions';
export type { QuickActionsProps } from './supplier/QuickActions';