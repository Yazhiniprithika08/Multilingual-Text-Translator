import React from 'react';

// Usage: <Tooltip text="Copy translation" side="right"><button>...</button></Tooltip>
// side: 'right' (default) | 'top' | 'left' | 'bottom'

export default function Tooltip({ text, children, side = 'right' }) {
    if (!text) return children;

    const positions = {
        right: {
            bubble: { left: 'calc(100% + 10px)', top: '50%', transform: 'translateY(-50%)' },
            arrow: { right: '100%', top: '50%', transform: 'translateY(-50%)', borderColor: 'transparent var(--text) transparent transparent' },
        },
        left: {
            bubble: { right: 'calc(100% + 10px)', top: '50%', transform: 'translateY(-50%)' },
            arrow: { left: '100%', top: '50%', transform: 'translateY(-50%)', borderColor: 'transparent transparent transparent var(--text)' },
        },
        top: {
            bubble: { bottom: 'calc(100% + 8px)', left: '50%', transform: 'translateX(-50%)' },
            arrow: { top: '100%', left: '50%', transform: 'translateX(-50%)', borderColor: 'var(--text) transparent transparent transparent' },
        },
        bottom: {
            bubble: { top: 'calc(100% + 8px)', left: '50%', transform: 'translateX(-50%)' },
            arrow: { bottom: '100%', left: '50%', transform: 'translateX(-50%)', borderColor: 'transparent transparent var(--text) transparent' },
        },
    };

    const { bubble: bubbleStyle, arrow: arrowStyle } = positions[side] || positions.right;

    return (
        <div className="tooltip-wrapper">
            {children}
            <div
                className="tooltip-bubble"
                style={bubbleStyle}
            >
                {text}
                <span style={{
                    position: 'absolute',
                    width: 0,
                    height: 0,
                    border: '5px solid transparent',
                    ...arrowStyle,
                }} />
            </div>
        </div>
    );
}
