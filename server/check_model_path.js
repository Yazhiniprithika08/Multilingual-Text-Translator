const apiKey = "AIzaSyDv2XYk6fV0pifM6sOS5CJ2EsR2UPx1dkU";
const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro?key=${apiKey}`;



(async () => {
    console.log("Checking model path...");
    try {
        const response = await fetch(url);
        const data = await response.json();
        console.log("Status:", response.status);
        console.log("Data:", JSON.stringify(data, null, 2));
    } catch (e) {
        console.error("Error:", e);
    }
})();
