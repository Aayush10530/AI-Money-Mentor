import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { TrendingUp, Clock, Target } from "lucide-react";

export default function FirePlanner({ fireData }: { fireData: any }) {
  if (!fireData) return null;

  const { monthlySavings, requiredSip, targetCorpus, yearsToRetire, isOnTrack } = fireData;

  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);

  return (
    <Card className="w-full bg-black border-zinc-800 shadow-xl shadow-blue-900/10">
      <CardHeader>
        <CardTitle className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
          <TrendingUp className="text-blue-500 w-5 h-5" />
          FIRE Progression
        </CardTitle>
        <CardDescription className="text-zinc-400">
          Financial Independence, Retire Early at Age 50
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col gap-1">
          <span className="text-sm font-medium text-zinc-400 uppercase tracking-wider">Target Corpus</span>
          <span className="text-3xl font-extrabold text-white">{formatCurrency(targetCorpus)}</span>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-800">
          <div className="space-y-1">
            <span className="text-xs text-zinc-500 uppercase tracking-wider flex items-center gap-1">
              <Target className="w-3 h-3" /> Req. SIP
            </span>
            <span className="text-lg font-bold text-zinc-200">
              {formatCurrency(requiredSip)}<span className="text-xs text-zinc-500 font-normal">/mo</span>
            </span>
          </div>
          
          <div className="space-y-1">
            <span className="text-xs text-zinc-500 uppercase tracking-wider flex items-center gap-1">
              <Clock className="w-3 h-3" /> Timeline
            </span>
            <span className="text-lg font-bold text-zinc-200">
              {yearsToRetire} Years
            </span>
          </div>
        </div>

        <div className={`mt-4 p-3 rounded-md text-sm font-medium border ${isOnTrack ? 'bg-emerald-950/30 border-emerald-900/50 text-emerald-400' : 'bg-red-950/30 border-red-900/50 text-red-400'}`}>
          {isOnTrack 
            ? "🚀 You are on track! Your current savings rate is sufficient."
            : "⚠️ You need to increase your monthly investments to hit your goal."}
        </div>
      </CardContent>
    </Card>
  );
}
