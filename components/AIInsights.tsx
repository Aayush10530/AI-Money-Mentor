import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, CheckCircle2, AlertTriangle, ArrowRight } from "lucide-react";

export default function AIInsights({ insights }: { insights: any }) {
  if (!insights) return null;

  return (
    <Card className="w-full bg-zinc-950 border-zinc-800 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
      <CardHeader className="pb-4">
        <CardTitle className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
          <Sparkles className="text-purple-400 w-5 h-5 animate-pulse" />
          AI Mentor Verdict
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Strengths */}
        <div className="bg-emerald-950/20 rounded-lg p-4 border border-emerald-900/30">
          <h3 className="flex items-center gap-2 text-emerald-400 font-semibold mb-3">
            <CheckCircle2 className="w-4 h-4" /> What you're doing well
          </h3>
          <ul className="space-y-2">
            {insights.strengths.map((str: string, i: number) => (
              <li key={i} className="text-sm text-zinc-300 flex gap-2">
                <span className="text-emerald-500/50">•</span> {str}
              </li>
            ))}
          </ul>
        </div>

        {/* Weaknesses */}
        <div className="bg-amber-950/20 rounded-lg p-4 border border-amber-900/30">
          <h3 className="flex items-center gap-2 text-amber-500 font-semibold mb-3">
            <AlertTriangle className="w-4 h-4" /> Areas to improve
          </h3>
          <ul className="space-y-2">
            {insights.weaknesses.map((wk: string, i: number) => (
              <li key={i} className="text-sm text-zinc-300 flex gap-2">
                <span className="text-amber-500/50">•</span> {wk}
              </li>
            ))}
          </ul>
        </div>

        {/* Action Plan */}
        <div className="bg-purple-950/20 rounded-lg p-4 border border-purple-900/30">
          <h3 className="flex items-center gap-2 text-purple-400 font-semibold mb-3">
            <ArrowRight className="w-4 h-4" /> Next 3 Months Action Plan
          </h3>
          <ul className="space-y-3">
            {insights.actionPlan.map((action: string, i: number) => (
              <li key={i} className="text-sm text-zinc-300 flex items-start gap-3 bg-black/40 p-3 rounded-md">
                <span className="shrink-0 flex items-center justify-center w-5 h-5 rounded-full bg-purple-900/50 text-purple-300 text-xs font-bold font-mono">
                  {i + 1}
                </span>
                <span className="leading-snug">{action}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="text-sm font-medium text-center italic text-zinc-400 py-2">
           "{insights.pepTalk}"
        </div>
      </CardContent>
    </Card>
  );
}
