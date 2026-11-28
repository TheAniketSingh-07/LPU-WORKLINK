import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

const ToastContext = createContext();
export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }) {
  const [items, setItems] = useState([]);
  const push = useCallback((kind, text) => {
    const id = crypto.randomUUID();
    setItems((a) => [...a, { id, kind, text }]);
    setTimeout(() => setItems((a) => a.filter((x) => x.id !== id)), 3800);
  }, []);
  const toast = useMemo(() => ({ success: (t) => push('ok', t), error: (t) => push('bad', t) }), [push]);
  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div className="fixed bottom-4 right-4 z-[70] flex w-[min(92vw,360px)] flex-col gap-2" aria-live="polite">
        {items.map((t) => (
          <div key={t.id} className={`animate-pop flex items-start gap-3 rounded-xl border bg-surface p-3.5 text-sm shadow-card ${t.kind === 'ok' ? 'border-ok/40' : 'border-bad/40'}`}>
            {t.kind === 'ok' ? <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-ok" /> : <AlertCircle size={18} className="mt-0.5 shrink-0 text-bad" />}
            <span>{t.text}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
