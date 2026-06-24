'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { sidebarMenu, MenuItem } from '../shared/menu.config';

export interface SidebarProps {
  collapsed?: boolean;
  onToggle?: () => void;
}

const badgeStyles = {
  red: 'bg-rose-500 text-white',
  amber: 'bg-amber-500 text-white',
  green: 'bg-emerald-500 text-white',
  blue: 'bg-sky-500 text-white',
};

function MenuItemComponent({ item, isCollapsed }: { item: MenuItem; isCollapsed: boolean }) {
  const pathname = usePathname();
  const isActive = pathname === item.href || pathname?.startsWith(item.href + '/');
  const [isExpanded, setIsExpanded] = useState(false);

  const hasChildren = item.children && item.children.length > 0;

  if (hasChildren) {
    return (
      <div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className={`
            w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
            ${isActive 
              ? 'bg-indigo-600/20 text-indigo-300' 
              : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }
          `}
        >
          <span className="text-lg shrink-0 w-6 text-center">{item.icon}</span>
          {!isCollapsed && (
            <>
              <span className="flex-1 text-left truncate">{item.label}</span>
              <motion.svg
                animate={{ rotate: isExpanded ? 90 : 0 }}
                className="w-4 h-4 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </motion.svg>
            </>
          )}
        </button>

        <AnimatePresence>
          {isExpanded && !isCollapsed && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden ml-4 pl-4 border-l border-slate-700 mt-1 space-y-1"
            >
              {item.children?.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  className={`
                    flex items-center gap-3 px-3 py-2 rounded-xl text-sm transition-all duration-200
                    ${pathname === child.href 
                      ? 'bg-indigo-600/20 text-indigo-300' 
                      : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/50'
                    }
                  `}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                  <span className="truncate">{child.label}</span>
                  {child.badge && (
                    <span className={`ml-auto text-[10px] font-bold px-1.5 py-0.5 rounded-full ${badgeStyles[child.badge.color]}`}>
                      {child.badge.text}
                    </span>
                  )}
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <Link
      href={item.href}
      className={`
        flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 relative group
        ${isActive 
          ? 'bg-indigo-600/20 text-indigo-300' 
          : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
        }
      `}
    >
      {/* Active indicator */}
      {isActive && (
        <motion.div
          layoutId="activeIndicator"
          className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-indigo-500 rounded-r-full"
        />
      )}

      <span className={`
        text-lg shrink-0 w-6 text-center transition-transform duration-200
        ${isActive ? 'scale-110' : 'group-hover:scale-110'}
      `}>
        {item.icon}
      </span>

      {!isCollapsed && (
        <>
          <span className="flex-1 truncate">{item.label}</span>
          {item.badge && (
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${badgeStyles[item.badge.color]}`}>
              {item.badge.text}
            </span>
          )}
        </>
      )}

      {/* Tooltip for collapsed */}
      {isCollapsed && (
        <div className="absolute left-full ml-3 px-3 py-2 bg-slate-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 shadow-xl">
          {item.label}
        </div>
      )}
    </Link>
  );
}

export default function Sidebar({ collapsed = false, onToggle }: SidebarProps) {
  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 80 : 256 }}
      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="fixed left-0 top-0 h-screen bg-slate-900 border-r border-slate-800 flex flex-col z-40"
    >
      {/* Logo */}
      <div className={`
        flex items-center gap-3 px-4 h-16 border-b border-slate-800 shrink-0
        ${collapsed ? 'justify-center' : 'justify-between'}
      `}>
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-lg shrink-0">
            🏪
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                className="text-lg font-bold text-white whitespace-nowrap overflow-hidden"
              >
                Your Store
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Toggle button */}
        <button
          onClick={onToggle}
          className={`
            p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-slate-800 transition-colors shrink-0
            ${collapsed ? 'absolute -right-3 top-5 bg-slate-800 border border-slate-700 rounded-full' : ''}
          `}
        >
          <motion.svg
            animate={{ rotate: collapsed ? 180 : 0 }}
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
          </motion.svg>
        </button>
      </div>

      {/* Menu */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-6 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
        {sidebarMenu.map((section) => (
          <div key={section.title}>
            <AnimatePresence>
              {!collapsed && (
                <motion.h3
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="px-3 mb-2 text-[10px] font-semibold text-slate-500 uppercase tracking-wider"
                >
                  {section.title}
                </motion.h3>
              )}
            </AnimatePresence>
            <div className="space-y-1">
              {section.items.map((item) => (
                <MenuItemComponent key={item.href} item={item} isCollapsed={collapsed} />
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom: User mini profile */}
      <div className="p-3 border-t border-slate-800 shrink-0">
        <div className={`
          flex items-center gap-3 p-2 rounded-xl bg-slate-800/50 hover:bg-slate-800 transition-colors cursor-pointer
          ${collapsed ? 'justify-center' : ''}
        `}>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-sm font-bold text-white shrink-0">
            A
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                className="overflow-hidden"
              >
                <div className="text-sm font-medium text-white truncate">Admin</div>
                <div className="text-xs text-slate-400">L2 Manager</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.aside>
  );
}