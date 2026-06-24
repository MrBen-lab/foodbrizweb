import { Supplier, ChartData, ContractRenewal, PriceAlert, Activity } from '../types';

export const suppliers: Supplier[] = [
  {
    id: '1',
    name: 'ABC Farms',
    category: 'Raw Material',
    materialsSupplied: 'Mango, Lemon, Green Chilli',
    rating: 4.9,
    healthScore: 96,
    monthlySpend: 92000,
    status: 'Active',
  },
  {
    id: '2',
    name: 'Pure Oils',
    category: 'Raw Material',
    materialsSupplied: 'Mustard Oil, Sunflower Oil',
    rating: 4.7,
    healthScore: 93,
    monthlySpend: 65000,
    status: 'Active',
  },
  {
    id: '3',
    name: 'PastroPro Industries',
    category: 'Packaging',
    materialsSupplied: 'Glass Jars, Plastic Caps',
    rating: 4.8,
    healthScore: 94,
    monthlySpend: 48000,
    status: 'Active',
  },
  {
    id: '4',
    name: 'Delivery',
    category: 'Logistics',
    materialsSupplied: 'Courier, Express Shipping',
    rating: 4.6,
    healthScore: 89,
    monthlySpend: 82000,
    status: 'Active',
  },
  {
    id: '5',
    name: 'Spice World',
    category: 'Raw Material',
    materialsSupplied: 'Spices, Masala',
    rating: 4.5,
    healthScore: 88,
    monthlySpend: 28500,
    status: 'Active',
  },
  {
    id: '6',
    name: 'PrintHub',
    category: 'Packaging',
    materialsSupplied: 'Labels, Stickers, Boxes',
    rating: 4.3,
    healthScore: 82,
    monthlySpend: 22700,
    status: 'Active',
  },
  {
    id: '7',
    name: 'Green Valley Farms',
    category: 'Raw Material',
    materialsSupplied: 'Mango, Lemon',
    rating: 4.2,
    healthScore: 78,
    monthlySpend: 36000,
    status: 'On Hold',
  },
  {
    id: '8',
    name: 'FastTrack Logistics',
    category: 'Logistics',
    materialsSupplied: 'Transportation, Freight',
    rating: 4.1,
    healthScore: 75,
    monthlySpend: 18300,
    status: 'Active',
  },
];

export const healthOverviewData: ChartData[] = [
  { name: 'Excellent (90-100)', value: 16, color: '#10b981' },
  { name: 'Good (80-90)', value: 12, color: '#3b82f6' },
  { name: 'Warning (60-80)', value: 6, color: '#f59e0b' },
  { name: 'Critical (0-30)', value: 2, color: '#ef4444' },
];

export const spendByCategory: ChartData[] = [
  { name: 'Raw Material', value: 2_75_000, color: '#10b981' },
  { name: 'Packaging', value: 1_70_700, color: '#3b82f6' },
  { name: 'Logistics', value: 1_00_300, color: '#8b5cf6' },
  { name: 'Services', value: 1_30_30, color: '#f59e0b' },
];

export const materialRiskData: ChartData[] = [
  { name: 'Material Oil', value: 1, percentage: 33 },
  { name: 'Glass Jar', value: 3, percentage: 33 },
  { name: 'Labels', value: 1, percentage: 33 },
];

export const contractRenewals: ContractRenewal[] = [
  { id: 'c1', name: 'Pure Oils', daysRemaining: 15, riskLevel: 'Low', status: 'On Track' },
  { id: 'c2', name: 'PastroPro', daysRemaining: 23, riskLevel: 'Low', status: 'On Track' },
  { id: 'c3', name: 'Spice World', daysRemaining: 45, riskLevel: 'Low', status: 'On Track' },
];

export const priceAlerts: PriceAlert[] = [
  { material: 'Mango', change: 3, avgPrice: '₹60/KG' },
  { material: 'Mustard Oil', change: 3, avgPrice: '₹150/L' },
  { material: 'Glass Jar', change: -2, avgPrice: '₹50/PC' },
];

export const recentActivity: Activity[] = [
  { id: '1', title: 'ABC Farms delivered 200 KG Mango', timestamp: '2 hours ago', icon: '📦' },
  { id: '2', title: 'PastroPro submitted invoice INV-2026-841', timestamp: '6 hours ago', icon: '📄' },
  { id: '3', title: 'Pure Oils price list updated', timestamp: '1 day ago', icon: '📝' },
  { id: '4', title: 'DellDilery updated shipping rates', timestamp: '2 days ago', icon: '🚚' },
];
