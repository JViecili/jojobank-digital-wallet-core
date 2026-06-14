import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useBank } from '../context/BankContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Logo } from '../components/Logo';
import { ArrowLeft, TrendingDown, CheckCircle, DollarSign, AlertCircle } from 'lucide-react';
import { Modal } from '../components/Modal';

export function Withdraw() {
  const { currentUser, withdraw } = useBank();
  const navigate = useNavigate();
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState('');

  if (!currentUser) {
    navigate('/login');
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const value = parseFloat(amount);

    if (value <= 0) {
      setError('Digite um valor válido');
      return;
    }

    if (value > currentUser.balance) {
      setError('Saldo insuficiente');
      return;
    }

    if (withdraw(value, description || 'Saque')) {
      setShowSuccess(true);
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    } else {
      setError('Erro ao processar saque');
    }
  };

  const quickAmounts = [50, 100, 200, 500].filter((v) => v <= currentUser.balance);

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
          <h1 className="text-2xl font-bold">Realizar Saque</h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-[#EF4444]/10 rounded-lg">
              <TrendingDown className="w-8 h-8 text-[#EF4444]" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Sacar Dinheiro</h2>
              <p className="text-sm text-slate-600">
                Saldo disponível: R$ {currentUser.balance.toFixed(2)}
              </p>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700">
              <AlertCircle className="w-5 h-5" />
              <span className="text-sm">{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {quickAmounts.length > 0 && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Valor rápido
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {quickAmounts.map((value) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setAmount(value.toString())}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        amount === value.toString()
                          ? 'border-[#EF4444] bg-[#EF4444]/10 text-[#EF4444]'
                          : 'border-slate-300 hover:border-[#EF4444]'
                      }`}
                    >
                      <DollarSign className="w-4 h-4 mx-auto mb-1" />
                      <span className="font-semibold">R$ {value}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Ou digite o valor
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600">
                  R$
                </span>
                <Input
                  type="number"
                  step="0.01"
                  min="0.01"
                  max={currentUser.balance}
                  placeholder="0,00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <Input
              type="text"
              label="Descrição (opcional)"
              placeholder="Ex: Saque no caixa eletrônico"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <div className="p-4 bg-[#EF4444]/10 rounded-lg border border-[#EF4444]/30">
              <p className="text-sm text-slate-700">
                O valor será debitado imediatamente da sua conta.
              </p>
            </div>

            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/dashboard')}
                className="flex-1"
              >
                Cancelar
              </Button>
              <Button type="submit" variant="danger" className="flex-1">
                Confirmar Saque
              </Button>
            </div>
          </form>
        </Card>
      </div>

      {/* Success Modal */}
      <Modal isOpen={showSuccess} onClose={() => {}} title="Saque realizado!">
        <div className="text-center py-4">
          <div className="w-16 h-16 bg-[#22C55E]/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10 text-[#22C55E]" />
          </div>
          <h3 className="text-xl font-semibold text-slate-900 mb-2">Sucesso!</h3>
          <p className="text-slate-600">Seu saque foi processado com sucesso.</p>
          <p className="text-sm text-slate-500 mt-2">Redirecionando...</p>
        </div>
      </Modal>
    </div>
  );
}
