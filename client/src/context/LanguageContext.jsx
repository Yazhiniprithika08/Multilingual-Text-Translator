import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchLanguages } from '../services/api';

const LanguageContext = createContext({ languages: [], loading: true });

export const useLanguages = () => useContext(LanguageContext);

export function LanguageProvider({ children }) {
    const [languages, setLanguages] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchLanguages()
            .then(data => {
                if (Array.isArray(data) && data.length > 0) setLanguages(data);
            })
            .catch(() => { })
            .finally(() => setLoading(false));
    }, []);

    return (
        <LanguageContext.Provider value={{ languages, loading }}>
            {children}
        </LanguageContext.Provider>
    );
}