const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

const express = require('express');
const cors = require('cors');
const db = require('./database/db');


const app = express();
const PORT = process.env.PORT || 3001;

// Allow CORS from anywhere (or specific domains)
app.use(cors({
    origin: "*",
    credentials: true
}));


app.use(express.json());

console.log("INDEX.JS LOADED");

// Services
const DialectEngine = require('./services/DialectEngine');
const TranslationService = require('./services/TranslationService');
const VoiceService = require('./services/VoiceService');
const LanguageService = require('./services/LanguageService');
const AuthService = require('./services/AuthService');

// ─── Routes ───────────────────────────────────────────────

app.get('/', (req, res) => {
    res.send('VoxDial Server is Running!');
});

// Auth Routes
app.post('/api/auth/register', async (req, res) => {
    try {
        let { username, email, password } = req.body;
        if (!username || !email || !password)
            return res.status(400).json({ error: 'Username, Email and Password required' });

        username = username.trim();
        email = email.trim();

        const user = await AuthService.register(username, email, password);
        res.json({ message: 'User registered', user });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

app.post('/api/auth/login', async (req, res) => {
    try {
        let { username, password } = req.body;
        if (!username || !password)
            return res.status(400).json({ error: 'Username and Password required' });

        username = username.trim();

        const result = await AuthService.login(username, password);
        res.json(result);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Get Languages and Dialects
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'ok', 
        env: process.env.NODE_ENV,
        db: 'checking...'
    });
});

app.get('/api/languages', async (req, res) => {

    console.log("--- GET /api/languages REQUEST RECEIVED ---");
    try {

        const response = await LanguageService.getAllLanguagesWithDialects();
        res.json(response);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
});

// Translate Endpoint (Public for Demo)
app.post('/api/translate', async (req, res) => {
    const { text, sourceDialectId, targetDialectId, slangLevel } = req.body;
    console.log('--- TRANSLATE REQUEST ---', { text, sourceDialectId, targetDialectId });

    if (!text || !targetDialectId) {
        return res.status(400).json({ error: 'Missing required fields: text and targetDialectId' });
    }

    try {
        console.log(`Translate Request: "${text}" [sourceDialect: ${sourceDialectId} -> targetDialect: ${targetDialectId}, slangLevel: ${slangLevel}]`);


        // 1. Get dialect objects from DB
        const targetDialect = await LanguageService.getDialectById(targetDialectId);
        const sourceDialect = sourceDialectId
            ? await LanguageService.getDialectById(sourceDialectId)
            : null;

        if (!targetDialect) {
            return res.status(404).json({ error: 'Target dialect not found' });

        }

        // 2. Get language codes for translation
        const sourceLang = await LanguageService.getLanguageById(
            sourceDialect?.language_id
        );
        const targetLang = await LanguageService.getLanguageById(
            targetDialect.language_id
        );

        // 3. Real translation if different languages
        let translatedText = text;
        if (sourceLang?.code !== targetLang?.code) {
            translatedText = await TranslationService.translate(
                text,
                sourceLang?.code || 'en',
                targetLang?.code
            );
        }

        // 4. Dialect transformation on top
        const transformedText = await DialectEngine.transform(
            translatedText, sourceDialect, targetDialect, slangLevel
        );
        // 3. Voice Selection
        const voice = VoiceService.getVoiceName(targetDialect.code);

        // 4. Log translation
        await db.query(
            `INSERT INTO translation_logs (user_id, language_id, source_text, translated_text) 
             VALUES (?, ?, ?, ?)`,
            [req.user?.id || null, targetDialect.language_id, text, transformedText]
        );

        res.json({
            original: text,
            translated: transformedText,
            voice: voice,
            dialect: targetDialect.name
        });

    } catch (error) {
        console.error('Translation error:', error);
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/tts', async (req, res) => {
    const { text, dialectCode } = req.body;
    console.log('TTS REQUEST - dialectCode:', dialectCode); // temp code delete it after the bug fixed 

    if (!text || !dialectCode) {
        return res.status(400).json({ error: 'text and dialectCode are required' });
    }

    try {
        const audioBuffer = await VoiceService.synthesize(text, dialectCode);
        res.set({
            'Content-Type': 'audio/mpeg',
            'Content-Length': audioBuffer.length,
        });
        res.send(audioBuffer);
    } catch (error) {
        console.error('TTS error:', error);
        res.status(500).json({ error: 'TTS generation failed' });
    }
});

// History Route
// History Route (Public/Global for Guest Demo)
app.get('/api/history', async (req, res) => {
    try {
        // Optional Auth check (manually check since we removed middleware)
        let userId = null;
        let isAdmin = false;

        const authHeader = req.headers['authorization'];
        if (authHeader) {
            try {
                const cleanToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : authHeader;
                const decoded = AuthService.verify(cleanToken); // Use a direct verify if possible
                userId = decoded.id;
                isAdmin = decoded.role === 'admin';
            } catch (err) { /* invalid token, treat as guest */ }
        }

        let rows;
        if (isAdmin) {
            // Admin sees all
            [rows] = await db.query(`
                SELECT tl.*, u.name as username, l.name as language_name
                FROM translation_logs tl
                LEFT JOIN users u ON tl.user_id = u.id
                LEFT JOIN languages l ON tl.language_id = l.id
                ORDER BY tl.created_at DESC
                LIMIT 50
            `);
        } else if (userId) {
            // Logged in user sees their own + guest ones? 
            // Better: Just their own for privacy, or both. Let's do their own.
            [rows] = await db.query(`
                SELECT tl.*, l.name as language_name
                FROM translation_logs tl
                LEFT JOIN languages l ON tl.language_id = l.id
                WHERE tl.user_id = ?
                ORDER BY tl.created_at DESC
                LIMIT 50
            `, [userId]);
        } else {
            // Guest sees public history (Global Demo)
            [rows] = await db.query(`
                SELECT tl.*, l.name as language_name
                FROM translation_logs tl
                LEFT JOIN languages l ON tl.language_id = l.id
                WHERE tl.user_id IS NULL
                ORDER BY tl.created_at DESC
                LIMIT 30
            `);
        }
        res.json(rows);
    } catch (error) {
        console.error('History fetch error:', error);
        res.status(500).json({ error: error.message });
    }
});

// Serve frontend static files in production
if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, '../client/dist')));

    // Support SPA routing (send index.html for unknown routes)
    // AFTER
    app.use((req, res, next) => {
        if (req.path.startsWith('/api')) return next();
        res.sendFile(path.join(__dirname, '../client/dist/index.html'));
    });
}
// ──────────────── SEED ROUTE ────────────────────────────
app.get('/api/seed', async (req, res) => {
    try {
        console.log("Seeding Database from API Route...");
        
        // Comprehensive list of 50 languages
        const languagesData = [
            { iso_code: 'en', name: 'English', native_name: 'English', script: 'Latin', direction: 'ltr', region: 'Global' },
            { iso_code: 'hi', name: 'Hindi', native_name: 'हिन्दी', script: 'Devanagari', direction: 'ltr', region: 'India' },
            { iso_code: 'ta', name: 'Tamil', native_name: 'தமிழ்', script: 'Tamil', direction: 'ltr', region: 'India/Sri Lanka' },
            { iso_code: 'es', name: 'Spanish', native_name: 'Español', script: 'Latin', direction: 'ltr', region: 'Spain/Latin America' },
            { iso_code: 'fr', name: 'French', native_name: 'Français', script: 'Latin', direction: 'ltr', region: 'France/Global' },
            { iso_code: 'de', name: 'German', native_name: 'Deutsch', script: 'Latin', direction: 'ltr', region: 'Germany' },
            { iso_code: 'zh', name: 'Chinese', native_name: '中文', script: 'Han', direction: 'ltr', region: 'China' },
            { iso_code: 'ar', name: 'Arabic', native_name: 'العربية', script: 'Arabic', direction: 'rtl', region: 'Middle East' },
            { iso_code: 'pt', name: 'Portuguese', native_name: 'Português', script: 'Latin', direction: 'ltr', region: 'Portugal/Brazil' },
            { iso_code: 'ru', name: 'Russian', native_name: 'Русский', script: 'Cyrillic', direction: 'ltr', region: 'Russia' },
            { iso_code: 'ja', name: 'Japanese', native_name: '日本語', script: 'Kana/Kanji', direction: 'ltr', region: 'Japan' },
            { iso_code: 'ko', name: 'Korean', native_name: '한국어', script: 'Hangul', direction: 'ltr', region: 'South Korea' },
            { iso_code: 'it', name: 'Italian', native_name: 'Italiano', script: 'Latin', direction: 'ltr', region: 'Italy' },
            { iso_code: 'nl', name: 'Dutch', native_name: 'Nederlands', script: 'Latin', direction: 'ltr', region: 'Netherlands' },
            { iso_code: 'pl', name: 'Polish', native_name: 'Polski', script: 'Latin', direction: 'ltr', region: 'Poland' },
            { iso_code: 'tr', name: 'Turkish', native_name: 'Türkçe', script: 'Latin', direction: 'ltr', region: 'Turkey' },
            { iso_code: 'vi', name: 'Vietnamese', native_name: 'Tiếng Việt', script: 'Latin', direction: 'ltr', region: 'Vietnam' },
            { iso_code: 'th', name: 'Thai', native_name: 'ไทย', script: 'Thai', direction: 'ltr', region: 'Thailand' },
            { iso_code: 'sv', name: 'Swedish', native_name: 'Svenska', script: 'Latin', direction: 'ltr', region: 'Sweden' },
            { iso_code: 'el', name: 'Greek', native_name: 'Ελληνικά', script: 'Greek', direction: 'ltr', region: 'Greece' },
            { iso_code: 'he', name: 'Hebrew', native_name: 'עברית', script: 'Hebrew', direction: 'rtl', region: 'Israel' },
            { iso_code: 'da', name: 'Danish', native_name: 'Dansk', script: 'Latin', direction: 'ltr', region: 'Denmark' },
            { iso_code: 'fi', name: 'Finnish', native_name: 'Suomi', script: 'Latin', direction: 'ltr', region: 'Finland' },
            { iso_code: 'no', name: 'Norwegian', native_name: 'Norsk', script: 'Latin', direction: 'ltr', region: 'Norway' },
            { iso_code: 'hu', name: 'Hungarian', native_name: 'Magyar', script: 'Latin', direction: 'ltr', region: 'Hungary' },
            { iso_code: 'cs', name: 'Czech', native_name: 'Čeština', script: 'Latin', direction: 'ltr', region: 'Czech Republic' },
            { iso_code: 'ro', name: 'Romanian', native_name: 'Română', script: 'Latin', direction: 'ltr', region: 'Romania' },
            { iso_code: 'bg', name: 'Bulgarian', native_name: 'Български', script: 'Cyrillic', direction: 'ltr', region: 'Bulgaria' },
            { iso_code: 'uk', name: 'Ukrainian', native_name: 'Українська', script: 'Cyrillic', direction: 'ltr', region: 'Ukraine' },
            { iso_code: 'hr', name: 'Croatian', native_name: 'Hrvatski', script: 'Latin', direction: 'ltr', region: 'Croatia' },
            { iso_code: 'sr', name: 'Serbian', native_name: 'Српски', script: 'Cyrillic/Latin', direction: 'ltr', region: 'Serbia' },
            { iso_code: 'sk', name: 'Slovak', native_name: 'Slovenčina', script: 'Latin', direction: 'ltr', region: 'Slovakia' },
            { iso_code: 'sl', name: 'Slovenian', native_name: 'Slovenščina', script: 'Latin', direction: 'ltr', region: 'Slovenia' },
            { iso_code: 'et', name: 'Estonian', native_name: 'Eesti', script: 'Latin', direction: 'ltr', region: 'Estonia' },
            { iso_code: 'lv', name: 'Latvian', native_name: 'Latviešu', script: 'Latin', direction: 'ltr', region: 'Latvia' },
            { iso_code: 'lt', name: 'Lithuanian', native_name: 'Lietuvių', script: 'Latin', direction: 'ltr', region: 'Lithuania' },
            { iso_code: 'id', name: 'Indonesian', native_name: 'Bahasa Indonesia', script: 'Latin', direction: 'ltr', region: 'Indonesia' },
            { iso_code: 'ms', name: 'Malay', native_name: 'Bahasa Melayu', script: 'Latin', direction: 'ltr', region: 'Malaysia' },
            { iso_code: 'fa', name: 'Persian', native_name: 'فارسی', script: 'Arabic', direction: 'rtl', region: 'Iran' },
            { iso_code: 'ur', name: 'Urdu', native_name: 'اردو', script: 'Arabic', direction: 'rtl', region: 'Pakistan' },
            { iso_code: 'bn', name: 'Bengali', native_name: 'বাংলা', script: 'Bengali', direction: 'ltr', region: 'Bangladesh/India' },
            { iso_code: 'gu', name: 'Gujarati', native_name: 'ગુજરાતી', script: 'Gujarati', direction: 'ltr', region: 'India' },
            { iso_code: 'mr', name: 'Marathi', native_name: 'मराठी', script: 'Devanagari', direction: 'ltr', region: 'India' },
            { iso_code: 'te', name: 'Telugu', native_name: 'తెలుగు', script: 'Telugu', direction: 'ltr', region: 'India' },
            { iso_code: 'kn', name: 'Kannada', native_name: 'ಕನ್ನಡ', script: 'Kannada', direction: 'ltr', region: 'India' },
            { iso_code: 'ml', name: 'Malayalam', native_name: 'മലയാളം', script: 'Malayalam', direction: 'ltr', region: 'India' },
            { iso_code: 'pa', name: 'Punjabi', native_name: 'ਪੰਜਾਬੀ', script: 'Gurmukhi', direction: 'ltr', region: 'India/Pakistan' },
            { iso_code: 'sw', name: 'Swahili', native_name: 'Kiswahili', script: 'Latin', direction: 'ltr', region: 'East Africa' },
            { iso_code: 'am', name: 'Amharic', native_name: 'አማርኛ', script: 'Ge\'ez', direction: 'ltr', region: 'Ethiopia' },
            { iso_code: 'tl', name: 'Tagalog', native_name: 'Tagalog', script: 'Latin', direction: 'ltr', region: 'Philippines' },
        ];

        const dialectsData = [
            { iso_code: 'en', code: 'en-US', name: 'American English', region: 'United States', slang_level: 'standard' },
            { iso_code: 'en', code: 'en-GB', name: 'British English', region: 'United Kingdom', slang_level: 'standard' },
            { iso_code: 'en', code: 'en-AU', name: 'Australian English', region: 'Australia', slang_level: 'standard' },
            { iso_code: 'en', code: 'en-IN', name: 'Indian English', region: 'India', slang_level: 'standard' },
            { iso_code: 'ta', code: 'ta-IN-CHN', name: 'Chennai Tamil', region: 'Chennai', slang_level: 'standard' },
            { iso_code: 'ta', code: 'ta-IN-MDU', name: 'Madurai Tamil', region: 'Madurai', slang_level: 'standard' },
            { iso_code: 'es', code: 'es-MX', name: 'Mexican Spanish', region: 'Mexico', slang_level: 'standard' },
            { iso_code: 'es', code: 'es-ES', name: 'Castilian Spanish', region: 'Spain', slang_level: 'standard' },
            { iso_code: 'hi', code: 'hi-IN', name: 'Standard Hindi', region: 'India', slang_level: 'standard' },
            { iso_code: 'fr', code: 'fr-FR', name: 'Metropolitan French', region: 'France', slang_level: 'standard' }
        ];

        for (const lang of languagesData) {
            await db.query(
                `INSERT IGNORE INTO languages (iso_code, name, native_name, script, direction, region) 
                 VALUES (?, ?, ?, ?, ?, ?)`,
                [lang.iso_code, lang.name, lang.native_name, lang.script, lang.direction, lang.region]
            );
        }

        for (const dialect of dialectsData) {
            const [langRows] = await db.query('SELECT id FROM languages WHERE iso_code = ?', [dialect.iso_code]);
            if (langRows.length > 0) {
                await db.query(
                    `INSERT IGNORE INTO dialects (language_id, name, code, region, slang_level)
                     VALUES (?, ?, ?, ?, ?)`,
                    [langRows[0].id, dialect.name, dialect.code, dialect.region, dialect.slang_level]
                );
            }
        }

        res.json({ success: true, message: 'Seeded 50+ languages and dialects successfully!' });
    } catch (err) {
        console.error("Seed Error:", err);
        res.status(500).json({ error: err.message });
    }
});
app.get('/api/debug-db', async (req, res) => {
    try {
        const [langs] = await db.query('SELECT COUNT(*) as count FROM languages');
        const [dialects] = await db.query('SELECT COUNT(*) as count FROM dialects');
        const [tables] = await db.query('SHOW TABLES');
        res.json({
            language_count: langs[0].count,
            dialect_count: dialects[0].count,
            tables: tables
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
// Catch-all Error Handler
app.use((err, req, res, next) => {
    console.error("GLOBAL ERROR HANDLER:", err);
    res.status(500).json({ error: "Internal Server Error", details: err.message });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});
