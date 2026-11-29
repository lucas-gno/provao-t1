import React from 'react'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'sea' | 'gold' | 'warn' | 'purple' | 'neutral' | 'teal'
  size?: 'sm' | 'md'
  className?: string
  title?: string
}

export function Badge({
  children,
  variant = 'sea',
  size = 'md',
  className = '',
  title,
}: BadgeProps) {
  const variantStyles = {
    sea: 'bg-emerald-50 text-emerald-800 border-emerald-200/80',
    gold: 'bg-amber-50 text-amber-800 border-amber-200/80',
    warn: 'bg-rose-50 text-rose-800 border-rose-200/80',
    purple: 'bg-purple-50 text-purple-800 border-purple-200/80',
    neutral: 'bg-slate-100 text-slate-700 border-slate-200',
    teal: 'bg-teal-50 text-teal-800 border-teal-200/80',
  }[variant]

  const sizeStyles = {
    sm: 'text-[11px] px-2 py-0.5 font-medium',
    md: 'text-xs px-2.5 py-1 font-semibold',
  }[size]

  return (
    <span
      title={title}
      className={`inline-flex items-center gap-1 rounded-full border tracking-tight ${sizeStyles} ${variantStyles} ${className}`}
    >
      {children}
    </span>
  )
}
