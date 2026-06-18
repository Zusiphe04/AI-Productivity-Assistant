import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { FileText } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { AIToolForm } from "@/components/ai-tool-form";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/notes")({
  head: () => ({
    meta: [
      { title: "Meeting Notes Summarizer — Worklytics" },
      { name: "description", content: "Summarize meeting notes and extract action items." },
    ],
  }),
  component: NotesPage,
});

function NotesPage() {
  const [notes, setNotes] = useState("");
  return (
    <PageShell
      title="Meeting Notes Summarizer"
      description="Turn long meeting notes into a clean summary, action items, decisions, and deadlines."
      icon={<FileText className="h-6 w-6" />}
    >
      <AIToolForm
        system="You are a meeting notes analyst. Read the raw notes and return a structured markdown document with these sections in this exact order: ## Summary (2-4 sentence overview), ## Key Decisions (bulleted), ## Action Items (bulleted, each formatted as 'Owner — Task — Deadline (if any)'), ## Deadlines (bulleted with dates). Be concise and faithful to the source — do not invent details."
        submitLabel="Summarize Notes"
        outputLabel="Summary"
        editable={false}
        buildPrompt={() => (notes.trim() ? `Meeting notes:\n\n${notes}` : null)}
        controls={
          <div>
            <Label htmlFor="notes">Raw meeting notes *</Label>
            <Textarea id="notes" rows={16} placeholder="Paste your raw meeting notes here…" value={notes} onChange={(e) => setNotes(e.target.value)} />
          </div>
        }
      />
    </PageShell>
  );
}