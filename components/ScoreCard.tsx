import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export default function ScoreCard({ scoreData }: { scoreData: any }) {
  if (!scoreData) return null;

  const { score, breakdown } = scoreData;

  const getScoreColor = (val: number) => {
    if (val >= 80) return "text-emerald-500";
    if (val >= 50) return "text-amber-500";
    return "text-red-500";
  };

  return (
    <Card className="w-full bg-black border-zinc-800 shadow-xl shadow-emerald-900/10">
      <CardHeader>
        <CardTitle className="text-xl font-bold tracking-tight text-white">Money Health Score</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="text-sm font-medium text-zinc-400">Overall Score</div>
          <div className={`text-4xl font-extrabold ${getScoreColor(score)}`}>
            {score}<span className="text-lg text-zinc-500">/100</span>
          </div>
        </div>

        <Progress value={score} className="h-3" />

        <div className="space-y-4 pt-4 border-t border-zinc-800">
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm text-zinc-400">Savings Rate</span>
              <span className={`text-sm font-medium ${breakdown.savingsRate === 100 ? 'text-emerald-500' : 'text-zinc-300'}`}>
                {breakdown.savingsRate === 100 ? 'Excellent' : 'Needs Improvement'}
              </span>
            </div>
            <Progress value={breakdown.savingsRate} className="h-1.5" />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm text-zinc-400">Emergency Fund</span>
              <span className={`text-sm font-medium ${breakdown.emergencyFund === 100 ? 'text-emerald-500' : 'text-zinc-300'}`}>
                {breakdown.emergencyFund === 100 ? 'Secure' : 'At Risk'}
              </span>
            </div>
            <Progress value={breakdown.emergencyFund} className="h-1.5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
