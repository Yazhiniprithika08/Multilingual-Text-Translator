import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Search, Download, Languages, Calendar,
    FileText, X, Clock, TrendingUp, Filter
} from 'lucide-react';
import { useToast } from '../components/Toast';
import Badge from '../components/Badge';

import { API_URL } from '../services/api';

const FILTERS = [
    { key: 'all', label: 'All' },
    { key: 'today', label: 'Today' },
    { key: 'week', label: 'This Week' },
];

function isToday(dateStr) {
    if (!dateStr) return false;
    const d = new Date(dateStr), n = new Date();
    return d.toDateString() === n.toDateString();
}

function isThisWeek(dateStr) {
    if (!dateStr) return false;
    const d = new Date(dateStr), n = new Date();
    const diff = (n - d) / (1000 * 60 * 60 * 24);
    return diff <= 7;
}

function formatDate(str) {
    if (!str) return '';
    try {
        return new Date(str).toLocaleDateString('en-US', {
            month: 'short', day: 'numeric', year: 'numeric',
            hour: '2-digit', minute: '2-digit',
        });
    } catch { return str; }
}

// ── Skeleton Card ─────────────────────────────────────────
function SkeletonCard() {
    return (
        <div className="card" style={{ padding: '20px' }}>
            <div className="skeleton" style={{ width: '60%', height: '14px', marginBottom: '12px' }} />
            <div className="skeleton" style={{ width: '100%', height: '12px', marginBottom: '8px' }} />
            <div className="skeleton" style={{ width: '80%', height: '12px', marginBottom: '16px' }} />
            <div className="skeleton" style={{ width: '40%', height: '10px' }} />
        </div>
    );
}

