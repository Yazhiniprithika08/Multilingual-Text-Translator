import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import { CheckCircle, XCircle, Info, AlertTriangle, X } from 'lucide-react';

// ── Context ───────────────────────────────────────────────
const ToastContext = createContext(null);

export function useToast() {
    const ctx = useContext(ToastContext);
    if (!ctx) throw new Error('useToast must be used within <ToastProvider>');
    return ctx;
}

// ── Provider ──────────────────────────────────────────────
export function ToastProvider({ children }) {
    const [toasts, setToasts] = useState([]);
    const timers = useRef({});

    const dismiss = useCallback((id) => {
        setToasts(prev => prev.map(t => t.id === id ? { ...t, exiting: true } : t));
        clearTimeout(timers.current[id]);
        setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 260);
    }, []);

    const toast = useCallback(({ title, message, type = 'info', duration = 4000 }) => {
        const id = Date.now() + Math.random();
        setToasts(prev => [...prev, { id, title, message, type, exiting: false, duration }]);
        if (duration > 0) {
            timers.current[id] = setTimeout(() => dismiss(id), duration);
        }
        return id;
    }, [dismiss]);

    const success = useCallback((title, message, opts) => toast({ title, message, type: 'success', ...opts }), [toast]);
    const error = useCallback((title, message, opts) => toast({ title, message, type: 'error', ...opts }), [toast]);
    const info = useCallback((title, message, opts) => toast({ title, message, type: 'info', ...opts }), [toast]);
    const warning = useCallback((title, message, opts) => toast({ title, message, type: 'warning', ...opts }), [toast]);

    return (
        <ToastContext.Provider value={{ toast, success, error, info, warning, dismiss }}>
            {children}
            <ToastContainer toasts={toasts} onDismiss={dismiss} />
        </ToastContext.Provider>
    );
}

// ── Icons Map ─────────────────────────────────────────────
const ICONS = {
    success: <CheckCircle size={16} />,
    error: <XCircle size={16} />,
    info: <Info size={16} />,
    warning: <AlertTriangle size={16} />,
};

// ── Container ─────────────────────────────────────────────
function ToastContainer({ toasts, onDismiss }) {
    return (
        <div className="toast-container">
            {toasts.map(t => (
                <Toast key={t.id} toast={t} onDismiss={onDismiss} />
            ))}
        </div>
    );
}

// ── Single Toast ──────────────────────────────────────────
function Toast({ toast, onDismiss }) {
    return (
        <div className={`toast toast-${toast.type}${toast.exiting ? ' exiting' : ''}`}>
            <div className="toast-icon">{ICONS[toast.type]}</div>
            <div className="toast-body">
                {toast.title && <div className="toast-title">{toast.title}</div>}
                {toast.message && <div className="toast-message">{toast.message}</div>}
            </div>
            <button className="toast-close" onClick={() => onDismiss(toast.id)}>
                <X size={13} />
            </button>
            {toast.duration > 0 && (
                <div
                    className="toast-progress"
                    style={{ animationDuration: `${toast.duration}ms` }}
                />
            )}
        </div>
    );
}
