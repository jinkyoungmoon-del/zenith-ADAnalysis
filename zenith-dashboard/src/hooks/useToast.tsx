import { useState, useCallback } from 'react';
import { Toast } from '../components/common/Toast';

export function useToast() {
  const [toast, setToast] = useState<{ message: string } | null>(null);

  const showToast = useCallback((message: string) => {
    setToast({ message });
  }, []);

  const ToastComponent = toast ? (
    <Toast message={toast.message} onClose={() => setToast(null)} />
  ) : null;

  return { showToast, ToastComponent };
}
