// config/menu.config.ts

export interface MenuItem {
  label: string;
  icon: string;
  href: string;
  badge?: { text: string; color: 'red' | 'amber' | 'green' | 'blue' };
  children?: MenuItem[];
  requiresRole?: string[];
}

export interface MenuSection {
  title: string;
  items: MenuItem[];
}

export const sidebarMenu: MenuSection[] = [
  {
    title: 'Overview',
    items: [
      { label: 'Dashboard', icon: '📊', href: '/admin/dashboard' },
      { label: 'Analytics', icon: '📈', href: '/admin/analytics' },
    ],
  },
  {
    title: 'Operations',
    items: [
      { label: 'Suppliers', icon: '📦', href: '/admin/suppliers' },
      { label: 'Orders', icon: '🛒', href: '/admin/orders', badge: { text: '3', color: 'red' } },
      { label: 'Customers', icon: '👥', href: '/admin/customers' },
      { label: 'Products', icon: '🏷️', href: '/admin/products' },
      { label: 'Inventory', icon: '📋', href: '/admin/inventory' },
      { label: 'Production', icon: '🏭', href: '/admin/production' },
    ],
  },
  {
    title: 'Finance',
    items: [
      { label: 'Finance', icon: '💰', href: '/admin/finance' },
      { label: 'Expenses', icon: '📊', href: '/admin/expenses' },
      { label: 'Reports', icon: '📋', href: '/admin/reports' },
    ],
  },
  {
    title: 'Growth',
    items: [
      { label: 'Marketing', icon: '📣', href: '/admin/marketing' },
    ],
  },
  {
    title: 'Settings',
    items: [
      { label: 'People & Access', icon: '🔐', href: '/admin/people' },
    ],
  },
];

export const quickActions: MenuItem[] = [
  { label: 'Create Order', icon: '➕', href: '/admin/orders/create' },
  { label: 'Add Supplier', icon: '➕', href: '/admin/suppliers/add' },
];