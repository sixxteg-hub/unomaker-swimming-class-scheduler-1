import React, { useState } from 'react';
import { PlusIcon, PencilIcon, TrashIcon } from '../icons';
import { Plan } from '../../types';
import PlanModal from './PlanModal';
import { DashboardHeader } from '../AdminDashboard';

interface PlansProps {
  plans: Plan[];
  setPlans: React.Dispatch<React.SetStateAction<Plan[]>>;
}

const Plans: React.FC<PlansProps> = ({ plans, setPlans }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState<Plan | null>(null);

  const handleOpenModal = (plan: Plan | null = null) => {
    setEditingPlan(plan);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setEditingPlan(null);
    setIsModalOpen(false);
  };

  const handleSavePlan = (planData: Omit<Plan, 'id'> & { id?: number }) => {
    if (planData.id) {
      // Edit
      setPlans(prevPlans => prevPlans.map(p => p.id === planData.id ? { ...p, ...planData } as Plan : p));
    } else {
      // Add
      setPlans(prevPlans => [...prevPlans, { ...planData, id: Date.now() }]);
    }
  };

  const handleDeletePlan = (planId: number) => {
    if (window.confirm('Tem certeza que deseja excluir este item? Esta ação não pode ser desfeita.')) {
        setPlans(prevPlans => prevPlans.filter(p => p.id !== planId));
    }
  };

  return (
    <div>
      <DashboardHeader 
        title="Gerenciamento de Planos"
        description="Defina os planos de matrícula, valores e descrições."
      >
        <button onClick={() => handleOpenModal()} title="Adicionar Novo Plano" className="flex items-center gap-2 px-4 py-2 bg-blue-900 text-white font-semibold rounded-lg shadow-md hover:bg-blue-800 transition-colors">
          <PlusIcon className="w-5 h-5" />
          <span className="hidden sm:inline">Adicionar Plano</span>
        </button>
      </DashboardHeader>

      <div className="bg-white shadow-md rounded-2xl overflow-hidden border border-gray-200/80">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 font-bold text-blue-900 uppercase text-sm tracking-wider">Nome do Plano</th>
                <th className="px-6 py-4 font-bold text-blue-900 uppercase text-sm tracking-wider">Preço</th>
                <th className="px-6 py-4 font-bold text-blue-900 uppercase text-sm tracking-wider">Duração</th>
                <th className="px-6 py-4 font-bold text-blue-900 uppercase text-sm tracking-wider">Descrição</th>
                <th className="px-6 py-4 font-bold text-blue-900 uppercase text-sm tracking-wider text-center">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {plans.map((plan) => (
                <tr key={plan.id} className="hover:bg-amber-50/50 transition-colors even:bg-gray-50/50">
                  <td className="px-6 py-5 whitespace-nowrap font-medium text-gray-800">{plan.name}</td>
                  <td className="px-6 py-5 whitespace-nowrap text-gray-600">R$ {plan.price.toFixed(2)}</td>
                  <td className="px-6 py-5 whitespace-nowrap text-gray-600">{plan.duration}</td>
                  <td className="px-6 py-5 text-gray-600 max-w-xs truncate">{plan.description}</td>
                  <td className="px-6 py-5 whitespace-nowrap">
                    <div className="flex justify-center items-center gap-4">
                      <button onClick={() => handleOpenModal(plan)} className="text-yellow-600 hover:text-yellow-800" title="Editar" aria-label="Editar"><PencilIcon className="w-5 h-5" /></button>
                      <button onClick={() => handleDeletePlan(plan.id)} className="text-red-600 hover:text-red-800" title="Excluir" aria-label="Excluir"><TrashIcon className="w-5 h-5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {isModalOpen && (
        <PlanModal
          plan={editingPlan}
          onClose={handleCloseModal}
          onSave={handleSavePlan}
        />
      )}
    </div>
  );
};

export default Plans;
