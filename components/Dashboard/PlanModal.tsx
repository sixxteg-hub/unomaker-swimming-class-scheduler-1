import React, { useState, useEffect } from 'react';
import { Plan } from '../../types';
import { XMarkIcon, PaperAirplaneIcon } from '../icons';

interface PlanModalProps {
    plan: Plan | null;
    onClose: () => void;
    onSave: (plan: Omit<Plan, 'id'> & { id?: number }) => void;
}

const PlanModal: React.FC<PlanModalProps> = ({ plan, onClose, onSave }) => {
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        duration: 'Mensal' as Plan['duration'],
        description: ''
    });
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [isFormValid, setIsFormValid] = useState(false);

    const validateForm = (data = formData) => {
        const newErrors: { [key: string]: string } = {};
        if (!data.name.trim()) newErrors.name = 'Nome do plano é obrigatório.';
        if (!data.price || parseFloat(data.price) <= 0) newErrors.price = 'Preço deve ser um valor positivo.';
        
        setErrors(newErrors);
        setIsFormValid(Object.keys(newErrors).length === 0);
    };

    useEffect(() => {
        const initialData = plan ? {
            name: plan.name,
            price: plan.price.toString(),
            duration: plan.duration,
            description: plan.description
        } : {
            name: '',
            price: '',
            duration: 'Mensal' as Plan['duration'],
            description: ''
        };
        setFormData(initialData);
        validateForm(initialData);
    }, [plan]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        const updatedFormData = { ...formData, [name]: value };
        setFormData(updatedFormData as typeof formData);
        validateForm(updatedFormData as typeof formData);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        validateForm();
        if (isFormValid) {
            const planData = {
                id: plan?.id,
                name: formData.name,
                price: parseFloat(formData.price),
                duration: formData.duration,
                description: formData.description
            };
            onSave(planData);
            onClose();
        }
    };
    
    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex justify-center items-center p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg">
                <div className="p-6 border-b">
                    <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-bold text-blue-900">{plan ? 'Editar Plano' : 'Adicionar Novo Plano'}</h2>
                        <button onClick={onClose} title="Fechar" className="p-2 rounded-full hover:bg-gray-200">
                            <XMarkIcon className="w-6 h-6 text-gray-600" />
                        </button>
                    </div>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="name" className="block text-sm font-semibold text-blue-800 mb-1">Nome do Plano</label>
                            <input type="text" id="name" name="name" placeholder="Ex: Plano Mensal" value={formData.name} onChange={handleChange} required className={`w-full p-3 border rounded-lg ${errors.name ? 'border-red-500' : 'border-gray-300'}`} />
                            {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
                        </div>
                        <div>
                            <label htmlFor="price" className="block text-sm font-semibold text-blue-800 mb-1">Preço (R$)</label>
                            <input type="number" id="price" name="price" placeholder="Ex: 200.00" value={formData.price} onChange={handleChange} required step="0.01" className={`w-full p-3 border rounded-lg ${errors.price ? 'border-red-500' : 'border-gray-300'}`} />
                            {errors.price && <p className="text-red-600 text-sm mt-1">{errors.price}</p>}
                        </div>
                    </div>
                    <div>
                        <label htmlFor="duration" className="block text-sm font-semibold text-blue-800 mb-1">Duração</label>
                        <select id="duration" name="duration" value={formData.duration} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg bg-white">
                            <option>Mensal</option>
                            <option>Trimestral</option>
                            <option>Avulsa</option>
                            <option>Outro</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="description" className="block text-sm font-semibold text-blue-800 mb-1">Descrição</label>
                        <textarea id="description" name="description" placeholder="Uma breve descrição do plano..." value={formData.description} onChange={handleChange} rows={3} className="w-full p-3 border border-gray-300 rounded-lg"></textarea>
                    </div>

                     <div className="flex justify-end gap-4 pt-4 border-t">
                        <button type="button" onClick={onClose} title="Cancelar" className="px-6 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300">Cancelar</button>
                        <button type="submit" title="Salvar Plano" disabled={!isFormValid} className="px-6 py-2 bg-blue-900 text-white font-semibold rounded-lg hover:bg-blue-800 flex items-center gap-2 disabled:bg-gray-400 disabled:cursor-not-allowed">
                           <PaperAirplaneIcon className="w-5 h-5" />
                           Salvar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PlanModal;
