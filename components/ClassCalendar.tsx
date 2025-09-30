import React, { useState, useMemo } from 'react';
import { Turma } from '../types';
import { ChevronLeftIcon, ChevronRightIcon } from './icons';

interface ClassCalendarProps {
  turmas: Turma[];
  onSelectClass: (turma: Turma, date: Date) => void;
}

const dayNameToIndex: { [key in Turma['day']]: number } = {
  'Segunda': 1,
  'Terça': 2,
  'Quarta': 3,
  'Quinta': 4,
  'Sexta': 5,
};

const ClassCalendar: React.FC<ClassCalendarProps> = ({ turmas, onSelectClass }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  
  const today = new Date().getDay(); // Sunday - 0, Monday - 1, etc.
  // Set initial day to Monday if today is a weekend, otherwise to today.
  const initialMobileDayIndex = (today >= 1 && today <= 5) ? today - 1 : 0;
  const [mobileDayIndex, setMobileDayIndex] = useState(initialMobileDayIndex);


  const weekDays = useMemo(() => {
    const startOfWeek = new Date(currentDate);
    const day = startOfWeek.getDay();
    const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1); // adjust when day is sunday
    startOfWeek.setDate(diff);

    return Array.from({ length: 5 }).map((_, i) => {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      return date;
    });
  }, [currentDate]);

  // Desktop week navigation
  const handlePrevWeek = () => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setDate(prev.getDate() - 7);
      return newDate;
    });
  };

  const handleNextWeek = () => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setDate(prev.getDate() + 7);
      return newDate;
    });
  };
  
  // Mobile day navigation
  const handlePrevDay = () => setMobileDayIndex(prev => (prev > 0 ? prev - 1 : 4));
  const handleNextDay = () => setMobileDayIndex(prev => (prev < 4 ? prev + 1 : 0));
  
  const handleSlotClick = (turma: Turma, date: Date) => {
      onSelectClass(turma, date);
      setSelectedSlot(`${turma.id}-${date.toISOString().split('T')[0]}`);
  };

  const timeSlots = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'];
  
  const renderSlotButton = (turma: Turma, date: Date) => {
    const isSelected = selectedSlot === `${turma.id}-${date.toISOString().split('T')[0]}`;
    const vacancies = turma.maxStudents - turma.students.length;
    const isFull = vacancies <= 0;
    const isNearlyFull = vacancies === 1;

    return (
      <button
        key={turma.id}
        onClick={() => handleSlotClick(turma, date)}
        disabled={isFull}
        className={`w-full text-left p-2 rounded-lg text-xs transition-all duration-200 mb-1 ${
          isSelected 
            ? 'bg-blue-900 text-white shadow-lg scale-105'
            : isFull
            ? 'bg-red-200 text-red-800 cursor-not-allowed'
            : isNearlyFull
            ? 'bg-amber-200 hover:bg-amber-300 text-amber-900 cursor-pointer'
            : 'bg-blue-100 hover:bg-blue-200 text-blue-900 cursor-pointer'
        }`}
      >
        <p className="font-bold">{turma.name}</p>
        <p>{turma.startTime} - {turma.endTime}</p>
        <p className="mt-1">{turma.ageGroup}</p>
        <p className={`mt-1 font-semibold ${
            isFull ? 'text-red-700' :
            isNearlyFull ? 'text-amber-800' : 'text-green-700'
        }`}>
          {isFull ? 'Lotado' : isNearlyFull ? 'Última vaga!' : `Vagas: ${vacancies}`}
        </p>
      </button>
    );
  };

  return (
    <div className="bg-white/70 backdrop-blur-sm p-4 sm:p-6 rounded-2xl shadow-md border border-blue-100">
      {/* Desktop View */}
      <div className="hidden md:block">
        <div className="flex justify-between items-center mb-4">
          <button onClick={handlePrevWeek} title="Semana Anterior" className="p-2 rounded-full hover:bg-amber-200/50">
            <ChevronLeftIcon className="w-6 h-6 text-blue-800" />
          </button>
          <h3 className="text-lg font-bold text-blue-900 text-center">
            {weekDays[0].toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
          </h3>
          <button onClick={handleNextWeek} title="Próxima Semana" className="p-2 rounded-full hover:bg-amber-200/50">
            <ChevronRightIcon className="w-6 h-6 text-blue-800" />
          </button>
        </div>
        <div className="grid grid-cols-6 gap-1 text-center text-sm">
          <div className="font-semibold text-blue-800"></div>
          {weekDays.map(date => (
            <div key={date.toISOString()} className="font-semibold text-blue-800 p-2">
              <div>{date.toLocaleDateString('pt-BR', { weekday: 'short' })}</div>
              <div className="text-xs text-gray-600">{date.toLocaleDateString('pt-BR', { day: '2-digit' })}</div>
            </div>
          ))}
          {timeSlots.map(time => (
            <React.Fragment key={time}>
              <div className="font-semibold text-blue-800/80 p-2 text-right text-xs pr-4">{time}</div>
              {weekDays.map(date => {
                const dayIndex = date.getDay();
                const turmasInSlot = turmas.filter(t => dayNameToIndex[t.day] === dayIndex && t.startTime === time);
                return (
                  <div key={date.toISOString()} className="border-t border-gray-200 p-1 min-h-[80px]">
                    {turmasInSlot.map(turma => renderSlotButton(turma, date))}
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Mobile View */}
      <div className="block md:hidden">
        <div className="flex justify-between items-center mb-4">
          <button onClick={handlePrevDay} title="Dia Anterior" className="p-2 rounded-full hover:bg-amber-200/50">
            <ChevronLeftIcon className="w-6 h-6 text-blue-800" />
          </button>
          <h3 className="text-lg font-bold text-blue-900 text-center">
            {weekDays[mobileDayIndex].toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' })}
          </h3>
          <button onClick={handleNextDay} title="Próximo Dia" className="p-2 rounded-full hover:bg-amber-200/50">
            <ChevronRightIcon className="w-6 h-6 text-blue-800" />
          </button>
        </div>
        <div className="space-y-4">
          {turmas
            .filter(t => dayNameToIndex[t.day] === mobileDayIndex + 1)
            .sort((a,b) => a.startTime.localeCompare(b.startTime))
            .map(turma => renderSlotButton(turma, weekDays[mobileDayIndex]))
          }
           {turmas.filter(t => dayNameToIndex[t.day] === mobileDayIndex + 1).length === 0 && (
                <div className="text-center text-gray-500 py-8">
                    Nenhuma turma disponível para este dia.
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default ClassCalendar;