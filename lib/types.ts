export type Language = 'hausa' | 'english' | 'mixed';

export interface Profile {
  id: string;
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  language: Language;
  avatarUrl: string;
  createdAt: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  balance: number;
}

export interface DebtRecord {
  id: string;
  customerName: string;
  amount: number;
  paid: number;
  dueDate: string;
  status: 'active' | 'paid' | 'overdue';
  productName?: string;
}

export interface Payment {
  id: string;
  debtId: string;
  amount: number;
  paidAt: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
}

export interface Conversation {
  id: string;
  prompt: string;
  answer: string;
  createdAt: string;
}

export interface Settings {
  language: Language;
  remindersEnabled: boolean;
  notificationsEnabled: boolean;
  darkMode: boolean;
}

export interface AppState {
  profile: Profile | null;
  debts: DebtRecord[];
  customers: Customer[];
  payments: Payment[];
  products: Product[];
  conversations: Conversation[];
  settings: Settings;
  authSession: {
    userId: string | null;
    email: string | null;
    lastSignedIn: string | null;
  };
}
