'use client';

import Link from 'next/link';

interface LogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;  // ← ADD THIS
}

export default function Logo({ variant = 'dark', size = 'md', showTagline = false }: LogoProps) {
  const colors = {
    dark: {
      primary: 'text-slate-900',
      accent: 'text-orange-600',
    },
    light: {
      primary: 'text-white',
      accent: 'text-orange-400',
    },
  };

  const sizes = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-4xl',
  };

  const taglineSizes = {
    sm: 'text-[9px]',
    md: 'text-[10px]',
    lg: 'text-xs',
  };

  const { primary, accent } = colors[variant];

  return (
    <Link href="/" className="inline-flex flex-col items-start group">
      <span className={`font-black ${sizes[size]} ${primary} tracking-tighter leading-none`}>
        <span className={accent}>f</span>oodbriz
      </span>
      {showTagline && (
        <span className={`${taglineSizes[size]} font-semibold uppercase tracking-[0.2em] ${variant === 'dark' ? 'text-slate-400' : 'text-slate-300'} mt-0.5`}>
          Authentic Flavors
        </span>
      )}
    </Link>
  );
}