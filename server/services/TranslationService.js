const https = require('https');

const TranslationService = {
    translate: async (text, sourceLangCode, targetLangCode) => {
        try {
            if (!sourceLangCode || !targetLangCode || sourceLangCode === targetLangCode) {
                return text;
            }

            console.log(`[TRANSLATE] Source: ${sourceLangCode}, Target: ${targetLangCode}`);

            // 1. Try Gemini
            const geminiResult = await TranslationService.tryGemini(text, sourceLangCode, targetLangCode);
            if (geminiResult && geminiResult !== text) {
                return geminiResult;
            }

            // 2. Fallback to MyMemory
            console.log(`[FALLBACK] Using MyMemory for ${sourceLangCode} -> ${targetLangCode}`);
            return await TranslationService.tryMyMemory(text, sourceLangCode, targetLangCode);

        } catch (error) {
            console.error('Final Translation Error:', error.message);
            return text;
        }
    },

    tryGemini: async (text, sourceLangCode, targetLangCode) => {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) return null;

        const prompt = `Translate the following text from ISO 639-1 code "${sourceLangCode}" to "${targetLangCode}". 
        Respond ONLY with the translated text. Do not add quotes, explanations, or any other formatting.
        Text: ${text}`;

        const payload = JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }]
        });

        return new Promise((resolve) => {
            const options = {
                hostname: 'generativelanguage.googleapis.com',
                port: 443,
                path: `/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Content-Length': Buffer.byteLength(payload)
                }
            };

            const req = https.request(options, (res) => {
                let body = '';
                res.on('data', (d) => body += d);
                res.on('end', () => {
                    try {
                        const data = JSON.parse(body);
                        const translated = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
                        resolve(translated || null);
                    } catch (e) { resolve(null); }
                });
            });

            req.on('error', () => resolve(null));
            req.write(payload);
            req.timeout = 5000;
            req.end();
        });
    },

    tryMyMemory: async (text, sourceLangCode, targetLangCode) => {
        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sourceLangCode}|${targetLangCode}`;

        return new Promise((resolve) => {
            https.get(url, (res) => {
                let body = '';
                res.on('data', (d) => body += d);
                res.on('end', () => {
                    try {
                        const data = JSON.parse(body);
                        const translated = data.responseData?.translatedText;
                        resolve(translated || text);
                    } catch (e) { resolve(text); }
                });
            }).on('error', () => resolve(text));
        });
    }
};

module.exports = TranslationService;