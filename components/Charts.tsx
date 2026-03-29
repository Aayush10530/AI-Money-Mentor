"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Charts({ data }: { data: any }) {
  if (!data) return null;

  const { income, expenses, savings } = data;
  
  const numIncome = parseFloat(income) || 0;
  const numExpenses = parseFloat(expenses) || 0;
  const numSavings = Math.max(0, numIncome - numExpenses);

  const pieData = [
    { name: "Expenses", value: numExpenses },
    { name: "Monthly Savings Potential", value: numSavings },
  ];

  const COLORS = ["#f43f5e", "#10b981"]; // rose-500, emerald-500

  return (
    <Card className="w-full h-full bg-black border-zinc-800 shadow-xl shadow-rose-900/10">
      <CardHeader>
        <CardTitle className="text-xl font-bold tracking-tight text-white">Monthly Cashflow</CardTitle>
      </CardHeader>
      <CardContent className="h-64 pt-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
              stroke="none"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value: number) => `₹${value.toLocaleString("en-IN")}`}
              contentStyle={{ backgroundColor: "#09090b", border: "1px solid #27272a", borderRadius: "8px", color: "white" }}
            />
            <Legend verticalAlign="bottom" height={36} wrapperStyle={{ color: "#a1a1aa", fontSize: "14px" }} />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
