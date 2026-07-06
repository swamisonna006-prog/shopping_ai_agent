import React from 'react';
import { RefundStatus } from '../../types';
import { RefreshCcw, Landmark, Receipt, Sparkles } from 'lucide-react';

interface RefundCardProps {
  refund: RefundStatus;
}

export default function RefundCard({ refund }: RefundCardProps) {
  const isCompleted = refund.status === 'Completed';

  return (
    <div className="bg-white border border-slate-100 rounded-xl shadow-sm overflow-hidden my-2 max-w-md w-full animate-fade-in">
      {/* Header */}
      <div className="bg-slate-50 px-4 py-3 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <RefreshCcw className="w-4 h-4 text-violet-600 animate-spin-slow" />
          <span className="text-xs font-bold text-slate-700">Refund Status</span>
        </div>
        <span className="text-[10px] text-slate-400 font-mono">Ref: #{refund.orderId}</span>
      </div>

      {/* Info Body */}
      <div className="p-5 flex flex-col gap-4">
        {/* Large Amount */}
        <div className="flex justify-between items-center bg-violet-50/40 border border-violet-100/50 rounded-xl p-4">
          <div className="flex flex-col">
            <span className="text-[10px] text-violet-600 font-bold uppercase tracking-wider">Total Refund Amount</span>
            <span className="text-2xl font-black text-violet-950 mt-1">₹{refund.amount.toLocaleString('en-IN')}</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-violet-100 text-violet-700 flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
        </div>

        {/* Audit Details */}
        <div className="flex flex-col gap-3 text-xs text-slate-600">
          <div className="flex justify-between border-b border-slate-50 pb-2">
            <span className="text-slate-400 font-medium flex items-center gap-1.5">
              <Landmark className="w-3.5 h-3.5 text-slate-400" />
              Credited To
            </span>
            <span className="font-semibold text-slate-700">{refund.payment}</span>
          </div>
          <div className="flex justify-between border-b border-slate-50 pb-2">
            <span className="text-slate-400 font-medium flex items-center gap-1.5">
              <Receipt className="w-3.5 h-3.5 text-slate-400" />
              Refund Date
            </span>
            <span className="font-semibold text-slate-700">{refund.dateRefunded}</span>
          </div>
          <div className="flex justify-between pb-1">
            <span className="text-slate-400 font-medium flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${isCompleted ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse'}`}></span>
              Status
            </span>
            <span className={`font-bold ${isCompleted ? 'text-emerald-600' : 'text-amber-600'}`}>
              {refund.status}
            </span>
          </div>
        </div>
      </div>

      {/* Confirmation text */}
      <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 text-[11px] text-slate-400 leading-relaxed">
        Refunds usually post to bank accounts within 3 to 5 business days, depending on your bank's processing policies.
      </div>
    </div>
  );
}
