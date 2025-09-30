export interface FormData {
  name: string;
  age: string;
  planName: string;
  selectedClass: {
    turmaName: string;
    day: string;
    time: string;
    date: string;
  } | null;
  guardianName: string;
  guardianEmail: string;
  guardianPhone: string;
}

export interface Plan {
  id: number;
  name: string;
  price: number;
  duration: 'Mensal' | 'Trimestral' | 'Avulsa' | 'Outro';
  description: string;
}

export interface Turma {
  id: number;
  name: string;
  day: 'Segunda' | 'Terça' | 'Quarta' | 'Quinta' | 'Sexta';
  startTime: string;
  endTime: string;
  ageGroup: string; // Faixa etária
  students: string[]; // Array of student names for simplicity
  maxStudents: number; // Número de vagas
  teacherId: number | null;
}

export interface Document {
  id: number;
  name: string;
  uploadDate: string;
  url: string;
}

export interface Guardian {
  name: string;
  email: string;
  phone: string;
}

export interface Student {
  id: number;
  name: string;
  age: number;
  plan: string;
  status: 'Ativo' | 'Inativo';
  turmaId: number | null;
  guardian: Guardian;
  school: {
    name: string;
    grade: string;
  };
  observations: string;
  documents: Document[];
}

export interface Teacher {
  id: number;
  name: string;
  role: 'Professora' | 'Auxiliar';
  email: string;
  phone: string;
}

export interface IncomeEntry {
    id: number;
    date: string;
    description: string;
    amount: number;
    status: 'Pago' | 'Pendente';
}

export type ExpenseCategory = 'Folha de Pagamento' | 'Material da Piscina' | 'Manutenção' | 'Outros';

export interface ExpenseEntry {
    id: number;
    date: string;
    description: string;
    amount: number;
    category: ExpenseCategory;
}