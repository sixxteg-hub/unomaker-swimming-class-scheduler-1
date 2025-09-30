import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import PriceList from './components/PriceList';
import PromotionPanel from './components/PromotionPanel';
import BookingForm from './components/BookingForm';
import UserLogin from './components/AdminLogin';
import UserDashboard from './components/AdminDashboard';
import { FormData, Plan, Turma, Student, Teacher, IncomeEntry, ExpenseEntry } from './types';
import { CheckCircleIcon, WhatsappIcon, InstagramIcon, FacebookIcon } from './components/icons';
import ClassCalendar from './components/ClassCalendar';

// Mock data - serves as initial data if localStorage is empty
const initialTurmas: Turma[] = [
  { id: 1, name: 'Infantil A', day: 'Segunda', startTime: '09:00', endTime: '09:45', ageGroup: '3-5 anos', students: ['Ana B. Costa'], maxStudents: 8, teacherId: 1 },
  { id: 2, name: 'Infantil B', day: 'Quarta', startTime: '09:00', endTime: '09:45', ageGroup: '3-5 anos', students: ['Carlos E. Lima', 'Daniela Martins', 'Eduardo Pereira'], maxStudents: 8, teacherId: 1 },
  { id: 3, name: 'Juvenil', day: 'Terça', startTime: '16:00', endTime: '16:45', ageGroup: '6-9 anos', students: ['Sofia Alves'], maxStudents: 10, teacherId: 1 },
  { id: 4, name: 'Juvenil', day: 'Quinta', startTime: '16:00', endTime: '16:45', ageGroup: '6-9 anos', students: [], maxStudents: 10, teacherId: 2 },
  { id: 5, name: 'Adulto Iniciante', day: 'Sexta', startTime: '18:00', endTime: '18:45', ageGroup: 'Adultos', students: ['Ricardo Lima', 'Fernanda Martins'], maxStudents: 12, teacherId: 2 },
  { id: 6, name: 'Infantil C', day: 'Sexta', startTime: '10:00', endTime: '10:45', ageGroup: '4-6 anos', students: [], maxStudents: 8, teacherId: 2 },
];

const initialPlans: Plan[] = [
  { id: 1, name: 'Plano Mensal', price: 200.00, duration: 'Mensal', description: 'Acesso contínuo e flexível.' },
  { id: 2, name: 'Plano Trimestral', price: 550.00, duration: 'Trimestral', description: 'Melhor custo-benefício.' },
  { id: 3, name: 'Aula Avulsa', price: 60.00, duration: 'Avulsa', description: 'Experimente sem compromisso.' },
];

const initialStudents: Student[] = [
  { 
    id: 1, name: 'Ana Beatriz Costa', age: 8, plan: 'Mensal', status: 'Ativo', turmaId: 1,
    guardian: { name: 'Mariana Costa', email: 'mariana.costa@email.com', phone: '(11) 98765-4321' },
    school: { name: 'Escola Primária Sol Nascente', grade: '3º Ano' },
    observations: 'Aluna dedicada, apresenta boa evolução na coordenação motora aquática.',
    documents: [{ id: 1, name: 'Avaliacao_Inicial.pdf', uploadDate: '2024-06-15', url: '#' }]
  },
  { 
    id: 2, name: 'Carlos Eduardo Lima', age: 10, plan: 'Trimestral', status: 'Ativo', turmaId: 2,
    guardian: { name: 'Ricardo Lima', email: 'ricardo.lima@email.com', phone: '(21) 91234-5678' },
    school: { name: 'Colégio Viver Bem', grade: '5º Ano' },
    observations: 'Necessita de atenção especial para técnicas de respiração.',
    documents: []
  },
  { 
    id: 3, name: 'Daniela Martins', age: 7, plan: 'Mensal', status: 'Inativo', turmaId: null,
    guardian: { name: 'Fernanda Martins', email: 'fernanda.martins@email.com', phone: '(31) 95555-4444' },
    school: { name: 'Escola Aprender', grade: '2º Ano' },
    observations: 'Pausa nas aulas por motivo de viagem familiar.',
    documents: []
  },
  { 
    id: 4, name: 'Eduardo Pereira', age: 12, plan: 'Trimestral', status: 'Ativo', turmaId: 2,
    guardian: { name: 'Sérgio Pereira', email: 'sergio.pereira@email.com', phone: '(48) 98888-7777' },
    school: { name: 'Centro Educacional Crescer', grade: '7º Ano' },
    observations: 'Excelente desempenho em nado crawl e costas.',
    documents: [{ id: 1, name: 'Relatorio_Desempenho_T1.pdf', uploadDate: '2024-07-01', url: '#' }]
  },
];

