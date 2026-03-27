import React from 'react';

/**
 * Badge — reusable status indicator
 *
 * Props:
 *   variant: 'default' | 'accent' | 'success' | 'error' | 'warning' (default: 'default')
 *   dot: boolean — show animated dot prefix (default: false)
 *   children: label text
 */
export default function Badge({ variant = 'default', dot = false, children, style }) {
    return (
        <span
            className={`badge badge-${variant}${dot ? ' badge-dot' : ''}`}
            style={style}
        >
            {children}
        </span>
    );
}
