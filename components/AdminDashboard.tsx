import React, { useState } from 'react';
import { LogoutIcon, HomeIcon, UsersIcon, CalendarDaysIcon, CurrencyDollarIcon, ChartBarIcon, ClipboardListIcon, MegaphoneIcon, ClockIcon, PhotoIcon, AcademicCapIcon, Bars3Icon, XMarkIcon, CalendarIcon } from './icons';
import Overview from './Dashboard/Overview';
import Students from './Dashboard/Students';
import Schedule from './Dashboard/Schedule';
import TeacherSchedule from './Dashboard/TeacherSchedule';
import Finances from './Dashboard/Finances';
import Reports from './Dashboard/Reports';
import Plans from './Dashboard/Plans';
import Promotions from './Dashboard/Promotions';
import Classes from './Dashboard/Classes';
import Appearance from './Dashboard/Appearance';
import Teachers from './Dashboard/Teachers';
import { Turma, Plan, Student, Teacher, IncomeEntry, ExpenseEntry } from '../types';

interface UserDashboardProps {
  onLogout: () => void;
  headerImageUrl: string;
  onHeaderImageChange: (newUrl: string) => void;
  turmas: Turma[];
  setTurmas: React.Dispatch<React.SetStateAction<Turma[]>>;
  plans: Plan[];
  setPlans: React.Dispatch<React.SetStateAction<Plan[]>>;
  students: Student[];
  setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
  teachers: Teacher[];
  setTeachers: React.Dispatch<React.SetStateAction<Teacher[]>>;
  income: IncomeEntry[];
  setIncome: React.Dispatch<React.SetStateAction<IncomeEntry[]>>;
  expenses: ExpenseEntry[];
  setExpenses: React.Dispatch<React.SetStateAction<ExpenseEntry[]>>;
}

type View = 'overview' | 'students' | 'schedule' | 'teacherSchedule' | 'finances' | 'reports' | 'plans' | 'promotions' | 'classes' | 'appearance' | 'teachers';

// Shared component for consistent dashboard page headers
interface DashboardHeaderProps {
  title: string;
  description?: string;
  children?: React.ReactNode;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({ title, description, children }) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4 border-b border-gray-200 pb-6">
      <div>
        <h2 className="text-3xl font-bold text-blue-900">{title}</h2>
        {description && <p className="mt-1 text-gray-600">{description}</p>}
      </div>
      {children && (
        <div className="flex items-center gap-4 w-full sm:w-auto flex-shrink-0">
          {children}
        </div>
      )}
    </div>
  );
};


