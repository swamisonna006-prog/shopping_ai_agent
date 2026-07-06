import React from 'react';
import { TrackingInfo } from '../../types';
import { Truck, ExternalLink, CheckCircle2, Clock, Circle } from 'lucide-react';

interface TrackingCardProps {
  tracking: TrackingInfo;
}

export default function TrackingCard({ tracking }: TrackingCardProps) {
  const getStepIcon = (status: 'completed' | 'current' | 'upcoming') => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-5 h-5 text-emerald-500 bg-white" />;
      case 'current':
        return (
          <div className="w-5 h-5 rounded-full border-2 border-blue-500 bg-white flex items-center justify-center relative">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-ping absolute"></span>
            <span className="w-2 h-2 rounded-full bg-blue-500 z-10"></span>
          </div>
        );
      case 'upcoming':
        return <Circle className="w-5 h-5 text-slate-200 bg-white fill-slate-50" />;
    }
  };

  const getStepLabelClass = (status: 'completed' | 'current' | 'upcoming') => {
    switch (status) {
      case 'completed':
        return 'text-slate-800 font-semibold';
      case 'current':
        return 'text-blue-600 font-bold';
      case 'upcoming':
        return 'text-slate-400 font-normal';
    }
  };

  return (
    <div className="bg-white border border-slate-100 rounded-xl shadow-sm overflow-hidden my-2 max-w-md w-full animate-fade-in">
      {/* Header */}
      <div className="bg-slate-50 px-4 py-3 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Truck className="w-4 h-4 text-slate-500" />
          <span className="text-xs font-bold text-slate-700">{tracking.carrier} Delivery Status</span>
        </div>
        <span className="text-xs font-medium text-slate-400 font-mono">#{tracking.trackingNumber}</span>
      </div>

      {/* Hero Stats */}
      <div className="p-4 bg-blue-50/40 border-b border-slate-50">
        <span className="text-xs text-slate-400 font-medium">Estimated Arrival</span>
        <h4 className="text-lg font-extrabold text-blue-900 mt-0.5">{tracking.estDelivery}</h4>
      </div>

      {/* Stepper Content */}
      <div className="p-5 flex flex-col gap-6 relative">
        {/* Connection line helper */}
        <div className="absolute top-[2.5rem] bottom-[2.5rem] left-[1.75rem] w-0.5 bg-slate-100 z-0"></div>

        {tracking.steps.map((step, index) => (
          <div key={index} className="flex gap-4 items-start relative z-10">
            <div className="flex-shrink-0 flex items-center justify-center">
              {getStepIcon(step.status)}
            </div>
            <div className="flex flex-col">
              <span className={`text-xs ${getStepLabelClass(step.status)}`}>{step.label}</span>
              <span className="text-[10px] text-slate-400 mt-0.5">{step.date}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="px-4 py-3 bg-slate-50 flex items-center justify-between gap-3 text-xs border-t border-slate-100">
        <span className="text-slate-400">Updates sync in real-time</span>
        <button className="px-3 py-1.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-semibold rounded-lg shadow-sm transition flex items-center gap-1.5">
          Track Externally
          <ExternalLink className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
