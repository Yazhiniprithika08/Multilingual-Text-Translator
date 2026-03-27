const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log("--- VOXDIAL SYSTEM DIAGNOSTIC ---");

// 1. Check .env files
const serverEnvPath = path.resolve(__dirname, 'server/.env');
if (fs.existsSync(serverEnvPath)) {
    console.log("✅ server/.env found");
} else {
    console.log("❌ server/.env MISSING!");
}

const clientEnvPath = path.resolve(__dirname, 'client/.env');
if (fs.existsSync(clientEnvPath)) {
    console.log("✅ client/.env found");
} else {
    console.log("❌ client/.env MISSING!");
}

// 2. Check Node Modules
if (fs.existsSync(path.resolve(__dirname, 'server/node_modules'))) {
    console.log("✅ server/node_modules found");
} else {
    console.log("❓ server/node_modules MISSING! Run 'npm run install-all'");
}

// 3. Check Ports
try {
    const netstat = execSync('netstat -ano | findstr :3001').toString();
    if (netstat.includes('LISTENING')) {
        console.log("⚠️ Port 3001 is ALREADY IN USE. This might block your new server.");
    } else {
        console.log("✅ Port 3001 is free.");
    }
} catch (e) {
    console.log("✅ Port 3001 is free.");
}

// 4. Test DB Connection (Optional/Quick)
console.log("\nAttempting quick DB test...");
try {
    // Redirect stderr to stdout to catch "Access Denied" errors in the string
    const result = execSync('node server/debug_schema.js 2>&1').toString();
    if (result.includes('DATABASE CONNECTED')) {
        console.log("✅ Database connection successful!");
    } else {
        console.log("❌ Database connection failed. Details below:");
        console.log(result);
    }
} catch (e) {
    console.log("❌ Database test failed (could not run debug_schema.js)");
    console.log(e.stdout ? e.stdout.toString() : e.message);
}


console.log("\n--- DIAGNOSTIC COMPLETE ---");
console.log("If everything is GREEN but it still doesn't work, RESTART YOUR COMPUTER once to clear all hidden Node processes.");
