import React, {
  useState, useEffect, createContext, useContext, useCallback, lazy, Suspense
} from 'react';
import {
  BrowserRouter as Router,
  Routes, Route, useNavigate, useLocation
} from 'react-router-dom';
import DialectSelector from './components/DialectSelector';
import Translator from './components/Translator';
import LoginPage from './pages/LoginPage';
import Sidebar from './components/Sidebar';
import ShaderBackground from './components/ui/shader-background';
import { ToastProvider } from './components/Toast';
import { LanguageProvider, useLanguages } from './context/LanguageContext';
import { Menu } from 'lucide-react';

// Code-split HistoryPage — only downloads when user navigates there
const HistoryPage = lazy(() => import('./pages/HistoryPage'));

// ── Theme Context ─────────────────────────────────────────
export const ThemeContext = createContext();
export const useTheme = () => useContext(ThemeContext);

function ThemeProvider({ children }) {
  const getDefault = () => {
    const stored = localStorage.getItem('vox-theme');
    if (stored) return stored;
    // System preference fallback
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  const [theme, setThemeState] = useState(getDefault);

  const setTheme = useCallback((t) => {
    setThemeState(t);
    localStorage.setItem('vox-theme', t);
    document.documentElement.setAttribute('data-theme', t);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Auto-respond to OS theme changes if user hasn't set a preference
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e) => {
      if (!localStorage.getItem('vox-theme')) {
        setTheme(e.matches ? 'dark' : 'light');
      }
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [setTheme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// ── Protected Layout (with Sidebar) ──────────────────────
function AppLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Collapse sidebar by default on medium screens
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1024px)');
    const handler = (e) => setCollapsed(e.matches);
    handler(mq);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return (
    <div className="app-shell" style={{ background: 'transparent' }}>
      <ShaderBackground />
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed(p => !p)}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      <div
        className={`main-content${collapsed ? ' collapsed' : ''}`}
        style={{ overflowX: 'hidden' }}
      >
        {/* Mobile top bar */}
        <div style={{
          display: 'none',
          alignItems: 'center',
          gap: '12px',
          padding: '14px 20px',
          background: 'var(--bg2)',
          borderBottom: '1px solid var(--border)',
          position: 'sticky',
          top: 0,
          zIndex: 40,
        }} className="mobile-topbar">
          <button
            onClick={() => setMobileOpen(true)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text2)',
              display: 'flex',
              alignItems: 'center',
              padding: '4px',
            }}
          >
            <Menu size={20} />
          </button>
          <span style={{
            fontFamily: 'Syne, sans-serif',
            fontWeight: 800,
            fontSize: '16px',
            color: 'var(--text)',
          }}>
            VoxDial
          </span>
        </div>

        {children}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .mobile-topbar { display: flex !important; }
        }
      `}</style>
    </div>
  );
}

// ── Home Page ─────────────────────────────────────────────
function Home() {
  const { languages } = useLanguages();
  const [sourceDialect, setSourceDialect] = useState(null);
  const [targetDialect, setTargetDialect] = useState(null);

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '36px 28px 60px' }}>
      {/* ── Hero ── */}
      <div className="fade-up" style={{ marginBottom: '36px' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '5px 14px',
          background: 'var(--accent-light)',
          border: '1px solid rgba(79,70,229,0.18)',
          borderRadius: '100px',
          fontSize: '11px',
          fontWeight: 700,
          color: 'var(--accent)',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          marginBottom: '16px',
        }}>
          <span style={{
            width: '6px', height: '6px',
            background: 'var(--accent)',
            borderRadius: '50%',
            animation: 'pulse-dot 2s infinite',
          }} />
          Live Translation Engine
        </div>

        <h1 style={{
          fontFamily: 'Syne, sans-serif',
          fontSize: 'clamp(28px, 4vw, 52px)',
          fontWeight: 800,
          lineHeight: 1.1,
          color: 'var(--text)',
          marginBottom: '12px',
        }}>
          Speak Global.{' '}
          <span style={{
            background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            Sound Local.
          </span>
        </h1>

        <p style={{
          fontSize: '15px',
          color: 'var(--text2)',
          maxWidth: '480px',
          lineHeight: 1.65,
        }}>
          Dialect-aware AI translation that adapts to regional slang, tone, and idioms — not just words.
        </p>
      </div>

      {/* ── Dialect Selector Card ── */}
      <div className="card fade-up-1" style={{ padding: '24px', marginBottom: '20px', position: 'relative', zIndex: 100, overflow: 'visible' }}>
        <div style={{ marginBottom: '14px' }}>
          <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text)', marginBottom: '2px' }}>
            Select Dialects
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text2)' }}>
            Choose source and target regional dialects for your translation
          </div>
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr',
          gap: '16px',
          alignItems: 'end',
        }} className="dialect-grid">
          <DialectSelector
            label="Source Dialect"
            languages={languages}
            selectedDialect={sourceDialect}
            onSelect={setSourceDialect}
          />
          <div style={{
            width: '40px',
            height: '40px',
            background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            boxShadow: '0 4px 12px var(--accent-glow)',
            marginBottom: '2px',
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
          <DialectSelector
            label="Target Dialect"
            languages={languages}
            selectedDialect={targetDialect}
            onSelect={setTargetDialect}
          />
        </div>
      </div>

      {/* ── Translator ── */}
      <div className="fade-up-2" style={{ position: 'relative', zIndex: 1 }}>
        <Translator
          sourceDialect={sourceDialect}
          targetDialect={targetDialect}
        />
      </div>

      <style>{`
        @media (max-width: 640px) {
          .dialect-grid { grid-template-columns: 1fr !important; }
          .dialect-grid > div:nth-child(2) { display: none; }
        }
      `}</style>
    </div>
  );
}

// ── App Routes ────────────────────────────────────────────
function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={
        <AppLayout><Home /></AppLayout>
      } />
      <Route path="/history" element={
        <AppLayout>
          <Suspense fallback={
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh', color: 'var(--text2)', fontSize: '14px' }}>
              <div className="spinner" style={{ marginRight: '12px' }} /> Loading…
            </div>
          }>
            <HistoryPage />
          </Suspense>
        </AppLayout>
      } />
    </Routes>
  );
}

// ── Root ──────────────────────────────────────────────────
export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <ToastProvider>
          <Router>
            <AppRoutes />
          </Router>
        </ToastProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}