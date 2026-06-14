import { Modal } from './Modal';
import { Button } from './Button';
import { useConfetti } from '../hooks/useConfetti';
import { useEffect } from 'react';
import { Sparkles, Gift, TrendingUp } from 'lucide-react';

interface WelcomeModalProps {
  isOpen: boolean;
  onClose: () => void;
  userName: string;
}

export function WelcomeModal({ isOpen, onClose, userName }: WelcomeModalProps) {
  const { celebrate } = useConfetti();

  useEffect(() => {
    if (isOpen) {
      celebrate();
    }
  }, [isOpen, celebrate]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="🎉 Bem-vindo ao JojoBank!">
      <div className="text-center space-y-6">
        <div className="relative">
          <div className="w-20 h-20 bg-gradient-to-br from-[#7C3AED] to-[#2E1065] rounded-full mx-auto flex items-center justify-center">
            <Sparkles className="w-10 h-10 text-[#FACC15]" />
          </div>
          <div className="absolute inset-0 blur-2xl bg-[#7C3AED]/30 mx-auto w-20 h-20" />
        </div>

        <div>
          <h3 className="text-2xl font-bold text-slate-900 mb-2">
            Olá, {userName}!
          </h3>
          <p className="text-slate-600">
            Sua conta foi criada com sucesso! Você agora faz parte da nova dimensão financeira.
          </p>
        </div>

        <div className="bg-gradient-to-r from-[#7C3AED]/10 to-[#2E1065]/10 rounded-xl p-6 space-y-3">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-[#22C55E]/10 rounded-lg">
              <TrendingUp className="w-5 h-5 text-[#22C55E]" />
            </div>
            <div className="text-left">
              <h4 className="font-semibold text-slate-900">Faça seu primeiro depósito</h4>
              <p className="text-sm text-slate-600">Adicione fundos para começar a usar</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 bg-[#7C3AED]/10 rounded-lg">
              <Gift className="w-5 h-5 text-[#7C3AED]" />
            </div>
            <div className="text-left">
              <h4 className="font-semibold text-slate-900">Explore os recursos</h4>
              <p className="text-sm text-slate-600">Saque, transferências e muito mais</p>
            </div>
          </div>
        </div>

        <Button onClick={onClose} variant="primary" className="w-full">
          Começar agora
        </Button>
      </div>
    </Modal>
  );
}
