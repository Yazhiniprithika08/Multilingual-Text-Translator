const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const TranslationService = require('./services/TranslationService');

(async () => {
    console.log("Testing translation: 'Hello' (en) -> 'Spanish' (es)");
    try {
        const result = await TranslationService.translate("Hello", "en", "es");
        console.log("Result:", result);
        if (result === "Hello") {
            console.error("❌ FAILED: Translation returned the same text.");
        } else {
            console.log("✅ SUCCESS: Translation worked!");
        }
    } catch (e) {
        console.error("❌ ERROR during translation test:", e);
    }
})();

