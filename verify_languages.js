const LanguageService = require('./server/services/LanguageService');

async function testLanguages() {
    console.log("--- Testing Language Retrieval ---");
    try {
        const langs = await LanguageService.getAllLanguagesWithDialects();
        console.log(`Successfully retrieved ${langs.length} languages.`);
        if (langs.length > 0) {
            console.log("First language:", langs[0].name);
            console.log("SUCCESS: Languages are being retrieved correctly!");
        } else {
            console.log("FAILURE: No languages found. Check database seeding.");
        }
    } catch (err) {
        console.error("Test failed:", err);
    }
    process.exit(0);
}

testLanguages();
