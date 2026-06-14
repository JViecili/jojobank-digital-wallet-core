import { useNavigate } from 'react-router';
import { useBank } from '../context/BankContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Logo } from '../components/Logo';
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  ArrowLeftRight,
  Eye,
  EyeOff,
  LogOut,
  Settings,
  PiggyBank,
  Receipt,
} from 'lucide-react';
import { useState } from 'react';

export function Dashboard() {
  const { currentUser, transactions, logout } = useBank();
  const navigate = useNavigate();
  const [showBalance, setShowBalance] = useState(true);

  if (!currentUser) {
    navigate('/login');
    return null;
  }

  const recentTransactions = transactions.slice(0, 5);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }).format(date);
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'deposit':
        return <TrendingUp className="w-5 h-5 text-[#22C55E]" />;
      case 'withdrawal':
        return <TrendingDown className="w-5 h-5 text-[#EF4444]" />;
      case 'transfer':
        return <ArrowLeftRight className="w-5 h-5 text-[#7C3AED]" />;
      default:
        return null;
    }
  };

  const getTransactionLabel = (type: string) => {
    switch (type) {
      case 'deposit':
        return 'Depósito';
      case 'withdrawal':
        return 'Saque';
      case 'transfer':
        return 'Transferência';
      default:
        return type;
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2E1065] via-[#7C3AED] to-[#2E1065] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between mb-6">
            <Logo size="sm" showTagline={false} />
            <div className="flex items-center gap-4">
              {currentUser.isAdmin && (
                <Button
                  variant="outline"
                  onClick={() => navigate('/admin')}
                  className="bg-white/10 border-white/30 text-white hover:bg-white/20"
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Admin
                </Button>
              )}
              <Button
                variant="outline"
                onClick={handleLogout}
                className="bg-white/10 border-white/30 text-white hover:bg-white/20"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sair
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-sm">Olá,</p>
              <h1 className="text-2xl font-bold">{currentUser.name}</h1>
              <p className="text-white/60 text-sm mt-1">Conta: {currentUser.accountNumber}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Balance Card */}
        <Card className="bg-gradient-to-r from-[#7C3AED] to-[#2E1065] text-white mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Wallet className="w-6 h-6" />
              <span className="text-lg">Saldo disponível</span>
            </div>
            <button
              onClick={() => setShowBalance(!showBalance)}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              {showBalance ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
            </button>
          </div>
          <div className="text-4xl font-bold mb-2">
            {showBalance ? formatCurrency(currentUser.balance) : 'R$ •••••••'}
          </div>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card
            onClick={() => navigate('/deposit')}
            className="hover:scale-105 transition-transform cursor-pointer border-2 border-transparent hover:border-[#22C55E]"
          >
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#22C55E]/10 rounded-lg">
                <TrendingUp className="w-6 h-6 text-[#22C55E]" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">Depositar</h3>
                <p className="text-sm text-slate-600">Adicionar fundos</p>
              </div>
            </div>
          </Card>

          <Card
            onClick={() => navigate('/withdraw')}
            className="hover:scale-105 transition-transform cursor-pointer border-2 border-transparent hover:border-[#EF4444]"
          >
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#EF4444]/10 rounded-lg">
                <TrendingDown className="w-6 h-6 text-[#EF4444]" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">Sacar</h3>
                <p className="text-sm text-slate-600">Retirar dinheiro</p>
              </div>
            </div>
          </Card>

          <Card
            onClick={() => navigate('/transfer')}
            className="hover:scale-105 transition-transform cursor-pointer border-2 border-transparent hover:border-[#7C3AED]"
          >
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#7C3AED]/10 rounded-lg">
                <ArrowLeftRight className="w-6 h-6 text-[#7C3AED]" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">Transferir</h3>
                <p className="text-sm text-slate-600">Enviar dinheiro</p>
              </div>
            </div>
          </Card>

          <Card
            onClick={() => navigate('/statement')}
            className="hover:scale-105 transition-transform cursor-pointer border-2 border-transparent hover:border-[#FACC15]"
          >
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#FACC15]/10 rounded-lg">
                <Receipt className="w-6 h-6 text-[#FACC15]" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">Extrato</h3>
                <p className="text-sm text-slate-600">Ver histórico</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Recent Transactions */}
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-slate-900">Transações recentes</h2>
            <Button variant="outline" onClick={() => navigate('/statement')}>
              Ver todas
            </Button>
          </div>

          {recentTransactions.length === 0 ? (
            <div className="text-center py-8">
              <PiggyBank className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-600">Nenhuma transação ainda</p>
              <p className="text-sm text-slate-500 mt-1">
                Comece fazendo um depósito ou transferência
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white rounded-lg">
                      {getTransactionIcon(transaction.type)}
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">
                        {getTransactionLabel(transaction.type)}
                      </p>
                      <p className="text-sm text-slate-600">{transaction.description}</p>
                      <p className="text-xs text-slate-500">{formatDate(transaction.date)}</p>
                    </div>
                  </div>
                  <div
                    className={`font-semibold ${
                      transaction.type === 'deposit'
                        ? 'text-[#22C55E]'
                        : 'text-[#EF4444]'
                    }`}
                  >
                    {transaction.type === 'deposit' ? '+' : '-'}
                    {formatCurrency(transaction.amount)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
