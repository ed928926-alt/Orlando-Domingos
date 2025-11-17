
export enum CalculationMode {
  TimeToMillion = 'Prazo',
  MonthlyInvestment = 'Aporte',
}

export interface ChartData {
  month: number;
  year: number;
  totalInvestido: number;
  jurosAcumulados: number;
  valorTotal: number;
}

export interface YearlyData {
  ano: number;
  investimentoAnual: number;
  jurosNoAno: number;
  totalAcumulado: number;
}

export interface CalculationResult {
  mainResult: string;
  totalInvestido: number;
  totalJuros: number;
  valorFinal: number;
  chartData: ChartData[];
  yearlyData: YearlyData[];
  months: number;
}
