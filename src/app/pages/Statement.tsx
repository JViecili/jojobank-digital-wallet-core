import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useBank } from '../context/BankContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Logo } from '../components/Logo';
import {
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  ArrowLeftRight,
  Receipt,
  Calendar,
  Download,
  Filter,
} from 'lucide-react';

export function Statement() {
  const { currentUser, transactions } = useBank();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'all' | 'deposit' | 'withdrawal' | 'transfer'>('all');

  if (!currentUser) {
    navigate('/login');
    return null;
  }

  const filteredTransactions =
    filter === 'all' ? transactions : transactions.filter((t) => t.type === filter);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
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

  const totalDeposits = transactions
    .filter((t) => t.type === 'deposit')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalWithdrawals = transactions
    .filter((t) => t.type === 'withdrawal' || t.type === 'transfer')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2E1065] via-[#7C3AED] to-[#2E1065] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={() => navigate('/dashboard')}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <Logo size="sm" showTagline={false} />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Extrato Completo</h1>
              <p className="text-white/80 text-sm mt-1">
                Conta: {currentUser.accountNumber} - {currentUser.name}
              </p>
            </div>
            <Button
              variant="outline"
              className="bg-white/10 border-white/30 text-white hover:bg-white/20"
            >
              <Download className="w-4 h-4 mr-2" />
              Exportar PDF
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Total de Entradas</p>
                <p className="text-2xl font-bold text-[#22C55E]">{formatCurrency(totalDeposits)}</p>
              </div>
              <div className="p-3 bg-[#22C55E]/10 rounded-lg">
                <TrendingUp className="w-6 h-6 text-[#22C55E]" />
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Total de Saídas</p>
                <p className="text-2xl font-bold text-[#EF4444]">{formatCurrency(totalWithdrawals)}</p>
              </div>
              <div className="p-3 bg-[#EF4444]/10 rounded-lg">
                <TrendingDown className="w-6 h-6 text-[#EF4444]" />
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Saldo Atual</p>
                <p className="text-2xl font-bold text-[#7C3AED]">
                  {formatCurrency(currentUser.balance)}
                </p>
              </div>
              <div className="p-3 bg-[#7C3AED]/10 rounded-lg">
                <Receipt className="w-6 h-6 text-[#7C3AED]" />
              </div>
            </div>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-2 text-slate-700">
              <Filter className="w-5 h-5" />
              <span className="font-medium">Filtrar por:</span>
            </div>
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg transition-all ${
                  filter === 'all'
                    ? 'bg-[#7C3AED] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Todas
              </button>
              <button
                onClick={() => setFilter('deposit')}
                className={`px-4 py-2 rounded-lg transition-all ${
                  filter === 'deposit'
                    ? 'bg-[#22C55E] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Depósitos
              </button>
              <button
                onClick={() => setFilter('withdrawal')}
                className={`px-4 py-2 rounded-lg transition-all ${
                  filter === 'withdrawal'
                    ? 'bg-[#EF4444] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Saques
              </button>
              <button
                onClick={() => setFilter('transfer')}
                className={`px-4 py-2 rounded-lg transition-all ${
                  filter === 'transfer'
                    ? 'bg-[#7C3AED] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Transferências
              </button>
            </div>
          </div>
        </Card>

        {/* Transactions List */}
        <Card>
          <div className="flex items-center gap-2 mb-6">
            <Calendar className="w-5 h-5 text-slate-600" />
            <h2 className="text-xl font-semibold text-slate-900">
              Histórico de Transações ({filteredTransactions.length})
            </h2>
          </div>

          {filteredTransactions.length === 0 ? (
            <div className="text-center py-12">
              <Receipt className="w-16 h-16 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-600">Nenhuma transação encontrada</p>
              <p className="text-sm text-slate-500 mt-1">
                Ajuste os filtros ou realize uma nova operação
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-white rounded-lg shadow-sm">
                      {getTransactionIcon(transaction.type)}
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">
                        {getTransactionLabel(transaction.type)}
                      </p>
                      <p className="text-sm text-slate-600">{transaction.description}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Calendar className="w-3 h-3 text-slate-400" />
                        <p className="text-xs text-slate-500">{formatDate(transaction.date)}</p>
                      </div>
                      {transaction.from && transaction.to && (
                        <p className="text-xs text-slate-500 mt-1">
                          De: {transaction.from} → Para: {transaction.to}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <p
                      className={`text-lg font-semibold ${
                        transaction.type === 'deposit' ? 'text-[#22C55E]' : 'text-[#EF4444]'
                      }`}
                    >
                      {transaction.type === 'deposit' ? '+' : '-'}
                      {formatCurrency(transaction.amount)}
                    </p>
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
