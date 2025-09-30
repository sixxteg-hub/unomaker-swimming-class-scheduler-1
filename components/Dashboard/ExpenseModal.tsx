import React, { useState, useEffect } from 'react';
import { ExpenseEntry, ExpenseCategory } from '../../types';
import { XMarkIcon, PaperAirplaneIcon } from '../icons';

interface ExpenseModalProps {
    expenseEntry: ExpenseEntry | null;
    onClose: () => void;
    onSave: (entry: Omit<ExpenseEntry, 'id'> & { id?: number }) => void;
}

const ExpenseModal: React.FC<ExpenseModalProps> = ({ expenseEntry, onClose, onSave }) => {
    const [formData, setFormData] = useState({
        date: new Date().toISOString().split('T')[0],
        description: '',
        amount: '',
        category: 'Outros' as ExpenseCategory,
    });
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [isFormValid, setIsFormValid] = useState(false);

    const validateForm = (data = formData) => {
        const newErrors: { [key: string]: string } = {};
        if (!data.description.trim()) newErrors.description = 'Descrição é obrigatória.';
        if (!data.amount || parseFloat(data.amount) <= 0) newErrors.amount = 'Valor deve ser positivo.';
        if (!data.date) newErrors.date = 'Data é obrigatória.';

        setErrors(newErrors);
        setIsFormValid(Object.keys(newErrors).length === 0);
    };


    useEffect(() => {
        const initialData = expenseEntry ? {
            date: expenseEntry.date,
            description: expenseEntry.description,
            amount: expenseEntry.amount.toString(),
            category: expenseEntry.category,
        } : {
            date: new Date().toISOString().split('T')[0],
            description: '',
            amount: '',
            category: 'Outros' as ExpenseCategory,
        };
        setFormData(initialData);
        validateForm(initialData);
    }, [expenseEntry]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        const updatedFormData = { ...formData, [name]: value };
        setFormData(updatedFormData as typeof formData);
        validateForm(updatedFormData as typeof formData);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        validateForm();
        if (isFormValid) {
            const entryData = {
                id: expenseEntry?.id,
                date: formData.date,
                description: formData.description,
                amount: parseFloat(formData.amount) || 0,
                category: formData.category,
            };
            onSave(entryData);
            onClose();
        }
    };
    
    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex justify-center items-center p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg">
                <div className="p-6 border-b">
                    <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-bold text-blue-900">{expenseEntry ? 'Editar Despesa' : 'Adicionar Nova Despesa'}</h2>
                        <button onClick={onClose} title="Fechar" className="p-2 rounded-full hover:bg-gray-200">
                            <XMarkIcon className="w-6 h-6 text-gray-600" />
                        </button>
                    </div>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    <div>
                        <label htmlFor="description" className="block text-sm font-semibold text-blue-800 mb-1">Descrição</label>
                        <input type="text" id="description" name="description" placeholder="Ex: Salário, Compra de cloro" value={formData.description} onChange={handleChange} required className={`w-full p-3 border rounded-lg ${errors.description ? 'border-red-500' : 'border-gray-300'}`} />
                        {errors.description && <p className="text-red-600 text-sm mt-1">{errors.description}</p>}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                         <div>
                            <label htmlFor="amount" className="block text-sm font-semibold text-blue-800 mb-1">Valor (R$)</label>
                            <input type="number" id="amount" name="amount" placeholder="Ex: 150.00" value={formData.amount} onChange={handleChange} required step="0.01" className={`w-full p-3 border rounded-lg ${errors.amount ? 'border-red-500' : 'border-gray-300'}`} />
                             {errors.amount && <p className="text-red-600 text-sm mt-1">{errors.amount}</p>}
                        </div>
                        <div>
                            <label htmlFor="date" className="block text-sm font-semibold text-blue-800 mb-1">Data</label>
                            <input type="date" id="date" name="date" value={formData.date} onChange={handleChange} required className={`w-full p-3 border rounded-lg ${errors.date ? 'border-red-500' : 'border-gray-300'}`} />
                             {errors.date && <p className="text-red-600 text-sm mt-1">{errors.date}</p>}
                        </div>
                    </div>
                    <div>
                        <label htmlFor="category" className="block text-sm font-semibold text-blue-800 mb-1">Categoria</label>
                        <select id="category" name="category" value={formData.category} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg bg-white">
                            <option value="Folha de Pagamento">Folha de Pagamento</option>
                            <option value="Material da Piscina">Material da Piscina</option>
                            <option value="Manutenção">Manutenção</option>
                            <option value="Outros">Outros</option>
                        </select>
                    </div>

                     <div className="flex justify-end gap-4 pt-4 border-t">
                        <button type="button" onClick={onClose} title="Cancelar" className="px-6 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300">Cancelar</button>
                        {/* FIX: Correctly close button tag and add content */}
                        <button type="submit" title="Salvar" disabled={!isFormValid} className="px-6 py-2 bg-blue-900 text-white font-semibold rounded-lg hover:bg-blue-800 flex items-center gap-2 disabled:bg-gray-400 disabled:cursor-not-allowed">
                           <PaperAirplaneIcon className="w-5 h-5" />
                           Salvar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ExpenseModal;
