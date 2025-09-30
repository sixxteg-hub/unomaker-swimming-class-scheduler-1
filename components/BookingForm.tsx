import React, { useState } from 'react';
import { FormData, Turma, Plan } from '../types';
import { UserIcon, CakeIcon, PaperAirplaneIcon, MailIcon, PhoneIcon, XMarkIcon } from './icons';
import ClassCalendar from './ClassCalendar';

interface BookingFormProps {
  plan: Plan;
  turmas: Turma[];
  onSubmit: (data: FormData) => void;
  onCancel: () => void;
}

const InputField: React.FC<{
  id: string;
  name: string;
  label: string;
  type: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  icon: React.ReactNode;
  required?: boolean;
}> = ({ id, name, label, type, value, onChange, placeholder, icon, required = false }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-semibold text-blue-800 mb-2">
      {label}
    </label>
    <div className="relative">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-blue-400">
        {icon}
      </div>
      <input
        type={type}
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full bg-white/80 text-blue-900 placeholder-blue-400 rounded-xl border-2 border-transparent focus:border-amber-500 focus:ring-amber-500 py-3 pl-12 pr-4 transition duration-300"
      />
    </div>
  </div>
);


const BookingForm: React.FC<BookingFormProps> = ({ plan, turmas, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<Omit<FormData, 'selectedClass' | 'planName'>>({
    name: '',
    age: '',
    guardianName: '',
    guardianEmail: '',
    guardianPhone: '',
  });
  const [selectedClass, setSelectedClass] = useState<FormData['selectedClass']>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
        ...prev,
        [name]: value,
    }));
  };
  
  const handleSelectClass = (turma: Turma, date: Date) => {
     setSelectedClass({
        turmaName: turma.name,
        day: turma.day,
        time: turma.startTime,
        date: date.toISOString().split('T')[0],
     });
     setFormError(null);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);
    if (!selectedClass) {
        setFormError("Por favor, selecione uma turma no calendário para continuar.");
        document.getElementById('calendar-section')?.scrollIntoView({ behavior: 'smooth' });
        return;
    }
    onSubmit({ ...formData, selectedClass, planName: plan.name });
  };
  
  const formatDateForDisplay = (dateString: string) => {
    const date = new Date(`${dateString}T00:00:00`);
    return date.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' });
  };

  return (
    <div>
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-blue-900 text-center sm:text-left">
                Agendamento: <span className="text-amber-600">{plan.name}</span>
            </h2>
            <button
                onClick={onCancel}
                className="mt-4 sm:mt-0 flex items-center gap-2 px-4 py-2 text-sm bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 transition-colors"
                title="Cancelar e trocar de plano"
            >
                <XMarkIcon className="w-5 h-5"/>
                Trocar Plano
            </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <fieldset id="calendar-section">
            <legend className="text-xl font-bold text-blue-900 mb-4 border-b-2 border-amber-400 pb-2">1. Escolha uma Turma Disponível</legend>
            <ClassCalendar turmas={turmas} onSelectClass={handleSelectClass} />
            {selectedClass && (
                <div className="mt-6 p-4 bg-green-100 border-l-4 border-green-500 text-green-800 rounded-lg">
                    <p className="font-bold">Turma Selecionada:</p>
                    <p>
                        {selectedClass.turmaName} - {formatDateForDisplay(selectedClass.date)} às {selectedClass.time}
                    </p>
                </div>
            )}
          </fieldset>

          <fieldset>
            <legend className="text-xl font-bold text-blue-900 mb-4 border-b-2 border-amber-400 pb-2">2. Dados do Aluno</legend>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField
                  id="name"
                  name="name"
                  label="Nome Completo do Aluno"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Ex: João da Silva"
                  icon={<UserIcon className="w-5 h-5" />}
                  required
              />
              <InputField
                  id="age"
                  name="age"
                  label="Idade"
                  type="number"
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="Ex: 8"
                  icon={<CakeIcon className="w-5 h-5" />}
                  required
              />
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-xl font-bold text-blue-900 mb-4 border-b-2 border-amber-400 pb-2">3. Dados do Responsável</legend>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField
                  id="guardianName"
                  name="guardianName"
                  label="Nome Completo do Responsável"
                  type="text"
                  value={formData.guardianName}
                  onChange={handleChange}
                  placeholder="Ex: Maria da Silva"
                  icon={<UserIcon className="w-5 h-5" />}
                  required
              />
              <InputField
                  id="guardianEmail"
                  name="guardianEmail"
                  label="E-mail de Contato"
                  type="email"
                  value={formData.guardianEmail}
                  onChange={handleChange}
                  placeholder="Ex: email@exemplo.com"
                  icon={<MailIcon className="w-5 h-5" />}
                  required
              />
               <InputField
                  id="guardianPhone"
                  name="guardianPhone"
                  label="Telefone de Contato"
                  type="tel"
                  value={formData.guardianPhone}
                  onChange={handleChange}
                  placeholder="Ex: (99) 99999-9999"
                  icon={<PhoneIcon className="w-5 h-5" />}
                  required
              />
            </div>
          </fieldset>
          
          {formError && (
            <div className="p-4 my-4 text-sm text-center text-red-800 rounded-lg bg-red-100" role="alert">
              {formError}
            </div>
          )}

          <button
            type="submit"
            title={selectedClass ? "Confirmar Agendamento" : "Selecione uma turma para continuar"}
            className="w-full flex items-center justify-center gap-3 mt-4 py-4 px-6 bg-blue-900 text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-xl hover:bg-blue-800 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-amber-400"
          >
            <PaperAirplaneIcon className="w-6 h-6" />
            <span>Confirmar Agendamento</span>
          </button>
        </form>
    </div>
  );
};

export default BookingForm;