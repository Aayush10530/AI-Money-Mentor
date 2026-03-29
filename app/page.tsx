"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ScoreCard from "@/components/ScoreCard";
import FirePlanner from "@/components/FirePlanner";
import AIInsights from "@/components/AIInsights";
import Charts from "@/components/Charts";
import { Sparkles, Coins, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const router = useRouter();
  const [data, setData] = useState<any>(null);
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const raw = localStorage.getItem("advisorData");
    if (!raw) {
      router.push("/onboarding");
      return;
    }
    
    const parsed = JSON.parse(raw);
    setData(parsed);

    const fetchAnalysis = async () => {
      try {
        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(parsed)
        });
        const result = await res.json();
        setAnalysis(result);
      } catch (e) {
        console.error("Failed to analyze", e);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalysis();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center gap-4 text-white">
        <RefreshCw className="w-8 h-8 animate-spin text-purple-500" />
        <h2 className="text-xl font-medium tracking-tight animate-pulse text-zinc-400">
          AI is analyzing your wealth...
        </h2>
      </div>
    );
  }

  if (!analysis) return null;

  return (
    <div className="min-h-screen bg-black text-white p-4 md:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-900 pb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg shadow-purple-900/40">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white">AI Money Mentor</h1>
              <p className="text-sm text-zinc-400">Your personalized financial operating system</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
             <div className="text-right mr-4 hidden md:block">
               <div className="text-xs font-semibold text-zinc-500 uppercase tracking-widest">Net Worth (Est)</div>
               <div className="text-xl font-bold text-white flex items-center gap-1">
                 <Coins className="w-4 h-4 text-emerald-400" /> ₹{Number(data.savings).toLocaleString('en-IN')}
               </div>
             </div>
             <Button variant="outline" onClick={() => router.push('/onboarding')} className="border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-800">
               Update Profile
             </Button>
          </div>
        </header>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="space-y-6 lg:col-span-1 flex flex-col">
            <ScoreCard scoreData={analysis.healthScoreData} />
            <Charts data={data} />
          </div>

          {/* Center/Right Column */}
          <div className="space-y-6 lg:col-span-2">
            <AIInsights insights={analysis.aiInsights} />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FirePlanner fireData={analysis.firePlanData} />
              
              {/* Optional Empty space or Next Feature like Tax Optimizer */}
              <div className="rounded-xl border border-zinc-900 border-dashed bg-zinc-950/20 flex items-center justify-center p-8 text-center min-h-[250px]">
                <div>
                   <div className="w-12 h-12 rounded-full border border-zinc-800 flex items-center justify-center mx-auto mb-3 bg-zinc-900 shadow-inner">
                     <span className="text-zinc-500 text-xl font-mono block translate-y-[-1px]">+</span>
                   </div>
                   <h3 className="font-semibold text-zinc-300">Tax Optimizer Setup</h3>
                   <p className="text-sm text-zinc-500 mt-1 max-w-[200px]">Coming soon in Phase 2 for Old vs New Regime comparisons.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
