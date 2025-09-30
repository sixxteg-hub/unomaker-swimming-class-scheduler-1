import React from 'react';
import { UsersIcon, CalendarIcon, CurrencyDollarIcon, PaperAirplaneIcon } from '../icons';
import { DashboardHeader } from '../AdminDashboard';

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode; color: string }> = ({ title, value, icon, color }) => (
  <div className="bg-white p-6 rounded-2xl shadow-md flex items-center border border-gray-200/80 hover:shadow-lg hover:border-blue-300 transition-all duration-300">
    <div className={`p-4 rounded-full ${color}`}>
      {icon}
    </div>
    <div className="ml-4">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-bold text-blue-900">{value}</p>
    </div>
  </div>
);

const recentActivity = [
    { text: 'Novo aluno "Carlos Pereira" foi registrado.', time: '15 min atrás' },
    { text: 'Pagamento de R$ 200,00 recebido de "Ana Lima".', time: '1 hora atrás' },
    { text: 'Aula de Natação Avançada agendada para amanhã.', time: '3 horas atrás' },
];

const upcomingClasses = [
    { name: 'Natação Infantil', time: '14:00 - 15:00', student: 'Sofia Martins' },
    { name: 'Atendimento Individual', time: '15:30 - 16:00', student: 'Lucas Costa' },
    { name: 'Turma Adulto', time: '18:00 - 19:00', student: 'Grupo A' },
];

const Overview: React.FC = () => {
  return (
    <div>
      <DashboardHeader 
        title="Visão Geral" 
        description="Um resumo das atividades recentes e métricas importantes." 
      />
      
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard title="Total de Alunos" value="128" icon={<UsersIcon className="w-8 h-8 text-blue-800" />} color="bg-blue-100" />
        <StatCard title="Aulas Hoje" value="14" icon={<CalendarIcon className="w-8 h-8 text-green-800" />} color="bg-green-100" />
        <StatCard title="Pagamentos Pendentes" value="R$ 1.250" icon={<CurrencyDollarIcon className="w-8 h-8 text-amber-800" />} color="bg-amber-100" />
        <StatCard title="Receita do Mês" value="R$ 18.400" icon={<PaperAirplaneIcon className="w-8 h-8 text-indigo-800" />} color="bg-indigo-100" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upcoming Classes */}
        <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200/80">
            <h3 className="text-xl font-bold text-blue-900 mb-4">Próximas Aulas e Atendimentos</h3>
            <ul className="space-y-4">
                {upcomingClasses.map((item, index) => (
                    <li key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                            <p className="font-semibold text-blue-800">{item.name}</p>
                            <p className="text-sm text-gray-600">{item.student}</p>
                        </div>
                        <span className="font-medium text-gray-700">{item.time}</span>
                    </li>
                ))}
            </ul>
        </div>

        {/* Recent Activity */}
        <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200/80">
            <h3 className="text-xl font-bold text-blue-900 mb-4">Atividade Recente</h3>
             <ul className="space-y-4">
                {recentActivity.map((item, index) => (
                    <li key={index} className="flex items-start">
                        <div className="w-3 h-3 bg-blue-500 rounded-full mt-1.5 mr-4 flex-shrink-0"></div>
                        <div>
                            <p className="text-blue-800">{item.text}</p>
                            <p className="text-sm text-gray-500">{item.time}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
      </div>
    </div>
  );
};

export default Overview;
