
import React, { useState, useEffect } from 'react';
import { CalculationMode } from '../types';

interface CalculatorFormProps {
  mode: CalculationMode;
  setMode: (mode: CalculationMode) => void;
  initialValue: string;
  setInitialValue: (value: string) => void;
  monthlyValue: string;
  setMonthlyValue: (value: string) => void;
  rate: string;
  setRate: (value: string) => void;
  years: string;
  setYears: (value: string) => void;
  currency: 'AOA' | 'USD';
  setCurrency: (currency: 'AOA' | 'USD') => void;
  onSubmit: () => void;
}

const InputField: React.FC<{ label: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder: string; name: string, currency?: string }> = ({ label, value, onChange, placeholder, name, currency }) => (
  <div>
    <label htmlFor={name} className="block text-sm font-medium text-gray-300 mb-1">{label}</label>
    <div className="relative">
      {currency && <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">{currency}</span>}
      <input
        type="number"
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full bg-brand-gray border border-brand-light-gray rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-brand-red focus:border-brand-red ${currency ? 'pl-12' : ''}`}
      />
    </div>
  </div>
);

export const CalculatorForm: React.FC<CalculatorFormProps> = ({
  mode,
  setMode,
  initialValue,
  setInitialValue,
  monthlyValue,
  setMonthlyValue,
  rate,
  setRate,
  years,
  setYears,
  currency,
  setCurrency,
  onSubmit,
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Adiciona um pequeno atraso para garantir que o componente esteja montado antes de iniciar a animação
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100); 
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`bg-brand-gray p-6 rounded-lg shadow-lg w-full transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      <h2 className="text-2xl font-bold text-white mb-4">Calculadora do Primeiro Milhão</h2>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Tipo de Cálculo</label>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value as CalculationMode)}
              className="w-full bg-brand-gray border border-brand-light-gray rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-brand-red focus:border-brand-red"
            >
              <option value={CalculationMode.TimeToMillion}>Tempo para 1 Milhão</option>
              <option value={CalculationMode.MonthlyInvestment}>Aporte Mensal</option>
            </select>
        </div>
        <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Moeda</label>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value as 'AOA' | 'USD')}
              className="w-full bg-brand-gray border border-brand-light-gray rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-brand-red focus:border-brand-red"
            >
              <option value="AOA">Kz (AOA)</option>
              <option value="USD">$ (USD)</option>
            </select>
        </div>
      </div>
      <div className="space-y-4">
        <InputField label="Valor Inicial" value={initialValue} onChange={e => setInitialValue(e.target.value)} placeholder="0" name="initialValue" currency={currency === 'AOA' ? 'Kz' : '$'} />
        {mode === CalculationMode.TimeToMillion ? (
          <InputField label="Valor Mensal" value={monthlyValue} onChange={e => setMonthlyValue(e.target.value)} placeholder="50000" name="monthlyValue" currency={currency === 'AOA' ? 'Kz' : '$'}/>
        ) : (
          <InputField label="Tempo (anos)" value={years} onChange={e => setYears(e.target.value)} placeholder="10" name="years" />
        )}
        <InputField label="Taxa de Juros Anual (%)" value={rate} onChange={e => setRate(e.target.value)} placeholder="12" name="rate" />
      </div>
      <button
        onClick={onSubmit}
        className="mt-6 w-full bg-brand-red hover:bg-red-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out transform hover:scale-105"
      >
        Calcular
      </button>
    </div>
  );
};
