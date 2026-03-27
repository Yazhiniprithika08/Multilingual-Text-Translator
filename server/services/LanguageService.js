const db = require('../database/db');
const dialectRules = require('../data/dialect_data.json');

const LanguageService = {

    getAllLanguagesWithDialects: async () => {
        // 1. Get all languages
        const [languages] = await db.query(
            "SELECT id, name, iso_code as code, direction FROM languages ORDER BY name"
        );

        // 2. Get all dialects
        const [dialects] = await db.query("SELECT * FROM dialects");

        // 3. Map dialects to their respective languages
        return languages.map(lang => {
            const langDialects = dialects
                .filter(d => d.language_id === lang.id)
                .map(d => ({
                    ...d,
                    code: d.code || d.name,
                    vocabulary_map: dialectRules[d.name]?.vocabulary_map || d.vocabulary_map || {},
                    phonetic_map:   dialectRules[d.name]?.phonetic_map   || d.phonetic_map   || {}
                }));

            // Always ensure at least one "Standard" dialect exists for the UI
            const hasStandard = langDialects.some(d => 
                d.name === 'Standard' || d.region === 'Standard'
            );

            if (!hasStandard) {
                langDialects.unshift({
                    id: `lang-${lang.id}`,
                    language_id: lang.id,
                    name: 'Standard',
                    region: 'Standard',
                    code: lang.code,
                    vocabulary_map: {},
                    phonetic_map: {}
                });
            }

            return { ...lang, dialects: langDialects };
        });

    },

    getLanguageById: async (id) => {
        if (!id) return null;
        const [rows] = await db.query(
            "SELECT id, name, iso_code as code FROM languages WHERE id = ?",
            [id]
        );
        return rows[0] || null;
    },

    getLanguageByCode: async (code) => {
        const [rows] = await db.query(
            "SELECT id, name, iso_code as code, direction FROM languages WHERE iso_code = ?",
            [code]
        );
        return rows[0] || null;
    },

    getDialectByCode: async (code) => {
        const [rows] = await db.query(
            "SELECT * FROM dialects WHERE code = ?",
            [code]
        );
        return rows[0] || null;
    },

    getDialectById: async (id) => {
        if (!id) return null;

        // Handle "Standard" language selection from frontend (e.g. "lang-2")
        if (typeof id === 'string' && id.startsWith('lang-')) {
            const langId = id.split('-')[1];
            const lang = await LanguageService.getLanguageById(langId);
            if (!lang) return null;
            return {
                id: id,
                language_id: lang.id,
                name: 'Standard',
                region: 'Standard',
                code: lang.code,
                vocabulary_map: {},
                phonetic_map: {}
            };
        }

        const [rows] = await db.query(
            "SELECT * FROM dialects WHERE id = ?",
            [id]
        );
        const d = rows[0];
        if (!d) return null;

        return {
            ...d,
            code: d.code || d.name,
            vocabulary_map: dialectRules[d.name]?.vocabulary_map || d.vocabulary_map || {},
            phonetic_map:   dialectRules[d.name]?.phonetic_map   || d.phonetic_map   || {}
        };
    }

};

module.exports = LanguageService;