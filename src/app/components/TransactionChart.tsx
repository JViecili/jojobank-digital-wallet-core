import { Transaction } from '../context/BankContext';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface TransactionChartProps {
  transactions: Transaction[];
}

export function TransactionChart({ transactions }: TransactionChartProps) {
  // Group transactions by type
  const deposits = transactions.filter((t) => t.type === 'deposit');
  const withdrawals = transactions.filter((t) => t.type === 'withdrawal');
  const transfers = transactions.filter((t) => t.type === 'transfer');

  const totalDeposits = deposits.reduce((sum, t) => sum + t.amount, 0);
  const totalWithdrawals = withdrawals.reduce((sum, t) => sum + t.amount, 0);
  const totalTransfers = transfers.reduce((sum, t) => sum + t.amount, 0);

  const total = totalDeposits + totalWithdrawals + totalTransfers;

  const percentages = {
    deposits: total > 0 ? (totalDeposits / total) * 100 : 0,
    withdrawals: total > 0 ? (totalWithdrawals / total) * 100 : 0,
    transfers: total > 0 ? (totalTransfers / total) * 100 : 0,
  };

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-slate-900 mb-4">Distribuição de Transações</h3>

      {/* Deposits */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#22C55E]" />
            <span className="text-sm text-slate-700">Depósitos</span>
          </div>
          <span className="text-sm font-medium text-slate-900">{deposits.length}</span>
        </div>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#22C55E] transition-all duration-500"
            style={{ width: `${percentages.deposits}%` }}
          />
        </div>
      </div>

      {/* Withdrawals */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <TrendingDown className="w-4 h-4 text-[#EF4444]" />
            <span className="text-sm text-slate-700">Saques</span>
          </div>
          <span className="text-sm font-medium text-slate-900">{withdrawals.length}</span>
        </div>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#EF4444] transition-all duration-500"
            style={{ width: `${percentages.withdrawals}%` }}
          />
        </div>
      </div>

      {/* Transfers */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-[#7C3AED] rounded-full" />
            <span className="text-sm text-slate-700">Transferências</span>
          </div>
          <span className="text-sm font-medium text-slate-900">{transfers.length}</span>
        </div>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#7C3AED] transition-all duration-500"
            style={{ width: `${percentages.transfers}%` }}
          />
        </div>
      </div>
    </div>
  );
}
