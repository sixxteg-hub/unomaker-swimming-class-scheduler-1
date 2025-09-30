import React, { useState } from 'react';
import { MagnifyingGlassIcon, PlusIcon, PencilIcon, TrashIcon } from '../icons';
import { Teacher } from '../../types';
import TeacherModal from './TeacherModal';
import { DashboardHeader } from '../AdminDashboard';

interface TeachersProps {
  teachers: Teacher[];
  setTeachers: React.Dispatch<React.SetStateAction<Teacher[]>>;
}

const Teachers: React.FC<TeachersProps> = ({ teachers, setTeachers }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState<Teacher | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleOpenModal = (teacher: Teacher | null = null) => {
    setEditingTeacher(teacher);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setEditingTeacher(null);
    setIsModalOpen(false);
  };

  const handleSaveTeacher = (teacherData: Omit<Teacher, 'id'> & { id?: number }) => {
    if (teacherData.id) {
      // Edit
      setTeachers(prevTeachers => prevTeachers.map(t => t.id === teacherData.id ? { ...t, ...teacherData } as Teacher : t));
    } else {
      // Add
      setTeachers(prevTeachers => [...prevTeachers, { ...teacherData, id: Date.now() }]);
    }
  };

  const handleDeleteTeacher = (teacherId: number) => {
    if (window.confirm('Tem certeza que deseja excluir este item? Esta ação não pode ser desfeita.')) {
        setTeachers(prevTeachers => prevTeachers.filter(t => t.id !== teacherId));
    }
  };

  const filteredTeachers = teachers.filter(teacher =>
    teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    teacher.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <DashboardHeader
        title="Gerenciamento de Professoras"
        description="Cadastre a equipe de professoras e auxiliares."
      >
         <div className="flex items-center gap-4 w-full sm:w-auto">
            <div className="relative w-full sm:w-auto">
                <input 
                    type="text" 
                    placeholder="Buscar por nome ou e-mail..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full sm:w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400" 
                />
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>
            <button onClick={() => handleOpenModal()} title="Adicionar Cadastro" className="flex items-center gap-2 px-4 py-2 bg-blue-900 text-white font-semibold rounded-lg shadow-md hover:bg-blue-800 transition-colors">
                <PlusIcon className="w-5 h-5" />
                <span className="hidden sm:inline">Adicionar</span>
            </button>
        </div>
      </DashboardHeader>

      <div className="bg-white shadow-md rounded-2xl overflow-hidden border border-gray-200/80">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 font-bold text-blue-900 uppercase text-sm tracking-wider">Nome</th>
                <th className="px-6 py-4 font-bold text-blue-900 uppercase text-sm tracking-wider">Função</th>
                <th className="px-6 py-4 font-bold text-blue-900 uppercase text-sm tracking-wider">E-mail</th>
                <th className="px-6 py-4 font-bold text-blue-900 uppercase text-sm tracking-wider">Telefone</th>
                <th className="px-6 py-4 font-bold text-blue-900 uppercase text-sm tracking-wider text-center">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredTeachers.map((teacher) => (
                <tr key={teacher.id} className="hover:bg-amber-50/50 transition-colors even:bg-gray-50/50">
                  <td className="px-6 py-5 whitespace-nowrap font-medium text-gray-800">{teacher.name}</td>
                  <td className="px-6 py-5 whitespace-nowrap text-gray-600">{teacher.role}</td>
                  <td className="px-6 py-5 whitespace-nowrap text-gray-600">{teacher.email}</td>
                  <td className="px-6 py-5 whitespace-nowrap text-gray-600">{teacher.phone}</td>
                  <td className="px-6 py-5 whitespace-nowrap">
                    <div className="flex justify-center items-center gap-4">
                      <button onClick={() => handleOpenModal(teacher)} className="text-yellow-600 hover:text-yellow-800" title="Editar" aria-label="Editar"><PencilIcon className="w-5 h-5" /></button>
                      <button onClick={() => handleDeleteTeacher(teacher.id)} className="text-red-600 hover:text-red-800" title="Excluir" aria-label="Excluir"><TrashIcon className="w-5 h-5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {isModalOpen && (
        <TeacherModal
          teacher={editingTeacher}
          onClose={handleCloseModal}
          onSave={handleSaveTeacher}
        />
      )}
    </div>
  );
};

export default Teachers;