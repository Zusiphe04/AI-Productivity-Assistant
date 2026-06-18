import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { AIToolForm } from "@/components/ai-tool-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const Route = createFileRoute("/email")({
  head: () => ({
    meta: [
      { title: "Smart Email Generator — Worklytics" },
      { name: "description", content: "Generate professional emails with tone control." },
    ],
  }),
  component: EmailPage,
});

function EmailPage() {
  const [recipient, setRecipient] = useState("");
  const [subject, setSubject] = useState("");
  const [tone, setTone] = useState("formal");
  const [context, setContext] = useState("");

  return (
    <PageShell
      title="Smart Email Generator"
      description="Draft polished, on-brand emails in seconds. Pick a tone and let AI handle the rest."
      icon={<Mail className="h-6 w-6" />}
    >
      <AIToolForm
        system="You are an expert professional email writer. Write clear, well-structured emails with an appropriate greeting, body, and sign-off. Match the requested tone exactly. Return only the email text — no preamble, no markdown headings."
        submitLabel="Generate Email"
        outputLabel="Generated Email"
        buildPrompt={() => {
          if (!context.trim()) return null;
          return `Write an email with the following details:
- Recipient: ${recipient || "the recipient"}
- Subject / Purpose: ${subject || "(infer from context)"}
- Tone: ${tone}
- Context / Key points: ${context}`;
        }}
        controls={
          <>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div>
                <Label htmlFor="recipient">Recipient</Label>
                <Input id="recipient" placeholder="e.g. Sarah, hiring manager" value={recipient} onChange={(e) => setRecipient(e.target.value)} />
              </div>
              <div>
                <Label htmlFor="tone">Tone</Label>
                <Select value={tone} onValueChange={setTone}>
                  <SelectTrigger id="tone"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="formal">Formal</SelectItem>
                    <SelectItem value="friendly">Friendly</SelectItem>
                    <SelectItem value="persuasive">Persuasive</SelectItem>
                    <SelectItem value="apologetic">Apologetic</SelectItem>
                    <SelectItem value="concise">Concise</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="subject">Subject / Purpose</Label>
              <Input id="subject" placeholder="e.g. Follow-up on Q3 proposal" value={subject} onChange={(e) => setSubject(e.target.value)} />
            </div>
            <div>
              <Label htmlFor="context">Context & Key Points *</Label>
              <Textarea id="context" rows={6} placeholder="Describe what the email should say…" value={context} onChange={(e) => setContext(e.target.value)} />
            </div>
          </>
        }
      />
    </PageShell>
  );
}