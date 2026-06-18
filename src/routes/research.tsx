import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { AIToolForm } from "@/components/ai-tool-form";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "AI Research Assistant — Worklytics" },
      { name: "description", content: "Summarize topics and articles, surface insights and recommendations." },
    ],
  }),
  component: ResearchPage,
});

function ResearchPage() {
  const [topic, setTopic] = useState("");
  const [article, setArticle] = useState("");

  return (
    <PageShell
      title="AI Research Assistant"
      description="Summarize a topic or pasted article, with insights and recommendations you can act on."
      icon={<Search className="h-6 w-6" />}
    >
      <AIToolForm
        system="You are a senior research analyst. Produce a structured markdown briefing with: ## Overview (concise definition / context), ## Key Insights (5-7 bullets — what matters and why), ## Trends & Considerations, ## Recommendations (actionable next steps). When the user provides an article, ground your response in that source; otherwise, share well-known information and clearly note when something is uncertain. Never fabricate sources or statistics."
        submitLabel="Research"
        outputLabel="Briefing"
        editable={false}
        buildPrompt={() => {
          if (!topic.trim() && !article.trim()) return null;
          return `Topic: ${topic || "(infer from article)"}
${article ? `\nArticle / Source text:\n${article}` : "\n(No article provided — summarize from general knowledge.)"}`;
        }}
        controls={
          <>
            <div>
              <Label htmlFor="topic">Topic or question</Label>
              <Input id="topic" placeholder="e.g. Best practices for async standups" value={topic} onChange={(e) => setTopic(e.target.value)} />
            </div>
            <div>
              <Label htmlFor="article">Article or source text (optional)</Label>
              <Textarea id="article" rows={10} placeholder="Paste an article, transcript, or notes to summarize…" value={article} onChange={(e) => setArticle(e.target.value)} />
            </div>
          </>
        }
      />
    </PageShell>
  );
}