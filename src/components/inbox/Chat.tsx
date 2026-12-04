import { Flame, ChevronDown, MoreVertical, Monitor, User, PanelTop, CheckCheck, Sparkles, Maximize2, Smile, Paperclip, Mic, Signature } from "lucide-react";
import { avatar, messages } from "./data";

export function Chat() {
  return (
    <section className="flex h-screen min-w-0 flex-1 flex-col bg-background">
      <header className="flex h-[52px] items-center gap-2.5 px-3">
        <img src={avatar(44)} alt="" className="size-8 rounded-full" />
        <div className="leading-tight">
          <div className="text-sm font-medium">Lorrie Trosdall</div>
          <div className="flex items-center gap-1 text-xs text-foreground/70">#1 • <Monitor className="size-3" /> Bay Works Website</div>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-sm text-destructive"><Flame className="size-3.5" />5h 51m</span>
          <button className="flex h-9 w-[110px] items-center justify-between rounded-lg border px-3 text-[15px]">Resolve<ChevronDown className="size-4" /></button>
          <button aria-label="More" className="flex size-8 items-center justify-center"><MoreVertical className="size-4" /></button>
        </div>
      </header>
      <div className="flex gap-4 border-b px-4 text-[15px]">
        <button className="-mb-px border-b-2 border-brand pb-2 text-brand">Messages</button>
        <button className="pb-2 text-foreground/80">Customer Dashboard</button>
      </div>
      <div className="relative min-h-0 flex-1 overflow-y-auto px-4 pt-12 pb-4">
        <div className="absolute top-3 right-3 flex flex-col gap-1 rounded-full border bg-background p-1">
          <button aria-label="Contact" className="flex size-7 items-center justify-center"><User className="size-4" /></button>
          <button aria-label="Panel" className="flex size-7 items-center justify-center"><PanelTop className="size-3.5" /></button>
        </div>
        <div className="space-y-2.5 pr-12">
          {messages.map((m, i) =>
            m.out ? (
              <div key={i} className="flex items-end justify-end gap-2.5 -mr-10">
                <div className="max-w-[510px] rounded-xl bg-bubble-out px-4 py-3 text-[15px] leading-relaxed">
                  {m.text}
                  <div className="mt-1.5 flex items-center justify-end gap-1.5 text-xs text-muted-foreground">{m.time}<CheckCheck className="size-3.5" /></div>
                </div>
                <img src={avatar(5)} alt="" className="size-6 rounded-md" />
              </div>
            ) : (
              <div key={i} className="w-fit max-w-[510px] rounded-xl bg-bubble-in px-4 py-3 text-[15px] leading-relaxed">
                {m.text}<div className="mt-1.5 text-xs text-muted-foreground">{m.time}</div>
              </div>
            ),
          )}
        </div>
      </div>
      <div className="mx-2 mb-1.5 flex h-[235px] flex-col rounded-xl border shadow-sm">
        <div className="flex items-center px-3 pt-3">
          <div className="flex rounded-lg bg-sidebar-accent p-0.5 text-[15px]">
            <button className="rounded-md bg-background px-2.5 py-1 shadow-xs">Reply</button>
            <button className="px-2.5 py-1 text-foreground/80">Private Note</button>
          </div>
          <Sparkles className="ml-auto size-4 text-tag-purple" />
          <Maximize2 className="ml-5 size-4 text-foreground/70" />
        </div>
        <textarea placeholder="Shift + enter for new line. Start with '/' to select a Canned Response." className="flex-1 resize-none bg-transparent px-3 pt-5 text-[15px] outline-hidden placeholder:text-muted-foreground" />
        <div className="flex items-center gap-1.5 p-3">
          {[Smile, Paperclip, Mic, Signature].map((I, i) => (
            <button key={i} aria-label="Composer tool" className="flex size-8 items-center justify-center rounded-lg bg-sidebar-accent"><I className="size-4" /></button>
          ))}
          <button className="ml-auto rounded-lg bg-brand/60 px-3 py-1.5 text-[15px] text-primary-foreground">Send (⌘ + ↵)</button>
        </div>
      </div>
    </section>
  );
}
