import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CalendarCheck } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { AIToolForm } from "@/components/ai-tool-form";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const Route = createFileRoute("/planner")({
  head: () => ({
    meta: [
      { title: "AI Task Planner — Worklytics" },
      { name: "description", content: "Generate prioritized daily or weekly schedules with AI." },
    ],
  }),
  component: PlannerPage,
});

function PlannerPage() {
  const [tasks, setTasks] = useState("");
  const [hours, setHours] = useState("8");
  const [range, setRange] = useState("day");

  return (
    <PageShell
      title="AI Task Planner"
      description="Get a prioritized, time-blocked plan for your day or week based on your task list."
      icon={<CalendarCheck className="h-6 w-6" />}
    >
      <AIToolForm
        system="You are a productivity coach who builds realistic, prioritized schedules. Use the Eisenhower matrix (urgent/important) to prioritize. Return a markdown document with: ## Priorities (ranked list with rationale), ## Schedule (time-blocked plan with realistic durations and short breaks), ## Tips (2-3 focused productivity tips). Be specific and realistic about time."
        submitLabel="Generate Plan"
        outputLabel="Your Schedule"
        editable={false}
        buildPrompt={() => {
          if (!tasks.trim()) return null;
          return `Build a ${range === "day" ? "daily" : "weekly"} schedule.
Available working hours per day: ${hours}
Tasks (one per line, may include deadlines or priorities):
${tasks}`;
        }}
        controls={
          <>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="range">Plan for</Label>
                <Select value={range} onValueChange={setRange}>
                  <SelectTrigger id="range"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="day">Today</SelectItem>
                    <SelectItem value="week">This week</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="hours">Working hours / day</Label>
                <Input id="hours" type="number" min="1" max="16" value={hours} onChange={(e) => setHours(e.target.value)} />
              </div>
            </div>
            <div>
              <Label htmlFor="tasks">Tasks *</Label>
              <Textarea id="tasks" rows={10} placeholder={"Finish Q3 report (due Friday)\nPrep client demo\nReview 3 PRs\nGym\n…"} value={tasks} onChange={(e) => setTasks(e.target.value)} />
            </div>
          </>
        }
      />
    </PageShell>
  );
}