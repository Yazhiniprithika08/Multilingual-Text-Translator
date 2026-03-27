import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check, Globe, MapPin } from 'lucide-react';

export default function DialectSelector({ label, languages, selectedDialect, onSelect }) {
    const [selectedLang, setSelectedLang] = useState(null);
    const [langOpen, setLangOpen] = useState(false);
    const [dialectOpen, setDialectOpen] = useState(false);

    const handleLangSelect = (lang) => {
        setSelectedLang(lang);
        onSelect(null);
        setLangOpen(false);
    };

    const handleDialectSelect = (dialect) => {
        onSelect(dialect);
        setDialectOpen(false);
    };

    const dropdownStyle = {
        position: 'absolute',
        top: '100%',
        left: 0,
        right: 0,
        marginTop: '6px',
        background: 'var(--bg2)',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        boxShadow: 'var(--shadow-xl)',
        zIndex: 10000, // Extremely high
        maxHeight: '220px',
        overflowY: 'auto',
        padding: '4px',
    };

    const itemStyle = (isSelected) => ({
        padding: '10px 12px',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '13px',
        color: isSelected ? 'var(--accent)' : 'var(--text)',
        background: isSelected ? 'var(--accent-light)' : 'transparent',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'all 0.2s ease',
    });

    const triggerStyle = {
        width: '100%',
        padding: '12px 14px',
        background: 'var(--bg3)',
        border: '1.5px solid var(--border)',
        borderRadius: '12px',
        color: 'var(--text)',
        fontSize: '13px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        outline: 'none',
        fontFamily: 'Inter, sans-serif',
        transition: 'all 0.2s ease',
    };

    return (
        <div style={{ flex: 1 }}>
            <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>
                {label}
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {/* 1. Language Step */}
                <div style={{ position: 'relative' }}>
                    <button
                        style={{ 
                            ...triggerStyle, 
                            borderColor: langOpen ? 'var(--accent)' : 'var(--border)',
                            background: langOpen ? 'var(--bg2)' : 'var(--bg3)',
                            boxShadow: langOpen ? '0 0 0 3px var(--accent-light)' : 'none'
                        }}
                        onClick={() => { setLangOpen(!langOpen); setDialectOpen(false); }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Globe size={14} style={{ color: selectedLang ? 'var(--accent)' : 'var(--text3)' }} />
                            <span style={{ fontWeight: 600, color: selectedLang ? 'var(--text)' : 'var(--text2)' }}>
                                {selectedLang ? selectedLang.name : 'Select Language'}
                            </span>
                        </div>
                        <ChevronDown size={14} style={{ transform: langOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s' }} />
                    </button>
                    
                    {langOpen && (
                        <div style={dropdownStyle} className="custom-scrollbar">
                            {languages.map(lang => (
                                <div
                                    key={lang.id}
                                    style={itemStyle(selectedLang?.id === lang.id)}
                                    onClick={() => handleLangSelect(lang)}
                                    onMouseEnter={e => { if (selectedLang?.id !== lang.id) e.currentTarget.style.background = 'var(--bg3)'; }}
                                    onMouseLeave={e => { if (selectedLang?.id !== lang.id) e.currentTarget.style.background = 'transparent'; }}
                                >
                                    {lang.name}
                                    {selectedLang?.id === lang.id && <Check size={14} />}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* 2. Dialect Step */}
                <div style={{ position: 'relative' }}>
                    <button
                        disabled={!selectedLang}
                        style={{
                            ...triggerStyle,
                            opacity: selectedLang ? 1 : 0.6,
                            cursor: selectedLang ? 'pointer' : 'not-allowed',
                            borderColor: dialectOpen ? 'var(--accent)' : 'var(--border)',
                            background: dialectOpen ? 'var(--bg2)' : 'var(--bg3)',
                            boxShadow: dialectOpen ? '0 0 0 3px var(--accent-light)' : 'none'
                        }}
                        onClick={() => { if (selectedLang) { setDialectOpen(!dialectOpen); setLangOpen(false); } }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <MapPin size={14} style={{ color: selectedDialect ? 'var(--accent)' : 'var(--text3)' }} />
                            <span style={{ fontWeight: 600, color: selectedDialect ? 'var(--text)' : 'var(--text2)' }}>
                                {selectedDialect ? selectedDialect.region || selectedDialect.name : 'Select Region'}
                            </span>
                        </div>
                        <ChevronDown size={14} style={{ transform: dialectOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s' }} />
                    </button>
                    
                    {dialectOpen && selectedLang && (
                        <div style={dropdownStyle} className="custom-scrollbar">
                            {(selectedLang.dialects || []).map(dialect => (
                                <div
                                    key={dialect.id}
                                    style={itemStyle(selectedDialect?.id === dialect.id)}
                                    onClick={() => handleDialectSelect(dialect)}
                                    onMouseEnter={e => { if (selectedDialect?.id !== dialect.id) e.currentTarget.style.background = 'var(--bg3)'; }}
                                    onMouseLeave={e => { if (selectedDialect?.id !== dialect.id) e.currentTarget.style.background = 'transparent'; }}
                                >
                                    <div>
                                        <div style={{ fontSize: '13px', fontWeight: 600 }}>{dialect.region || dialect.name}</div>
                                        <div style={{ fontSize: '10px', color: 'var(--text3)' }}>{dialect.code}</div>
                                    </div>
                                    {selectedDialect?.id === dialect.id && <Check size={14} />}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Click outside to close */}
            {(langOpen || dialectOpen) && (
                <div
                    style={{ position: 'fixed', inset: 0, zIndex: 9999 }}
                    onClick={() => { setLangOpen(false); setDialectOpen(false); }}
                />
            )}
        </div>
    );
}

