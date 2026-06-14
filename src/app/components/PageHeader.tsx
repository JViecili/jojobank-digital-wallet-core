import { useNavigate } from 'react-router';
import { Logo } from './Logo';
import { Button } from './Button';
import { ArrowLeft, LogOut } from 'lucide-react';
import { useBank } from '../context/BankContext';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  showBackButton?: boolean;
  showLogout?: boolean;
}

export function PageHeader({
  title,
  subtitle,
  showBackButton = true,
  showLogout = false,
}: PageHeaderProps) {
  const navigate = useNavigate();
  const { logout } = useBank();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="bg-gradient-to-r from-[#2E1065] via-[#7C3AED] to-[#2E1065] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            {showBackButton && (
              <button
                onClick={() => navigate('/dashboard')}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                aria-label="Voltar"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>
            )}
            <Logo size="sm" showTagline={false} />
          </div>
          {showLogout && (
            <Button
              variant="outline"
              onClick={handleLogout}
              className="bg-white/10 border-white/30 text-white hover:bg-white/20"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sair
            </Button>
          )}
        </div>
        <div>
          <h1 className="text-2xl font-bold">{title}</h1>
          {subtitle && <p className="text-white/80 text-sm mt-1">{subtitle}</p>}
        </div>
      </div>
    </div>
  );
}
