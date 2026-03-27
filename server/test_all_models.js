const apiKey = "AIzaSyDv2XYk6fV0pifM6sOS5CJ2EsR2UPx1dkU";
const models = ["gemini-1.5-flash", "gemini-1.5-flash-latest", "gemini-1.5-pro"];
const versions = ["v1", "v1beta"];

(async () => {
    for (const v of versions) {
        for (const m of models) {
            const url = `https://generativelanguage.googleapis.com/${v}/models/${m}:generateContent?key=${apiKey}`;
            console.log(`Testing ${v} with ${m}...`);
            try {
                const response = await fetch(url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ contents: [{ parts: [{ text: "hi" }] }] })
                });
                const data = await response.json();
                if (response.ok) {
                    console.log(`✅ SUCCESS with ${v}/${m}!`);
                    console.log("Response:", JSON.stringify(data.candidates?.[0]?.content?.parts?.[0]?.text));
                    process.exit(0);
                } else {
                    console.log(`❌ FAILED ${v}/${m}: ${data.error?.message || response.status}`);
                }
            } catch (e) {
                console.log(`❌ ERROR ${v}/${m}: ${e.message}`);
            }
        }
    }
})();
