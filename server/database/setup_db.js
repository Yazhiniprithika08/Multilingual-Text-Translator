const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const dbPath = path.resolve(__dirname, 'lexicon.db');
const schemaPath = path.resolve(__dirname, 'schema.sql');

// Ensure DB directory exists if running standalone
const dbDir = path.dirname(dbPath);
if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
}

// Open Database
const db = new Database(dbPath);

console.log('Using database:', dbPath);

// 1. Initialize Schema
try {
    const schema = fs.readFileSync(schemaPath, 'utf8');
    db.exec(schema);
    console.log('Database schema initialized.');
} catch (err) {
    console.error('Error executing schema:', err);
    process.exit(1);
}

// 2. Clear Existing Data (Optional cleanup)
try {
    db.prepare("DELETE FROM translation_logs").run();
    db.prepare("DELETE FROM voice_profiles").run();
    db.prepare("DELETE FROM dialects").run();
    db.prepare("DELETE FROM languages").run();
    db.prepare("DELETE FROM users").run();
    console.log('Existing data cleared.');
} catch (err) {
    console.warn('Could not clear tables (maybe they did not exist before schema init?):', err.message);
}

// 3. Seed Data
const languages = [
    { code: 'en', name: 'English', native_name: 'English', script: 'Latin', direction: 'ltr', region: 'Global' },
    { code: 'es', name: 'Spanish', native_name: 'Español', script: 'Latin', direction: 'ltr', region: 'Global' },
    { code: 'fr', name: 'French', native_name: 'Français', script: 'Latin', direction: 'ltr', region: 'Global' },
    { code: 'ar', name: 'Arabic', native_name: 'العربية', script: 'Arabic', direction: 'rtl', region: 'Middle East' },
    { code: 'hi', name: 'Hindi', native_name: 'हिन्दी', script: 'Devanagari', direction: 'ltr', region: 'India' }
];

const dialects = [
    // English Dialects
    {
        lang_code: 'en', name: 'American English', code: 'en-US', region: 'USA', slang_level: 'standard',
        vocabulary_map: JSON.stringify({ "pavement": "sidewalk", "lift": "elevator", "biscuit": "cookie" }),
        phrase_map: JSON.stringify({ "How do you do?": "How's it going?", "Cheers": "Thanks" }),
        phonetic_map: JSON.stringify({})
    },
    {
        lang_code: 'en', name: 'British English', code: 'en-GB', region: 'UK', slang_level: 'standard',
        vocabulary_map: JSON.stringify({ "sidewalk": "pavement", "elevator": "lift", "cookie": "biscuit", "pants": "trousers" }),
        phrase_map: JSON.stringify({ "How's it going?": "You alright?", "Dude": "Mate" }),
        phonetic_map: JSON.stringify({})
    },
    {
        lang_code: 'en', name: 'Australian English', code: 'en-AU', region: 'Australia', slang_level: 'informal',
        vocabulary_map: JSON.stringify({ "friend": "mate", "afternoon": "arvo", "breakfast": "brekkie", "devastated": "gutted" }),
        phrase_map: JSON.stringify({ "Good day": "G'day", "How represent you?": "How ya goin?" }),
        phonetic_map: JSON.stringify({})
    },

    // Spanish Dialects
    {
        lang_code: 'es', name: 'Mexican Spanish', code: 'es-MX', region: 'Mexico', slang_level: 'mixed',
        vocabulary_map: JSON.stringify({ "coche": "carro", "ordenador": "computadora", "boligrafo": "pluma" }),
        phrase_map: JSON.stringify({ "Que tal?": "Que onda?", "Esta bien": "Esta chido" }),
        phonetic_map: JSON.stringify({})
    },
    {
        lang_code: 'es', name: 'Castilian Spanish', code: 'es-ES', region: 'Spain', slang_level: 'standard',
        vocabulary_map: JSON.stringify({ "carro": "coche", "computadora": "ordenador", "pluma": "boligrafo" }),
        phrase_map: JSON.stringify({ "Que onda?": "Que tal?", "Esta chido": "Mola" }),
        phonetic_map: JSON.stringify({})
    },
    {
        lang_code: 'es', name: 'Argentine Spanish', code: 'es-AR', region: 'Argentina', slang_level: 'distinct',
        vocabulary_map: JSON.stringify({ "tú": "vos", "coche": "auto", "fresa": "frutilla" }),
        phrase_map: JSON.stringify({ "Que tal?": "Como andas?", "Eres": "Sos" }),
        phonetic_map: JSON.stringify({ "ll": "sh" }) // Pronunciation rule: 'll' sounds like 'sh'
    },

    // French Dialects
    {
        lang_code: 'fr', name: 'Metropolitan French', code: 'fr-FR', region: 'France', slang_level: 'standard',
        vocabulary_map: JSON.stringify({ "chum": "ami", "char": "voiture" }),
        phrase_map: JSON.stringify({}),
        phonetic_map: JSON.stringify({})
    },
    {
        lang_code: 'fr', name: 'Canadian French', code: 'fr-CA', region: 'Canada', slang_level: 'mixed',
        vocabulary_map: JSON.stringify({ "ami": "chum", "voiture": "char", "petit dejeuner": "dejeuner" }),
        phrase_map: JSON.stringify({ "Ca va?": "Ca roule?" }),
        phonetic_map: JSON.stringify({})
    },
    {
        lang_code: 'fr', name: 'Swiss French', code: 'fr-CH', region: 'Switzerland', slang_level: 'standard',
        vocabulary_map: JSON.stringify({ "soixante-dix": "septante", "quatre-vingt-dix": "nonante" }),
        phrase_map: JSON.stringify({}),
        phonetic_map: JSON.stringify({})
    }
];

