const apiKey = "AIzaSyDv2XYk6fV0pifM6sOS5CJ2EsR2UPx1dkU";
const endpoints = [
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent",
    "https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent",
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent",
    "https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent",
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.0-pro:generateContent"
];

(async () => {
    for (const urlBase of endpoints) {
        const url = `${urlBase}?key=${apiKey}`;
        console.log(`Testing: ${urlBase}...`);
        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ contents: [{ parts: [{ text: "hi" }] }] })
            });
            const data = await response.json();
            if (response.ok) {
                console.log(`✅ SUCCESS! Body:`, JSON.stringify(data.candidates?.[0]?.content?.parts?.[0]?.text));
                process.exit(0);
            } else {
                console.log(`❌ FAILED: ${response.status} - ${data.error?.message}`);
            }
        } catch (e) {
            console.log(`❌ ERROR: ${e.message}`);
        }
    }
    console.log("No endpoints worked. Key might be restricted.");
})();
