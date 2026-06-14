import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useBank } from '../context/BankContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Logo } from '../components/Logo';
import { Modal } from '../components/Modal';
import { ArrowLeft, ArrowLeftRight, CheckCircle, AlertCircle, User } from 'lucide-react';

export function Transfer() {
  const { currentUser, transfer, accounts } = useBank();
  const navigate = useNavigate();
  const [accountNumber, setAccountNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState('');
  const [recipientName, setRecipientName] = useState('');

  if (!currentUser) {
    navigate('/login');
    return null;
  }

  const validateAccount = () => {
    const recipient = accounts.find((acc) => acc.accountNumber === accountNumber);
    if (!recipient) {
      setError('Conta não encontrada');
      return false;
    }
    if (recipient.id === currentUser.id) {
      setError('Você não pode transferir para sua própria conta');
      return false;
    }
    setRecipientName(recipient.name);
    return true;
  };

  const handleNext = (e: React.FormEvent) => {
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

    if (validateAccount()) {
      setShowConfirm(true);
    }
  };

  const handleConfirm = () => {
    if (transfer(accountNumber, parseFloat(amount), description || 'Transferência')) {
      setShowConfirm(false);
      setShowSuccess(true);
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    } else {
      setError('Erro ao processar transferência');
      setShowConfirm(false);
    }
  };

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
          <h1 className="text-2xl font-bold">Fazer Transferência</h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-[#7C3AED]/10 rounded-lg">
              <ArrowLeftRight className="w-8 h-8 text-[#7C3AED]" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Enviar Dinheiro</h2>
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

          <form onSubmit={handleNext} className="space-y-6">
            <Input
              type="text"
              label="Número da conta"
              placeholder="Ex: 1001"
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value)}
              required
            />

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Valor</label>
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
              placeholder="Ex: Pagamento de aluguel"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
              <h4 className="font-medium text-slate-900 mb-2">Contas disponíveis:</h4>
              <div className="space-y-1">
                {accounts
                  .filter((acc) => acc.id !== currentUser.id)
                  .slice(0, 3)
                  .map((acc) => (
                    <button
                      key={acc.id}
                      type="button"
                      onClick={() => setAccountNumber(acc.accountNumber)}
                      className="text-sm text-slate-600 hover:text-[#7C3AED] flex items-center gap-2"
                    >
                      <User className="w-3 h-3" />
                      {acc.name} - Conta {acc.accountNumber}
                    </button>
                  ))}
              </div>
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
              <Button type="submit" variant="primary" className="flex-1">
                Continuar
              </Button>
            </div>
          </form>
        </Card>
      </div>

      {/* Confirmation Modal */}
      <Modal isOpen={showConfirm} onClose={() => setShowConfirm(false)} title="Confirmar Transferência">
        <div className="space-y-4">
          <div className="p-4 bg-slate-50 rounded-lg">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-slate-600">Para:</span>
                <span className="font-medium text-slate-900">{recipientName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600">Conta:</span>
                <span className="font-medium text-slate-900">{accountNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600">Valor:</span>
                <span className="font-semibold text-[#7C3AED]">R$ {parseFloat(amount).toFixed(2)}</span>
              </div>
              {description && (
                <div className="flex justify-between">
                  <span className="text-sm text-slate-600">Descrição:</span>
                  <span className="font-medium text-slate-900">{description}</span>
                </div>
              )}
            </div>
          </div>

          <p className="text-sm text-slate-600">
            Você confirma esta transferência? A operação não poderá ser desfeita.
          </p>

          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowConfirm(false)}
              className="flex-1"
            >
              Cancelar
            </Button>
            <Button
              type="button"
              variant="primary"
              onClick={handleConfirm}
              className="flex-1"
            >
              Confirmar
            </Button>
          </div>
        </div>
      </Modal>

      {/* Success Modal */}
      <Modal isOpen={showSuccess} onClose={() => {}} title="Transferência realizada!">
        <div className="text-center py-4">
          <div className="w-16 h-16 bg-[#22C55E]/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10 text-[#22C55E]" />
          </div>
          <h3 className="text-xl font-semibold text-slate-900 mb-2">Sucesso!</h3>
          <p className="text-slate-600">Sua transferência foi processada com sucesso.</p>
          <p className="text-sm text-slate-500 mt-2">Redirecionando...</p>
        </div>
      </Modal>
    </div>
  );
}
