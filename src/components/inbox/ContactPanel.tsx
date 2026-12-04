import { X, Info, SquareArrowOutUpRight, Mail, Phone, Building2, Map, Copy, Twitter, Linkedin, Github, Instagram, MessageSquare, Pencil, GitMerge, Trash2, Minus, Plus, ChevronDown, SignalHigh, Wrench } from "lucide-react";
import type { ReactNode } from "react";
import { avatar } from "./data";

function Select({ children }: { children: ReactNode }) {
  return <button className="flex h-11 w-full items-center gap-2 rounded-lg border px-2.5 text-[15px]">{children}<ChevronDown className="ml-auto size-4" /></button>;
}

export function ContactPanel() {
  return (
    <aside className="flex h-screen w-[318px] shrink-0 flex-col overflow-y-auto border-l bg-background">
      <header className="flex h-12 shrink-0 items-center justify-between px-4 pt-1"><h2 className="text-[15px] font-medium">Contact</h2><X className="size-4 text-brand" /></header>
      <div className="px-4 pb-4">
        <img src={avatar(44)} alt="" className="mt-4 size-12 rounded-xl object-cover" />
        <div className="mt-2 flex items-center gap-3"><span className="text-[17px] font-medium">Lorrie Trosdall</span><Info className="size-3.5 text-muted-foreground" /><SquareArrowOutUpRight className="size-3.5 text-muted-foreground" /></div>
        <p className="mt-1.5 text-[15px] leading-relaxed">Head of Operations at Northwind Traders. Customer since 2023 and an internal product champion.</p>
        <ul className="mt-2 space-y-1 text-[15px] text-foreground/80">
          <li className="flex items-center gap-2"><Mail className="size-3.5 text-muted-foreground" />lorrie@northwind.inc<Copy className="size-3.5" /></li>
          <li className="flex items-center gap-2"><Phone className="size-3.5 text-muted-foreground" />+14155550100<Copy className="size-3.5" /></li>
          <li className="flex items-center gap-2"><Building2 className="size-3.5 text-muted-foreground" />Northwind Traders</li>
          <li className="flex items-center gap-2"><Map className="size-3.5 text-muted-foreground" />San Francisco, United States 🇺🇸</li>
        </ul>
        <div className="mt-3 flex gap-3 text-foreground/80">{[Twitter, Linkedin, Github, Instagram].map((I, i) => <I key={i} className="size-4" />)}</div>
        <div className="mt-3 flex gap-2">
          {[MessageSquare, Pencil, GitMerge].map((I, i) => <button key={i} aria-label="Contact action" className="flex size-8 items-center justify-center rounded-lg bg-sidebar-accent"><I className="size-3.5" /></button>)}
          <button aria-label="Delete contact" className="flex size-8 items-center justify-center rounded-lg bg-danger-soft text-destructive"><Trash2 className="size-3.5" /></button>
        </div>
      </div>
      <div className="mx-2 rounded-xl border">
        <div className="flex h-11 items-center justify-between rounded-t-xl border-b bg-sidebar px-4 text-[15px] font-medium">Conversation Actions<Minus className="size-4 text-brand" /></div>
        <div className="space-y-2 p-2 pt-4">
          <div className="px-1 text-[15px] font-medium">Assigned Agent</div>
          <Select><img src={avatar(5)} alt="" className="size-5 rounded-full" />Riley Brooks</Select>
          <div className="px-1 pt-1 text-[15px] font-medium">Assigned Team</div>
          <Select><span className="flex size-5 items-center justify-center rounded-full bg-success/20 text-[10px] text-success">T</span><Wrench className="size-3.5" />technical support</Select>
          <div className="px-1 pt-1 text-[15px] font-medium">Priority</div>
          <Select><SignalHigh className="size-4 text-warning" />High</Select>
          <div className="px-1 pt-1 text-[15px] font-medium">Conversation Labels</div>
          <div className="flex gap-1 pb-2">
            <button className="flex items-center gap-1 rounded-md bg-brand-soft px-2 py-0.5 text-[13px] text-brand"><Plus className="size-3" />Add Labels</button>
            <span className="flex items-center gap-1 rounded-md border px-1.5 text-[13px]"><span className="size-3 rounded-sm bg-tag-orange" />login-issue<X className="size-3" /></span>
          </div>
        </div>
      </div>
      <div className="mx-2 mt-3 flex h-10 items-center justify-between rounded-xl border bg-sidebar px-4 text-[15px] font-medium">Macros<Plus className="size-4 text-brand" /></div>
    </aside>
  );
}
