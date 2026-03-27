import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Globe, Lock, User, ArrowRight, Eye, EyeOff, Sun, Moon, Zap } from 'lucide-react';
import { ThemeContext } from '../App';
import { useToast } from '../components/Toast';
import SettingsModal from '../components/SettingsModal';
import { Settings } from 'lucide-react';

import { API_URL } from '../services/api';

// ── Theme Switcher (standalone for login page) ────────────
function ThemeSwitcher() {
    const ctx = useContext(ThemeContext);
    if (!ctx) return null;
    const { theme, setTheme } = ctx;
    const themes = [
        { id: 'light', icon: <Sun size={13} />, label: 'Light' },
        { id: 'dark', icon: <Moon size={13} />, label: 'Dark' },
        { id: 'midnight', icon: <Zap size={13} />, label: 'Midnight' },
    ];
    return (
        <div style={{
            display: 'flex', gap: '4px',
            background: 'var(--bg3)',
            border: '1px solid var(--border)',
            borderRadius: '10px',
            padding: '3px',
        }}>
            {themes.map(t => (
                <button key={t.id} onClick={() => setTheme(t.id)} title={t.label}
                    style={{
                        width: '30px', height: '30px', borderRadius: '7px',
                        border: 'none', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        background: theme === t.id ? 'var(--accent)' : 'transparent',
                        color: theme === t.id ? 'white' : 'var(--text2)',
                        transition: 'all 0.2s',
                    }}>
                    {t.icon}
                </button>
            ))}
        </div>
    );
}

// ── Password Strength Bar ─────────────────────────────────
function PasswordStrength({ password }) {
    if (!password) return null;
    const getStrength = () => {
        let s = 0;
        if (password.length >= 6) s++;
        if (password.length >= 10) s++;
        if (/[A-Z]/.test(password)) s++;
        if (/[0-9]/.test(password)) s++;
        if (/[^A-Za-z0-9]/.test(password)) s++;
        return s;
    };
    const strength = getStrength();
    const labels = ['', 'Weak', 'Fair', 'Good', 'Strong', 'Very Strong'];
    const colors = ['', '#ef4444', '#f97316', '#eab308', '#22c55e', '#16a34a'];
    return (
        <div style={{ marginTop: '6px' }}>
            <div style={{ display: 'flex', gap: '4px', marginBottom: '4px' }}>
                {[1, 2, 3, 4, 5].map(i => (
                    <div key={i} style={{
                        flex: 1, height: '3px', borderRadius: '2px',
                        background: i <= strength ? colors[strength] : 'var(--border)',
                        transition: 'background 0.3s ease',
                    }} />
                ))}
            </div>
            {strength > 0 && (
                <div style={{ fontSize: '11px', color: colors[strength], fontWeight: 600 }}>
                    {labels[strength]}
                </div>
            )}
        </div>
    );
}

