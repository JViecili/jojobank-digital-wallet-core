/**
 * Constantes da aplicação JojoBank
 */

export const APP_NAME = 'JojoBank';
export const APP_TAGLINE = 'Seu dinheiro em uma nova dimensão';

export const COLORS = {
  PURPLE_DARK: '#2E1065',
  PURPLE_MEDIUM: '#7C3AED',
  GOLD: '#FACC15',
  GREEN: '#22C55E',
  RED: '#EF4444',
  BACKGROUND: '#F8FAFC',
  WHITE: '#FFFFFF',
} as const;

export const TRANSACTION_TYPES = {
  DEPOSIT: 'deposit',
  WITHDRAWAL: 'withdrawal',
  TRANSFER: 'transfer',
} as const;

export const TRANSACTION_LABELS = {
  deposit: 'Depósito',
  withdrawal: 'Saque',
  transfer: 'Transferência',
} as const;

export const QUICK_AMOUNTS = [50, 100, 200, 500] as const;

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  DEPOSIT: '/deposit',
  WITHDRAW: '/withdraw',
  TRANSFER: '/transfer',
  STATEMENT: '/statement',
  ADMIN: '/admin',
} as const;

export const ERROR_MESSAGES = {
  INVALID_CREDENTIALS: 'Email ou senha incorretos',
  ACCOUNT_EXISTS: 'Email ou CPF já cadastrado',
  INSUFFICIENT_BALANCE: 'Saldo insuficiente',
  INVALID_AMOUNT: 'Digite um valor válido',
  ACCOUNT_NOT_FOUND: 'Conta não encontrada',
  TRANSFER_SAME_ACCOUNT: 'Você não pode transferir para sua própria conta',
  PASSWORD_MISMATCH: 'As senhas não coincidem',
  PASSWORD_TOO_SHORT: 'A senha deve ter pelo menos 6 caracteres',
  GENERIC_ERROR: 'Erro ao processar operação',
} as const;

export const SUCCESS_MESSAGES = {
  DEPOSIT: 'Depósito realizado com sucesso',
  WITHDRAWAL: 'Saque realizado com sucesso',
  TRANSFER: 'Transferência realizada com sucesso',
  REGISTRATION: 'Conta criada com sucesso',
  LOGIN: 'Login realizado com sucesso',
} as const;

export const DEFAULT_PASSWORD = 'senha123'; // Para fins acadêmicos apenas
