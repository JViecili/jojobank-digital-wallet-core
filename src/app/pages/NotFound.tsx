import { useNavigate } from 'react-router';
import { Logo } from '../components/Logo';
import { Button } from '../components/Button';
import { AlertCircle, Home } from 'lucide-react';

export function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#2E1065] via-[#7C3AED] to-[#2E1065] p-4">
      <div className="text-center">
        <Logo size="lg" />
        
        <div className="mt-12 bg-white rounded-2xl shadow-2xl p-8 max-w-md mx-auto">
          <div className="w-20 h-20 bg-[#EF4444]/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="w-12 h-12 text-[#EF4444]" />
          </div>
          
          <h1 className="text-6xl font-bold text-slate-900 mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-slate-800 mb-2">Página não encontrada</h2>
          <p className="text-slate-600 mb-8">
            A página que você está procurando não existe ou foi movida.
          </p>
          
          <Button
            onClick={() => navigate('/dashboard')}
            variant="primary"
            className="w-full"
          >
            <Home className="w-5 h-5 mr-2" />
            Voltar ao Início
          </Button>
        </div>
      </div>
    </div>
  );
}
