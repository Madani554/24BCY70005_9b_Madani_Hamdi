'use client';

import { ReactNode } from 'react';

interface GlowButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary';
}

export default function GlowButton({
  children,
  onClick,
  className = '',
  variant = 'primary',
}: GlowButtonProps) {
  const baseClasses =
    'relative px-8 py-3 rounded-lg font-semibold transition-all duration-300 overflow-hidden group';

  const variants = {
    primary:
      'bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:shadow-lg hover:shadow-cyan-500/50',
    secondary:
      'border-2 border-cyan-500 text-cyan-300 hover:bg-cyan-500/10 hover:shadow-lg hover:shadow-cyan-500/30',
  };

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${variants[variant]} ${className}`}
    >
      {/* Glow background effect */}
      <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-400 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300" />

      {/* Content */}
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>

      {/* Border glow on hover */}
      <span className="absolute inset-0 rounded-lg border border-transparent group-hover:border-cyan-400 group-hover:shadow-[inset_0_0_10px_rgba(100,200,255,0.3)] transition-all duration-300" />
    </button>
  );
}
