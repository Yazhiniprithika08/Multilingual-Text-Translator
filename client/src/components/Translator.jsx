import React, { useState, useRef } from 'react';
import { Mic, MicOff, Volume2, ArrowRight, Copy, Check, Loader } from 'lucide-react';
import { translateText } from '../services/api';
import { useToast } from './Toast';
import Tooltip from './Tooltip';
import Badge from './Badge';

import { API_URL } from '../services/api';

export default function Translator({ sourceDialect, targetDialect }) {
    const [inputText, setInputText] = useState('');
    const [translation, setTranslation] = useState(null);
    const [loading, setLoading] = useState(false);
    const [listening, setListening] = useState(false);
    const [speaking, setSpeaking] = useState(false);
    const [copied, setCopied] = useState(false);
    const [slangLevel, setSlangLevel] = useState('standard');
    const audioRef = useRef(null);
    const recognitionRef = useRef(null);
    const { success: toastSuccess, error: toastError, info: toastInfo } = useToast();

    // ── Voice Input ───────────────────────────────────────
    const handleMic = () => {
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) { toastError('Not Supported', 'Voice input requires Chrome browser.'); return; }

        if (listening) {
            recognitionRef.current?.stop();
            setListening(false);
            return;
        }

        const langMap = {
            en: 'en-US', ta: 'ta-IN', hi: 'hi-IN', fr: 'fr-FR',
            de: 'de-DE', es: 'es-ES', it: 'it-IT', ja: 'ja-JP',
            ko: 'ko-KR', zh: 'zh-CN', pt: 'pt-BR', ru: 'ru-RU',
        };

        const recognition = new SR();
        recognitionRef.current = recognition;
        const langCode = (sourceDialect?.code || 'en-US').split('-')[0].toLowerCase();
        recognition.lang = langMap[langCode] || 'en-US';
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onstart = () => setListening(true);
        recognition.onresult = (e) => {
            setInputText(prev => prev + e.results[0][0].transcript + ' ');
        };
        recognition.onerror = () => setListening(false);
        recognition.onend = () => setListening(false);
        recognition.start();
    };

    // ── Translate ─────────────────────────────────────────
    const handleTranslate = async () => {
        if (!inputText.trim()) { toastInfo('No Text', 'Please type or speak something first.'); return; }
        if (!targetDialect) { toastInfo('Select Dialect', 'Please choose a target dialect first.'); return; }

        setLoading(true);
        try {
            const result = await translateText(inputText.trim(), sourceDialect?.id, targetDialect.id, slangLevel);
            setTranslation(result);
            toastSuccess('Translated!', `"${targetDialect.region || targetDialect.name}" dialect applied.`);
        } catch (err) {
            console.error(err);
            toastError('Translation Failed', 'Please check your connection and try again.');
        } finally {
            setLoading(false);
        }
    };

    // ── TTS ───────────────────────────────────────────────
    const handlePlayAudio = async () => {
        if (!translation?.translated) return;
        if (audioRef.current) { audioRef.current.pause(); setSpeaking(false); }

        try {
            setSpeaking(true);
            const token = localStorage.getItem('token');
            const res = await fetch(API_URL + '/tts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
                body: JSON.stringify({ text: translation.translated, dialectCode: targetDialect?.code || 'en-US' }),
            });
            if (!res.ok) throw new Error('TTS failed');
            const blob = await res.blob();
            const url = URL.createObjectURL(blob);
            const audio = new Audio(url);
            audioRef.current = audio;
            audio.onended = () => setSpeaking(false);
            audio.onerror = () => setSpeaking(false);
            audio.play();
        } catch {
            setSpeaking(false);
            toastError('Playback Failed', 'Audio synthesis failed. Try again.');
        }
    };

    // ── Copy ──────────────────────────────────────────────
    const handleCopy = async () => {
        if (!translation?.translated) return;
        try { await navigator.clipboard.writeText(translation.translated); } catch { }
        setCopied(true);
        toastSuccess('Copied!', 'Translation copied to clipboard.');
        setTimeout(() => setCopied(false), 2200);
    };

    const slangValue = slangLevel === 'standard' ? 0 : slangLevel === 'casual' ? 1 : 2;
    const slangLabels = [
        { value: 0, key: 'standard', label: 'Standard' },
        { value: 1, key: 'casual', label: 'Casual' },
        { value: 2, key: 'slang', label: 'Slang' },
    ];

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

            {/* ── Translation Cards ─────────────────────────── */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '16px',
            }} className="translation-grid">

                {/* Input Card */}
                <div className="card" style={{
                    padding: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    height: '260px',
                    border: listening ? '1.5px solid #ef4444' : '',
                    boxShadow: listening ? '0 0 0 3px rgba(239,68,68,0.1)' : '',
                    transition: 'all 0.25s ease',
                }}>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '12px',
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            {listening && (
                                <div style={{ display: 'flex', alignItems: 'flex-end', gap: '2px', height: '16px' }}>
                                    {[1, 2, 3, 4].map((_, i) => (
                                        <div key={i} className="wave-bar" style={{
                                            height: `${30 + i * 18}%`,
                                            animationDelay: `${i * 0.12}s`,
                                            background: '#ef4444',
                                        }} />
                                    ))}
                                </div>
                            )}
                            <Badge variant={listening ? 'error' : 'default'}>
                                {sourceDialect ? sourceDialect.region || sourceDialect.name : 'Source'}
                            </Badge>
                        </div>

                        <Tooltip text={listening ? 'Stop listening' : 'Voice input'} side="left">
                            <button
                                onClick={handleMic}
                                className="btn btn-icon"
                                style={{
                                    background: listening ? '#ef4444' : 'var(--bg3)',
                                    color: listening ? 'white' : 'var(--text2)',
                                    border: '1px solid ' + (listening ? 'transparent' : 'var(--border)'),
                                }}
                            >
                                {listening ? <MicOff size={14} /> : <Mic size={14} />}
                            </button>
                        </Tooltip>
                    </div>

                    <textarea
                        value={inputText}
                        onChange={e => setInputText(e.target.value)}
                        onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleTranslate(); } }}
                        placeholder={listening ? 'Listening…' : 'Type or speak here…'}
                        style={{
                            flex: 1,
                            background: 'transparent',
                            border: 'none',
                            outline: 'none',
                            color: 'var(--text)',
                            fontSize: '15px',
                            fontFamily: 'Inter, sans-serif',
                            resize: 'none',
                            lineHeight: 1.65,
                        }}
                    />

                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        paddingTop: '10px',
                        borderTop: '1px solid var(--border)',
                        fontSize: '11px',
                        color: 'var(--text3)',
                    }}>
                        <span>{inputText.length} chars</span>
                        <span>Shift+Enter = newline</span>
                    </div>
                </div>

                {/* Output Card */}
                <div className="card" style={{
                    padding: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    height: '260px',
                    position: 'relative',
                    overflow: 'hidden',
                    border: speaking ? '1.5px solid #16a34a' : '',
                    boxShadow: speaking ? '0 0 0 3px rgba(22,163,74,0.1)' : '',
                    transition: 'all 0.25s ease',
                }}>
                    {/* Loading overlay */}
                    {loading && (
                        <div style={{
                            position: 'absolute',
                            inset: 0,
                            background: 'var(--bg2)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '12px',
                            borderRadius: 'inherit',
                            zIndex: 10,
                        }}>
                            <div className="spinner" />
                            <span style={{ fontSize: '13px', color: 'var(--text2)' }}>Translating…</span>
                        </div>
                    )}

                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '12px',
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            {speaking && (
                                <div style={{ display: 'flex', alignItems: 'flex-end', gap: '2px', height: '16px' }}>
                                    {[1, 2, 3, 4].map((_, i) => (
                                        <div key={i} className="wave-bar" style={{
                                            height: `${30 + i * 18}%`,
                                            animationDelay: `${i * 0.12}s`,
                                            background: '#16a34a',
                                        }} />
                                    ))}
                                </div>
                            )}
                            <Badge variant={speaking ? 'success' : 'default'}>
                                {targetDialect ? targetDialect.region || targetDialect.name : 'Target'}
                            </Badge>
                        </div>

                        <div style={{ display: 'flex', gap: '6px' }}>
                            <Tooltip text={speaking ? 'Playing…' : 'Play audio'} side="left">
                                <button
                                    onClick={handlePlayAudio}
                                    disabled={!translation}
                                    className="btn btn-icon"
                                    style={{
                                        background: speaking ? '#16a34a' : 'var(--bg3)',
                                        color: speaking ? 'white' : '#16a34a',
                                        border: '1px solid ' + (speaking ? 'transparent' : 'var(--border)'),
                                    }}
                                >
                                    <Volume2 size={14} />
                                </button>
                            </Tooltip>

                            <Tooltip text={copied ? 'Copied!' : 'Copy translation'} side="left">
                                <button
                                    onClick={handleCopy}
                                    disabled={!translation}
                                    className="btn btn-icon"
                                    style={{
                                        background: 'var(--bg3)',
                                        color: copied ? '#16a34a' : 'var(--text2)',
                                        border: '1px solid var(--border)',
                                    }}
                                >
                                    {copied ? <Check size={14} /> : <Copy size={14} />}
                                </button>
                            </Tooltip>
                        </div>
                    </div>

                    <div style={{ flex: 1, overflowY: 'auto' }}>
                        {translation ? (
                            <>
                                <p
                                    className="selectable"
                                    style={{ fontSize: '15px', color: 'var(--text)', lineHeight: 1.7 }}
                                >
                                    {translation.translated}
                                </p>
                                <p style={{ fontSize: '12px', color: 'var(--text3)', marginTop: '8px', fontStyle: 'italic' }}>
                                    Original: "{translation.original}"
                                </p>
                            </>
                        ) : (
                            <p style={{ color: 'var(--text3)', fontSize: '14px', fontStyle: 'italic' }}>
                                Translation will appear here…
                            </p>
                        )}
                    </div>

                    {translation && (
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            paddingTop: '10px',
                            borderTop: '1px solid var(--border)',
                        }}>
                            <Badge variant="accent">{translation.dialect}</Badge>
                            <code style={{
                                fontSize: '11px',
                                color: 'var(--text3)',
                                background: 'var(--bg3)',
                                padding: '2px 8px',
                                borderRadius: '6px',
                            }}>
                                {targetDialect?.code}
                            </code>
                        </div>
                    )}
                </div>
            </div>

            {/* ── Tone Register Slider ──────────────────────── */}
            <div className="card" style={{ padding: '20px 24px' }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '14px',
                }}>
                    <div>
                        <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text)' }}>
                            Tone Register
                        </div>
                        <div style={{ fontSize: '12px', color: 'var(--text2)', marginTop: '2px' }}>
                            How authentically regional should the translation sound?
                        </div>
                    </div>
                    <Badge variant="accent" style={{ textTransform: 'capitalize' }}>
                        {slangLevel}
                    </Badge>
                </div>

                <input
                    type="range"
                    min="0" max="2"
                    value={slangValue}
                    onChange={e => {
                        const v = parseInt(e.target.value);
                        setSlangLevel(v === 0 ? 'standard' : v === 1 ? 'casual' : 'slang');
                    }}
                    style={{
                        width: '100%',
                        accentColor: 'var(--accent)',
                        cursor: 'pointer',
                        marginBottom: '8px',
                        height: '4px',
                    }}
                />

                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    {slangLabels.map(({ key, label, value }) => (
                        <button
                            key={key}
                            onClick={() => setSlangLevel(key)}
                            style={{
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                                fontSize: '12px',
                                fontWeight: 600,
                                color: slangValue === value ? 'var(--accent)' : 'var(--text3)',
                                padding: '2px 0',
                                transition: 'color 0.2s',
                            }}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </div>

            {/* ── Translate Button ──────────────────────────── */}
            <div style={{ position: 'relative' }}>
                {!targetDialect && inputText.trim() && (
                    <div className="fade-in" style={{
                        position: 'absolute',
                        top: '-32px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        fontSize: '12px',
                        color: 'var(--accent)',
                        fontWeight: 600,
                        whiteSpace: 'nowrap',
                    }}>
                        Please select a target region above
                    </div>
                )}
                <button
                    onClick={handleTranslate}
                    disabled={loading || !inputText.trim() || !targetDialect}
                    className="btn btn-primary btn-lg"
                    style={{ 
                        width: '100%', 
                        justifyContent: 'center', 
                        gap: '10px',
                        opacity: (!targetDialect && inputText.trim()) ? 0.7 : 1
                    }}
                >
                    {loading ? (
                        <>
                            <div className="spinner" style={{ width: '18px', height: '18px', borderWidth: '2px' }} />
                            Translating…
                        </>
                    ) : (
                        <>
                            <span style={{ fontFamily: 'Syne, sans-serif', letterSpacing: '0.03em' }}>
                                Translate
                            </span>
                            <ArrowRight size={16} />
                        </>
                    )}
                </button>
            </div>


            <style>{`
        @media (max-width: 640px) {
          .translation-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
        </div>
    );
}