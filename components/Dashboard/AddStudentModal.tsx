import React, { useState, useEffect } from 'react';
import { Student, Turma } from '../../types';
import { XMarkIcon, PaperAirplaneIcon, SparklesIcon } from '../icons';
import { GoogleGenAI } from "@google/genai";

const GEMINI_API_KEY = process.env.API_KEY;
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

interface AddStudentModalProps {
    onClose: () => void;
    onSave: (student: Omit<Student, 'id' | 'documents'> & { id?: number }) => void;
    studentToEdit: Student | null;
    turmas: Turma[];
}

const Input = ({ label, name, value, onChange, error, ...props }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-semibold text-blue-800 mb-1">{label}</label>
        <input 
            id={name} 
            name={name} 
            value={value} 
            onChange={onChange}
            className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 ${error ? 'border-red-500 ring-red-200' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-200'}`}
            {...props}
        />
        {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
    </div>
);

const AddStudentModal: React.FC<AddStudentModalProps> = ({ onClose, onSave, studentToEdit, turmas }) => {
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        plan: 'Mensal',
        status: 'Ativo',
        turmaId: '',
        guardianName: '',
        guardianEmail: '',
        guardianPhone: '',
        schoolName: '',
        schoolGrade: '',
        observations: ''
    });
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [isFormValid, setIsFormValid] = useState(false);
    const [isSuggesting, setIsSuggesting] = useState(false);
    const [isSuggestingTurma, setIsSuggestingTurma] = useState(false);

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
        if (!data.age || parseInt(data.age, 10) <= 0) newErrors.age = 'Idade inválida.';
        if (!data.guardianName.trim()) newErrors.guardianName = 'Nome do responsável é obrigatório.';
        if (!/^\S+@\S+\.\S+$/.test(data.guardianEmail)) newErrors.guardianEmail = 'E-mail inválido.';
        if (!/^\(\d{2}\) \d{5}-\d{4}$/.test(data.guardianPhone)) newErrors.guardianPhone = 'Telefone inválido. Use (XX) XXXXX-XXXX.';
        
        setErrors(newErrors);
        setIsFormValid(Object.keys(newErrors).length === 0);
    };


    useEffect(() => {
        if (studentToEdit) {
            const initialData = {
                name: studentToEdit.name,
                age: studentToEdit.age.toString(),
                plan: studentToEdit.plan,
                status: studentToEdit.status,
                turmaId: studentToEdit.turmaId?.toString() || '',
                guardianName: studentToEdit.guardian.name,
                guardianEmail: studentToEdit.guardian.email,
                guardianPhone: studentToEdit.guardian.phone,
                schoolName: studentToEdit.school.name,
                schoolGrade: studentToEdit.school.grade,
                observations: studentToEdit.observations,
            };
            setFormData(initialData);
            validateForm(initialData);
        } else {
            validateForm();
        }
    }, [studentToEdit]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        const finalValue = name === 'guardianPhone' ? maskPhone(value) : value;
        const updatedFormData = { ...formData, [name]: finalValue };
        setFormData(updatedFormData);
        validateForm(updatedFormData);
    };

    const handleSuggestObservation = async () => {
        if (!formData.name || !formData.age) {
            alert("Por favor, preencha o nome e a idade do aluno primeiro.");
            return;
        }
        setIsSuggesting(true);
        const prompt = `
            Crie uma observação inicial curta e positiva para um novo aluno de natação infantil.
            - Nome do Aluno: ${formData.name}
            - Idade: ${formData.age} anos

            O texto deve ser em português e focar no entusiasmo e potencial do aluno.
            Exemplo: "Aluno(a) demonstrou grande entusiasmo em sua primeira avaliação. Apresenta bom potencial para desenvolver as habilidades aquáticas."
            Não use mais que 250 caracteres.
        `;
        try {
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
            });
            const updatedFormData = { ...formData, observations: response.text.trim() };
            setFormData(updatedFormData);
            validateForm(updatedFormData);
        } catch (error) {
            console.error("Error suggesting observation:", error);
            alert("Não foi possível gerar uma sugestão. Tente novamente.");
        } finally {
            setIsSuggesting(false);
        }
    };

    const handleSuggestTurma = async () => {
        if (!formData.name || !formData.age) {
            alert("Por favor, preencha o nome e a idade do aluno primeiro.");
            return;
        }
        setIsSuggestingTurma(true);
        const turmasDisponiveis = turmas
            .map(t => `- ID: ${t.id}, Nome: ${t.name}, Faixa Etária: ${t.ageGroup}, Vagas: ${t.maxStudents - t.students.length}`)
            .join('\n');
            
        const prompt = `
            Você é um assistente inteligente para uma escola de natação.
            Sua tarefa é recomendar a turma mais apropriada para um novo aluno com base na sua idade e na disponibilidade de vagas.

            Dados do Aluno:
            - Nome: ${formData.name}
            - Idade: ${formData.age} anos

            Turmas Disponíveis:
            ${turmasDisponiveis}

            Analise a faixa etária de cada turma e a quantidade de vagas disponíveis. A idade do aluno deve se encaixar na faixa etária da turma. Priorize turmas com mais vagas disponíveis.
            Responda APENAS com o número do ID da turma recomendada. Por exemplo: 3
        `;

        try {
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
            });
            const suggestedId = response.text.trim();
            
            if (suggestedId && turmas.some(t => t.id.toString() === suggestedId)) {
                 const updatedFormData = { ...formData, turmaId: suggestedId };
                 setFormData(updatedFormData);
                 validateForm(updatedFormData);
            } else {
                alert("A IA não conseguiu encontrar uma turma adequada. Por favor, selecione manualmente.");
            }
        } catch (error) {
            console.error("Error suggesting class:", error);
            alert("Não foi possível gerar uma sugestão de turma. Tente novamente.");
        } finally {
            setIsSuggestingTurma(false);
        }
    };


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        validateForm(); // Re-validate on submit
        if (isFormValid) {
            const studentData = {
                id: studentToEdit?.id,
                name: formData.name,
                age: parseInt(formData.age, 10),
                plan: formData.plan,
                status: formData.status as 'Ativo' | 'Inativo',
                turmaId: formData.turmaId ? parseInt(formData.turmaId, 10) : null,
                guardian: { name: formData.guardianName, email: formData.guardianEmail, phone: formData.guardianPhone },
                school: { name: formData.schoolName, grade: formData.schoolGrade },
                observations: formData.observations,
            };
            onSave(studentData);
            onClose();
        }
    };
    
    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex justify-center items-center p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div className="p-6 border-b sticky top-0 bg-white z-10">
                    <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-bold text-blue-900">{studentToEdit ? 'Editar Aluno' : 'Cadastrar Novo Aluno'}</h2>
                        <button onClick={onClose} title="Fechar" className="p-2 rounded-full hover:bg-gray-200">
                            <XMarkIcon className="w-6 h-6 text-gray-600" />
                        </button>
                    </div>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    <fieldset className="space-y-4">
                        <legend className="text-lg font-semibold text-blue-800 border-b pb-2 mb-2">Dados do Aluno</legend>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input label="Nome Completo" type="text" name="name" placeholder="Nome Completo" value={formData.name} onChange={handleChange} required error={errors.name} />
                            <Input label="Idade" type="number" name="age" placeholder="Idade" value={formData.age} onChange={handleChange} required error={errors.age} />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="plan" className="block text-sm font-semibold text-blue-800 mb-1">Plano</label>
                                <select name="plan" id="plan" value={formData.plan} onChange={handleChange} className="w-full p-3 border rounded-lg bg-white border-gray-300">
                                    <option>Mensal</option>
                                    <option>Trimestral</option>
                                    <option>Aula Avulsa</option>
                                </select>
                            </div>
                            <div>
                                <label htmlFor="status" className="block text-sm font-semibold text-blue-800 mb-1">Status</label>
                                <select name="status" id="status" value={formData.status} onChange={handleChange} className="w-full p-3 border rounded-lg bg-white border-gray-300">
                                    <option>Ativo</option>
                                    <option>Inativo</option>
                                </select>
                            </div>
                        </div>
                         <div>
                             <div className="flex justify-between items-center mb-1">
                                <label htmlFor="turmaId" className="block text-sm font-semibold text-blue-800">Turma</label>
                                <button
                                    type="button"
                                    onClick={handleSuggestTurma}
                                    disabled={isSuggestingTurma || !formData.name || !formData.age}
                                    title="Sugerir turma com IA (preencha nome e idade primeiro)"
                                    className="flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-amber-600 disabled:text-gray-400 disabled:cursor-not-allowed"
                                >
                                    <SparklesIcon className="w-4 h-4" />
                                    {isSuggestingTurma ? 'Sugerindo...' : 'Sugerir com IA'}
                                </button>
                            </div>
                             <select name="turmaId" id="turmaId" value={formData.turmaId} onChange={handleChange} className="w-full p-3 border rounded-lg bg-white border-gray-300">
                                <option value="">-- Sem Turma --</option>
                                {turmas.map(turma => (
                                    <option key={turma.id} value={turma.id}>
                                        {turma.name} ({turma.day.substring(0,3)}) - Vagas: {turma.maxStudents - turma.students.length}
                                    </option>
                                ))}
                            </select>
                         </div>
                    </fieldset>

                     <fieldset className="space-y-4">
                        <legend className="text-lg font-semibold text-blue-800 border-b pb-2 mb-2">Dados do Responsável</legend>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                           <Input label="Nome do Responsável" type="text" name="guardianName" placeholder="Nome do Responsável" value={formData.guardianName} onChange={handleChange} required error={errors.guardianName} />
                           <Input label="E-mail do Responsável" type="email" name="guardianEmail" placeholder="E-mail do Responsável" value={formData.guardianEmail} onChange={handleChange} required error={errors.guardianEmail} />
                           <Input label="Telefone do Responsável" type="tel" name="guardianPhone" placeholder="(XX) XXXXX-XXXX" value={formData.guardianPhone} onChange={handleChange} required error={errors.guardianPhone} maxLength={15}/>
                        </div>
                    </fieldset>

                     <fieldset className="space-y-4">
                        <legend className="text-lg font-semibold text-blue-800 border-b pb-2 mb-2">Dados Escolares</legend>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input label="Nome da Escola" type="text" name="schoolName" placeholder="Nome da Escola" value={formData.schoolName} onChange={handleChange} error={errors.schoolName} />
                            <Input label="Série/Ano" type="text" name="schoolGrade" placeholder="Série/Ano" value={formData.schoolGrade} onChange={handleChange} error={errors.schoolGrade} />
                        </div>
                    </fieldset>

                    <fieldset>
                        <div className="flex justify-between items-center border-b pb-2 mb-2">
                           <legend className="text-lg font-semibold text-blue-800">Observações</legend>
                           <button 
                                type="button" 
                                onClick={handleSuggestObservation}
                                disabled={isSuggesting}
                                title="Sugerir observação com IA"
                                className="flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-amber-600 disabled:text-gray-400"
                            >
                                <SparklesIcon className="w-4 h-4" />
                                {isSuggesting ? 'Sugerindo...' : 'Sugerir com IA'}
                            </button>
                        </div>
                        <textarea name="observations" placeholder="Observações importantes, laudos, etc." value={formData.observations} onChange={handleChange} rows={4} className="w-full p-3 border rounded-lg border-gray-300"></textarea>
                    </fieldset>

                     <div className="flex justify-end gap-4 pt-4 border-t">
                        <button type="button" onClick={onClose} title="Cancelar" className="px-6 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300">Cancelar</button>
                        <button type="submit" title="Salvar Alterações" disabled={!isFormValid} className="px-6 py-2 bg-blue-900 text-white font-semibold rounded-lg hover:bg-blue-800 flex items-center gap-2 disabled:bg-gray-400 disabled:cursor-not-allowed">
                           <PaperAirplaneIcon className="w-5 h-5" />
                           Salvar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddStudentModal;