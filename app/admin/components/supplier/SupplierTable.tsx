'use client';

import { useState, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Supplier } from '../../types';

export interface SupplierTableProps {
  suppliers: Supplier[];
  onView?: (id: string) => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

const categoryConfig: Record<string, { bg: string; text: string; border: string; icon: string }> = {
  'Raw Material': { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', icon: '🌾' },
  'Packaging': { bg: 'bg-sky-50', text: 'text-sky-700', border: 'border-sky-200', icon: '📦' },
  'Logistics': { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', icon: '🚚' },
  'Service Providers': { bg: 'bg-violet-50', text: 'text-violet-700', border: 'border-violet-200', icon: '🔧' },
  default: { bg: 'bg-gray-50', text: 'text-gray-700', border: 'border-gray-200', icon: '🏷️' },
};

const statusConfig: Record<string, { dot: string; text: string; bg: string }> = {
  'Active': { dot: 'bg-emerald-500', text: 'text-emerald-700', bg: 'bg-emerald-50' },
  'Inactive': { dot: 'bg-gray-400', text: 'text-gray-600', bg: 'bg-gray-100' },
  'On Hold': { dot: 'bg-amber-500', text: 'text-amber-700', bg: 'bg-amber-50' },
  'Blacklisted': { dot: 'bg-rose-500', text: 'text-rose-700', bg: 'bg-rose-50' },
};

function getHealthColor(score: number): string {
  if (score >= 80) return 'text-emerald-600';
  if (score >= 60) return 'text-amber-600';
  return 'text-rose-600';
}

function getHealthBarColor(score: number): string {
  if (score >= 80) return 'bg-emerald-500';
  if (score >= 60) return 'bg-amber-500';
  return 'bg-rose-500';
}

function renderStars(rating: number): ReactNode {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  return (
    <div className="flex items-center gap-0.5">
      {[...Array(fullStars)].map((_, i) => (
        <svg key={`full-${i}`} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      {hasHalf && (
        <svg className="w-4 h-4 text-amber-400" viewBox="0 0 20 20">
          <defs>
            <linearGradient id="halfStar">
              <stop offset="50%" stopColor="currentColor" />
              <stop offset="50%" stopColor="#e5e7eb" />
            </linearGradient>
          </defs>
          <path fill="url(#halfStar)" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      )}
      {[...Array(emptyStars)].map((_, i) => (
        <svg key={`empty-${i}`} className="w-4 h-4 text-gray-200 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="ml-1 text-sm font-medium text-gray-700">{rating.toFixed(1)}</span>
    </div>
  );
}

export default function SupplierTable({ suppliers, onView, onEdit, onDelete }: SupplierTableProps) {
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [sortConfig, setSortConfig] = useState<{ key: keyof Supplier; direction: 'asc' | 'desc' } | null>(null);
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);

  const handleSort = (key: keyof Supplier) => {
    setSortConfig(current => {
      if (current?.key === key) {
        return { key, direction: current.direction === 'asc' ? 'desc' : 'asc' };
      }
      return { key, direction: 'asc' };
    });
  };

  const sortedSuppliers = [...suppliers].sort((a, b) => {
    if (!sortConfig) return 0;
    const aVal = a[sortConfig.key] as string | number | undefined;
    const bVal = b[sortConfig.key] as string | number | undefined;
    if (aVal === undefined || bVal === undefined) return 0;
    if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });

  const toggleSelect = (id: string) => {
    setSelectedRows(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const selectAll = () => {
    if (selectedRows.size === suppliers.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(suppliers.map(s => s.id)));
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden">
      {/* Table header toolbar */}
      {selectedRows.size > 0 && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          className="px-6 py-3 bg-indigo-50 border-b border-indigo-100 flex items-center justify-between"
        >
          <span className="text-sm font-medium text-indigo-700">{selectedRows.size} selected</span>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 text-xs font-medium text-indigo-700 bg-white border border-indigo-200 rounded-lg hover:bg-indigo-50">Export</button>
            <button className="px-3 py-1.5 text-xs font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">Bulk Action</button>
          </div>
        </motion.div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="px-4 py-4 w-12">
                <input
                  type="checkbox"
                  checked={selectedRows.size === suppliers.length && suppliers.length > 0}
                  onChange={selectAll}
                  className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                />
              </th>
              {[
                { key: 'name' as const, label: 'Supplier' },
                { key: 'category' as const, label: 'Category' },
                { key: 'materialsSupplied' as const, label: 'Materials' },
                { key: 'rating' as const, label: 'Rating' },
                { key: 'healthScore' as const, label: 'Health' },
                { key: 'monthlySpend' as const, label: 'Spend' },
                { key: 'status' as const, label: 'Status' },
              ].map(({ key, label }) => (
                <th
                  key={key}
                  onClick={() => handleSort(key)}
                  className="px-4 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-700 transition-colors select-none"
                >
                  <div className="flex items-center gap-1">
                    {label}
                    {sortConfig?.key === key && (
                      <motion.span
                        animate={{ rotate: sortConfig.direction === 'asc' ? 0 : 180 }}
                        className="text-indigo-500"
                      >
                        ↑
                      </motion.span>
                    )}
                  </div>
                </th>
              ))}
              <th className="px-4 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {sortedSuppliers.map((supplier, idx) => {
                const catConfig = categoryConfig[supplier.category] || categoryConfig.default;
                const statusCfg = statusConfig[supplier.status] || statusConfig['Inactive'];
                const isSelected = selectedRows.has(supplier.id);
                const isHovered = hoveredRow === supplier.id;

                return (
                  <motion.tr
                    key={supplier.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ delay: idx * 0.03, duration: 0.2 }}
                    onMouseEnter={() => setHoveredRow(supplier.id)}
                    onMouseLeave={() => setHoveredRow(null)}
                    className={`
                      border-b border-gray-50 transition-all duration-150
                      ${isSelected ? 'bg-indigo-50/50' : isHovered ? 'bg-gray-50/80' : ''}
                    `}
                  >
                    {/* Checkbox */}
                    <td className="px-4 py-4">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleSelect(supplier.id)}
                        className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      />
                    </td>

                    {/* Supplier Name */}
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-lg font-bold text-gray-600 shrink-0">
                          {supplier.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-gray-900">{supplier.name}</div>
                          <div className="text-xs text-gray-400">{supplier.id}</div>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="px-4 py-4">
                      <span className={`
                        inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border
                        ${catConfig.bg} ${catConfig.text} ${catConfig.border}
                      `}>
                        <span>{catConfig.icon}</span>
                        {supplier.category}
                      </span>
                    </td>

                    {/* Materials */}
                    <td className="px-4 py-4">
                      <div className="text-sm text-gray-600 max-w-[200px] truncate" title={supplier.materialsSupplied}>
                        {supplier.materialsSupplied}
                      </div>
                    </td>

                    {/* Rating */}
                    <td className="px-4 py-4">
                      {renderStars(supplier.rating)}
                    </td>

                    {/* Health Score */}
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-16 h-2 bg-gray-100 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${supplier.healthScore}%` }}
                            transition={{ delay: 0.3 + idx * 0.05, duration: 0.6 }}
                            className={`h-full rounded-full ${getHealthBarColor(supplier.healthScore)}`}
                          />
                        </div>
                        <span className={`text-sm font-semibold ${getHealthColor(supplier.healthScore)}`}>
                          {supplier.healthScore}
                        </span>
                      </div>
                    </td>

                    {/* Monthly Spend */}
                    <td className="px-4 py-4">
                      <div className="text-sm font-semibold text-gray-900">
                        ₹{supplier.monthlySpend.toLocaleString('en-IN')}
                      </div>
                    </td>

                    {/* Status */}
                    <td className="px-4 py-4">
                      <span className={`
                        inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium
                        ${statusCfg.bg} ${statusCfg.text}
                      `}>
                        <span className={`w-1.5 h-1.5 rounded-full ${statusCfg.dot}`} />
                        {supplier.status}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-4">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => onView?.(supplier.id)}
                          className="p-2 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-all"
                          title="View"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </button>
                        <button
                          onClick={() => onEdit?.(supplier.id)}
                          className="p-2 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all"
                          title="Edit"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          onClick={() => onDelete?.(supplier.id)}
                          className="p-2 rounded-lg text-gray-400 hover:text-rose-600 hover:bg-rose-50 transition-all"
                          title="Delete"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {/* Empty state */}
      {suppliers.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
          </div>
          <p className="text-sm font-medium text-gray-500">No suppliers found</p>
          <p className="text-xs text-gray-400 mt-1">Add your first supplier to get started</p>
        </div>
      )}
    </div>
  );
}