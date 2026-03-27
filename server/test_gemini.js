require('dotenv').config();
const TranslationService = require('./services/TranslationService');

async function testTranslation() {
    console.log("--- Testing Gemini Translation (from server/) ---");
    try {
        const text = "Hello world";
        const result = await TranslationService.translate(text, 'en', 'es');
        console.log(`Original: ${text}`);
        console.log(`Translated (ES): ${result}`);

        if (result && result.toLowerCase().includes('hola')) {
            console.log("SUCCESS: Translation is working!");
        } else {
            console.log("FAILURE: Unexpected translation result: " + result);
        }
    } catch (err) {
        console.error("Test failed:", err);
    }
    process.exit(0);
}

testTranslation();
