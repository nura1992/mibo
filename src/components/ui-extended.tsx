import { cn } from '../lib/utils'
import React, { useState } from 'react'
import { ChevronDown, X, Search, MoreHorizontal, Check } from 'lucide-react'

// Tabs
export function Tabs({ tabs, active, onChange, children }: { tabs: string[], active: number, onChange: (i:number)=>void, children?: React.ReactNode }) {
  return (
    <div>
      <div className="flex gap-1 p-1 bg-soft border rounded-xl overflow-x-auto">
        {tabs.map((t,i)=>(
          <button key={t} onClick={()=>onChange(i)} className={cn("px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition", active===i ? "bg-white text-navy shadow-sm border" : "text-muted hover:text-navy")}>{t}</button>
        ))}
      </div>
      {children && <div className="mt-4">{children}</div>}
    </div>
  )
}

export function Stat({ label, value, sub, trend, icon }: { label:string, value:string, sub?:string, trend?:string, icon?: React.ReactNode }) {
  return (
    <div className="bg-white border rounded-2xl p-4">
      <div className="text-[11px] tracking-widest uppercase font-semibold text-muted flex items-center gap-2">{icon}{label}</div>
      <div className="text-xl font-black text-navy mt-1 tracking-tight">{value}</div>
      {sub && <div className="text-xs text-muted mt-1">{sub}</div>}
      {trend && <div className="text-xs font-semibold mt-1 text-teal">{trend}</div>}
    </div>
  )
}

export function Empty({ title, desc, action }: { title:string, desc:string, action?:React.ReactNode }) {
  return (
    <div className="py-12 text-center border-2 border-dashed rounded-2xl bg-soft/40">
      <div className="text-sm font-bold text-navy">{title}</div>
      <div className="text-xs text-muted mt-1 max-w-[420px] mx-auto">{desc}</div>
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

export function Toolbar({ left, right }: { left?:React.ReactNode, right?:React.ReactNode }) {
  return <div className="flex flex-wrap items-center justify-between gap-3 bg-white border rounded-2xl p-3">{left}{right}</div>
}

export function Modal({ open, onClose, title, children, footer }: { open:boolean, onClose:()=>void, title:string, children:React.ReactNode, footer?:React.ReactNode }) {
  if(!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-navy/60 backdrop-blur-sm" onClick={onClose}/>
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-[640px] max-h-[90vh] overflow-hidden flex flex-col">
        <div className="p-5 border-b flex items-center justify-between">
          <h3 className="font-black text-navy">{title}</h3>
          <button onClick={onClose} className="p-1.5 hover:bg-soft rounded-lg"><X size={16}/></button>
        </div>
        <div className="p-5 overflow-auto flex-1">{children}</div>
        {footer && <div className="p-4 border-t bg-soft/50 flex justify-end gap-2">{footer}</div>}
      </div>
    </div>
  )
}

export function Drawer({ open, onClose, title, children }: { open:boolean, onClose:()=>void, title:string, children:React.ReactNode }) {
  if(!open) return null
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-navy/40" onClick={onClose}/>
      <div className="absolute right-0 top-0 h-full w-full max-w-[520px] bg-white shadow-2xl flex flex-col">
        <div className="p-5 border-b flex items-center justify-between"><h3 className="font-black text-navy">{title}</h3><button onClick={onClose} className="p-1.5 hover:bg-soft rounded-lg"><X size={16}/></button></div>
        <div className="p-5 overflow-auto flex-1">{children}</div>
      </div>
    </div>
  )
}

export function Timeline({ items }: { items: { time:string, title:string, desc?:string, dot?:React.ReactNode }[] }) {
  return (
    <div className="relative pl-6">
      <div className="absolute left-[7px] top-2 bottom-2 w-px bg-[#E5E7EB]"/>
      <div className="space-y-4">
        {items.map((it, i)=>(
          <div key={i} className="relative">
            <div className="absolute -left-6 w-3 h-3 rounded-full bg-white border-2 border-navy flex items-center justify-center">{it.dot ?? <div className="w-1.5 h-1.5 bg-navy rounded-full"/>}</div>
            <div className="text-xs text-muted">{it.time}</div>
            <div className="text-sm font-semibold text-navy">{it.title}</div>
            {it.desc && <div className="text-xs text-muted">{it.desc}</div>}
          </div>
        ))}
      </div>
    </div>
  )
}

export function FilterSelect({ label, options }: { label:string, options:string[] }) {
  return (
    <select className="px-3 py-2 bg-white border border-[#E5E7EB] rounded-xl text-sm">
      <option>{label}</option>
      {options.map(o=><option key={o}>{o}</option>)}
    </select>
  )
}

export function SearchInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="relative flex-1 min-w-[240px]">
      <Search size={16} className="absolute left-3 top-3 text-muted"/>
      <input {...props} className="w-full pl-9 pr-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-teal/20" />
    </div>
  )
}

export function Kbd({ children }: { children: React.ReactNode }) {
  return <span className="px-1.5 py-0.5 bg-white border border-[#E5E7EB] rounded text-[11px] font-mono text-muted shadow-sm">{children}</span>
}
