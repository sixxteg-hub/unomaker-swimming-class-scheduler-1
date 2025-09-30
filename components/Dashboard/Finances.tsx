import React, { useState, useMemo } from 'react';
import { IncomeEntry, ExpenseEntry } from '../../types';
import { PlusIcon, PencilIcon, TrashIcon, SparklesIcon } from '../icons';
import ExpenseModal from './ExpenseModal';
import IncomeModal from './IncomeModal';
import { DashboardHeader } from '../AdminDashboard';
import { GoogleGenAI } from "@google/genai";

const GEMINI_API_KEY = process.env.API_KEY;
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

interface FinancesProps {
    income: IncomeEntry[];
    setIncome: React.Dispatch<React.SetStateAction<IncomeEntry[]>>;
    expenses: ExpenseEntry[];
    setExpenses: React.Dispatch<React.SetStateAction<ExpenseEntry[]>>;
}

const IncomeStatusBadge: React.FC<{ status: string }> = ({ status }) => (
    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
        status === 'Pago' ? 'bg-green-100 text-green-800' : 
        status === 'Pendente' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'
    }`}>
        {status}
    </span>
);

const ExpenseCategoryBadge: React.FC<{ category: string }> = ({ category }) => {
    const colorClasses = {
        'Folha de Pagamento': 'bg-blue-100 text-blue-800',
        'Material da Piscina': 'bg-teal-100 text-teal-800',
        'Manutenção': 'bg-orange-100 text-orange-800',
        'Outros': 'bg-gray-100 text-gray-800',
    };
    return (
        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${colorClasses[category] || colorClasses['Outros']}`}>
            {category}
        </span>
    );
};

