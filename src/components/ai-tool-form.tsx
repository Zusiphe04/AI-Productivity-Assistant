import { useState, type ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Loader2, Sparkles, Copy, Check } from "lucide-react";
import { toast } from "sonner";
import { generateAI } from "@/lib/ai.functions";

interface AIToolFormProps {
  system: string;
  buildPrompt: () => string | null;
  controls: ReactNode;
  outputLabel?: string;
  submitLabel?: string;
  editable?: boolean;
}

export function AIToolForm({
  system,
  buildPrompt,
  controls,
  outputLabel = "Output",
  submitLabel = "Generate",
  editable = true,
}: AIToolFormProps) {
  const run = useServerFn(generateAI);
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const onSubmit = async () => {
    const prompt = buildPrompt();
    if (!prompt) {
      toast.error("Please fill in the required fields.");
      return;
    }
    setLoading(true);
    setOutput("");
    try {
      const { text } = await run({ data: { system, prompt } });
      setOutput(text);
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Something went wrong";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const copy = async () => {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="p-5 shadow-[var(--shadow-soft)]">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Input
        </h2>
        <div className="space-y-4">{controls}</div>
        <Button
          onClick={onSubmit}
          disabled={loading}
          className="mt-5 w-full"
          size="lg"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating…
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" /> {submitLabel}
            </>
          )}
        </Button>
      </Card>

      <Card className="flex min-h-[300px] flex-col p-5 shadow-[var(--shadow-soft)]">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            {outputLabel}
          </h2>
          {output && (
            <Button variant="ghost" size="sm" onClick={copy}>
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </Button>
          )}
        </div>
        {loading && !output && (
          <div className="flex flex-1 items-center justify-center text-sm text-muted-foreground">
            <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Thinking…
          </div>
        )}
        {!loading && !output && (
          <div className="flex flex-1 items-center justify-center text-center text-sm text-muted-foreground">
            Your AI-generated result will appear here.
          </div>
        )}
        {output && editable ? (
          <textarea
            value={output}
            onChange={(e) => setOutput(e.target.value)}
            className="min-h-[280px] flex-1 resize-none rounded-md border border-border bg-background p-3 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-ring"
          />
        ) : output ? (
          <div className="prose prose-sm max-w-none flex-1 overflow-auto">
            <ReactMarkdown>{output}</ReactMarkdown>
          </div>
        ) : null}
      </Card>
    </div>
  );
}