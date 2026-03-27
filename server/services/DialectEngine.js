const DialectEngine = {
    /**
     * core transformation pipeline
     * @param {string} text - Source text
     * @param {object} sourceDialect - Source dialect object (from DB)
     * @param {object} targetDialect - Target dialect object (from DB)
     * @param {object} db - Database connection (Not needed if we pass rules, but keeping signature flexible)
     * @returns {string} - Transformed text
     */
    transform: (text, sourceDialect, targetDialect, slangLevel = 'standard') => {
        if (!targetDialect) return text;

        console.log(`[DialectEngine] Transforming: "${text}" from ${sourceDialect?.code || 'auto'} to ${targetDialect.code} with slang: ${slangLevel}`);

        let currentText = text;

        const getReplacement = (val, level) => {
            if (typeof val === 'string') return val;
            if (typeof val === 'object' && val !== null) {
                return val[level] || val['standard'] || Object.values(val)[0] || '';
            }
            return '';
        };

        // Layer 2: Rule-based Lexical Replacement (Vocabulary Map)
        if (targetDialect.vocabulary_map) {
            let vocab;
            try {
                vocab = typeof targetDialect.vocabulary_map === 'string'
                    ? JSON.parse(targetDialect.vocabulary_map)
                    : targetDialect.vocabulary_map;
            } catch (e) { vocab = {}; }

            for (const [base, dialectVal] of Object.entries(vocab)) {
                const dialectWord = getReplacement(dialectVal, slangLevel);
                if (dialectWord) {
                    const regex = new RegExp(`\\b${base}\\b`, 'gi');
                    currentText = currentText.replace(regex, dialectWord);
                }
            }
        }

        // Layer 3: Phrase Restructuring (Phrase Map)
        if (targetDialect.phrase_map) {
            let phrases;
            try {
                phrases = typeof targetDialect.phrase_map === 'string'
                    ? JSON.parse(targetDialect.phrase_map)
                    : targetDialect.phrase_map;
            } catch (e) { phrases = {}; }

            for (const [basePhrase, dialectVal] of Object.entries(phrases)) {
                const dialectPhrase = getReplacement(dialectVal, slangLevel);
                if (dialectPhrase) {
                    const regex = new RegExp(basePhrase, 'gi');
                    currentText = currentText.replace(regex, dialectPhrase);
                }
            }
        }

        // Layer 4: Pronunciation/Spelling Adjustment (Phonetic Map)
        if (targetDialect.phonetic_map) {
            let phonetics;
            try {
                phonetics = typeof targetDialect.phonetic_map === 'string'
                    ? JSON.parse(targetDialect.phonetic_map)
                    : targetDialect.phonetic_map;
            } catch (e) { phonetics = {}; }

            for (const [sound, replacement] of Object.entries(phonetics)) {
                const regex = new RegExp(sound, 'gi');
                currentText = currentText.replace(regex, replacement);
            }
        }

        return currentText;
    },

    generateSSML: (text, voiceProfile) => {
        return `
            <speak>
                ${text}
            </speak>
        `;
    }
};

module.exports = DialectEngine;
