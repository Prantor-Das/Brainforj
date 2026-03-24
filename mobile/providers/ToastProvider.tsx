import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Toast, ToastVariant } from '../components/ui/Toast';

interface ToastContextType {
  showToast: (message: string, variant?: ToastVariant) => void;
  hideToast: () => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState('');
  const [variant, setVariant] = useState<ToastVariant>('info');

  const showToast = useCallback((msg: string, v: ToastVariant = 'info') => {
    setMessage(msg);
    setVariant(v);
    setVisible(true);
  }, []);

  const hideToast = useCallback(() => {
    setVisible(false);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast, hideToast }}>
      {children}
      <Toast message={message} variant={variant} visible={visible} onHide={hideToast} />
    </ToastContext.Provider>
  );
}

export function useToastContext() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToastContext must be used within a ToastProvider');
  }
  return context;
}
