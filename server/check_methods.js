const apiKey = "AIzaSyDv2XYk6fV0pifM6sOS5CJ2EsR2UPx1dkU";
const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

(async () => {
    console.log("Checking methods...");
    try {
        const response = await fetch(url);
        const data = await response.json();
        data.models?.forEach(m => {
            console.log(`MODEL: ${m.name} | METHODS: ${m.supportedGenerationMethods?.join(', ')}`);
        });
    } catch (e) {




        console.error("Error:", e);
    }
})();
