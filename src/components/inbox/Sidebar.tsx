import { ChevronDown, ChevronUp, Search, SquarePen, Inbox, MessageCircle, AtSign, User, Clock, Folder, Users, LayoutGrid, Mail } from "lucide-react";
import { createContext, useContext, useState, type ReactNode } from "react";

const NavCtx = createContext<{ active: string; set: (l: string) => void }>({ active: "", set: () => {} });
import { avatar } from "./data";

function Item({ icon, label, badge, indent }: { icon: ReactNode; label: string; active?: boolean; badge?: number; indent?: boolean }) {
  const nav = useContext(NavCtx);
  const active = nav.active === label;
  return (
    <button type="button" onClick={() => nav.set(label)} aria-current={active ? "page" : undefined} className={`flex h-[34px] w-[calc(100%-var(--i,0px))] items-center gap-2 rounded-lg px-2 text-left text-[15px] transition-all duration-200 active:scale-[0.98] ${indent ? "ml-4 [--i:1rem]" : ""} ${active ? "bg-sidebar-accent font-medium text-foreground shadow-xs" : "text-foreground/75 hover:translate-x-0.5 hover:bg-sidebar-accent/60"}`}>
      <span className="flex w-5 shrink-0 justify-center">{icon}</span>
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {badge !== undefined && <span className="rounded-md bg-sidebar-accent px-1.5 text-xs text-muted-foreground">{badge}</span>}
    </button>
  );
}

function Group({ icon, label, children, sub, line = true }: { icon: ReactNode; label: string; children: ReactNode; sub?: boolean; line?: boolean }) {
  const [open, setOpen] = useState(true);
  return (
    <div>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className={`flex h-[34px] w-full items-center gap-2 rounded-lg px-2 text-left text-[15px] transition-colors hover:bg-sidebar-accent/60 ${sub ? "text-foreground/60" : "text-foreground"}`}>
        <span className="flex w-5 justify-center">{icon}</span>
        <span className="flex-1">{label}</span>
        <ChevronUp className={`size-3.5 text-muted-foreground transition-transform duration-300 ${open ? "" : "rotate-180"}`} />
      </button>
      <div className="collapse-panel" data-open={open}>
        <div><div className={`relative space-y-0.5 pt-0.5 ${line ? "before:absolute before:top-0 before:bottom-0 before:left-[18px] before:w-px before:bg-border" : "ml-3"}`}>{children}</div></div>
      </div>
    </div>
  );
}

const e = (s: string) => <span className="text-sm leading-none">{s}</span>;

export function Sidebar() {
  const [active, setActive] = useState("All Conversations");
  return (
    <NavCtx.Provider value={{ active, set: setActive }}>
    <aside className="flex h-screen w-[198px] shrink-0 flex-col border-r bg-sidebar">
      <div className="flex h-9 items-center gap-2 px-3 pt-1">
        <span className="flex size-4 items-center justify-center rounded-full bg-brand"><span className="size-1.5 rounded-full bg-background" /></span>
        <span className="flex-1 text-[15px] font-medium">Bay Works</span>
        <ChevronDown className="size-4 text-muted-foreground" />
      </div>
      <div className="flex gap-1.5 px-2 py-1">
        <label className="flex h-8 min-w-0 flex-1 items-center gap-1.5 rounded-lg border bg-background px-2 text-sm text-muted-foreground">
          <Search className="size-4 shrink-0" /><input placeholder="Search..." className="w-full bg-transparent outline-hidden placeholder:text-muted-foreground" />
        </label>
        <button aria-label="New conversation" className="flex size-8 items-center justify-center rounded-lg border bg-background"><SquarePen className="size-3.5" /></button>
      </div>
      <nav className="min-h-0 flex-1 space-y-0.5 overflow-y-auto px-1.5 pt-3">
        <Item icon={<Inbox className="size-4" />} label="My Inbox" badge={3} />
        <Group line={false} icon={<MessageCircle className="size-4" />} label="Conversations">
          <Item icon={<Inbox className="size-4" />} label="All Conversations" />
          <Item icon={<AtSign className="size-4" />} label="Mentions" />
          <Item icon={<User className="size-4" />} label="Participating" />
          <Item icon={<Clock className="size-4" />} label="Unattended" />
          <Group icon={<Folder className="size-4" />} label="Folders" sub>
            <Item indent icon={e("🛠️")} label="Tech queue" />
            <Item indent icon={e("⚙️")} label="API" />
            <Item indent icon={e("🔐")} label="Login" />
            <Item indent icon={e("🧯")} label="Escalations" />
            <Item indent icon={e("💳")} label="Billing queue" />
            <Item indent icon={e("🐞")} label="Open bugs" />
          </Group>
          <Group icon={<Users className="size-4" />} label="Teams" sub>
            <Item indent icon={e("⚙️")} label="developer support" />
            <Item indent icon={e("🤝")} label="customer success" />
            <Item indent icon={e("🛠️")} label="technical support" />
          </Group>
          <Group icon={<LayoutGrid className="size-4" />} label="Channels" sub>
            <Item indent icon={<Mail className="size-4" />} label="Bay Works Email" />
            <Item indent icon={<Mail className="size-4" />} label="Bay Works Facebook" />
          </Group>
        </Group>
      </nav>
      <div className="flex items-center gap-2 border-t px-2 py-2">
        <div className="relative shrink-0"><img src={avatar(44)} alt="" className="size-8 rounded-full" /><span className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full border-2 border-sidebar bg-success" /></div>
        <div className="min-w-0 leading-tight"><div className="truncate text-sm font-medium">Riley Brooks</div><div className="truncate text-xs text-muted-foreground">riley.brooks@bayworks.com</div></div>
      </div>
    </aside>
    </NavCtx.Provider>
  );
}
