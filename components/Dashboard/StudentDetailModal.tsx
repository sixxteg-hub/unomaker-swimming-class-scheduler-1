import React, { useState } from 'react';
import { Student, Turma } from '../../types';
import { XMarkIcon, UserIcon, MailIcon, PhoneIcon, PaperClipIcon, ClockIcon, SparklesIcon } from '../icons';
import { GoogleGenAI } from "@google/genai";

const GEMINI_API_KEY = process.env.API_KEY;
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

interface StudentDetailModalProps {
    student: Student;
    turmas: Turma[];
    onClose: () => void;
}

const DetailItem: React.FC<{ label: string; value: string | undefined; icon?: React.ReactNode }> = ({ label, value, icon }) => (
    <div>
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{label}</label>
        <div className="flex items-center gap-2 mt-1">
            {icon && <span className="text-gray-400">{icon}</span>}
            <p className="text-base text-blue-900">{value || 'Não informado'}</p>
        </div>
    </div>
);

const StudentDetailModal: React.FC<StudentDetailModalProps> = ({ student, turmas, onClose }) => {
    const assignedTurma = turmas.find(t => t.id === student.turmaId);
    const [aiSummary, setAiSummary] = useState<string>('');
    const [isSummaryLoading, setIsSummaryLoading] = useState(false);

    const generateSummary = async () => {
        setIsSummaryLoading(true);
        setAiSummary('');
        const prompt = `
            Você é um professor de natação atencioso e está escrevendo um breve resumo de desempenho para os pais de um aluno.
            Use as observações a seguir para criar um parágrafo amigável e informativo em português.

            Dados do Aluno:
            - Nome: ${student.name}
            - Idade: ${student.age} anos

            Observações do Professor:
            "${student.observations || 'Nenhuma observação detalhada fornecida.'}"

            O resumo deve destacar os pontos positivos e as áreas para desenvolvimento de forma construtiva. Mantenha um tom encorajador.
            Não inclua um título, apenas o parágrafo do resumo.
        `;

        try {
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
            });
            setAiSummary(response.text.trim());
        } catch (error) {
            console.error("Error generating summary:", error);
            setAiSummary("Ocorreu um erro ao gerar o resumo. Tente novamente mais tarde.");
        } finally {
            setIsSummaryLoading(false);
        }
    };
    
    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex justify-center items-center p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
                <div className="p-6 border-b sticky top-0 bg-white z-10">
                    <div className="flex justify-between items-center">
                        <div>
                            <h2 className="text-2xl font-bold text-blue-900">{student.name}</h2>
                            <p className="text-sm text-gray-500">ID do Aluno: {student.id}</p>
                        </div>
                        <button onClick={onClose} title="Fechar" className="p-2 rounded-full hover:bg-gray-200">
                            <XMarkIcon className="w-6 h-6 text-gray-600" />
                        </button>
                    </div>
                </div>
                <div className="p-6 space-y-8">
                    {/* Personal & Plan */}
                    <section>
                         <h3 className="text-lg font-bold text-blue-800 border-b pb-2 mb-4">Informações Gerais</h3>
                         <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                            <DetailItem label="Idade" value={`${student.age} anos`} />
                            <DetailItem label="Plano" value={student.plan} />
                            <DetailItem label="Status" value={student.status} />
                            <DetailItem 
                                label="Turma" 
                                value={assignedTurma?.name} 
                            />
                            <DetailItem 
                                label="Horário" 
                                value={assignedTurma ? `${assignedTurma.day}, ${assignedTurma.startTime} - ${assignedTurma.endTime}` : 'N/A'}
                                icon={<ClockIcon className="w-5 h-5"/>} 
                            />
                         </div>
                    </section>

                    {/* Guardian */}
                    <section>
                         <h3 className="text-lg font-bold text-blue-800 border-b pb-2 mb-4">Responsável</h3>
                         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <DetailItem label="Nome" value={student.guardian.name} icon={<UserIcon className="w-5 h-5"/>} />
                            <DetailItem label="E-mail" value={student.guardian.email} icon={<MailIcon className="w-5 h-5"/>} />
                            <DetailItem label="Telefone" value={student.guardian.phone} icon={<PhoneIcon className="w-5 h-5"/>} />
                         </div>
                    </section>

                     {/* School */}
                    <section>
                         <h3 className="text-lg font-bold text-blue-800 border-b pb-2 mb-4">Dados Escolares</h3>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <DetailItem label="Escola" value={student.school.name} />
                            <DetailItem label="Série/Ano" value={student.school.grade} />
                         </div>
                    </section>

                    {/* Observations */}
                    <section>
                        <div className="flex justify-between items-center border-b pb-2 mb-4">
                            <h3 className="text-lg font-bold text-blue-800">Observações</h3>
                            <button
                                onClick={generateSummary}
                                disabled={isSummaryLoading || !student.observations}
                                title="Gerar resumo de desempenho com IA"
                                className="flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-800 font-semibold rounded-lg hover:bg-blue-200 text-sm disabled:bg-gray-200 disabled:text-gray-500 disabled:cursor-not-allowed"
                            >
                                <SparklesIcon className="w-4 h-4" />
                                {isSummaryLoading ? 'Gerando...' : 'Gerar Resumo com IA'}
                            </button>
                        </div>
                        <p className="text-gray-700 whitespace-pre-wrap bg-gray-50 p-4 rounded-lg">{student.observations || 'Nenhuma observação registrada.'}</p>
                        
                        {(isSummaryLoading || aiSummary) && (
                            <div className="mt-4">
                                <h4 className="text-base font-bold text-blue-800 mb-2">Resumo do Desempenho (IA)</h4>
                                <div className="text-gray-800 whitespace-pre-wrap bg-blue-50/70 p-4 rounded-lg border border-blue-200">
                                    {isSummaryLoading ? 'Analisando observações...' : aiSummary}
                                </div>
                            </div>
                        )}
                    </section>

                    {/* Documents */}
                     <section>
                        <h3 className="text-lg font-bold text-blue-800 border-b pb-2 mb-4">Documentos Anexados</h3>
                        {student.documents.length > 0 ? (
                            <ul className="space-y-3">
                                {student.documents.map(doc => (
                                    <li key={doc.id}>
                                        <a href={doc.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                                            <PaperClipIcon className="w-5 h-5 text-blue-600"/>
                                            <span className="font-semibold text-blue-800">{doc.name}</span>
                                            <span className="text-sm text-gray-500 ml-auto">({doc.uploadDate})</span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-gray-500 italic">Nenhum documento anexado.</p>
                        )}
                        <button title="Anexar Novo Documento" className="mt-4 px-4 py-2 text-sm bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300">
                            Anexar Novo Documento
                        </button>
                    </section>

                </div>
                 <div className="p-4 bg-gray-50 border-t text-right sticky bottom-0">
                    <button onClick={onClose} title="Fechar" className="px-6 py-2 bg-blue-900 text-white font-semibold rounded-lg hover:bg-blue-800">Fechar</button>
                </div>
            </div>
        </div>
    );
};

export default StudentDetailModal;