import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Mail,
  FileText,
  ListChecks,
  Search,
  MessageCircle,
  ArrowRight,
  Sparkles,
  Clock,
  Zap,
  Shield,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — Worklytics AI" },
      { name: "description", content: "Your AI workplace productivity dashboard." },
      { property: "og:title", content: "Dashboard — Worklytics AI" },
      { property: "og:description", content: "Your AI workplace productivity dashboard." },
    ],
  }),
  component: Index,
});

const features = [
  { title: "Smart Email Generator", desc: "Draft polished emails in seconds with tone control.", url: "/email", icon: Mail, tile: "var(--tile-blue)" },
  { title: "Meeting Notes Summarizer", desc: "Turn raw transcripts into decisions and action items.", url: "/notes", icon: FileText, tile: "var(--tile-purple)" },
  { title: "AI Task Planner", desc: "Prioritize your day using urgency + importance.", url: "/planner", icon: ListChecks, tile: "var(--tile-pink)" },
  { title: "Research Assistant", desc: "Summarize topics with insights and recommendations.", url: "/research", icon: Search, tile: "var(--tile-teal)" },
  { title: "AI Chat", desc: "Your conversational workplace assistant.", url: "/chat", icon: MessageCircle, tile: "var(--tile-orange)" },
];

const stats = [
  { value: "8.5h", label: "Hours saved per week", icon: Clock },
  { value: "12×", label: "Faster response time", icon: Zap },
  { value: "100%", label: "Editable & private", icon: Shield },
];

function Index() {
  return (
    <div className="mx-auto w-full max-w-6xl p-4 md:p-8">
      <section
        className="relative overflow-hidden rounded-3xl border border-border p-8 md:p-14"
        style={{ background: "var(--gradient-hero)" }}
      >
        <div className="relative z-10 max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" /> Powered by AI
          </div>
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl">
            Your{" "}
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: "var(--gradient-text)" }}>
              AI workplace
            </span>{" "}
            assistant
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/75 md:text-lg">
            Automate emails, summarize meetings, plan your week, and research smarter — all from one beautifully simple workspace.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg" className="text-white shadow-[var(--shadow-elegant)]" style={{ background: "var(--gradient-primary)" }}>
              <Link to="/email">
                Start with Email <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white">
              <Link to="/chat">Open AI Chat</Link>
            </Button>
          </div>
        </div>
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-1/3 h-72 w-72 rounded-full bg-orange-500/20 blur-3xl" />
      </section>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {stats.map((s) => (
          <Card key={s.label} className="flex flex-row items-center gap-4 border-border bg-card p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl text-white" style={{ background: "var(--gradient-primary)" }}>
              <s.icon className="h-5 w-5" />
            </div>
            <div>
              <div className="text-2xl font-bold">{s.value}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-10 mb-4">
        <h2 className="text-xl font-bold">Productivity tools</h2>
        <p className="text-sm text-muted-foreground">Pick a tool to get started.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <Link key={f.url} to={f.url} className="group">
            <Card className="h-full border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[var(--shadow-soft)]">
              <div
                className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-md"
                style={{ background: f.tile }}
              >
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-primary">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
              <div className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                Open tool <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Card>
          </Link>
        ))}
      </div>

      <p className="mt-10 rounded-lg border border-border bg-muted/40 p-3 text-center text-xs text-muted-foreground">
        Responsible AI: Outputs are generated by AI and may be inaccurate. Always review and edit before using in professional contexts.
      </p>
    </div>
  );
}
