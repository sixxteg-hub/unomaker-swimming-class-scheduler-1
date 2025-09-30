import React, { useState, useEffect } from 'react';
import { Turma, Teacher } from '../../types';
import { XMarkIcon, PaperAirplaneIcon } from '../icons';

interface ClassModalProps {
    turma: Turma | null;
    onClose: () => void;
    onSave: (turma: Omit<Turma, 'id' | 'students'> & { id?: number }) => void;
    teachers: Teacher[];
}

const ClassModal: React.FC<ClassModalProps> = ({ turma, onClose, onSave, teachers }) => {
    const [formData, setFormData] = useState({
        name: '',
        day: 'Segunda',
        startTime: '',
        endTime: '',
        ageGroup: '',
        maxStudents: '10',
        teacherId: ''
    });

    useEffect(() => {
        if (turma) {
            setFormData({
                name: turma.name,
                day: turma.day,
                startTime: turma.startTime,
                endTime: turma.endTime,
                ageGroup: turma.ageGroup,
                maxStudents: turma.maxStudents.toString(),
                teacherId: turma.teacherId?.toString() || ''
            });
        } else {
             setFormData({
                name: '',
                day: 'Segunda',
                startTime: '',
                endTime: '',
                ageGroup: '',
                maxStudents: '10',
                teacherId: ''
            });
        }
    }, [turma]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const turmaData = {
            id: turma?.id,
            name: formData.name,
            day: formData.day as Turma['day'],
            startTime: formData.startTime,
            endTime: formData.endTime,
            ageGroup: formData.ageGroup,
            maxStudents: parseInt(formData.maxStudents, 10) || 0,
            teacherId: formData.teacherId ? parseInt(formData.teacherId, 10) : null
        };
        onSave(turmaData);
        onClose();
    };
    
    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex justify-center items-center p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg">
                <div className="p-6 border-b">
                    <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-bold text-blue-900">{turma ? 'Editar Turma' : 'Adicionar Nova Turma'}</h2>
                        <button onClick={onClose} title="Fechar" className="p-2 rounded-full hover:bg-gray-200">
                            <XMarkIcon className="w-6 h-6 text-gray-600" />
                        </button>
                    </div>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="name" className="block text-sm font-semibold text-blue-800 mb-1">Nome da Turma</label>
                            <input type="text" id="name" name="name" placeholder="Ex: Turma Infantil B" value={formData.name} onChange={handleChange} required className="w-full p-3 border border-gray-300 rounded-lg" />
                        </div>
                         <div>
                            <label htmlFor="ageGroup" className="block text-sm font-semibold text-blue-800 mb-1">Faixa Etária</label>
                            <input type="text" id="ageGroup" name="ageGroup" placeholder="Ex: 3-5 anos" value={formData.ageGroup} onChange={handleChange} required className="w-full p-3 border border-gray-300 rounded-lg" />
                        </div>
                    </div>

                     <div>
                        <label htmlFor="teacherId" className="block text-sm font-semibold text-blue-800 mb-1">Professora</label>
                        <select id="teacherId" name="teacherId" value={formData.teacherId} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg bg-white">
                            <option value="">-- Não Atribuído --</option>
                            {teachers.map(teacher => (
                                <option key={teacher.id} value={teacher.id}>{teacher.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="day" className="block text-sm font-semibold text-blue-800 mb-1">Dia da Semana</label>
                            <select id="day" name="day" value={formData.day} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg bg-white">
                                <option>Segunda</option>
                                <option>Terça</option>
                                <option>Quarta</option>
                                <option>Quinta</option>
                                <option>Sexta</option>
                            </select>
                        </div>
                         <div>
                            <label htmlFor="maxStudents" className="block text-sm font-semibold text-blue-800 mb-1">Número de Vagas</label>
                            <input type="number" id="maxStudents" name="maxStudents" placeholder="Ex: 10" value={formData.maxStudents} onChange={handleChange} required className="w-full p-3 border border-gray-300 rounded-lg" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="startTime" className="block text-sm font-semibold text-blue-800 mb-1">Horário de Início</label>
                            <input type="time" id="startTime" name="startTime" value={formData.startTime} onChange={handleChange} required className="w-full p-3 border border-gray-300 rounded-lg" />
                        </div>
                        <div>
                           <label htmlFor="endTime" className="block text-sm font-semibold text-blue-800 mb-1">Horário de Término</label>
                           <input type="time" id="endTime" name="endTime" value={formData.endTime} onChange={handleChange} required className="w-full p-3 border border-gray-300 rounded-lg" />
                        </div>
                    </div>

                     <div className="flex justify-end gap-4 pt-4 border-t">
                        <button type="button" onClick={onClose} title="Cancelar" className="px-6 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300">Cancelar</button>
                        <button type="submit" title="Salvar Turma" className="px-6 py-2 bg-blue-900 text-white font-semibold rounded-lg hover:bg-blue-800 flex items-center gap-2">
                           <PaperAirplaneIcon className="w-5 h-5" />
                           Salvar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ClassModal;