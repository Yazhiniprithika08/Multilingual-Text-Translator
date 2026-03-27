const VoiceService = require('./services/VoiceService');

(async () => {
    console.log("Testing TTS: 'Hello' (en-GB)");
    try {
        const audioBuffer = await VoiceService.synthesize("Hello", "en-GB");
        console.log("Audio Buffer Length:", audioBuffer.length);
        if (audioBuffer.length > 0) {
            console.log("✅ SUCCESS: TTS worked!");
        } else {
            console.error("❌ FAILED: TTS returned empty buffer.");
        }
    } catch (e) {
        console.error("❌ ERROR during TTS test:", e.message);
    }
    process.exit();
})();