const initialTeachers: Teacher[] = [
  { id: 1, name: 'Gessica', role: 'Professora', email: 'gessica@unomaker.com', phone: '(11) 91111-1111' },
  { id: 2, name: 'Maria Silva', role: 'Auxiliar', email: 'maria.s@unomaker.com', phone: '(11) 92222-2222' },
];

const initialIncome: IncomeEntry[] = [
    { id: 1, date: '2024-07-20', description: 'Mensalidade - Ana B. Costa', amount: 200.00, status: 'Pago' },
    { id: 2, date: '2024-07-19', description: 'Plano Trimestral - Carlos E. Lima', amount: 550.00, status: 'Pago' },
    { id: 3, date: '2024-07-18', description: 'Mensalidade - Gustavo Almeida', amount: 200.00, status: 'Pendente' },
];

const initialExpenses: ExpenseEntry[] = [
    { id: 1, date: '2024-07-22', description: 'Salário - Gessica', amount: 1500.00, category: 'Folha de Pagamento' },
    { id: 2, date: '2024-07-15', description: 'Kit de Cloro e Algicida', amount: 120.50, category: 'Material da Piscina' },
    { id: 3, date: '2024-07-10', description: 'Manutenção da bomba de calor', amount: 350.00, category: 'Manutenção' },
];

const defaultHeaderImage = 'https://images.unsplash.com/photo-1559079593-37632335359b?q=80&w=2070&auto=format&fit=crop';

// Custom hook for state management with localStorage
function useLocalStorage<T>(key: string, initialValue: T): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  const setValue: React.Dispatch<React.SetStateAction<T>> = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue];
}

