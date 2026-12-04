export const avatar = (n: number) => `https://i.pravatar.cc/96?img=${n}`;

export type Tag = { name: string; color: string };

export const conversations = [
  { id: 1, channel: "Bay Works Facebook", icon: "fb", agent: "Jamie Cole", name: "Candice Matherson", time: "3h • 6m", preview: "Will do — I'll follow up here.", reply: true, unread: 1, tags: [{ name: "bug", color: "bg-tag-red" }, { name: "feature-request", color: "bg-tag-purple" }], img: 47 },
  { id: 2, channel: "Bay Works Instagram", icon: "ig", agent: "Morgan Hayes", name: "Ophelia Folkard", time: "3h • 13m", preview: "My pleasure — enjoy the new tier.", reply: true, tags: [{ name: "billing", color: "bg-tag-green" }], img: 45 },
  { id: 3, channel: "Bay Works WhatsApp", icon: "wa", agent: "Taylor Quinn", name: "Willy Castelot", time: "4h • 22m", preview: "Anytime — glad you got everything.", reply: true, tags: [{ name: "how-to", color: "bg-tag-blue" }], img: 12 },
  { id: 4, channel: "Bay Works Website", icon: "web", agent: "Riley Brooks", name: "Lorrie Trosdall", time: "2h • 35m", preview: "Anytime — let us know if it happens...", reply: true, sla: "5h 51m", priority: true, active: true, tags: [{ name: "login-issue", color: "bg-tag-orange" }], img: 44 },
  { id: 5, channel: "Bay Works Email", icon: "mail", agent: "Casey Reed", name: "Elisabeth Derington", time: "11h • 1h", preview: "Re: Error when saving my settings", tags: [{ name: "bug", color: "bg-tag-red" }], img: 32 },
  { id: 6, channel: "Bay Works Website", icon: "web", agent: "Alex Morgan", name: "Olia Olenchenko", time: "4h • 2h", preview: "Appreciate the quick explanation!", tags: [{ name: "bug", color: "bg-tag-red" }, { name: "escalation", color: "bg-tag-darkred" }], img: 14 },
  { id: 7, channel: "Bay Works Facebook", icon: "fb", agent: "Sam Carter", name: "Nathaniel Vannuchi", time: "5h • 3h", preview: "Of course — enable auto-update ...", reply: true, unread: 1, tags: [{ name: "bug", color: "bg-tag-red" }], img: 53 },
] as const;

export const messages = [
  { out: false, text: "Hi, I changed my password yesterday and now I can't sign in on the web. The mobile app still works.", time: "Aug 5, 8:55 PM" },
  { out: true, text: "Hi Lorrie, I'm Riley from support. It sounds like the browser kept an old session. Could you sign out, clear the site data, and try again?", time: "Aug 5, 9:14 PM" },
  { out: false, text: "That worked — I can sign in now. Do I need to do this on my other devices?", time: "Aug 5, 9:24 PM" },
  { out: true, text: "Only if they still show the login error. Since the mobile app is working, you can leave it as is.", time: "Aug 5, 9:46 PM" },
  { out: false, text: "Perfect. Thanks for the quick help!", time: "Aug 5, 10:02 PM" },
];
