import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { api } from '../services/api';

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal' | 'transfer';
  amount: number;
  description: string;
  date: Date;
  from?: string;
  to?: string;
}

export interface Account {
  id: string;
  name: string;
  email: string;
  cpf: string;
  balance: number;
  accountNumber: string;
  isAdmin?: boolean;
}

interface BankContextType {
  currentUser: Account | null;
  accounts: Account[];
  transactions: Transaction[];
  loadingUser: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (name: string, email: string, cpf: string, password: string) => Promise<boolean>;
  deposit: (amount: number, description: string) => Promise<boolean>;
  withdraw: (amount: number, description: string) => Promise<boolean>;
  transfer: (toAccountNumber: string, amount: number, description: string) => Promise<boolean>;
  getAllAccounts: () => Account[];
  refreshUser: () => Promise<void>;
}

const BankContext = createContext<BankContextType | undefined>(undefined);

function mapBackendAccount(account: any): Account {
  return {
    id: account.id,
    name: account.ownerName,
    email: account.email,
    cpf: account.document,
    balance: account.balance / 100,
    accountNumber: account.id,
    isAdmin: account.email === 'admin@jojobank.com',
  };
}

export function BankProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<Account | null>(null);
  const [accounts] = useState<Account[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loadingUser, setLoadingUser] = useState(true);

  async function refreshUser() {
    const token = localStorage.getItem('jojobank_token');

    if (!token) {
      setCurrentUser(null);
      return;
    }

    try {
      const response = await api.get('/me', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const user = mapBackendAccount(response.data.account);

      setCurrentUser(user);
      localStorage.setItem('jojobank_user', JSON.stringify(user));
    } catch {
      localStorage.removeItem('jojobank_token');
      localStorage.removeItem('jojobank_user');
      setCurrentUser(null);
    }
  }

  useEffect(() => {
    async function loadUser() {
      try {
        setLoadingUser(true);
        await refreshUser();
      } finally {
        setLoadingUser(false);
      }
    }

    loadUser();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const response = await api.post('/login', {
        email,
        password,
      });

      const user = mapBackendAccount(response.data.account);

      localStorage.setItem('jojobank_token', response.data.token);
      localStorage.setItem('jojobank_user', JSON.stringify(user));

      setCurrentUser(user);

      return true;
    } catch {
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('jojobank_token');
    localStorage.removeItem('jojobank_user');
    setCurrentUser(null);
  };

  const register = async (
    name: string,
    email: string,
    cpf: string,
    password: string
  ): Promise<boolean> => {
    try {
      await api.post('/accounts', {
        ownerName: name,
        email,
        document: cpf,
        password,
      });

      return true;
    } catch {
      return false;
    }
  };

  const deposit = async (amount: number, description: string): Promise<boolean> => {
    if (!currentUser) return false;

    try {
      await api.post('/deposit', {
        accountId: currentUser.id,
        amount,
      });

      await refreshUser();

      setTransactions((prev) => [
        {
          id: crypto.randomUUID(),
          type: 'deposit',
          amount,
          description,
          date: new Date(),
        },
        ...prev,
      ]);

      return true;
    } catch {
      return false;
    }
  };

  const withdraw = async (amount: number, description: string): Promise<boolean> => {
    if (!currentUser) return false;

    try {
      await api.post('/withdraw', {
        accountId: currentUser.id,
        amount,
      });

      await refreshUser();

      setTransactions((prev) => [
        {
          id: crypto.randomUUID(),
          type: 'withdrawal',
          amount,
          description,
          date: new Date(),
        },
        ...prev,
      ]);

      return true;
    } catch {
      return false;
    }
  };

  const transfer = async (
    toAccountNumber: string,
    amount: number,
    description: string
  ): Promise<boolean> => {
    if (!currentUser) return false;

    try {
      await api.post('/transfer', {
        senderId: currentUser.id,
        receiverId: toAccountNumber,
        amount,
      });

      await refreshUser();

      setTransactions((prev) => [
        {
          id: crypto.randomUUID(),
          type: 'transfer',
          amount,
          description,
          date: new Date(),
          from: currentUser.accountNumber,
          to: toAccountNumber,
        },
        ...prev,
      ]);

      return true;
    } catch {
      return false;
    }
  };

  const getAllAccounts = (): Account[] => accounts;

  return (
    <BankContext.Provider
      value={{
        currentUser,
        accounts,
        transactions,
        loadingUser,
        login,
        logout,
        register,
        deposit,
        withdraw,
        transfer,
        getAllAccounts,
        refreshUser,
      }}
    >
      {children}
    </BankContext.Provider>
  );
}

export function useBank() {
  const context = useContext(BankContext);

  if (!context) {
    throw new Error('useBank must be used within a BankProvider');
  }

  return context;
}