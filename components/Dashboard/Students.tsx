import React, { useState } from 'react';
import { MagnifyingGlassIcon, PlusIcon, PencilIcon, TrashIcon, EyeIcon } from '../icons';
import { Student, Turma } from '../../types';
import AddStudentModal from './AddStudentModal';
import StudentDetailModal from './StudentDetailModal';
import { DashboardHeader } from '../AdminDashboard';

interface StudentsProps {
  students: Student[];
  setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
  turmas: Turma[];
}

const StatusBadge: React.FC<{ status: string }> = ({ status }) => (
    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
        status === 'Ativo' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
    }`}>
        {status}
    </span>
);

const Students: React.FC<StudentsProps> = ({ students, setStudents, turmas }) => {
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleSaveStudent = (studentData: Omit<Student, 'id' | 'documents'> & { id?: number }) => {
    if (studentData.id) {
      // Edit existing student
      setStudents(prevStudents => prevStudents.map(s => (s.id === studentData.id ? { ...s, ...studentData } as Student : s)));
    } else {
      // Add new student
      const newStudent: Student = {
        ...studentData,
        id: Date.now(),
        documents: [],
      };
      setStudents(prev => [...prev, newStudent]);
    }
    setIsFormModalOpen(false);
    setEditingStudent(null);
  };

  const handleOpenAddModal = () => {
    setEditingStudent(null);
    setIsFormModalOpen(true);
  };

  const handleOpenEditModal = (student: Student) => {
    setEditingStudent(student);
    setIsFormModalOpen(true);
  };

  const handleDeleteStudent = (studentId: number) => {
    if (window.confirm('Tem certeza que deseja excluir este item? Esta ação não pode ser desfeita.')) {
        setStudents(prevStudents => prevStudents.filter(s => s.id !== studentId));
    }
  };

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <DashboardHeader 
        title="Gerenciamento de Alunos" 
        description="Adicione, edite e visualize os dados dos alunos."
      >
        <div className="relative w-full sm:w-auto">
            <input 
                type="text" 
                placeholder="Buscar aluno..." 
                className="w-full sm:w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        </div>
        <button onClick={handleOpenAddModal} title="Adicionar Novo Aluno" className="flex items-center gap-2 px-4 py-2 bg-blue-900 text-white font-semibold rounded-lg shadow-md hover:bg-blue-800 transition-colors">
            <PlusIcon className="w-5 h-5" />
            <span className="hidden sm:inline">Adicionar</span>
        </button>
      </DashboardHeader>

      <div className="bg-white shadow-md rounded-2xl overflow-hidden border border-gray-200/80">
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                        <th className="px-6 py-4 font-bold text-blue-900 uppercase text-sm tracking-wider">Nome</th>
                        <th className="px-6 py-4 font-bold text-blue-900 uppercase text-sm tracking-wider">Turma</th>
                        <th className="px-6 py-4 font-bold text-blue-900 uppercase text-sm tracking-wider">Horário</th>
                        <th className="px-6 py-4 font-bold text-blue-900 uppercase text-sm tracking-wider">Status</th>
                        <th className="px-6 py-4 font-bold text-blue-900 uppercase text-sm tracking-wider text-center">Ações</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    {filteredStudents.map((student) => {
                       const turma = turmas.find(t => t.id === student.turmaId);
                       return (
                        <tr key={student.id} className="hover:bg-amber-50/50 transition-colors even:bg-gray-50/50">
                            <td className="px-6 py-5 whitespace-nowrap font-medium text-gray-800">{student.name}</td>
                            <td className="px-6 py-5 whitespace-nowrap text-gray-600">{turma?.name || 'N/A'}</td>
                            <td className="px-6 py-5 whitespace-nowrap text-gray-600">{turma ? `${turma.day}, ${turma.startTime}` : 'N/A'}</td>
                            <td className="px-6 py-5 whitespace-nowrap"><StatusBadge status={student.status} /></td>
                            <td className="px-6 py-5 whitespace-nowrap">
                                <div className="flex justify-center items-center gap-4">
                                    <button onClick={() => setSelectedStudent(student)} className="text-blue-600 hover:text-blue-800" title="Visualizar" aria-label="Visualizar"><EyeIcon className="w-5 h-5" /></button>
                                    <button onClick={() => handleOpenEditModal(student)} className="text-yellow-600 hover:text-yellow-800" title="Editar" aria-label="Editar"><PencilIcon className="w-5 h-5" /></button>
                                    <button onClick={() => handleDeleteStudent(student.id)} className="text-red-600 hover:text-red-800" title="Excluir" aria-label="Excluir"><TrashIcon className="w-5 h-5" /></button>
                                </div>
                            </td>
                        </tr>
                       )
                    })}
                </tbody>
            </table>
        </div>
      </div>
      
      {isFormModalOpen && (
        <AddStudentModal 
          onClose={() => setIsFormModalOpen(false)}
          onSave={handleSaveStudent}
          studentToEdit={editingStudent}
          turmas={turmas}
        />
      )}

      {selectedStudent && (
        <StudentDetailModal
          student={selectedStudent}
          turmas={turmas}
          onClose={() => setSelectedStudent(null)}
        />
      )}
    </div>
  );
};

export default Students;