// ── History Card ──────────────────────────────────────────
function HistoryCard({ item, onClick, onDownload }) {
    return (
        <div
            className="card card-interactive"
            onClick={onClick}
            style={{ padding: '18px', cursor: 'pointer' }}
        >
            <div style={{
                display: 'flex', justifyContent: 'space-between',
                alignItems: 'flex-start', marginBottom: '12px',
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Languages size={14} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                    <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text)' }}>
                        {item.dialect || item.language_name || 'Translation'}
                    </span>
                </div>
                <button
                    onClick={e => { e.stopPropagation(); onDownload(item); }}
                    className="btn btn-ghost btn-icon btn-sm"
                    title="Download"
                    style={{ width: '28px', height: '28px' }}
                >
                    <Download size={12} />
                </button>
            </div>

            <p style={{
                fontSize: '14px', color: 'var(--text)',
                marginBottom: '5px',
                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            }}>
                {item.source_text || item.original}
            </p>
            <p style={{
                fontSize: '13px', color: 'var(--text2)',
                marginBottom: '14px',
                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            }}>
                → {item.translated_text || item.translated}
            </p>

            <div style={{
                display: 'flex', alignItems: 'center',
                justifyContent: 'space-between',
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--text3)' }}>
                    <Calendar size={11} />
                    <span style={{ fontSize: '11px' }}>{formatDate(item.created_at)}</span>
                </div>
                {isToday(item.created_at) && <Badge variant="success" dot>Today</Badge>}
            </div>
        </div>
    );
}

// ── Detail Modal ──────────────────────────────────────────
function DetailModal({ item, onClose, onDownload }) {
    if (!item) return null;
    const original = item.source_text || item.original;
    const translated = item.translated_text || item.translated;
    const dialect = item.dialect || item.language_name;

    return (
        <div
            onClick={onClose}
            style={{
                position: 'fixed', inset: 0,
                background: 'rgba(0,0,0,0.5)',
                backdropFilter: 'blur(8px)',
                zIndex: 200,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                padding: '24px',
                animation: 'fadeIn 0.2s ease both',
            }}
        >
            <div
                onClick={e => e.stopPropagation()}
                className="card scale-in"
                style={{
                    width: '100%', maxWidth: '600px',
                    maxHeight: '80vh', overflowY: 'auto',
                    padding: '28px',
                    boxShadow: 'var(--shadow-xl)',
                }}
            >
                {/* Modal Header */}
                <div style={{
                    display: 'flex', justifyContent: 'space-between',
                    alignItems: 'flex-start', marginBottom: '20px',
                }}>
                    <div>
                        <h2 style={{
                            fontFamily: 'Syne, sans-serif',
                            fontSize: '18px', fontWeight: 700,
                            color: 'var(--text)', marginBottom: '8px',
                        }}>
                            Translation Details
                        </h2>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                            {dialect && <Badge variant="accent"><Languages size={11} /> {dialect}</Badge>}
                            {isToday(item.created_at) && <Badge variant="success" dot>Today</Badge>}
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                            onClick={() => onDownload(item)}
                            className="btn btn-secondary btn-sm"
                        >
                            <Download size={13} /> Download
                        </button>
                        <button onClick={onClose} className="btn btn-ghost btn-icon">
                            <X size={15} />
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div>
                        <div className="form-label" style={{ marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.08em', fontSize: '11px' }}>
                            Original
                        </div>
                        <div style={{
                            background: 'var(--bg3)',
                            border: '1px solid var(--border)',
                            borderRadius: 'var(--r-lg)',
                            padding: '16px',
                            fontSize: '14px',
                            color: 'var(--text)',
                            lineHeight: 1.7,
                            whiteSpace: 'pre-wrap',
                        }}>
                            {original}
                        </div>
                    </div>

                    <div>
                        <div className="form-label" style={{ marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.08em', fontSize: '11px', color: 'var(--accent)' }}>
                            Translated
                        </div>
                        <div style={{
                            background: 'var(--accent-light)',
                            border: '1px solid rgba(79,70,229,0.15)',
                            borderRadius: 'var(--r-lg)',
                            padding: '16px',
                            fontSize: '14px',
                            color: 'var(--text)',
                            lineHeight: 1.7,
                            whiteSpace: 'pre-wrap',
                        }}>
                            {translated}
                        </div>
                    </div>

                    <div style={{
                        display: 'flex', alignItems: 'center', gap: '6px',
                        color: 'var(--text3)', fontSize: '12px',
                    }}>
                        <Clock size={12} />
                        {formatDate(item.created_at)}
                    </div>
                </div>
            </div>
        </div>
    );
}

// ── Page ──────────────────────────────────────────────────
export default function HistoryPage() {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('all');
    const [selected, setSelected] = useState(null);
    const navigate = useNavigate();
    const { success: toastSuccess, error: toastError, info: toastInfo } = useToast();

    useEffect(() => {
        const token = localStorage.getItem('token');
        // if (!token) { navigate('/login'); return; } // Removed for Demo access

        fetch(API_URL + '/history', {
            headers: token ? { 'Authorization': 'Bearer ' + token } : {},
        })
            .then(r => r.json())
            .then(data => {
                setHistory(Array.isArray(data) ? data : []);
                if (Array.isArray(data) && data.length > 0) {
                    toastInfo('History loaded', `${data.length} translations found.`);
                }
            })
            .catch(() => toastError('Load Failed', 'Could not load your translation history.'))
            .finally(() => setLoading(false));
    }, []);

    const filtered = history.filter(t => {
        const q = search.toLowerCase();
        const text = (t.source_text || t.original || '') + (t.translated_text || t.translated || '');
        const matchSearch = !q || text.toLowerCase().includes(q) || (t.dialect || t.language_name || '').toLowerCase().includes(q);
        const matchFilter = filter === 'all'
            ? true
            : filter === 'today'
                ? isToday(t.created_at)
                : isThisWeek(t.created_at);
        return matchSearch && matchFilter;
    });

    const downloadTranslation = (t) => {
        const original = t.source_text || t.original;
        const translated = t.translated_text || t.translated;
        const content = `VoxDial Translation\n${'─'.repeat(40)}\nDialect: ${t.dialect || t.language_name || 'Unknown'}\nDate:    ${formatDate(t.created_at)}\n\nOriginal:\n${original}\n\nTranslated:\n${translated}`;
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `voxdial-translation-${t.id || Date.now()}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        toastSuccess('Downloaded!', 'Translation saved as .txt file.');
    };

    // Summary stats
    const todayCount = history.filter(t => isToday(t.created_at)).length;
    const weekCount = history.filter(t => isThisWeek(t.created_at)).length;

    return (
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '36px 28px 60px' }}>

            {/* ── Header ── */}
            <div className="fade-up" style={{ marginBottom: '28px' }}>
                <h1 style={{
                    fontFamily: 'Syne, sans-serif',
                    fontSize: '28px', fontWeight: 800,
                    color: 'var(--text)', marginBottom: '4px',
                }}>
                    Translation History
                </h1>
                <p style={{ fontSize: '14px', color: 'var(--text2)' }}>
                    Browse, search and download your past translations
                </p>
            </div>

            {/* ── Stats Row ── */}
            <div className="fade-up-1" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '14px',
                marginBottom: '24px',
            }}>
                {[
                    { icon: <FileText size={18} />, label: 'Total', value: history.length, color: 'var(--accent)' },
                    { icon: <Clock size={18} />, label: 'Today', value: todayCount, color: 'var(--success)' },
                    { icon: <TrendingUp size={18} />, label: 'This Week', value: weekCount, color: 'var(--warning)' },
                ].map(stat => (
                    <div key={stat.label} className="card" style={{ padding: '16px' }}>
                        <div style={{ color: stat.color, marginBottom: '8px' }}>{stat.icon}</div>
                        <div style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text)', lineHeight: 1 }}>
                            {loading ? '–' : stat.value}
                        </div>
                        <div style={{ fontSize: '12px', color: 'var(--text2)', marginTop: '3px' }}>
                            {stat.label}
                        </div>
                    </div>
                ))}
            </div>

            {/* ── Search + Filter ── */}
            <div className="fade-up-1" style={{
                display: 'flex', gap: '12px', marginBottom: '20px',
                flexWrap: 'wrap', alignItems: 'center',
            }}>
                {/* Search */}
                <div style={{ position: 'relative', flex: 1, minWidth: '200px' }}>
                    <Search size={15} style={{
                        position: 'absolute', left: '13px', top: '50%',
                        transform: 'translateY(-50%)', color: 'var(--text3)',
                        pointerEvents: 'none',
                    }} />
                    <input
                        className="form-input"
                        type="text"
                        placeholder="Search translations…"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        style={{ paddingLeft: '38px' }}
                    />
                </div>

                {/* Filter Chips */}
                <div style={{ display: 'flex', gap: '6px' }}>
                    <Filter size={14} style={{ color: 'var(--text3)', alignSelf: 'center' }} />
                    {FILTERS.map(f => (
                        <button
                            key={f.key}
                            onClick={() => setFilter(f.key)}
                            className={`btn btn-sm ${filter === f.key ? 'btn-primary' : 'btn-secondary'}`}
                        >
                            {f.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* ── Results ── */}
            {loading ? (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                    gap: '14px',
                }}>
                    {[1, 2, 3, 4].map(i => <SkeletonCard key={i} />)}
                </div>
            ) : filtered.length === 0 ? (
                <div className="card fade-up-2" style={{
                    padding: '60px 24px',
                    textAlign: 'center',
                }}>
                    <FileText size={48} style={{ color: 'var(--text3)', opacity: 0.3, margin: '0 auto 16px' }} />
                    <h3 style={{
                        fontFamily: 'Syne, sans-serif',
                        fontSize: '18px', fontWeight: 700,
                        color: 'var(--text)', marginBottom: '8px',
                    }}>
                        {search ? 'No results found' : 'No translations yet'}
                    </h3>
                    <p style={{ color: 'var(--text2)', fontSize: '14px', marginBottom: '20px' }}>
                        {search ? `No match for "${search}"` : 'Start translating to build your history'}
                    </p>
                    {!search && (
                        <button onClick={() => navigate('/')} className="btn btn-primary">
                            Start Translating
                        </button>
                    )}
                </div>
            ) : (
                <div className="fade-up-2" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                    gap: '14px',
                }}>
                    {filtered.map((t, i) => (
                        <HistoryCard
                            key={t.id || i}
                            item={t}
                            onClick={() => setSelected(t)}
                            onDownload={downloadTranslation}
                        />
                    ))}
                </div>
            )}

            {/* ── Detail Modal ── */}
            {selected && (
                <DetailModal
                    item={selected}
                    onClose={() => setSelected(null)}
                    onDownload={downloadTranslation}
                />
            )}
        </div>
    );
}