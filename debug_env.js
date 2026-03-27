const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, 'server/.env') });

console.log("DB_USER:", process.env.DB_USER);
console.log("DB_NAME:", process.env.DB_NAME);
console.log("GEMINI_KEY:", process.env.GEMINI_API_KEY ? "Found" : "NOT FOUND");

if (!process.env.DB_USER) {
    console.error("ERROR: .env variables are NOT being loaded.");
    process.exit(1);
} else {
    console.log("SUCCESS: .env variables loaded.");
    process.exit(0);
}
