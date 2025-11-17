import React, { useState } from 'react';
import { CalculationMode, CalculationResult } from './types';
import { calculateTimeToMillion, calculateMonthlyInvestment } from './services/financialCalcs';
import { CalculatorForm } from './components/CalculatorForm';
import { ResultsDisplay } from './components/ResultsDisplay';
import { DeveloperInfo } from './components/DeveloperInfo';
import { LearningVideos } from './components/LearningVideos';

function App() {
  const [mode, setMode] = useState<CalculationMode>(CalculationMode.TimeToMillion);
  const [initialValue, setInitialValue] = useState('10000');
  const [monthlyValue, setMonthlyValue] = useState('50000');
  const [rate, setRate] = useState('12');
  const [years, setYears] = useState('10');
  const [currency, setCurrency] = useState<'AOA' | 'USD'>('AOA');
  const [result, setResult] = useState<CalculationResult | null>(null);

  const handleCalculate = () => {
    const initial = parseFloat(initialValue) || 0;
    const monthly = parseFloat(monthlyValue) || 0;
    const annualRate = parseFloat(rate) || 0;
    const numYears = parseInt(years, 10) || 0;

    let calculationResult: CalculationResult | null = null;
    if (mode === CalculationMode.TimeToMillion) {
      calculationResult = calculateTimeToMillion(initial, monthly, annualRate);
    } else {
      calculationResult = calculateMonthlyInvestment(initial, annualRate, numYears);
    }
    setResult(calculationResult);
  };

  return (
    <div className="min-h-screen bg-brand-dark text-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            O.C.A.M - <span className="text-brand-red">O Caminho Até ao Milhão</span>
          </h1>
          <p className="mt-2 text-lg text-gray-400">A sua ferramenta para um futuro financeiro próspero.</p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <CalculatorForm
              mode={mode}
              setMode={setMode}
              initialValue={initialValue}
              setInitialValue={setInitialValue}
              monthlyValue={monthlyValue}
              setMonthlyValue={setMonthlyValue}
              rate={rate}
              setRate={setRate}
              years={years}
              setYears={setYears}
              currency={currency}
              setCurrency={setCurrency}
              onSubmit={handleCalculate}
            />
          </div>
          <div className="lg:col-span-3">
            <ResultsDisplay result={result} currency={currency} />
          </div>
        </main>
        
        <section className="mt-16">
          <LearningVideos />
        </section>
        
        <footer className="mt-16">
            <DeveloperInfo />
        </footer>
      </div>
    </div>
  );
}

export default App;