const App: React.FC = () => {
  const [submittedData, setSubmittedData] = useState<FormData | null>(null);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  
  // Centralized state management with localStorage persistence
  const [headerImageUrl, setHeaderImageUrl] = useLocalStorage<string>('headerImageUrl', defaultHeaderImage);
  const [turmas, setTurmas] = useLocalStorage<Turma[]>('turmas', initialTurmas);
  const [plans, setPlans] = useLocalStorage<Plan[]>('plans', initialPlans);
  const [students, setStudents] = useLocalStorage<Student[]>('students', initialStudents);
  const [teachers, setTeachers] = useLocalStorage<Teacher[]>('teachers', initialTeachers);
  const [income, setIncome] = useLocalStorage<IncomeEntry[]>('income', initialIncome);
  const [expenses, setExpenses] = useLocalStorage<ExpenseEntry[]>('expenses', initialExpenses);

  const handleFormSubmit = (data: FormData) => {
    console.log('Agendamento recebido:', data);
    setSubmittedData(data);
    setIsFadingOut(false);

    setTimeout(() => {
      setIsFadingOut(true);
    }, 4500);

    setTimeout(() => {
      setSubmittedData(null);
      setSelectedPlan(null); // Reset plan selection
    }, 5000);
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setShowLogin(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  const handleSelectPlan = (plan: Plan) => {
    setSelectedPlan(plan);
    setTimeout(() => {
      document.getElementById('booking-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };
  
  const handleCancelBooking = () => {
      setSelectedPlan(null);
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(`${dateString}T00:00:00`);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <div className="min-h-screen w-full bg-gray-50 text-blue-900">
      <Header imageUrl={headerImageUrl} />
      <main className="relative z-10 -mt-20 w-full max-w-5xl bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-4 sm:p-8 mx-auto">
        {isLoggedIn ? (
          <UserDashboard 
            onLogout={handleLogout}
            headerImageUrl={headerImageUrl}
            onHeaderImageChange={setHeaderImageUrl}
            // Pass all data and setters to the dashboard
            turmas={turmas}
            setTurmas={setTurmas}
            plans={plans}
            setPlans={setPlans}
            students={students}
            setStudents={setStudents}
            teachers={teachers}
            setTeachers={setTeachers}
            income={income}
            setIncome={setIncome}
            expenses={expenses}
            setExpenses={setExpenses}
          />
        ) : showLogin ? (
          <UserLogin
            onLoginSuccess={handleLoginSuccess}
            onCancel={() => setShowLogin(false)}
          />
        ) : (
          <>
            <div className="mb-8 sm:mb-10 pt-4 border-t border-blue-900/10">
              <h2 className="text-2xl sm:text-3xl font-bold text-center text-blue-900 mb-6 sm:mb-8">Calendário de Turmas</h2>
              <ClassCalendar turmas={turmas} onSelectClass={() => {}} />
            </div>

            <PriceList plans={plans} onSelectPlan={handleSelectPlan} />
            <PromotionPanel />

            <div id="booking-section" className="mt-8 sm:mt-10 pt-8 sm:pt-10 border-t border-blue-900/10">
              {submittedData ? (
                 <div
                  className={`flex flex-col items-center justify-center bg-green-100 text-green-800 p-6 rounded-2xl text-center transition-all duration-500 ease-in-out ${
                    isFadingOut ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
                  }`}
                >
                  <CheckCircleIcon className="w-16 h-16 mb-4 text-green-600" />
                  <h3 className="text-2xl font-semibold">Agendamento Enviado!</h3>
                  {submittedData.selectedClass && submittedData.planName && (
                    <>
                       <p className="mt-2 text-lg">
                        Sua solicitação para o <span className="font-bold">{submittedData.planName}</span> para <span className="font-bold">{submittedData.name}</span> na turma{' '}
                        <span className="font-bold">{submittedData.selectedClass.turmaName}</span> foi recebida.
                      </p>
                      <p className="mt-1 text-base">
                        Data e hora: <span className="font-semibold">{formatDate(submittedData.selectedClass.date)} às {submittedData.selectedClass.time}</span>.
                      </p>
                    </>
                  )}
                  <p className="mt-4 text-base text-green-700">
                    Entraremos em contato em breve para confirmar todos os detalhes.
                  </p>
                </div>
              ) : selectedPlan ? (
                 <BookingForm 
                    plan={selectedPlan} 
                    turmas={turmas}
                    onSubmit={handleFormSubmit} 
                    onCancel={handleCancelBooking}
                />
              ) : (
                <div className="text-center p-6 sm:p-10 bg-blue-50/70 rounded-2xl">
                    <h2 className="text-2xl font-bold text-blue-900">Pronto para começar?</h2>
                    <p className="mt-2 text-lg text-blue-800/90">Selecione um dos nossos planos acima para iniciar o agendamento da sua aula experimental.</p>
                </div>
              )}
            </div>
          </>
        )}
      </main>
      <footer className="text-center py-6 mt-8 text-gray-600 px-4">
        <div className="text-sm text-gray-500">
          <p>Endereço: Av. Dep. Cantídio Sampaio, 6058 - Vila Souza, São Paulo - SP, 02860-001</p>
          <p>Telefone: (11) 3972-6715</p>
        </div>
        <div className="flex justify-center gap-6 my-4">
            <a href="https://instagram.com/unomaker" target="_blank" rel="noopener noreferrer" aria-label="Siga-nos no Instagram" title="Siga-nos no Instagram" className="text-gray-500 hover:text-blue-900 transition-colors">
                <InstagramIcon className="w-6 h-6" />
            </a>
            <a href="https://facebook.com/unomaker" target="_blank" rel="noopener noreferrer" aria-label="Siga-nos no Facebook" title="Siga-nos no Facebook" className="text-gray-500 hover:text-blue-900 transition-colors">
                <FacebookIcon className="w-6 h-6" />
            </a>
        </div>
        <p className="mt-4">&copy; {new Date().getFullYear()} Colégio UnoMaker. Todos os direitos reservados.</p>
        {!isLoggedIn && !showLogin && (
          <button
            onClick={() => setShowLogin(true)}
            className="mt-4 text-sm text-blue-800/70 hover:text-blue-900 hover:underline focus:outline-none"
          >
            Área Restrita
          </button>
        )}
      </footer>
       <a
        href="https://wa.me/551139726715"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 p-4 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600 transition-all duration-300 transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-green-300"
        aria-label="Fale no WhatsApp"
        title="Fale no WhatsApp"
      >
        <WhatsappIcon className="w-8 h-8" />
      </a>
    </div>
  );
};

export default App;