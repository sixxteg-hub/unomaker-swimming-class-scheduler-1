import React, { useState, useEffect } from 'react';
import { Teacher } from '../../types';
import { XMarkIcon, PaperAirplaneIcon } from '../icons';

interface TeacherModalProps {
    teacher: Teacher | null;
    onClose: () => void;
    onSave: (teacher: Omit<Teacher, 'id'> & { id?: number }) => void;
}

const TeacherModal: React.FC<TeacherModalProps> = ({ teacher, onClose, onSave }) => {
    const [formData, setFormData] = useState({
        name: '',
        role: 'Professora' as Teacher['role'],
        email: '',
        phone: ''
    });
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [isFormValid, setIsFormValid] = useState(false);

    const maskPhone = (value: string) => {
        return value
            .replace(/\D/g, '')
            .replace(/(\d{2})(\d)/, '($1) $2')
            .replace(/(\d{5})(\d{4})/, '$1-$2')
            .substring(0, 15);
    };

    const validateForm = (data = formData) => {
        const newErrors: { [key: string]: string } = {};
        if (!data.name.trim()) newErrors.name = 'Nome completo é obrigatório.';
        if (!/^\S+@\S+\.\S+$/.test(data.email)) newErrors.email = 'E-mail inválido.';
        if (!/^\(\d{2}\) \d{5}-\d{4}$/.test(data.phone)) newErrors.phone = 'Telefone inválido. Use (XX) XXXXX-XXXX.';
        
        setErrors(newErrors);
        setIsFormValid(Object.keys(newErrors).length === 0);
    };

    useEffect(() => {
        if (teacher) {
            // FIX: Pass an object with the correct shape to validateForm to avoid potential type conflicts.
            const initialData = {
                name: teacher.name,
                role: teacher.role,
                email: teacher.email,
                phone: teacher.phone
            };
            setFormData(initialData);
            validateForm(initialData);
        } else {
            validateForm();
        }
    }, [teacher]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        const finalValue = name === 'phone' ? maskPhone(value) : value;
        const updatedFormData = { ...formData, [name]: finalValue };
        setFormData(updatedFormData as typeof formData);
        validateForm(updatedFormData as typeof formData);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        validateForm();
        if (isFormValid) {
            const teacherData = {
                id: teacher?.id,
                ...formData
            };
            onSave(teacherData);
            onClose();
        }
    };
    
    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex justify-center items-center p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg">
                <div className="p-6 border-b">
                    <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-bold text-blue-900">{teacher ? 'Editar Cadastro' : 'Adicionar Cadastro'}</h2>
                        <button onClick={onClose} title="Fechar" className="p-2 rounded-full hover:bg-gray-200">
                            <XMarkIcon className="w-6 h-6 text-gray-600" />
                        </button>
                    </div>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="name" className="block text-sm font-semibold text-blue-800 mb-1">Nome Completo</label>
                            <input type="text" id="name" name="name" placeholder="Ex: Gessica" value={formData.name} onChange={handleChange} required className={`w-full p-3 border rounded-lg ${errors.name ? 'border-red-500' : 'border-gray-300'}`} />
                            {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
                        </div>
                        <div>
                           <label htmlFor="role" className="block text-sm font-semibold text-blue-800 mb-1">Função</label>
                            <select id="role" name="role" value={formData.role} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg bg-white">
                                <option>Professora</option>
                                <option>Auxiliar</option>
                            </select>
                        </div>
                    </div>
                     <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-blue-800 mb-1">E-mail</label>
                        <input type="email" id="email" name="email" placeholder="Ex: email@exemplo.com" value={formData.email} onChange={handleChange} required className={`w-full p-3 border rounded-lg ${errors.email ? 'border-red-500' : 'border-gray-300'}`} />
                         {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
                    </div>
                    <div>
                        <label htmlFor="phone" className="block text-sm font-semibold text-blue-800 mb-1">Telefone</label>
                        <input type="tel" id="phone" name="phone" placeholder="(XX) XXXXX-XXXX" value={formData.phone} onChange={handleChange} required maxLength={15} className={`w-full p-3 border rounded-lg ${errors.phone ? 'border-red-500' : 'border-gray-300'}`} />
                         {errors.phone && <p className="text-red-600 text-sm mt-1">{errors.phone}</p>}
                    </div>

                     <div className="flex justify-end gap-4 pt-4 border-t">
                        <button type="button" onClick={onClose} title="Cancelar" className="px-6 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300">Cancelar</button>
                        <button type="submit" title="Salvar Cadastro" disabled={!isFormValid} className="px-6 py-2 bg-blue-900 text-white font-semibold rounded-lg hover:bg-blue-800 flex items-center gap-2 disabled:bg-gray-400 disabled:cursor-not-allowed">
                           <PaperAirplaneIcon className="w-5 h-5" />
                           Salvar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TeacherModal;