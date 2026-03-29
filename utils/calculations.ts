export function calculateMoneyHealthScore(data: any) {
  const { income, expenses, savings, goals, age } = data;
  
  let score = 100;
  const breakdown = {
    savingsRate: 0,
    emergencyFund: 0,
    debtRatio: 0
  };

  // Convert to numbers
  const numIncome = parseFloat(income) || 0;
  const numExpenses = parseFloat(expenses) || 0;
  const numSavings = parseFloat(savings) || 0;

  // 1. Savings Rate (Target >= 30%)
  const savingsRate = numIncome > 0 ? ((numIncome - numExpenses) / numIncome) * 100 : 0;
  if (savingsRate >= 30) {
    breakdown.savingsRate = 100;
  } else if (savingsRate >= 15) {
    breakdown.savingsRate = 70;
    score -= 10;
  } else if (savingsRate > 0) {
    breakdown.savingsRate = 40;
    score -= 25;
  } else {
    breakdown.savingsRate = 0;
    score -= 40;
  }

  // 2. Emergency Fund (Target >= 6 months expenses)
  const monthsCovered = numExpenses > 0 ? numSavings / numExpenses : 0;
  if (monthsCovered >= 6) {
    breakdown.emergencyFund = 100;
  } else if (monthsCovered >= 3) {
    breakdown.emergencyFund = 70;
    score -= 10;
  } else if (monthsCovered >= 1) {
    breakdown.emergencyFund = 40;
    score -= 20;
  } else {
    breakdown.emergencyFund = 0;
    score -= 30;
  }

  // Ensure score doesn't drop below 10 for motivational purposes
  score = Math.max(10, Math.round(score));

  return { score, breakdown };
}

export function calculateFirePlan(data: any) {
  const { income, expenses, savings, age } = data;
  const numIncome = parseFloat(income) || 0;
  const numExpenses = parseFloat(expenses) || 0;
  const numSavings = parseFloat(savings) || 0;
  
  const monthlySavings = Math.max(0, numIncome - numExpenses);
  
  // Assumptions
  const currentAge = parseFloat(age) || 25;
  const retirementAge = 50; 
  const inflationRate = 0.06;
  const expectedReturn = 0.12;
  const safeWithdrawalRate = 0.04;

  const yearsToRetire = Math.max(1, retirementAge - currentAge);
  
  // Future expenses at retirement
  const annualExpenses = numExpenses * 12;
  const futureAnnualExpenses = annualExpenses * Math.pow(1 + inflationRate, yearsToRetire);
  
  // Required Corpus (Rule of 25 scaled to Indian SWR of 4% - approx 25x annual expenses)
  const targetCorpus = futureAnnualExpenses / safeWithdrawalRate;

  // Future value of current savings
  const fvCurrentSavings = numSavings * Math.pow(1 + expectedReturn, yearsToRetire);
  
  // Amount still needed to reach corpus
  const shortfall = Math.max(0, targetCorpus - fvCurrentSavings);

  // Required Monthly SIP to hit shortfall
  // PMT = (FV * r) / (((1 + r)^n - 1) * (1 + r))
  const monthlyRate = expectedReturn / 12;
  const totalMonths = yearsToRetire * 12;
  let requiredSip = 0;
  
  if (shortfall > 0) {
    requiredSip = (shortfall * monthlyRate) / (Math.pow(1 + monthlyRate, totalMonths) - 1);
  }

  return {
    monthlySavings,
    targetCorpus,
    requiredSip,
    yearsToRetire,
    isOnTrack: monthlySavings >= requiredSip
  };
}
