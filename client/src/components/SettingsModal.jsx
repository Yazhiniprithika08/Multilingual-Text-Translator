import React from 'react';
import { X, Sun, Moon, Zap, Languages, Bell, Shield, User } from 'lucide-react';
import { useTheme } from '../App';

export default function SettingsModal({ isOpen, onClose }) {
    const { theme, setTheme } = useTheme();

    if (!isOpen) return null;

    const sections = [
        {
            title: 'Appearance',
            icon: Sun,
            content: (
                <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                    {[
                        { id: 'light', icon: Sun, label: 'Light' },
                        { id: 'dark', icon: Moon, label: 'Dark' },
                        { id: 'midnight', icon: Zap, label: 'Midnight' }
                    ].map(t => (
                        <button
                            key={t.id}
                            onClick={() => setTheme(t.id)}
                            style={{
                                flex: 1,
                                padding: '12px',
                                borderRadius: '12px',
                                border: '1.5px solid',
                                borderColor: theme === t.id ? 'var(--accent)' : 'var(--border)',
                                background: theme === t.id ? 'var(--accent-light)' : 'var(--bg3)',
                                color: theme === t.id ? 'var(--accent)' : 'var(--text2)',
                                cursor: 'pointer',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: '8px',
                                transition: 'all 0.2s',
                            }}
                        >
                            <t.icon size={18} />
                            <span style={{ fontSize: '11px', fontWeight: 600 }}>{t.label}</span>
                        </button>
                    ))}
                </div>
            )
        },
        {
            title: 'Translation Preferences',
            icon: Languages,
            content: (
                <div style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div className="form-group">
                        <label className="form-label">Default Slang Level</label>
                        <select className="form-input" style={{ width: '100%' }}>
                            <option>Literal</option>
                            <option selected>Standard</option>
                            <option>Urban/Slang</option>
                        </select>
                    </div>
                </div>
            )
        },
        {
            title: 'Notifications',
            icon: Bell,
            content: (
                <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '13px', color: 'var(--text2)' }}>Enable toast notifications</span>
                    <input type="checkbox" checked readOnly style={{ accentColor: 'var(--accent)' }} />
                </div>
            )
        }
    ];

    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            animation: 'fadeIn 0.2s ease',
        }}>
            <div
                style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)' }}
                onClick={onClose}
            />

            <div className="card" style={{
                width: '100%',
                maxWidth: '480px',
                maxHeight: '85vh',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                animation: 'scaleIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}>
                {/* Header */}
                <div style={{
                    padding: '20px 24px',
                    borderBottom: '1px solid var(--border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{
                            width: '32px', height: '32px',
                            background: 'var(--accent-light)',
                            borderRadius: '8px',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: 'var(--accent)'
                        }}>
                            <Shield size={18} />
                        </div>
                        <h2 style={{ fontSize: '18px', fontWeight: 700, fontFamily: 'Syne, sans-serif' }}>Settings</h2>
                    </div>
                    <button
                        onClick={onClose}
                        style={{
                            background: 'none', border: 'none', cursor: 'pointer',
                            color: 'var(--text3)', padding: '5px'
                        }}
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Content */}
                <div style={{ padding: '24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '28px' }}>
                    {sections.map(section => (
                        <div key={section.title}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                                <section.icon size={14} style={{ color: 'var(--text3)' }} />
                                <h3 style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text3)' }}>
                                    {section.title}
                                </h3>
                            </div>
                            {section.content}
                        </div>
                    ))}
                </div>

                {/* Footer */}
                <div style={{
                    padding: '16px 24px',
                    background: 'var(--bg3)',
                    borderTop: '1px solid var(--border)',
                    textAlign: 'right'
                }}>
                    <button className="btn btn-primary" onClick={onClose}>Done</button>
                </div>
            </div>
        </div>
    );
}
