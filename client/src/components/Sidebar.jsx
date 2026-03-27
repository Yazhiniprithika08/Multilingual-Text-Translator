import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
    Globe, Languages, History, LogOut,
    ChevronLeft, Menu, Sun, Moon, Zap, Settings
} from 'lucide-react';
import Tooltip from './Tooltip';
import { useTheme } from '../App';
import SettingsModal from './SettingsModal';

const NAV_LINKS = [
    { to: '/', label: 'Translator', icon: Languages, badge: null },
    { to: '/history', label: 'History', icon: History, badge: null },
];

const THEMES = [
    { id: 'light', icon: Sun, label: 'Light' },
    { id: 'dark', icon: Moon, label: 'Dark' },
    { id: 'midnight', icon: Zap, label: 'Midnight' },
];

export default function Sidebar({ collapsed, onToggle, mobileOpen, onMobileClose }) {
    const location = useLocation();
    const navigate = useNavigate();
    const { theme, setTheme } = useTheme();
    const [settingsOpen, setSettingsOpen] = useState(false);

    const user = (() => {
        try { return JSON.parse(localStorage.getItem('user')); } catch { return null; }
    })();

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    const isActive = (path) =>
        path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

    return (
        <>
            {/* Mobile Backdrop */}
            {mobileOpen && (
                <div
                    className="sidebar-backdrop"
                    onClick={onMobileClose}
                    style={{ display: 'block' }}
                />
            )}

            <aside className={`sidebar${collapsed ? ' collapsed' : ''}${mobileOpen ? ' mobile-open' : ''}`}>
                {/* ── Logo ── */}
                <div style={{
                    padding: '20px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    borderBottom: '1px solid var(--border)',
                    minHeight: '72px',
                }}>
                    <div style={{
                        width: '36px',
                        height: '36px',
                        background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
                        borderRadius: '10px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        boxShadow: '0 4px 12px var(--accent-glow)',
                    }}>
                        <Globe size={18} color="white" />
                    </div>
                    {!collapsed && (
                        <div style={{ overflow: 'hidden' }}>
                            <div style={{
                                fontFamily: 'Syne, sans-serif',
                                fontWeight: 800,
                                fontSize: '17px',
                                color: 'var(--text)',
                                lineHeight: 1,
                                whiteSpace: 'nowrap',
                            }}>
                                VoxDial
                            </div>
                            <div style={{
                                fontSize: '10px',
                                color: 'var(--accent)',
                                fontWeight: 600,
                                letterSpacing: '0.1em',
                                textTransform: 'uppercase',
                                marginTop: '2px',
                            }}>
                                Global Dialect AI
                            </div>
                        </div>
                    )}
                </div>

                {/* ── Nav Links ── */}
                <nav style={{ padding: '12px 8px', flex: 1 }}>
                    <div style={{ marginBottom: '4px' }}>
                        {!collapsed && (
                            <div style={{
                                fontSize: '10px',
                                fontWeight: 700,
                                color: 'var(--text3)',
                                textTransform: 'uppercase',
                                letterSpacing: '0.1em',
                                padding: '4px 8px 8px',
                            }}>
                                Menu
                            </div>
                        )}
                        {NAV_LINKS.map(({ to, label, icon: Icon }) => (
                            collapsed ? (
                                <Tooltip key={to} text={label} side="right">
                                    <Link
                                        to={to}
                                        className={`nav-item${isActive(to) ? ' active' : ''}`}
                                        style={{ justifyContent: 'center', padding: '10px' }}
                                        onClick={onMobileClose}
                                    >
                                        <span className="nav-item-icon"><Icon size={18} /></span>
                                    </Link>
                                </Tooltip>
                            ) : (
                                <Link
                                    key={to}
                                    to={to}
                                    className={`nav-item${isActive(to) ? ' active' : ''}`}
                                    onClick={onMobileClose}
                                >
                                    <span className="nav-item-icon"><Icon size={18} /></span>
                                    <span>{label}</span>
                                </Link>
                            )
                        ))}
                    </div>
                </nav>

                {/* ── Bottom Section ── */}
                <div style={{ padding: '8px', borderTop: '1px solid var(--border)' }}>
                    {/* Theme Switcher */}
                    {!collapsed ? (
                        <div style={{
                            display: 'flex',
                            gap: '4px',
                            background: 'var(--bg3)',
                            border: '1px solid var(--border)',
                            borderRadius: '10px',
                            padding: '4px',
                            marginBottom: '8px',
                        }}>
                            {THEMES.map(({ id, icon: Icon, label }) => (
                                <button
                                    key={id}
                                    onClick={() => setTheme(id)}
                                    title={label}
                                    style={{
                                        flex: 1,
                                        height: '30px',
                                        borderRadius: '8px',
                                        border: 'none',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '4px',
                                        fontSize: '11px',
                                        fontWeight: 600,
                                        background: theme === id ? 'var(--accent)' : 'transparent',
                                        color: theme === id ? 'white' : 'var(--text2)',
                                        transition: 'all 0.2s ease',
                                    }}
                                >
                                    <Icon size={13} />
                                    {label}
                                </button>
                            ))}
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '8px' }}>
                            {THEMES.map(({ id, icon: Icon, label }) => (
                                <Tooltip key={id} text={label} side="right">
                                    <button
                                        onClick={() => setTheme(id)}
                                        style={{
                                            width: '100%',
                                            height: '32px',
                                            borderRadius: '8px',
                                            border: 'none',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            background: theme === id ? 'var(--accent)' : 'transparent',
                                            color: theme === id ? 'white' : 'var(--text2)',
                                            transition: 'all 0.2s ease',
                                        }}
                                    >
                                        <Icon size={15} />
                                    </button>
                                </Tooltip>
                            ))}
                        </div>
                    )}

                    {/* User Chip + Logout */}
                    {user && (
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            padding: '8px',
                            borderRadius: '10px',
                            background: 'var(--bg3)',
                            border: '1px solid var(--border)',
                            overflow: 'hidden',
                        }}>
                            <div style={{
                                width: '30px',
                                height: '30px',
                                borderRadius: '8px',
                                background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'white',
                                fontSize: '13px',
                                fontWeight: 700,
                                flexShrink: 0,
                            }}>
                                {user.username?.charAt(0).toUpperCase()}
                            </div>
                            {!collapsed && (
                                <>
                                    <div style={{ flex: 1, overflow: 'hidden' }}>
                                        <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                            {user.username}
                                        </div>
                                        <div style={{ fontSize: '11px', color: 'var(--text3)', textTransform: 'capitalize' }}>
                                            {user.role || 'user'}
                                        </div>
                                    </div>
                                    <Tooltip text="Sign out" side="left">
                                        <button
                                            onClick={handleLogout}
                                            className="btn btn-ghost btn-icon"
                                            style={{ width: '30px', height: '30px', flexShrink: 0 }}
                                        >
                                            <LogOut size={14} />
                                        </button>
                                    </Tooltip>
                                </>
                            )}
                        </div>
                    )}

                    {!user && !collapsed && (
                        <button
                            onClick={() => navigate('/login')}
                            className="btn btn-primary"
                            style={{ width: '100%', marginTop: '4px' }}
                        >
                            Sign In
                        </button>
                    )}
                </div>

                {/* Settings Trigger */}
                <div style={{ padding: '4px 8px', marginBottom: '4px' }}>
                    <button
                        onClick={() => setSettingsOpen(true)}
                        className="nav-item"
                        style={{ color: 'var(--text2)' }}
                    >
                        <span className="nav-item-icon"><Settings size={18} /></span>
                        {!collapsed && <span>Settings</span>}
                    </button>
                </div>

                {/* ── Collapse Toggle ── */}
                <button
                    onClick={onToggle}
                    style={{
                        position: 'absolute',
                        top: '20px',
                        right: '-14px',
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        background: 'var(--bg2)',
                        border: '1.5px solid var(--border)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--text2)',
                        boxShadow: 'var(--shadow)',
                        transition: 'all 0.2s ease',
                        zIndex: 10,
                    }}
                    className="hidden md:flex"
                >
                    <ChevronLeft
                        size={14}
                        style={{
                            transform: collapsed ? 'rotate(180deg)' : 'none',
                            transition: 'transform 0.3s ease',
                        }}
                    />
                </button>
            </aside>

            <SettingsModal
                isOpen={settingsOpen}
                onClose={() => setSettingsOpen(false)}
            />
        </>
    );
}
