const apiKey = "AIzaSyDv2XYk6fV0pifM6sOS5CJ2EsR2UPx1dkU";
const url = `https://generativelanguage.googleapis.com/v1/models?key=${apiKey}`;

(async () => {
    console.log("Fetching available models...");
    try {
        const response = await fetch(url);
        const data = await response.json();
        console.log("Models:", JSON.stringify(data, null, 2));
    } catch (e) {
        console.error("Error:", e);
    }
})();
