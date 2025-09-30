import React, { useState } from 'react';
import { DashboardHeader } from '../AdminDashboard';
import { Teacher, Turma } from '../../types';

interface TeacherScheduleProps {
  teachers: Teacher[];
  turmas: Turma[];
}

const days = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta'];
const times = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'];

const TeacherSchedule: React.FC<TeacherScheduleProps> = ({ teachers, turmas }) => {
  const [selectedTeacherId, setSelectedTeacherId] = useState<string>(() => teachers[0]?.id.toString() || '');

  const getTurmaColor = (turmaName: string) => {
    const name = turmaName.toLowerCase();
    if (name.includes('infantil')) return 'bg-blue-200';
    if (name.includes('juvenil')) return 'bg-indigo-200';
    if (name.includes('adulto')) return 'bg-green-200';
    return 'bg-gray-200';
  }

  const filteredTurmas = turmas.filter(
    (turma) => turma.teacherId?.toString() === selectedTeacherId
  );

  return (
    <div>
      <DashboardHeader 
        title="Agenda por Professora"
        description="Visualize a grade de horários de cada professora."
      >
        <div>
            <label htmlFor="teacher-select" className="sr-only">Selecionar Professora</label>
            <select
                id="teacher-select"
                value={selectedTeacherId}
                onChange={(e) => setSelectedTeacherId(e.target.value)}
                className="w-full sm:w-64 p-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
            >
                {teachers.map(teacher => (
                    <option key={teacher.id} value={teacher.id}>{teacher.name}</option>
                ))}
            </select>
        </div>
      </DashboardHeader>

      <div className="bg-white shadow-md rounded-2xl p-6 border border-gray-200/80">
        <div className="grid grid-cols-6">
          <div className="text-center font-semibold text-blue-900 py-2"></div>
          {days.map(day => (
            <div key={day} className="text-center font-semibold text-blue-900 py-2 border-b-2 border-gray-200">{day}</div>
          ))}

          {times.map(time => (
            <React.Fragment key={time}>
              <div className="text-center font-semibold text-sm text-gray-600 py-4 pr-2">{time}</div>
              {days.map(day => {
                const turmasInSlot = filteredTurmas.filter(t => t.day === day && t.startTime === time);
                return (
                  <div key={`${day}-${time}`} className="border border-gray-100 p-1 relative min-h-[60px]">
                    {turmasInSlot.map(turma => (
                      <div key={turma.id} className={`p-2 rounded-lg text-xs font-semibold text-gray-800 ${getTurmaColor(turma.name)}`}>
                        {turma.name}
                      </div>
                    ))}
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeacherSchedule;