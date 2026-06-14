import { useNavigate } from 'react-router';
import { useBank } from '../context/BankContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Logo } from '../components/Logo';
import {
  ArrowLeft,
  Users,
  Wallet,
  TrendingUp,
  Shield,
  Search,
  MoreVertical,
} from 'lucide-react';
import { useState } from 'react';

export function Admin() {
  const { currentUser, getAllAccounts } = useBank();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  if (!currentUser || !currentUser.isAdmin) {
    navigate('/dashboard');
    return null;
  }

  const allAccounts = getAllAccounts();
  const filteredAccounts = allAccounts.filter(
    (acc) =>
      acc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      acc.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      acc.accountNumber.includes(searchTerm)
  );

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const totalBalance = allAccounts.reduce((sum, acc) => sum + acc.balance, 0);
  const totalAccounts = allAccounts.length;
  const activeAccounts = allAccounts.filter((acc) => acc.balance > 0).length;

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
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-6 h-6 text-[#FACC15]" />
                <h1 className="text-2xl font-bold">Painel Administrativo</h1>
              </div>
              <p className="text-white/80 text-sm">Gerenciamento de contas e usuários</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Total de Contas</p>
                <p className="text-3xl font-bold text-[#7C3AED]">{totalAccounts}</p>
              </div>
              <div className="p-3 bg-[#7C3AED]/10 rounded-lg">
                <Users className="w-8 h-8 text-[#7C3AED]" />
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Contas Ativas</p>
                <p className="text-3xl font-bold text-[#22C55E]">{activeAccounts}</p>
              </div>
              <div className="p-3 bg-[#22C55E]/10 rounded-lg">
                <TrendingUp className="w-8 h-8 text-[#22C55E]" />
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Saldo Total</p>
                <p className="text-3xl font-bold text-[#FACC15]">{formatCurrency(totalBalance)}</p>
              </div>
              <div className="p-3 bg-[#FACC15]/10 rounded-lg">
                <Wallet className="w-8 h-8 text-[#FACC15]" />
              </div>
            </div>
          </Card>
        </div>

        {/* Accounts Table */}
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-slate-900">Todas as Contas</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Buscar conta..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 px-4 font-medium text-slate-700">Conta</th>
                  <th className="text-left py-3 px-4 font-medium text-slate-700">Nome</th>
                  <th className="text-left py-3 px-4 font-medium text-slate-700">Email</th>
                  <th className="text-left py-3 px-4 font-medium text-slate-700">CPF</th>
                  <th className="text-right py-3 px-4 font-medium text-slate-700">Saldo</th>
                  <th className="text-center py-3 px-4 font-medium text-slate-700">Status</th>
                  <th className="text-center py-3 px-4 font-medium text-slate-700">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredAccounts.map((account) => (
                  <tr
                    key={account.id}
                    className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-[#7C3AED]/10 rounded-full flex items-center justify-center">
                          <span className="font-semibold text-[#7C3AED]">
                            {account.accountNumber}
                          </span>
                        </div>
                        {account.isAdmin && (
                          <Shield className="w-4 h-4 text-[#FACC15]" title="Administrador" />
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <p className="font-medium text-slate-900">{account.name}</p>
                    </td>
                    <td className="py-4 px-4">
                      <p className="text-sm text-slate-600">{account.email}</p>
                    </td>
                    <td className="py-4 px-4">
                      <p className="text-sm text-slate-600">{account.cpf}</p>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <p className="font-semibold text-slate-900">
                        {formatCurrency(account.balance)}
                      </p>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          account.balance > 0
                            ? 'bg-[#22C55E]/10 text-[#22C55E]'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {account.balance > 0 ? 'Ativa' : 'Inativa'}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                        <MoreVertical className="w-4 h-4 text-slate-600" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredAccounts.length === 0 && (
            <div className="text-center py-12">
              <Users className="w-16 h-16 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-600">Nenhuma conta encontrada</p>
              <p className="text-sm text-slate-500 mt-1">
                Tente ajustar sua busca
              </p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
