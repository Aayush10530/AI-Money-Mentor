"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles } from "lucide-react";

export default function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  
  // Minimal State Capture
  const [formData, setFormData] = useState({
    age: "25",
    income: "100000",
    expenses: "60000",
    savings: "500000",
    goals: "Buy a house in 5 years",
  });

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleSubmit = async () => {
    setLoading(true);
    // Simulating submitting to a global state (using localStorage for Hackathon simplicity)
    localStorage.setItem("advisorData", JSON.stringify(formData));
    
    // Auto-redirect to dashboard to trigger analysis
    setTimeout(() => {
        router.push("/");
    }, 800);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <Card className="w-full max-w-lg bg-zinc-950 border-zinc-800 shadow-2xl">
        <CardHeader>
          <CardTitle className="text-2xl font-bold flex flex-col gap-2">
            <span className="text-zinc-500 text-sm font-medium tracking-wide flex items-center gap-1"><Sparkles className="w-4 h-4 text-purple-400"/> AI Money Mentor</span>
            Let's build your wealth
          </CardTitle>
          <CardDescription className="text-zinc-400">
            Step {step} of 3
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {step === 1 && (
            <div className="space-y-4 animate-in slide-in-from-bottom border-zinc-800">
              <div className="space-y-2">
                <Label htmlFor="age">Current Age</Label>
                <Input id="age" name="age" type="number" placeholder="28" value={formData.age} onChange={handleChange} className="bg-zinc-900 border-zinc-700 text-white" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="income">Monthly Income (₹)</Label>
                <Input id="income" name="income" type="number" placeholder="100000" value={formData.income} onChange={handleChange} className="bg-zinc-900 border-zinc-700 text-white" />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 animate-in slide-in-from-bottom">
              <div className="space-y-2">
                <Label htmlFor="expenses">Monthly Expenses (₹)</Label>
                <Input id="expenses" name="expenses" type="number" placeholder="40000" value={formData.expenses} onChange={handleChange} className="bg-zinc-900 border-zinc-700 text-white" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="savings">Total Current Savings / Corpus (₹)</Label>
                <Input id="savings" name="savings" type="number" placeholder="500000" value={formData.savings} onChange={handleChange} className="bg-zinc-900 border-zinc-700 text-white" />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 animate-in slide-in-from-bottom">
              <div className="space-y-2">
                <Label htmlFor="goals">Top Financial Goal</Label>
                <Input id="goals" name="goals" type="text" placeholder="Buy a car next year, FIRE by 45..." value={formData.goals} onChange={handleChange} className="bg-zinc-900 border-zinc-700 text-white" />
              </div>
            </div>
          )}
        </CardContent>

        <CardFooter className="flex justify-between border-t border-zinc-800 pt-6">
          {step > 1 ? (
            <Button variant="outline" onClick={handleBack} className="border-zinc-700 text-black hover:bg-zinc-800 hover:text-white">
              Back
            </Button>
          ) : (
             <div/>
          )}

          {step < 3 ? (
            <Button onClick={handleNext} className="bg-white text-black hover:bg-zinc-200">
              Next Step
            </Button>
          ) : (
            <Button onClick={handleSubmit} disabled={loading} className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-lg shadow-purple-900/50">
              {loading ? "Crunching data..." : "Get AI Analysis ✨"}
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
