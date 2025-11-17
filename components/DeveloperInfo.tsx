import React from 'react';

export const DeveloperInfo: React.FC = () => {
  return (
    <div className="w-full mt-12 text-gray-300">
        <div className="bg-brand-gray p-8 rounded-lg shadow-lg">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                <img
                    src="https://i.ibb.co/9g0s4s5/orlando-profile.jpg" // Updated image URL as requested.
                    alt="Orlando Eduardo Domingos - O.E.D."
                    className="w-40 h-40 rounded-full object-cover border-4 border-brand-red shadow-md"
                />
                <div className="text-center md:text-left">
                    <h2 className="text-3xl font-bold text-white">Orlando eduardo Domingos -o. e. d</h2>
                    <p className="text-brand-red font-semibold">Desenvolvedor & Empreendedor Angolano</p>
                    <p className="mt-4 text-gray-400">
                        Criador da aplicação O.C.A.M, defensor da educação financeira e apaixonado por tecnologia. Acredita que o conhecimento é a ferramenta mais poderosa para mudar vidas e ajudar a nova geração a conquistar liberdade financeira.
                    </p>
                </div>
            </div>
            <div className="mt-8 pt-8 border-t border-brand-light-gray">
                <h3 className="text-2xl font-bold text-white">Sobre a Aplicação: O.C.A.M – O Caminho Até ao Milhão</h3>
                <p className="mt-4 text-gray-400">
                    O O.C.A.M é uma aplicação criada por Orlando (O.E.D.), com o propósito de ajudar os angolanos a planearem e alcançarem o seu primeiro milhão através de cálculos automáticos e simulações de investimento.
                </p>
                <p className="mt-2 text-gray-400">
                    Desenvolvida especialmente para a realidade económica de Angola, a aplicação permite simular investimentos em produtos angolanos de retorno rápido, comparar estratégias e visualizar projeções de crescimento financeiro mês a mês.
                </p>
                <ul className="mt-4 space-y-2 list-disc list-inside text-gray-400">
                    <li>Calcular quanto tempo falta para atingir 1.000.000 Kz ou USD;</li>
                    <li>Simular investimentos de rápido retorno no mercado angolano;</li>
                    <li>Acompanhar a evolução mensal do capital;</li>
                    <li>Criar e guardar planos de investimento personalizados;</li>
                    <li>Receber projeções automáticas de crescimento;</li>
                    <li>Organizar metas financeiras pessoais de forma prática.</li>
                </ul>
                <p className="mt-4 font-semibold text-white">
                    O objetivo é simples: ajudar jovens e adultos a compreenderem o poder do investimento e a usarem o dinheiro de forma estratégica para transformarem sonhos em metas alcançáveis.
                </p>
            </div>
        </div>
    </div>
  );
};