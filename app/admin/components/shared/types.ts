export interface Supplier {
  id: string;
  name: string;
  category: 'Raw Material' | 'Packaging' | 'Logistics' | 'Service Providers';
  materialsSupplied: string;
  rating: number;
  healthScore: number;
  monthlySpend: number;
  status: 'Active' | 'Inactive' | 'On Hold';
  logo?: string;
}

export interface StatCardProps {
  label: string;
  value: string | number;
  change: number;
  icon: string;
  prefix?: string;
  suffix?: string;
  description?: string;
  trend?: 'up' | 'down' | 'neutral';
  loading?: boolean;
}

export interface ChartData {
  name: string;
  value: number;
  percentage?: number;
  color?: string;
}

export interface ContractRenewal {
  id: string;
  name: string;
  daysRemaining: number;
  riskLevel: 'Low' | 'High';
  status: 'On Track' | 'At Risk';
  value?: number;
  renewalDate?: string;
}

export interface PriceAlert {
  material: string;
  change: number;
  avgPrice: string;
  supplier?: string;
}

export interface Activity {
  id: string;
  title: string;
  timestamp: string;
  icon: string;
  description?: string;
  meta?: string[];
}
