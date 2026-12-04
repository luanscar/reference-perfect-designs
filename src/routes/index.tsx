import { createFileRoute } from "@tanstack/react-router";
import { Sidebar } from "@/components/inbox/Sidebar";
import { ConversationList } from "@/components/inbox/ConversationList";
import { Chat } from "@/components/inbox/Chat";
import { ContactPanel } from "@/components/inbox/ContactPanel";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Conversations — Bay Works" },
      { name: "description", content: "Bay Works support inbox: conversations, messages and contact details." },
      { property: "og:title", content: "Conversations — Bay Works" },
      { property: "og:description", content: "Bay Works support inbox." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground">
      <Sidebar />
      <ConversationList />
      <Chat />
      <ContactPanel />
    </div>
  );
}
