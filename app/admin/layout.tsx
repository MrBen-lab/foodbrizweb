import type { Metadata } from 'next';
import Sidebar from './components/ui/Sidebar';

export const metadata: Metadata = {
  title: 'Admin Dashboard',
  description: 'Supplier Management Dashboard',
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 ml-64 min-h-screen bg-gray-50">
        {children}
      </div>
    </div>
  );
}
