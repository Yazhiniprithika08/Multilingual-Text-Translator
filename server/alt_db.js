require('dotenv').config();
const db = require('./database/db');

async function alt() {
    try {
        await db.query(`ALTER TABLE languages ADD COLUMN region VARCHAR(100)`);
    } catch (e) { console.log(e.message); }
    try {
        await db.query(`ALTER TABLE languages ADD COLUMN script VARCHAR(50)`);
    } catch (e) { console.log(e.message); }
    try {
        await db.query(`ALTER TABLE languages ADD COLUMN direction VARCHAR(5) DEFAULT 'ltr'`);
    } catch (e) { console.log(e.message); }
    try {
        await db.query(`ALTER TABLE dialects ADD COLUMN slang_level VARCHAR(20) DEFAULT 'standard'`);
    } catch (e) { console.log(e.message); }

    console.log('Altered!');
    process.exit(0);
}

alt();