const Finances: React.FC<FinancesProps> = ({ income, setIncome, expenses, setExpenses }) => {
    const [isIncomeModalOpen, setIsIncomeModalOpen] = useState(false);
    const [editingIncome, setEditingIncome] = useState<IncomeEntry | null>(null);
    const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
    const [editingExpense, setEditingExpense] = useState<ExpenseEntry | null>(null);
    const [aiSummary, setAiSummary] = useState<string>('');
    const [isSummaryLoading, setIsSummaryLoading] = useState<boolean>(false);

    const { totalRevenue, totalExpenses, netProfit } = useMemo(() => {
        const totalRevenue = income
            .filter(i => i.status === 'Pago')
            .reduce((sum, current) => sum + current.amount, 0);
        
        const totalExpenses = expenses.reduce((sum, current) => sum + current.amount, 0);

        const netProfit = totalRevenue - totalExpenses;
        return { totalRevenue, totalExpenses, netProfit };
    }, [income, expenses]);

     const generateFinancialSummary = async () => {
        setIsSummaryLoading(true);
        setAiSummary('');
        const prompt = `
            Você é um consultor financeiro amigável para uma pequena escola de natação infantil.
            Analise os seguintes dados financeiros do mês e escreva um resumo conciso (2-3 frases) em português.
            - Receita Total: R$ ${totalRevenue.toFixed(2)}
            - Despesas Totais: R$ ${totalExpenses.toFixed(2)}
            - Lucro Líquido: R$ ${netProfit.toFixed(2)}

            Se o lucro for positivo, seja encorajador. Se for negativo, seja solidário e sugira focar em aumentar as matrículas ou revisar as despesas.
            Mantenha um tom positivo e motivacional.
        `;
        try {
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
            });
            setAiSummary(response.text.trim());
        } catch (error) {
            console.error("Error generating financial summary:", error);
            setAiSummary("Não foi possível gerar a análise. Tente novamente mais tarde.");
        } finally {
            setIsSummaryLoading(false);
        }
    };
    
    // --- Income Handlers ---
    const handleSaveIncome = (entry: Omit<IncomeEntry, 'id'> & { id?: number }) => {
        if (entry.id) {
            setIncome(prev => prev.map(i => i.id === entry.id ? { ...i, ...entry } as IncomeEntry : i));
        } else {
            setIncome(prev => [...prev, { ...entry, id: Date.now() }]);
        }
    };

    const handleDeleteIncome = (id: number) => {
        if (window.confirm('Tem certeza que deseja excluir esta receita?')) {
            setIncome(prev => prev.filter(i => i.id !== id));
        }
    };

    // --- Expense Handlers ---
    const handleSaveExpense = (entry: Omit<ExpenseEntry, 'id'> & { id?: number }) => {
        if (entry.id) {
            setExpenses(prev => prev.map(e => e.id === entry.id ? { ...e, ...entry } as ExpenseEntry : e));
        } else {
            setExpenses(prev => [...prev, { ...entry, id: Date.now() }]);
        }
    };

    const handleDeleteExpense = (id: number) => {
        if (window.confirm('Tem certeza que deseja excluir esta despesa?')) {
            setExpenses(prev => prev.filter(e => e.id !== id));
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('pt-BR', { timeZone: 'UTC' });
    }

    return (
        <div>
            <DashboardHeader 
                title="Controle Financeiro"
                description="Acompanhe as receitas, despesas e o lucro do seu negócio."
            />

             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200/80">
                    <h3 className="text-lg font-semibold text-blue-900">Receita Total (Mês)</h3>
                    <p className="text-3xl font-bold text-green-600 mt-2">R$ {totalRevenue.toFixed(2)}</p>
                </div>
                 <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200/80">
                    <h3 className="text-lg font-semibold text-blue-900">Despesas (Mês)</h3>
                    <p className="text-3xl font-bold text-red-600 mt-2">R$ {totalExpenses.toFixed(2)}</p>
                </div>
                 <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200/80">
                    <h3 className="text-lg font-semibold text-blue-900">Lucro Líquido (Mês)</h3>
                    <p className={`text-3xl font-bold mt-2 ${netProfit >= 0 ? 'text-blue-900' : 'text-red-600'}`}>
                        R$ {netProfit.toFixed(2)}
                    </p>
                </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200/80 mb-10">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <h3 className="text-xl font-bold text-blue-900">Análise Inteligente</h3>
                        <p className="text-gray-600 mt-1">Receba um resumo do desempenho financeiro com a ajuda da IA.</p>
                    </div>
                    <button 
                        onClick={generateFinancialSummary}
                        disabled={isSummaryLoading}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-900 text-white font-semibold rounded-lg shadow-md hover:bg-blue-800 transition-colors disabled:bg-gray-400 disabled:cursor-wait"
                    >
                        <SparklesIcon className="w-5 h-5" />
                        <span>{isSummaryLoading ? 'Analisando...' : 'Analisar Resultados'}</span>
                    </button>
                </div>
                { (isSummaryLoading || aiSummary) && (
                    <div className="mt-4 p-4 bg-blue-50/70 rounded-lg border border-blue-200 text-blue-900">
                         {isSummaryLoading ? 'Aguarde, a IA está processando os dados...' : aiSummary}
                    </div>
                )}
            </div>


            {/* Expenses Section */}
            <div className="mb-10">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-2xl font-bold text-blue-900">Despesas</h3>
                    <button onClick={() => { setEditingExpense(null); setIsExpenseModalOpen(true); }} className="flex items-center gap-2 px-4 py-2 bg-blue-900 text-white font-semibold rounded-lg shadow-md hover:bg-blue-800 transition-colors">
                        <PlusIcon className="w-5 h-5" />
                        <span className="hidden sm:inline">Adicionar Despesa</span>
                    </button>
                </div>
                <div className="bg-white shadow-md rounded-2xl overflow-hidden border border-gray-200/80">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-4 font-bold text-blue-900 uppercase text-sm tracking-wider">Data</th>
                                    <th className="px-6 py-4 font-bold text-blue-900 uppercase text-sm tracking-wider">Descrição</th>
                                    <th className="px-6 py-4 font-bold text-blue-900 uppercase text-sm tracking-wider">Categoria</th>
                                    <th className="px-6 py-4 font-bold text-blue-900 uppercase text-sm tracking-wider">Valor</th>
                                    <th className="px-6 py-4 font-bold text-blue-900 uppercase text-sm tracking-wider text-center">Ações</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {expenses.map((exp) => (
                                    <tr key={exp.id} className="hover:bg-amber-50/50 transition-colors even:bg-gray-50/50">
                                        <td className="px-6 py-5 whitespace-nowrap text-gray-600">{formatDate(exp.date)}</td>
                                        <td className="px-6 py-5 whitespace-nowrap font-medium text-gray-800">{exp.description}</td>
                                        <td className="px-6 py-5 whitespace-nowrap"><ExpenseCategoryBadge category={exp.category} /></td>
                                        <td className="px-6 py-5 whitespace-nowrap font-semibold text-red-600">- R$ {exp.amount.toFixed(2)}</td>
                                        <td className="px-6 py-5 whitespace-nowrap">
                                            <div className="flex justify-center items-center gap-4">
                                                <button onClick={() => { setEditingExpense(exp); setIsExpenseModalOpen(true); }} className="text-yellow-600 hover:text-yellow-800" title="Editar"><PencilIcon className="w-5 h-5" /></button>
                                                <button onClick={() => handleDeleteExpense(exp.id)} className="text-red-600 hover:text-red-800" title="Excluir"><TrashIcon className="w-5 h-5" /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>


            {/* Income Section */}
            <div>
                 <div className="flex justify-between items-center mb-4">
                    <h3 className="text-2xl font-bold text-blue-900">Receitas</h3>
                    <button onClick={() => { setEditingIncome(null); setIsIncomeModalOpen(true); }} className="flex items-center gap-2 px-4 py-2 bg-blue-900 text-white font-semibold rounded-lg shadow-md hover:bg-blue-800 transition-colors">
                        <PlusIcon className="w-5 h-5" />
                        <span className="hidden sm:inline">Adicionar Receita</span>
                    </button>
                </div>
                 <div className="bg-white shadow-md rounded-2xl overflow-hidden border border-gray-200/80">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-4 font-bold text-blue-900 uppercase text-sm tracking-wider">Data</th>
                                    <th className="px-6 py-4 font-bold text-blue-900 uppercase text-sm tracking-wider">Descrição</th>
                                    <th className="px-6 py-4 font-bold text-blue-900 uppercase text-sm tracking-wider">Valor</th>
                                    <th className="px-6 py-4 font-bold text-blue-900 uppercase text-sm tracking-wider">Status</th>
                                    <th className="px-6 py-4 font-bold text-blue-900 uppercase text-sm tracking-wider text-center">Ações</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {income.map((inc) => (
                                    <tr key={inc.id} className="hover:bg-amber-50/50 transition-colors even:bg-gray-50/50">
                                        <td className="px-6 py-5 whitespace-nowrap text-gray-600">{formatDate(inc.date)}</td>
                                        <td className="px-6 py-5 whitespace-nowrap font-medium text-gray-800">{inc.description}</td>
                                        <td className="px-6 py-5 whitespace-nowrap font-semibold text-green-600">+ R$ {inc.amount.toFixed(2)}</td>
                                        <td className="px-6 py-5 whitespace-nowrap"><IncomeStatusBadge status={inc.status} /></td>
                                        <td className="px-6 py-5 whitespace-nowrap">
                                            <div className="flex justify-center items-center gap-4">
                                                <button onClick={() => { setEditingIncome(inc); setIsIncomeModalOpen(true); }} className="text-yellow-600 hover:text-yellow-800" title="Editar"><PencilIcon className="w-5 h-5" /></button>
                                                <button onClick={() => handleDeleteIncome(inc.id)} className="text-red-600 hover:text-red-800" title="Excluir"><TrashIcon className="w-5 h-5" /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {isIncomeModalOpen && (
                <IncomeModal
                    incomeEntry={editingIncome}
                    onClose={() => setIsIncomeModalOpen(false)}
                    onSave={handleSaveIncome}
                />
            )}

            {isExpenseModalOpen && (
                <ExpenseModal
                    expenseEntry={editingExpense}
                    onClose={() => setIsExpenseModalOpen(false)}
                    onSave={handleSaveExpense}
                />
            )}
        </div>
    );
};

export default Finances;