const voices = [
    { lang_code: 'en', dialect_code: 'en-US', name: 'Samantha', provider: 'browsertts', voice_id: 'en-US-Standard-A', gender: 'female' },
    { lang_code: 'en', dialect_code: 'en-GB', name: 'Arthur', provider: 'browsertts', voice_id: 'en-GB-Standard-A', gender: 'male' },
    { lang_code: 'es', dialect_code: 'es-MX', name: 'Mia', provider: 'browsertts', voice_id: 'es-MX-Standard-A', gender: 'female' },
    { lang_code: 'es', dialect_code: 'es-ES', name: 'Enrique', provider: 'browsertts', voice_id: 'es-ES-Standard-A', gender: 'male' }
];

try {
    const insertLanguage = db.prepare("INSERT INTO languages (code, name, native_name, script, direction, region) VALUES (?, ?, ?, ?, ?, ?)");
    const insertLanguageTransaction = db.transaction((languages) => {
        for (const lang of languages) insertLanguage.run(lang.code, lang.name, lang.native_name, lang.script, lang.direction, lang.region);
    });
    insertLanguageTransaction(languages);
    console.log('Inserted languages:', languages.length);

    const insertDialect = db.prepare("INSERT INTO dialects (language_id, name, code, region, slang_level, vocabulary_map, phrase_map, phonetic_map) VALUES ((SELECT id FROM languages WHERE code = ?), ?, ?, ?, ?, ?, ?, ?)");
    const insertDialectTransaction = db.transaction((dialects) => {
        for (const dialect of dialects) {
            insertDialect.run(dialect.lang_code, dialect.name, dialect.code, dialect.region, dialect.slang_level, dialect.vocabulary_map, dialect.phrase_map, dialect.phonetic_map);
        }
    });
    insertDialectTransaction(dialects);
    console.log('Inserted dialects:', dialects.length);

    const insertVoice = db.prepare("INSERT INTO voice_profiles (language_id, dialect_id, name, provider, voice_id, gender) VALUES ((SELECT id FROM languages WHERE code = ?), (SELECT id FROM dialects WHERE code = ?), ?, ?, ?, ?)");
    const insertVoiceTransaction = db.transaction((voices) => {
        for (const voice of voices) {
            insertVoice.run(voice.lang_code, voice.dialect_code, voice.name, voice.provider, voice.voice_id, voice.gender);
        }
    });
    insertVoiceTransaction(voices);
    console.log('Inserted voices:', voices.length);

    console.log("Database setup complete successfully.");
} catch (err) {
    console.error("Error seeding data:", err);
    process.exit(1);
}

db.close();