const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center w-full px-4 py-3 text-left transition-all duration-200 rounded-lg ${
      isActive
        ? 'bg-amber-400 text-blue-900 font-bold shadow-md'
        : 'text-blue-800/80 hover:bg-amber-200/50 hover:text-blue-900'
    }`}
  >
    <span className="mr-4">{icon}</span>
    <span>{label}</span>
  </button>
);

const NavGroup: React.FC<{ title: string }> = ({ title }) => (
    <div className="mt-6 mb-2">
        <h3 className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">{title}</h3>
    </div>
);

const UserDashboard: React.FC<UserDashboardProps> = (props) => {
  const [activeView, setActiveView] = useState<View>('overview');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const {
    onLogout,
    headerImageUrl,
    onHeaderImageChange,
    turmas, setTurmas,
    plans, setPlans,
    students, setStudents,
    teachers, setTeachers,
    income, setIncome,
    expenses, setExpenses
  } = props;

  const handleNavItemClick = (view: View) => {
    setActiveView(view);
    setIsMobileMenuOpen(false); // Close menu on navigation
  };

  const renderContent = () => {
    switch (activeView) {
      case 'overview':
        return <Overview />;
      case 'students':
        return <Students students={students} setStudents={setStudents} turmas={turmas} />;
      case 'schedule':
        return <Schedule turmas={turmas} teachers={teachers} />;
      case 'teacherSchedule':
        return <TeacherSchedule teachers={teachers} turmas={turmas} />;
       case 'classes':
        return <Classes turmas={turmas} setTurmas={setTurmas} teachers={teachers} />;
       case 'teachers':
        return <Teachers teachers={teachers} setTeachers={setTeachers} />;
      case 'finances':
        return <Finances income={income} setIncome={setIncome} expenses={expenses} setExpenses={setExpenses} />;
      case 'reports':
        return <Reports />;
      case 'plans':
        return <Plans plans={plans} setPlans={setPlans} />;
      case 'promotions':
        return <Promotions />;
      case 'appearance':
        return <Appearance currentImageUrl={headerImageUrl} onSave={onHeaderImageChange} />;
      default:
        return <Overview />;
    }
  };
  
  const SidebarContent = () => (
     <div className="flex flex-col h-full">
        <div>
            <div className="flex justify-between items-center mb-6">
                 <h2 className="text-2xl font-bold text-blue-900">Painel de Gestão</h2>
                 <button onClick={() => setIsMobileMenuOpen(false)} className="md:hidden p-2" title="Fechar menu" aria-label="Fechar menu">
                    <XMarkIcon className="w-6 h-6 text-gray-700"/>
                 </button>
            </div>
            <nav>
                <NavGroup title="Geral" />
                <NavItem label="Visão Geral" icon={<HomeIcon className="w-6 h-6" />} isActive={activeView === 'overview'} onClick={() => handleNavItemClick('overview')} />
                <NavItem label="Alunos" icon={<UsersIcon className="w-6 h-6" />} isActive={activeView === 'students'} onClick={() => handleNavItemClick('students')} />
                <NavItem label="Turmas" icon={<ClockIcon className="w-6 h-6" />} isActive={activeView === 'classes'} onClick={() => handleNavItemClick('classes')} />
                <NavItem label="Professoras" icon={<AcademicCapIcon className="w-6 h-6" />} isActive={activeView === 'teachers'} onClick={() => handleNavItemClick('teachers')} />
                <NavItem label="Agenda Geral" icon={<CalendarDaysIcon className="w-6 h-6" />} isActive={activeView === 'schedule'} onClick={() => handleNavItemClick('schedule')} />
                <NavItem label="Agenda Professoras" icon={<CalendarIcon className="w-6 h-6" />} isActive={activeView === 'teacherSchedule'} onClick={() => handleNavItemClick('teacherSchedule')} />

                <NavGroup title="Financeiro e Vendas" />
                <NavItem label="Finanças" icon={<CurrencyDollarIcon className="w-6 h-6" />} isActive={activeView === 'finances'} onClick={() => handleNavItemClick('finances')} />
                <NavItem label="Planos" icon={<ClipboardListIcon className="w-6 h-6" />} isActive={activeView === 'plans'} onClick={() => handleNavItemClick('plans')} />
                <NavItem label="Promoções" icon={<MegaphoneIcon className="w-6 h-6" />} isActive={activeView === 'promotions'} onClick={() => handleNavItemClick('promotions')} />
                
                <NavGroup title="Configurações" />
                <NavItem label="Aparência" icon={<PhotoIcon className="w-6 h-6" />} isActive={activeView === 'appearance'} onClick={() => handleNavItemClick('appearance')} />
                <NavItem label="Relatórios" icon={<ChartBarIcon className="w-6 h-6" />} isActive={activeView === 'reports'} onClick={() => handleNavItemClick('reports')} />
            </nav>
        </div>
        <div className="mt-auto pt-8">
             <button
                onClick={onLogout}
                title="Sair da Área Restrita"
                className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-amber-500 text-blue-900 font-bold rounded-lg shadow-md hover:bg-amber-600 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-amber-300"
            >
                <LogoutIcon className="w-6 h-6" />
                <span>Sair</span>
            </button>
        </div>
      </div>
  );

  return (
    <div className="flex flex-col md:flex-row -m-6 sm:-m-10 min-h-[calc(100vh-140px)] bg-gray-50 rounded-3xl">
      {/* Mobile Header */}
      <header className="md:hidden flex justify-between items-center p-4 border-b border-gray-200 bg-white/80 rounded-t-3xl sticky top-0 z-20 backdrop-blur-sm">
          <h2 className="text-xl font-bold text-blue-900">{activeView.charAt(0).toUpperCase() + activeView.slice(1)}</h2>
          <button onClick={() => setIsMobileMenuOpen(true)} title="Abrir menu" aria-label="Abrir menu" className="p-2">
              <Bars3Icon className="w-6 h-6 text-blue-900" />
          </button>
      </header>

      {/* Sidebar Overlay for Mobile */}
      {isMobileMenuOpen && <div className="fixed inset-0 bg-black/50 z-30 md:hidden" onClick={() => setIsMobileMenuOpen(false)}></div>}
      
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-white/95 p-6 border-r border-gray-200 flex-shrink-0 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 md:bg-white/80 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <SidebarContent />
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 sm:p-8 lg:p-10 overflow-y-auto">
        {renderContent()}
      </main>
    </div>
  );
};

export default UserDashboard;