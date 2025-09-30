import React, { useState, useRef } from 'react';
import { PhotoIcon, PaperAirplaneIcon, XMarkIcon } from '../icons';
import { DashboardHeader } from '../AdminDashboard';

interface AppearanceProps {
    currentImageUrl: string;
    onSave: (newImageUrl: string) => void;
}

const Appearance: React.FC<AppearanceProps> = ({ currentImageUrl, onSave }) => {
    const [newImageFile, setNewImageFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setNewImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewUrl(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleTriggerFileInput = () => {
        fileInputRef.current?.click();
    };

    const handleCancel = () => {
        setNewImageFile(null);
        setPreviewUrl(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleSave = () => {
        if (previewUrl) {
            setIsLoading(true);
            // In a real app, you might upload the file and get a URL back.
            // For this implementation, we'll save the Base64 data URL.
            onSave(previewUrl);
            setTimeout(() => {
                setIsLoading(false);
                setNewImageFile(null);
                setPreviewUrl(null);
                 if (fileInputRef.current) {
                    fileInputRef.current.value = '';
                }
            }, 1000); // Simulate network delay
        }
    };

    return (
        <div>
            <DashboardHeader 
                title="Aparência do Site"
                description="Personalize a imagem de cabeçalho da página inicial."
            />
            
            <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200/80">
                <h3 className="text-xl font-bold text-blue-900 border-b pb-3 mb-4">Imagem do Cabeçalho Principal</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    <div>
                        <h4 className="font-semibold text-blue-800 mb-2">Imagem Atual</h4>
                        <img src={currentImageUrl} alt="Cabeçalho Atual" className="w-full h-48 object-cover rounded-lg shadow-sm" />
                    </div>
                    <div>
                        <h4 className="font-semibold text-blue-800 mb-2">Nova Imagem</h4>
                        <div 
                            className="w-full h-48 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50 text-gray-500 cursor-pointer hover:border-amber-400 hover:bg-amber-50 transition-colors"
                            title="Selecionar Imagem"
                            onClick={handleTriggerFileInput}
                        >
                            {previewUrl ? (
                                <img src={previewUrl} alt="Pré-visualização" className="w-full h-full object-cover rounded-lg" />
                            ) : (
                                <div className="text-center">
                                    <PhotoIcon className="w-12 h-12 mx-auto" />
                                    <p>Clique para selecionar uma imagem</p>
                                </div>
                            )}
                        </div>
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            accept="image/png, image/jpeg, image/webp"
                            className="hidden"
                        />
                    </div>
                </div>

                {previewUrl && (
                    <div className="flex justify-end gap-4 pt-6 mt-6 border-t">
                        <button onClick={handleCancel} title="Cancelar Alteração" className="flex items-center gap-2 px-6 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300">
                            <XMarkIcon className="w-5 h-5" />
                            Cancelar
                        </button>
                        <button 
                            onClick={handleSave} 
                            title="Salvar Nova Imagem"
                            disabled={isLoading}
                            className="px-6 py-2 bg-blue-900 text-white font-semibold rounded-lg hover:bg-blue-800 flex items-center gap-2 disabled:bg-gray-400"
                        >
                           <PaperAirplaneIcon className="w-5 h-5" />
                           {isLoading ? 'Salvando...' : 'Salvar Alterações'}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Appearance;