// ── Main Login Page ───────────────────────────────────────
export default function LoginPage() {
    const [isLogin, setIsLogin] = useState(true);
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPass, setShowPass] = useState(false);
    const [settingsOpen, setSettingsOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { success: toastSuccess, error: toastError } = useToast();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        const endpoint = isLogin ? '/auth/login' : '/auth/register';
        const body = isLogin ? { username, password } : { username, email, password };

        try {
            const res = await fetch(API_URL + endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Something went wrong');

            if (isLogin) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                toastSuccess('Welcome back!', `Signed in as ${data.user?.username}`);
                navigate('/');
            } else {
                const loginRes = await fetch(API_URL + '/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, password }),
                });
                const loginData = await loginRes.json();
                if (!loginRes.ok) {
                    toastSuccess('Account created!', 'Please sign in to continue.');
                    setIsLogin(true);
                    return;
                }
                localStorage.setItem('token', loginData.token);
                localStorage.setItem('user', JSON.stringify(loginData.user));
                toastSuccess('Account created!', `Welcome to VoxDial, ${loginData.user?.username}!`);
                navigate('/');
            }
        } catch (err) {
            setError(err.message);
            toastError('Authentication Failed', err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: 'var(--bg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            transition: 'background 0.3s ease',
        }}>
            {/* Theme & Settings — top right */}
            <div style={{ position: 'fixed', top: '20px', right: '20px', display: 'flex', gap: '8px', alignItems: 'center' }}>
                <ThemeSwitcher />
                <button
                    onClick={() => setSettingsOpen(true)}
                    className="btn btn-ghost btn-icon"
                    style={{ background: 'var(--bg3)', border: '1px solid var(--border)' }}
                >
                    <Settings size={14} />
                </button>
            </div>

            <SettingsModal
                isOpen={settingsOpen}
                onClose={() => setSettingsOpen(false)}
            />

            <div style={{
                width: '100%',
                maxWidth: '420px',
                display: 'flex',
                flexDirection: 'column',
                gap: '28px',
            }}>
                {/* Logo */}
                <div className="fade-up" style={{
                    display: 'flex', alignItems: 'center',
                    gap: '12px', justifyContent: 'center',
                }}>
                    <div style={{
                        width: '44px', height: '44px',
                        background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
                        borderRadius: '12px',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: '0 4px 16px var(--accent-glow)',
                    }}>
                        <Globe size={22} color="white" />
                    </div>
                    <div>
                        <div style={{
                            fontFamily: 'Syne, sans-serif',
                            fontWeight: 800, fontSize: '22px',
                            color: 'var(--text)', lineHeight: 1,
                        }}>
                            VoxDial
                        </div>
                        <div style={{
                            fontSize: '10px', color: 'var(--accent)',
                            fontWeight: 600, letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                        }}>
                            Global Dialect AI
                        </div>
                    </div>
                </div>

                {/* Card */}
                <div className="card fade-up-1" style={{ padding: '32px' }}>
                    {/* Header */}
                    <div style={{ marginBottom: '24px' }}>
                        <h1 style={{
                            fontFamily: 'Syne, sans-serif',
                            fontSize: '22px', fontWeight: 700,
                            color: 'var(--text)', marginBottom: '6px',
                        }}>
                            {isLogin ? 'Welcome back' : 'Create account'}
                        </h1>
                        <p style={{ fontSize: '13px', color: 'var(--text2)' }}>
                            {isLogin
                                ? 'Sign in to access your translation history'
                                : 'Join VoxDial and start translating worlds'}
                        </p>
                    </div>

                    {/* Error */}
                    {error && (
                        <div style={{
                            padding: '12px 14px',
                            background: 'var(--error-light)',
                            border: '1px solid rgba(220,38,38,0.2)',
                            borderRadius: '10px',
                            color: 'var(--error)',
                            fontSize: '13px',
                            marginBottom: '20px',
                            display: 'flex', alignItems: 'center', gap: '8px',
                        }}>
                            ⚠ {error}
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit} style={{
                        display: 'flex', flexDirection: 'column', gap: '16px',
                    }}>
                        {/* Username */}
                        <div className="form-group">
                            <label className="form-label">
                                {isLogin ? 'Username' : 'Username'}
                            </label>
                            <div style={{ position: 'relative' }}>
                                <User size={15} style={{
                                    position: 'absolute', left: '13px', top: '50%',
                                    transform: 'translateY(-50%)', color: 'var(--text3)',
                                }} />
                                <input
                                    className="form-input"
                                    type="text"
                                    value={username}
                                    onChange={e => setUsername(e.target.value)}
                                    required
                                    placeholder={isLogin ? 'Enter your username' : 'Choose a username'}
                                    style={{ paddingLeft: '38px' }}
                                />
                            </div>
                        </div>

                        {/* Email (register only) */}
                        {!isLogin && (
                            <div className="form-group">
                                <label className="form-label">Email</label>
                                <div style={{ position: 'relative' }}>
                                    <User size={15} style={{
                                        position: 'absolute', left: '13px', top: '50%',
                                        transform: 'translateY(-50%)', color: 'var(--text3)',
                                    }} />
                                    <input
                                        className="form-input"
                                        type="email"
                                        value={email}
                                        onChange={e => setEmail(e.target.value)}
                                        required
                                        placeholder="you@example.com"
                                        style={{ paddingLeft: '38px' }}
                                    />
                                </div>
                            </div>
                        )}

                        {/* Password */}
                        <div className="form-group">
                            <label className="form-label">Password</label>
                            <div style={{ position: 'relative' }}>
                                <Lock size={15} style={{
                                    position: 'absolute', left: '13px', top: '15px',
                                    color: 'var(--text3)',
                                }} />
                                <input
                                    className="form-input"
                                    type={showPass ? 'text' : 'password'}
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    required
                                    placeholder="••••••••"
                                    style={{ paddingLeft: '38px', paddingRight: '40px' }}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPass(s => !s)}
                                    style={{
                                        position: 'absolute', right: '12px', top: '50%',
                                        transform: 'translateY(-50%)',
                                        background: 'none', border: 'none',
                                        cursor: 'pointer', color: 'var(--text3)', padding: '2px',
                                    }}
                                >
                                    {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                                </button>
                            </div>
                            {!isLogin && <PasswordStrength password={password} />}
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="btn btn-primary btn-lg"
                            style={{ width: '100%', marginTop: '4px', justifyContent: 'center' }}
                        >
                            {loading ? (
                                <>
                                    <div className="spinner" style={{ width: '16px', height: '16px', borderWidth: '2px' }} />
                                    Please wait…
                                </>
                            ) : (
                                <>
                                    {isLogin ? 'Sign In' : 'Create Account'}
                                    <ArrowRight size={15} />
                                </>
                            )}
                        </button>
                    </form>

                    {/* Toggle */}
                    <div style={{
                        marginTop: '24px',
                        paddingTop: '20px',
                        borderTop: '1px solid var(--border)',
                        textAlign: 'center',
                        fontSize: '13px',
                        color: 'var(--text2)',
                    }}>
                        {isLogin ? "Don't have an account? " : 'Already have an account? '}
                        <button
                            onClick={() => { setIsLogin(p => !p); setError(''); }}
                            style={{
                                background: 'none', border: 'none',
                                cursor: 'pointer', color: 'var(--accent)',
                                fontWeight: 600, fontSize: '13px',
                            }}
                        >
                            {isLogin ? 'Sign up' : 'Sign in'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}