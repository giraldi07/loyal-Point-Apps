import { CheckCircle, AlertTriangle, Info } from 'lucide-react';
import { ToastMessage } from '../../types';

interface ToastProps {
  toast: ToastMessage;
}

export const Toast = ({ toast }: ToastProps) => {
  const icons = {
    success: <CheckCircle size={20} />,
    error: <AlertTriangle size={20} />,
    info: <Info size={20} />,
  };

  const colors = {
    success: 'bg-teal-600',
    error: 'bg-red-500',
    info: 'bg-blue-500',
  };

  return (
    <div
      className={`fixed top-20 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-xl shadow-2xl text-white animate-fadeIn ${colors[toast.type]}`}
    >
      {icons[toast.type]}
      <span className="font-medium">{toast.message}</span>
    </div>
  );
};
