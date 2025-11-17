import React, { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { CalculationResult } from '../types';
import { ChartIcon, ShareIcon, TableIcon } from './icons';

interface ResultsDisplayProps {
  result: CalculationResult | null;
  currency: 'AOA' | 'USD';
}

const currencyFormatter = (value: number, currency: 'AOA' | 'USD') => {
  return new Intl.NumberFormat('pt-AO', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
  }).format(value);
};

const SummaryCard: React.FC<{ label: string; value: string; color: string; }> = ({ label, value, color }) => (
    <div className="bg-brand-light-gray p-4 rounded-lg text-center">
        <p className="text-sm text-gray-400">{label}</p>
        <p className={`text-xl font-bold ${color}`}>{value}</p>
    </div>
);

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ result, currency }) => {
  const [shareStatus, setShareStatus] = useState<'idle' | 'copied'>('idle');

  const optimizedChartData = useMemo(() => {
    if (!result?.chartData) return [];

    const { chartData, months } = result;

    // For very long-term projections, showing every single month clutters the graph.
    // This logic thins out the data points for better readability and performance.
    if (months <= 60) { // Up to 5 years: show all monthly data points
      return chartData;
    }
    if (months <= 240) { // 5 to 20 years: show quarterly data points
      return chartData.filter((_, index) => index % 3 === 0);
    }
    // More than 20 years: show yearly data points
    return chartData.filter((_, index) => index % 12 === 0);
  }, [result]);

  if (!result) {
    return (
      <div className="bg-brand-gray p-6 rounded-lg shadow-lg flex items-center justify-center text-gray-400 h-full">
        <p>Insira os dados e clique em "Calcular" para ver a sua projeção.</p>
      </div>
    );
  }
  
  const handleShare = async () => {
    const shareText = `Resultado da minha simulação na app O.C.A.M:\n\n${result.mainResult}\n\nCom um investimento total de ${currencyFormatter(result.totalInvestido, currency)}, alcancei ${currencyFormatter(result.valorFinal, currency)}.\n\nSimule o seu futuro financeiro também!`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Meu Caminho Até ao Milhão - O.C.A.M',
          text: shareText,
          url: window.location.href,
        });
      } catch (error) {
        console.error('Erro ao partilhar:', error);
      }
    } else if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(shareText);
        setShareStatus('copied');
        setTimeout(() => setShareStatus('idle'), 2000); // Reset after 2 seconds
      } catch (error) {
        console.error('Erro ao copiar para a área de transferência:', error);
        alert('Não foi possível copiar o resultado. Por favor, copie manualmente.');
      }
    } else {
      alert('A função de partilha não é suportada no seu navegador.');
    }
  };


  return (
    <div className="bg-brand-gray p-6 rounded-lg shadow-lg w-full space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-semibold text-gray-400">Resultado</h3>
          <p className="text-3xl font-bold text-brand-red">{result.mainResult}</p>
        </div>
         <button
            onClick={handleShare}
            className="flex items-center bg-brand-light-gray hover:bg-brand-red text-white font-semibold py-2 px-4 rounded-lg transition duration-300 ease-in-out text-sm"
            aria-label="Partilhar resultado"
        >
            <ShareIcon />
            {shareStatus === 'copied' ? 'Copiado!' : 'Partilhar'}
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-white">
        <SummaryCard label="Valor Total Investido" value={currencyFormatter(result.totalInvestido, currency)} color="text-blue-400" />
        <SummaryCard label="Total Juros Ganhos" value={currencyFormatter(result.totalJuros, currency)} color="text-green-400" />
        <SummaryCard label="Valor Final Acumulado" value={currencyFormatter(result.valorFinal, currency)} color="text-yellow-400" />
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center mb-4"><ChartIcon /> Evolução no Tempo</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer>
              <LineChart data={optimizedChartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                <XAxis dataKey="year" stroke="#9ca3af" label={{ value: 'Anos', position: 'insideBottom', offset: -5, fill: '#9ca3af' }} />
                <YAxis stroke="#9ca3af" tickFormatter={(tick) => `${(Number(tick) / 1000)}k`} />
                <Tooltip
                    contentStyle={{ backgroundColor: '#2c2c2c', border: '1px solid #444' }}
                    formatter={(value: number) => currencyFormatter(value, currency)}
                />
                <Legend />
                <Line type="monotone" dataKey="totalInvestido" name="Total Investido" stroke="#3b82f6" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="jurosAcumulados" name="Juros Acumulados" stroke="#22c55e" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="valorTotal" name="Valor Total" stroke="#eab308" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold text-white flex items-center mb-4"><TableIcon /> Rendimento Anual</h3>
          <div className="overflow-x-auto rounded-lg border border-brand-light-gray">
            <table className="min-w-full divide-y divide-brand-light-gray">
              <thead className="bg-brand-light-gray">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Ano</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Investimento no Ano</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Juros no Ano</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Total Acumulado</th>
                </tr>
              </thead>
              <tbody className="bg-brand-gray divide-y divide-brand-light-gray">
                {result.yearlyData.map((row) => (
                  <tr key={row.ano}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">{row.ano}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{currencyFormatter(row.investimentoAnual, currency)}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{currencyFormatter(row.jurosNoAno, currency)}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-white">{currencyFormatter(row.totalAcumulado, currency)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};