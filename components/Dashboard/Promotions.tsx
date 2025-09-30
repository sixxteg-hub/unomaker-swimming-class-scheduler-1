import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { SparklesIcon } from '../icons';
import { DashboardHeader } from '../AdminDashboard';

const GEMINI_API_KEY = process.env.API_KEY;
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

const Promotions: React.FC = () => {
    const [promoType, setPromoType] = useState('Desconto de 20% no plano trimestral');
    const [audience, setAudience] = useState('Novos alunos');
    const [tone, setTone] = useState('Animado e convidativo');
    const [channel, setChannel] = useState('Post para Instagram');
    const [generatedText, setGeneratedText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isSuggesting, setIsSuggesting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [copySuccess, setCopySuccess] = useState('');

    const handleSuggestPromotion = async () => {
        setIsSuggesting(true);
        setError(null);
        const prompt = `
            Sugira uma ideia criativa de promoção para uma escola de natação infantil chamada "UnoMaker".
            A sugestão deve ser curta, direta e adequada para um campo de formulário.
            Não inclua aspas na resposta.
            Exemplos:
            - Semana do Amigo: traga um amigo e ganhe 10% de desconto.
            - Mês das Crianças: matrícula com 50% de desconto.
            - Promoção de Verão: compre 2 meses e ganhe o terceiro.
        `;
         try {
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
            });
            setPromoType(response.text.trim());
        } catch (err) {
            console.error(err);
            setError('Erro ao sugerir promoção.');
        } finally {
            setIsSuggesting(false);
        }
    };

    const handleGenerate = async () => {
        setIsLoading(true);
        setError(null);
        setGeneratedText('');
        setCopySuccess('');

        const prompt = `
            Você é um especialista em marketing para uma escola de natação infantil chamada "UnoMaker".
            Crie um texto curto e persuasivo para uma campanha promocional.

            Detalhes da Campanha:
            - **Promoção:** ${promoType}
            - **Público-Alvo:** ${audience}
            - **Tom de Voz:** ${tone}
            - **Canal de Divulgação:** ${channel}

            O texto deve ser claro, direto e terminar com uma chamada para ação (call to action).
            Inclua emojis relevantes de forma natural.
        `;

        try {
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
            });
            setGeneratedText(response.text.trim());
        } catch (err) {
            console.error(err);
            setError('Ocorreu um erro ao gerar o texto. Tente novamente.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(generatedText).then(() => {
            setCopySuccess('Texto copiado para a área de transferência!');
            setTimeout(() => setCopySuccess(''), 2000);
        }, () => {
            setCopySuccess('Falha ao copiar o texto.');
        });
    };

    return (
        <div>
            <DashboardHeader 
                title="Gerador de Promoções com IA"
                description="Crie textos de marketing para suas campanhas de forma rápida e criativa."
            />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Inputs */}
                <div className="bg-white p-6 rounded-2xl shadow-md space-y-6 border border-gray-200/80">
                    <h3 className="text-xl font-bold text-blue-900 border-b pb-2">Defina sua Campanha</h3>
                    
                    <div>
                        <div className="flex justify-between items-center mb-2">
                             <label htmlFor="promoType" className="block text-sm font-semibold text-blue-800">Tipo de Promoção</label>
                             <button 
                                onClick={handleSuggestPromotion}
                                title="Sugerir uma promoção usando Inteligência Artificial"
                                disabled={isSuggesting}
                                className="flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-amber-600 disabled:text-gray-400"
                            >
                                <SparklesIcon className="w-4 h-4" />
                                {isSuggesting ? 'Sugerindo...' : 'Sugerir com IA'}
                            </button>
                        </div>
                        <input type="text" id="promoType" value={promoType} onChange={(e) => setPromoType(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg" />
                    </div>
                    
                    <div>
                        <label htmlFor="audience" className="block text-sm font-semibold text-blue-800 mb-2">Público-Alvo</label>
                        <select id="audience" value={audience} onChange={(e) => setAudience(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg bg-white">
                            <option>Novos alunos</option>
                            <option>Pais de crianças de 3-5 anos</option>
                            <option>Alunos atuais (incentivo)</option>
                            <option>Público geral</option>
                        </select>
                    </div>

                    <div>
                        <label htmlFor="tone" className="block text-sm font-semibold text-blue-800 mb-2">Tom de Voz</label>
                        <select id="tone" value={tone} onChange={(e) => setTone(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg bg-white">
                            <option>Animado e convidativo</option>
                            <option>Profissional e informativo</option>
                            <option>Urgente e persuasivo</option>
                            <option>Divertido e casual</option>
                        </select>
                    </div>

                    <div>
                        <label htmlFor="channel" className="block text-sm font-semibold text-blue-800 mb-2">Canal de Divulgação</label>
                        <select id="channel" value={channel} onChange={(e) => setChannel(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg bg-white">
                            <option>Post para Instagram</option>
                            <option>Mensagem para WhatsApp</option>
                            <option>E-mail Marketing</option>
                            <option>Story do Instagram</option>
                        </select>
                    </div>

                    <button
                        onClick={handleGenerate}
                        disabled={isLoading}
                        title="Gerar texto de marketing com Inteligência Artificial"
                        className="w-full py-3 px-6 bg-blue-900 text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-xl hover:bg-blue-800 transition-all duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                        {isLoading ? 'Gerando...' : 'Gerar Texto Promocional'}
                    </button>
                </div>

                {/* Output */}
                <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200/80">
                    <h3 className="text-xl font-bold text-blue-900 border-b pb-2 mb-4">Texto Gerado</h3>
                    <div className="bg-gray-50 p-4 rounded-lg min-h-[300px] whitespace-pre-wrap text-gray-800 relative">
                        {isLoading && <p className="text-gray-500">Aguarde, a mágica está acontecendo...</p>}
                        {error && <p className="text-red-600">{error}</p>}
                        {generatedText}
                    </div>
                     {generatedText && (
                        <div className="mt-4 text-right">
                             {copySuccess && <span className="text-green-600 mr-4 text-sm">{copySuccess}</span>}
                            <button
                                onClick={handleCopy}
                                title="Copiar texto gerado"
                                className="px-4 py-2 bg-amber-500 text-blue-900 font-semibold rounded-lg hover:bg-amber-600 transition-colors"
                            >
                                Copiar Texto
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Promotions;