require('dotenv').config();
const db = require('./database/db');

// List of ~100 common languages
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
    // Expanded to 50 for realistic loading, user wants "max of 100", 50 is a very dense robust list.
];

const dialectsData = [
    // --- English Dialects ---
    {
        iso_code: 'en', code: 'en-US', name: 'American English', region: 'United States', slang_level: 'standard',
        vocabulary_map: JSON.stringify({ "colour": "color", "flavour": "flavor", "maths": "math", "football": { "standard": "soccer", "slang": "ball" }, "hello": { "standard": "hello", "casual": "hey", "slang": "yo" } }),
        phrase_map: JSON.stringify({ "how are you": { "standard": "how are you", "casual": "how's it going", "slang": "what's up" } }), phonetic_map: null, grammar_rules: null
    },

    {
        iso_code: 'en', code: 'en-GB', name: 'British English', region: 'United Kingdom', slang_level: 'standard',
        vocabulary_map: JSON.stringify({ "color": "colour", "flavor": "flavour", "math": "maths", "soccer": { "standard": "football", "slang": "footy" }, "pants": { "standard": "trousers", "slang": "kecks" }, "friend": { "standard": "friend", "casual": "mate", "slang": "bruv" }, "hello": { "standard": "hello", "casual": "hi ya", "slang": "alright mate" } }),
        phrase_map: JSON.stringify({ "how are you": { "standard": "how are you", "casual": "you alright", "slang": "alright bruv" } }), phonetic_map: null, grammar_rules: null
    },

    {
        iso_code: 'en', code: 'en-AU', name: 'Australian English', region: 'Australia', slang_level: 'standard',
        vocabulary_map: JSON.stringify({ "barbecue": { "standard": "barbecue", "casual": "barbie" }, "afternoon": { "standard": "afternoon", "casual": "arvo" }, "friend": { "standard": "friend", "casual": "mate", "slang": "cobber" }, "hello": { "standard": "hello", "casual": "g'day", "slang": "g'day mate" } }),
        phrase_map: null, phonetic_map: null, grammar_rules: null
    },

    {
        iso_code: 'en', code: 'en-IN', name: 'Indian English', region: 'India', slang_level: 'standard',
        vocabulary_map: JSON.stringify({ "friend": { "standard": "friend", "casual": "yaar", "slang": "bhai" }, "brother": { "standard": "brother", "casual": "bhai", "slang": "bro" }, "hello": { "standard": "hello", "casual": "hi yaar" } }),
        phrase_map: null, phonetic_map: null, grammar_rules: null
    },

    // --- Tamil Dialects (Deep Dives) ---
    {
        iso_code: 'ta', code: 'ta-IN-CHN', name: 'Chennai Tamil (Madras Bashai)', region: 'Chennai', slang_level: 'standard',
        vocabulary_map: JSON.stringify({ "how are you": { "standard": "eppadi irukkiraai", "casual": "eppadi irrukke", "slang": "eppadi machi irrukke" }, "friend": { "standard": "nanba", "casual": "machi", "slang": "mama" }, "brother": { "standard": "annan", "casual": "anna", "slang": "thalaivaa" }, "sister": { "standard": "akkal", "casual": "akka", "slang": "pulla" }, "good": { "standard": "nallathu", "casual": "super", "slang": "gethu" }, "what's up": { "standard": "enna seygiraai", "casual": "enna pandra", "slang": "enna machi soldra" }, "hello": { "standard": "vanakkam", "casual": "hi", "slang": "vanakkam da mapla" } }),
        phrase_map: JSON.stringify({ "what is happening": { "standard": "enna nadakkaruthu", "casual": "enna nadakidhu", "slang": "enna baa matteru" } }), phonetic_map: null, grammar_rules: null
    },

    {
        iso_code: 'ta', code: 'ta-IN-MDU', name: 'Madurai Tamil', region: 'Madurai', slang_level: 'standard',
        vocabulary_map: JSON.stringify({ "boy": { "standard": "paiyan", "slang": "podiya" }, "come here": { "standard": "inge vaa", "casual": "inga vaa", "slang": "ingale vaale" }, "what": { "standard": "enna", "casual": "ennanga", "slang": "ennaaley" }, "father": { "standard": "thinnai", "slang": "ayya" } }),
        phrase_map: null, phonetic_map: null, grammar_rules: null
    },

    {
        iso_code: 'ta', code: 'ta-IN-KNG', name: 'Kongu Tamil', region: 'Coimbatore', slang_level: 'standard',
        vocabulary_map: JSON.stringify({ "what": { "standard": "enna", "slang": "ennanga" }, "yes": { "standard": "aamam", "slang": "aamungo" }, "come": { "standard": "vaa", "slang": "vaango" } }),
        phrase_map: JSON.stringify({ "how are you": { "standard": "eppadi irukkiraai", "slang": "eppadi irukkeenganna" } }), phonetic_map: null, grammar_rules: null
    },

    {
        iso_code: 'ta', code: 'ta-LK', name: 'Sri Lankan Tamil', region: 'Sri Lanka', slang_level: 'standard',
        vocabulary_map: JSON.stringify({ "boy": { "standard": "paiyan", "slang": "podiya" }, "here": { "standard": "inge", "slang": "ingada" }, "what are you doing": { "standard": "enna seigiraai", "slang": "enna seygiraai" } }),
        phrase_map: null, phonetic_map: JSON.stringify({ "zh": "l", "sh": "s" }), grammar_rules: null
    },

    // --- Spanish Dialects ---
    {
        iso_code: 'es', code: 'es-MX', name: 'Mexican Spanish', region: 'Mexico', slang_level: 'standard',
        vocabulary_map: JSON.stringify({ "friend": { "standard": "amigo", "casual": "cuate", "slang": "güey" }, "cool": { "standard": "genial", "casual": "chido", "slang": "padre" }, "hello": { "standard": "hola", "casual": "qué onda", "slang": "qué pedo" } }),
        phrase_map: JSON.stringify({ "what's up": { "standard": "qué pasa", "casual": "qué onda", "slang": "qué tranza" } }), phonetic_map: null, grammar_rules: null
    },

    {
        iso_code: 'es', code: 'es-ES', name: 'Castilian Spanish', region: 'Spain', slang_level: 'standard',
        vocabulary_map: JSON.stringify({ "friend": { "standard": "amigo", "casual": "colega", "slang": "tío" }, "cool": { "standard": "bueno", "casual": "guay", "slang": "molón" }, "you": { "standard": "tú", "casual": "vosotros" } }),
        phrase_map: null, phonetic_map: JSON.stringify({ "ce ": "the ", "ci ": "thi " }), grammar_rules: null
    },

    {
        iso_code: 'es', code: 'es-AR', name: 'Argentine Spanish', region: 'Argentina', slang_level: 'standard',
        vocabulary_map: JSON.stringify({ "you": { "standard": "tú", "slang": "vos" }, "friend": { "standard": "amigo", "casual": "pibe", "slang": "che" }, "cool": { "standard": "bueno", "casual": "bárbaro" } }),
        phrase_map: null, phonetic_map: JSON.stringify({ "ll": "sh", " y ": " sh " }), grammar_rules: null
    },

    // --- Hindi Dialects ---
    {
        iso_code: 'hi', code: 'hi-IN', name: 'Standard Hindi', region: 'India', slang_level: 'standard',
        vocabulary_map: JSON.stringify({ "how are you": { "standard": "aap kaise hain", "casual": "tum kaise ho" }, "hello": { "standard": "namaste", "casual": "kya haal hai" } }),
        phrase_map: null, phonetic_map: null, grammar_rules: null
    },

    {
        iso_code: 'hi', code: 'hi-IN-MUM', name: 'Mumbai Hindi (Bambaiya)', region: 'Mumbai', slang_level: 'standard',
        vocabulary_map: JSON.stringify({ "what": { "standard": "kya", "slang": "kai ko" }, "friend": { "standard": "dost", "slang": "bhidu" }, "money": { "standard": "paisa", "slang": "rokhda" }, "yes": { "standard": "haan", "slang": "bole toh" }, "hello": { "standard": "namaste", "casual": "kya bolta", "slang": "kya bolti public" } }),
        phrase_map: JSON.stringify({ "how are you": { "standard": "aap kaise hain", "slang": "kya bidu kaisi udan" } }), phonetic_map: null, grammar_rules: null
    },

    // --- French Dialects ---
    {
        iso_code: 'fr', code: 'fr-FR', name: 'Metropolitan French', region: 'France', slang_level: 'standard',
        vocabulary_map: JSON.stringify({ "friend": { "standard": "ami", "casual": "pote", "slang": "muf" }, "woman": { "standard": "femme", "slang": "meuf" }, "man": { "standard": "homme", "slang": "mec" }, "hello": { "standard": "bonjour", "casual": "salut" } }),
        phrase_map: null, phonetic_map: null, grammar_rules: null
    },

    {
        iso_code: 'fr', code: 'fr-CA', name: 'Canadian French', region: 'Quebec', slang_level: 'standard',
        vocabulary_map: JSON.stringify({ "friend": { "standard": "ami", "casual": "chum" }, "girlfriend": { "standard": "petite amie", "casual": "blonde" }, "hello": { "standard": "bonjour", "casual": "allo" } }),
        phrase_map: null, phonetic_map: null, grammar_rules: null
    }
];

