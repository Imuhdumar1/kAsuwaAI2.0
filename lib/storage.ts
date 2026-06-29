import type { AppState, Conversation, Customer, DebtRecord, Payment, Product, Profile, Settings } from './types';

const STORAGE_KEY = 'kasuwaai-state-v1';

function createDefaultState(): AppState {
  return {
    profile: null,
    debts: [],
    customers: [],
    payments: [],
    products: [],
    conversations: [],
    settings: {
      language: 'english',
      remindersEnabled: true,
      notificationsEnabled: true,
      darkMode: true
    },
    authSession: {
      userId: null,
      email: null,
      lastSignedIn: null
    }
  };
}

function isBrowser() {
  return typeof window !== 'undefined';
}

export function getStoredAppState(): AppState {
  if (!isBrowser()) return createDefaultState();

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();

    const parsed = JSON.parse(raw) as AppState;
    return {
      ...createDefaultState(),
      ...parsed,
      settings: { ...createDefaultState().settings, ...(parsed.settings ?? {}) },
      authSession: { ...createDefaultState().authSession, ...(parsed.authSession ?? {}) }
    };
  } catch {
    return createDefaultState();
  }
}

export function saveStoredAppState(state: AppState) {
  if (!isBrowser()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function saveProfile(profile: Profile) {
  const state = getStoredAppState();
  state.profile = profile;
  saveStoredAppState(state);
}

export function saveSettings(settings: Settings) {
  const state = getStoredAppState();
  state.settings = settings;
  saveStoredAppState(state);
}

export function saveDebt(debt: DebtRecord) {
  const state = getStoredAppState();
  state.debts = [...state.debts.filter((item) => item.id !== debt.id), debt];
  saveStoredAppState(state);
}

export function savePayment(payment: Payment) {
  const state = getStoredAppState();
  state.payments = [...state.payments.filter((item) => item.id !== payment.id), payment];
  saveStoredAppState(state);
}

export function saveProduct(product: Product) {
  const state = getStoredAppState();
  state.products = [...state.products.filter((item) => item.id !== product.id), product];
  saveStoredAppState(state);
}

export function saveCustomer(customer: Customer) {
  const state = getStoredAppState();
  state.customers = [...state.customers.filter((item) => item.id !== customer.id), customer];
  saveStoredAppState(state);
}

export function saveConversation(conversation: Conversation) {
  const state = getStoredAppState();
  state.conversations = [conversation, ...state.conversations].slice(0, 20);
  saveStoredAppState(state);
}

export function persistAuthSession(email: string, userId: string) {
  const state = getStoredAppState();
  state.authSession = { userId, email, lastSignedIn: new Date().toISOString() };
  saveStoredAppState(state);
}

export function clearAuthSession() {
  const state = getStoredAppState();
  state.authSession = { userId: null, email: null, lastSignedIn: null };
  saveStoredAppState(state);
}
