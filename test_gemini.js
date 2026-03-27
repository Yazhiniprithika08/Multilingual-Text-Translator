require('dotenv').config({ path: './server/.env' });
const TranslationService = require('./server/services/TranslationService');

async function testTranslation() {
    console.log("--- Testing Gemini Translation ---");
    try {
        const text = "Hello, how are you today?";
        const result = await TranslationService.translate(text, 'en', 'es');
        console.log(`Original: ${text}`);
        console.log(`Translated (ES): ${result}`);

        const result2 = await TranslationService.translate("I love coding", 'en', 'fr');
        console.log(`Original: I love coding`);
        console.log(`Translated (FR): ${result2}`);

        if (result !== text && result2 !== "I love coding") {
            console.log("SUCCESS: Translation is working!");
        } else {
            console.log("FAILURE: Translation returned original text.");
        }
    } catch (err) {
        console.error("Test failed:", err);
    }
}

testTranslation();