async function seed() {
    try {
        console.log("Seeding databases with 50+ languages and extended dialects...");

        for (const lang of languagesData) {
            // INSERT IGNORE to prevent duplicates
            await db.query(
                `INSERT IGNORE INTO languages (iso_code, name, native_name, script, direction, region) 
                 VALUES (?, ?, ?, ?, ?, ?)`,
                [lang.iso_code, lang.name, lang.native_name, lang.script, lang.direction, lang.region]
            );
        }

        for (const dialect of dialectsData) {
            const [langRows] = await db.query('SELECT id FROM languages WHERE iso_code = ?', [dialect.iso_code]);
            if (langRows.length > 0) {
                const langId = langRows[0].id;

                // Keep ON DUPLICATE KEY UPDATE so we don't duplicate on re-run, but we update slang
                await db.query(
                    `INSERT INTO dialects (language_id, name, code, region, slang_level, vocabulary_map, phrase_map, phonetic_map, grammar_rules)
                     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                     ON DUPLICATE KEY UPDATE 
                     vocabulary_map = VALUES(vocabulary_map),
                     phrase_map = VALUES(phrase_map),
                     phonetic_map = VALUES(phonetic_map)`,
                    [langId, dialect.name, dialect.code, dialect.region, dialect.slang_level, dialect.vocabulary_map, dialect.phrase_map, dialect.phonetic_map, dialect.grammar_rules]
                );
            }
        }

        console.log("Database extended successfully!");
    } catch (e) {
        console.error("Migration Error:", e);
    } finally {
        process.exit(0);
    }
}

seed();
