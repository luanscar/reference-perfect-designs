import { ListFilter, ArrowUpDown, ArrowRightToLine, Facebook, Instagram, MessageCircle, Monitor, Mail, User, Reply, Flame, SignalHigh } from "lucide-react";
import { avatar, conversations } from "./data";

const icons = { fb: Facebook, ig: Instagram, wa: MessageCircle, web: Monitor, mail: Mail };

export function ConversationList() {
  return (
    <section className="flex h-screen w-[338px] shrink-0 flex-col border-r bg-background">
      <header className="flex h-[52px] items-center gap-2 px-3">
        <h1 className="text-[17px] font-medium">Conversations</h1>
        <span className="rounded-md bg-sidebar-accent px-1.5 py-0.5 text-[11px] text-foreground/70">Open</span>
        <div className="ml-auto flex gap-1">
          {[ListFilter, ArrowUpDown, ArrowRightToLine].map((I, i) => (
            <button key={i} aria-label="Toolbar action" className="flex size-6 items-center justify-center rounded-md bg-sidebar-accent text-foreground/70"><I className="size-3.5" /></button>
          ))}
        </div>
      </header>
      <div className="flex gap-6 border-b px-3 text-[15px]">
        {[["Mine", 2], ["Unassigned", 0], ["All", 20]].map(([l, n]) => (
          <button key={l} className={`flex items-center gap-1.5 pb-2 ${l === "All" ? "-mb-px border-b-2 border-brand text-brand" : "text-foreground/80"}`}>
            {l}<span className={`rounded px-1 text-xs ${l === "All" ? "bg-brand-soft text-brand" : "bg-sidebar-accent text-muted-foreground"}`}>{n}</span>
          </button>
        ))}
      </div>
      <ul className="min-h-0 flex-1 overflow-y-auto">
        {conversations.map((c) => {
          const I = icons[c.icon];
          return (
            <li key={c.id} className={`flex gap-2.5 border-b py-2.5 pr-3 pl-3 ${"active" in c ? "bg-sidebar-accent/70" : ""}`}>
              <img src={avatar(c.img)} alt="" className="mt-5 size-8 shrink-0 rounded-full" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1 text-xs text-foreground/70">
                  <I className="size-3" /><span className="truncate">{c.channel}</span>
                  <span className="ml-auto flex shrink-0 items-center gap-0.5"><User className="size-3" />{c.agent}</span>
                  {"priority" in c && <SignalHigh className="size-3.5 text-warning" />}
                </div>
                <div className="mt-0.5 flex items-center gap-2">
                  <span className="truncate text-[15px] font-medium">{c.name}</span>
                  <span className="ml-auto shrink-0 text-[10px] text-muted-foreground">{c.time}</span>
                </div>
                <div className="mt-0.5 flex items-center gap-1.5">
                  <p className="flex min-w-0 flex-1 items-center gap-0.5 truncate text-[15px] text-foreground/80">
                    {"reply" in c && <Reply className="size-3.5 shrink-0 text-muted-foreground" />}<span className="truncate">{c.preview}</span>
                  </p>
                  {"unread" in c && <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-success text-[10px] text-background">{c.unread}</span>}
                </div>
                <div className="mt-1 flex flex-wrap gap-1">
                  {"sla" in c && <span className="flex items-center gap-1 rounded-md border px-1.5 text-xs text-destructive"><Flame className="size-3" />{c.sla}</span>}
                  {c.tags.map((t) => (
                    <span key={t.name} className="flex items-center gap-1 rounded-md border px-1.5 py-px text-xs text-foreground/80"><span className={`size-2.5 rounded-[3px] ${t.color}`} />{t.name}</span>
                  ))}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
