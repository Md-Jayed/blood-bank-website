import React from 'react';
import { CheckCircle2, Clock, AlertTriangle, XCircle } from 'lucide-react';

type StatusVariant = 'success' | 'warning' | 'danger' | 'neutral' | 'navy';

interface StatusTextProps {
  label: string;
  variant?: StatusVariant;
  showIcon?: boolean;
}

const STYLES: Record<StatusVariant, string> = {
  success: 'text-[#16A34A]',
  warning: 'text-[#D97706]',
  danger: 'text-[#D62828]',
  neutral: 'text-slate-600',
  navy: 'text-[#102344]',
};

export const StatusText: React.FC<StatusTextProps> = ({
  label,
  variant = 'neutral',
  showIcon = true,
}) => {
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap ${STYLES[variant]}`}>
      {showIcon && variant === 'success' && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
      {showIcon && variant === 'warning' && <Clock className="w-3.5 h-3.5 shrink-0" />}
      {showIcon && variant === 'danger' && <AlertTriangle className="w-3.5 h-3.5 shrink-0" />}
      {showIcon && variant === 'neutral' && <XCircle className="w-3.5 h-3.5 shrink-0 opacity-70" />}
      <span>{label}</span>
    </span>
  );
};

export function getRequestStatusVariant(status: string): StatusVariant {
  if (status === 'জরুরি' || status === 'অতি জরুরি') return 'danger';
  if (status === 'সম্পন্ন' || status === 'অনুমোদিত') return 'success';
  if (status === 'অপেক্ষমাণ' || status === 'পর্যালোচনায়') return 'warning';
  return 'neutral';
}
