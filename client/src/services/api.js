export const API_URL = '/api';


export const fetchLanguages = async () => {
    try {
        const response = await fetch(API_URL + '/languages');
        if (!response.ok) throw new Error('Failed to fetch languages');
        const data = await response.json();
        localStorage.setItem('vox-languages-cache-v3', JSON.stringify(data));
        return data;
    } catch (err) {
        const cached = localStorage.getItem('vox-languages-cache-v3');

        if (cached) return JSON.parse(cached);
        return [];
    }
};

export const translateText = async (text, sourceDialectId, targetDialectId, slangLevel = 'standard') => {
    const token = localStorage.getItem('token');
    const response = await fetch(API_URL + '/translate', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token
        },
        body: JSON.stringify({ text, sourceDialectId, targetDialectId, slangLevel }),
    });
    if (!response.ok) throw new Error('Translation failed');
    return response.json();
};