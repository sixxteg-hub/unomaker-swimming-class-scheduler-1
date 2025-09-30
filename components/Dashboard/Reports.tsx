import React from 'react';
import { ChartBarIcon } from '../icons';
import { DashboardHeader } from '../AdminDashboard';

const Reports: React.FC = () => {
  return (
    <div>
      <DashboardHeader 
        title="Relatórios e Análises"
        description="Em breve: insights e dados para sua gestão."
      />
      <div className="flex flex-col items-center justify-center bg-white text-blue-800 p-10 rounded-2xl text-center shadow-md min-h-[40vh] border border-gray-200/80">
        <ChartBarIcon className="w-20 h-20 mb-6 text-blue-300" />
        <h3 className="text-2xl font-semibold text-blue-900">Em Breve</h3>
        <p className="mt-2 text-lg max-w-md">
          Esta área será dedicada à geração de relatórios personalizados para ajudar na tomada de decisões estratégicas.
        </p>
      </div>
    </div>
  );
};

export default Reports;
