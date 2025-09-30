import React, { useState } from 'react';
import { PlusIcon, PencilIcon, TrashIcon, UsersIcon } from '../icons';
import { Turma, Teacher } from '../../types';
import ClassModal from './ClassModal';
import { DashboardHeader } from '../AdminDashboard';

interface ClassesProps {
  turmas: Turma[];
  setTurmas: React.Dispatch<React.SetStateAction<Turma[]>>;
  teachers: Teacher[];
}

const Classes: React.FC<ClassesProps> = ({ turmas, setTurmas, teachers }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTurma, setEditingTurma] = useState<Turma | null>(null);

  const handleOpenModal = (turma: Turma | null = null) => {
    setEditingTurma(turma);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setEditingTurma(null);
    setIsModalOpen(false);
  };

  const handleSaveTurma = (turmaData: Omit<Turma, 'id' | 'students'> & { id?: number }) => {
    if (turmaData.id) {
      // Edit
      setTurmas(prevTurmas => prevTurmas.map(t => t.id === turmaData.id ? { ...t, ...turmaData } as Turma : t));
    } else {
      // Add
      setTurmas(prevTurmas => [...prevTurmas, { ...turmaData, id: Date.now(), students: [] }]); // New classes start with 0 students
    }
  };

  const handleDeleteTurma = (turmaId: number) => {
    if (window.confirm('Tem certeza que deseja excluir este item? Esta ação não pode ser desfeita.')) {
        setTurmas(prevTurmas => prevTurmas.filter(t => t.id !== turmaId));
    }
  };

  return (
    <div>
      <DashboardHeader 
        title="Gerenciamento de Turmas"
        description="Crie e organize as turmas da natação."
      >
        <button onClick={() => handleOpenModal()} title="Adicionar Nova Turma" className="flex items-center gap-2 px-4 py-2 bg-blue-900 text-white font-semibold rounded-lg shadow-md hover:bg-blue-800 transition-colors">
          <PlusIcon className="w-5 h-5" />
          <span className="hidden sm:inline">Adicionar Turma</span>
        </button>
      </DashboardHeader>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {turmas.map((turma) => (
          <div key={turma.id} className="bg-white shadow-md rounded-2xl p-6 flex flex-col justify-between hover:shadow-xl transition-shadow border border-gray-200/80">
            <div>
              <h3 className="text-xl font-bold text-blue-900">{turma.name}</h3>
              <p className="text-gray-600 font-semibold mt-2">{turma.day} ({turma.startTime} - {turma.endTime})</p>
              <p className="text-sm font-medium text-amber-600 bg-amber-100 px-2 py-1 rounded-full inline-block mt-2">
                Idade: {turma.ageGroup}
              </p>
              <div className="flex items-center gap-2 mt-4 text-sm text-blue-800">
                <UsersIcon className="w-5 h-5" />
                <span>{turma.students.length} / {turma.maxStudents} aluno(s)</span>
              </div>
            </div>
            <div className="flex justify-end items-center gap-4 mt-6 border-t pt-4">
              <button onClick={() => handleOpenModal(turma)} className="text-yellow-600 hover:text-yellow-800" title="Editar" aria-label="Editar"><PencilIcon className="w-5 h-5" /></button>
              <button onClick={() => handleDeleteTurma(turma.id)} className="text-red-600 hover:text-red-800" title="Excluir" aria-label="Excluir"><TrashIcon className="w-5 h-5" /></button>
            </div>
          </div>
        ))}
      </div>
      
      {isModalOpen && (
        <ClassModal
          turma={editingTurma}
          onClose={handleCloseModal}
          onSave={handleSaveTurma}
          teachers={teachers}
        />
      )}
    </div>
  );
};

export default Classes;