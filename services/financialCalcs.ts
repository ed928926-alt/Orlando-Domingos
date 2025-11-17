
import { ChartData, CalculationResult, YearlyData } from '../types';

const TARGET_AMOUNT = 1000000;
const MAX_YEARS = 100;

const generateProjectionData = (initialValue: number, monthlyInvestment: number, monthlyRate: number, totalMonths: number): { chartData: ChartData[], yearlyData: YearlyData[] } => {
  const chartData: ChartData[] = [];
  const yearlyData: YearlyData[] = [];
  let currentTotal = initialValue;
  let totalInvestido = initialValue;
  let jurosAcumulados = 0;
  let jurosEsteAno = 0;
  let investimentoEsteAno = initialValue;

  chartData.push({
    month: 0,
    year: 0,
    totalInvestido: initialValue,
    jurosAcumulados: 0,
    valorTotal: initialValue,
  });

  for (let month = 1; month <= totalMonths; month++) {
    const jurosDoMes = (currentTotal + monthlyInvestment) * monthlyRate;
    currentTotal += monthlyInvestment + jurosDoMes;
    totalInvestido += monthlyInvestment;
    jurosAcumulados += jurosDoMes;
    jurosEsteAno += jurosDoMes;
    investimentoEsteAno += monthlyInvestment;

    chartData.push({
      month,
      year: Math.floor(month / 12),
      totalInvestido,
      jurosAcumulados,
      valorTotal: currentTotal,
    });
    
    if (month % 12 === 0 || month === totalMonths) {
        yearlyData.push({
            ano: Math.ceil(month / 12),
            investimentoAnual: investimentoEsteAno,
            jurosNoAno: jurosEsteAno,
            totalAcumulado: currentTotal
        });
        investimentoEsteAno = 0;
        jurosEsteAno = 0;
    }
  }

  return { chartData, yearlyData };
};

export const calculateTimeToMillion = (initialValue: number, monthlyInvestment: number, annualRate: number): CalculationResult | null => {
  if (annualRate <= 0 && monthlyInvestment <= 0) return null;
  
  const monthlyRate = annualRate / 100 / 12;
  let total = initialValue;
  let months = 0;

  if (initialValue >= TARGET_AMOUNT) {
    const projection = generateProjectionData(initialValue, 0, 0, 0);
    return {
        mainResult: "Você já alcançou seu primeiro milhão!",
        totalInvestido: initialValue,
        totalJuros: 0,
        valorFinal: initialValue,
        months: 0,
        ...projection,
    }
  }

  while (total < TARGET_AMOUNT) {
    if (months > MAX_YEARS * 12) return null; // Safety break
    const interest = (total + monthlyInvestment) * monthlyRate;
    total += monthlyInvestment + interest;
    months++;
  }

  const projection = generateProjectionData(initialValue, monthlyInvestment, monthlyRate, months);
  
  return {
    mainResult: `Você atingirá 1 milhão em ${months} meses!`,
    totalInvestido: projection.chartData[projection.chartData.length - 1].totalInvestido,
    totalJuros: projection.chartData[projection.chartData.length - 1].jurosAcumulados,
    valorFinal: projection.chartData[projection.chartData.length - 1].valorTotal,
    months,
    ...projection,
  };
};

export const calculateMonthlyInvestment = (initialValue: number, annualRate: number, years: number): CalculationResult | null => {
  if (years <= 0 || annualRate < 0) return null;

  const monthlyRate = annualRate / 100 / 12;
  const totalMonths = years * 12;
  
  const futureValueFactor = Math.pow(1 + monthlyRate, totalMonths);
  
  // PMT = (FV - PV * (1+r)^n) / ( ( (1+r)^n - 1 ) / r )
  let monthlyInvestment = (TARGET_AMOUNT - initialValue * futureValueFactor) / ((futureValueFactor - 1) / monthlyRate);
  
  if (monthlyInvestment <= 0) {
      monthlyInvestment = 0;
      let tempTotal = initialValue;
      for (let i = 0; i < totalMonths; i++) {
        tempTotal += tempTotal * monthlyRate;
      }
      if(tempTotal < TARGET_AMOUNT) return null; // Impossible to reach
  }

  const projection = generateProjectionData(initialValue, monthlyInvestment, monthlyRate, totalMonths);

  return {
    mainResult: `Você precisa investir ${monthlyInvestment.toFixed(2)} por mês.`,
    totalInvestido: projection.chartData[projection.chartData.length - 1].totalInvestido,
    totalJuros: projection.chartData[projection.chartData.length - 1].jurosAcumulados,
    valorFinal: projection.chartData[projection.chartData.length - 1].valorTotal,
    months: totalMonths,
    ...projection,
  };
};
