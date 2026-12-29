import { cn } from '../lib/utils'
import React from 'react'

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('bg-white rounded-2xl border border-[#E5E7EB] shadow-card', className)} {...props} />
}
export function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('p-5 pb-3 flex items-center justify-between', className)} {...props} />
}
export function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn('text-[13px] font-semibold tracking-wide uppercase text-muted', className)} {...props} />
}
export function CardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('p-5 pt-0', className)} {...props} />
}

export function Badge({ variant = 'default', className, ...props }: React.HTMLAttributes<HTMLSpanElement> & { variant?: 'default'|'success'|'warn'|'danger'|'info'|'muted' }) {
  const map: Record<string,string> = {
    default: 'bg-soft text-navy border border-[#E5E7EB]',
    success: 'bg teal-50 text-teal-700 border border-teal-100 bg-[#E6F7F4] text-teal-700',
    warn: 'bg-amber-50 text-amber-700 border border-amber-200',
    danger: 'bg-red-50 text-danger border border-red-200',
    info: 'bg-blue-50 text-blue-700 border border-blue-200',
    muted: 'bg-gray-50 text-muted border border-gray-200',
  }
  return <span className={cn('inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium', map[variant], className)} {...props} />
}

export function Button({ variant='primary', size='md', className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary'|'secondary'|'ghost'|'outline'|'danger', size?: 'sm'|'md'|'lg'}) {
  const variants: Record<string,string> = {
    primary: 'bg-navy text-white hover:bg-navy-900 shadow-sm',
    secondary: 'bg-teal text-white hover:bg-teal-600 shadow-sm',
    outline: 'bg-white border border-[#E5E7EB] text-ink hover:bg-soft',
    ghost: 'bg-transparent text-muted hover:bg-soft hover:text-ink',
    danger: 'bg-danger text-white hover:bg-red-700',
  }
  const sizes: Record<string,string> = {
    sm: 'px-3 py-1.5 text-sm rounded-lg',
    md: 'px-4 py-2.5 text-sm rounded-xl',
    lg: 'px-6 py-3 text-base rounded-xl',
  }
  return <button className={cn('inline-flex items-center justify-center font-medium transition-colors disabled:opacity-50 disabled:pointer-events-none', variants[variant], sizes[size], className)} {...props} />
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn('w-full px-3.5 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-teal/20 focus:border-teal transition', props.className)} {...props} />
}
export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={cn('w-full px-3.5 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal/20 focus:border-teal', props.className)} {...props} />
}
export function Label(props: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className={cn('text-xs font-semibold tracking-wide uppercase text-muted mb-1.5 block', props.className)} {...props} />
}
