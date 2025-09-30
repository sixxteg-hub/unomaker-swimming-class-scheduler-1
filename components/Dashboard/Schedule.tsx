import React from 'react';
import { DashboardHeader } from '../AdminDashboard';
import { Turma, Teacher } from '../../types';

interface ScheduleProps {
  turmas: Turma[];
  teachers: Teacher[];
}

const days = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta'];
const times = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'];

const Schedule: React.FC<ScheduleProps> = ({ turmas, teachers }) => {
  const teacherMap = new Map(teachers.map(t => [t.id, t.name]));

  const getTurmaColor = (turmaName: string) => {
    const name = turmaName.toLowerCase();
    if (name.includes('infantil')) return 'bg-blue-200';
    if (name.includes('juvenil')) return 'bg-indigo-200';
    if (name.includes('adulto')) return 'bg-green-200';
    return 'bg-gray-200';
  }

  return (
    <div>
      <DashboardHeader 
        title="Agenda da Semana"
        description="Visualize a grade de horários completa de todas as turmas."
      />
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
                const turmasInSlot = turmas.filter(t => t.day === day && t.startTime === time);
                return (
                  <div key={`${day}-${time}`} className="border border-gray-100 p-1 relative min-h-[80px]">
                    {turmasInSlot.map(turma => {
                        const teacherName = turma.teacherId ? teacherMap.get(turma.teacherId) : 'N/A';
                        return (
                           <div key={turma.id} className={`p-2 rounded-lg text-xs text-gray-800 mb-1 ${getTurmaColor(turma.name)}`}>
                                <p className="font-bold">{turma.name}</p>
                                <p className="text-gray-700">{teacherName}</p>
                                <p className="text-xs text-gray-600 mt-1">{turma.students.length}/{turma.maxStudents} alunos</p>
                            </div>
                        )
                    })}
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

export default Schedule;