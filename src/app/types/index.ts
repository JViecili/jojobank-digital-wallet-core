/**
 * Tipos globais da aplicação JojoBank
 */

export type TransactionType = 'deposit' | 'withdrawal' | 'transfer';

export type UserRole = 'user' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  cpf: string;
  accountNumber: string;
  balance: number;
  isAdmin?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  description: string;
  date: Date;
  from?: string;
  to?: string;
  userId?: string;
}

export interface FormErrors {
  [key: string]: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface FilterParams {
  type?: TransactionType;
  startDate?: Date;
  endDate?: Date;
}
