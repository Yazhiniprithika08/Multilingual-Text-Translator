const { MsEdgeTTS, OUTPUT_FORMAT } = require('msedge-tts');

// ── Dialect CODE → Edge TTS voice ────────────────────────────
const CODE_VOICE_MAP = {
    'en-US': 'en-US-AriaNeural',
    'en-GB': 'en-GB-SoniaNeural',
    'en-AU': 'en-AU-NatashaNeural',
    'en-IN': 'en-IN-NeerjaNeural',
    'en-CA': 'en-CA-ClaraNeural',
    'ta-IN-CHN': 'ta-IN-PallaviNeural',
    'ta-IN-MDU': 'ta-IN-ValluvarNeural',
    'ta-IN-KNG': 'ta-IN-PallaviNeural',
    'ta-LK': 'ta-LK-SaranyaNeural',
    'ta-IN': 'ta-IN-PallaviNeural',
    'hi-IN': 'hi-IN-SwaraNeural',
    'hi-IN-MUM': 'hi-IN-MadhurNeural',
    'es-MX': 'es-MX-DaliaNeural',
    'es-ES': 'es-ES-ElviraNeural',
    'es-AR': 'es-AR-ElenaNeural',
    'fr-FR': 'fr-FR-DeniseNeural',
    'fr-CA': 'fr-CA-SylvieNeural',
    'fr-CH': 'fr-CH-ArianeNeural',
    'ar-MSA': 'ar-SA-ZariyahNeural',
    'ar-EG': 'ar-EG-SalmaNeural',
    'ar-SA': 'ar-SA-ZariyahNeural',
    'de-DE': 'de-DE-KatjaNeural',
    'ja-JP': 'ja-JP-NanamiNeural',
    'zh-CN': 'zh-CN-XiaoxiaoNeural',
    'zh-HK': 'zh-HK-HiuMaanNeural',
    'pt-BR': 'pt-BR-FranciscaNeural',
    'pt-PT': 'pt-PT-RaquelNeural',
    'ko-KR': 'ko-KR-SunHiNeural',
    'it-IT': 'it-IT-ElsaNeural',
    'ru-RU': 'ru-RU-SvetlanaNeural',
    'nl-NL': 'nl-NL-ColetteNeural',
    'pl-PL': 'pl-PL-ZofiaNeural',
};

// ── Dialect NAME → Edge TTS voice (fallback) ─────────────────
const NAME_VOICE_MAP = {
    'American English': 'en-US-AriaNeural',
    'British English': 'en-GB-SoniaNeural',
    'Australian English': 'en-AU-NatashaNeural',
    'Indian English': 'en-IN-NeerjaNeural',
    'Chennai Tamil': 'ta-IN-PallaviNeural',
    'Sri Lankan Tamil': 'ta-LK-SaranyaNeural',
    'Standard Hindi': 'hi-IN-SwaraNeural',
    'Mumbai Hindi': 'hi-IN-MadhurNeural',
    'Mexican Spanish': 'es-MX-DaliaNeural',
    'Castilian Spanish': 'es-ES-ElviraNeural',
    'Argentine Spanish': 'es-AR-ElenaNeural',
    'Metropolitan French': 'fr-FR-DeniseNeural',
    'Canadian French': 'fr-CA-SylvieNeural',
    'Swiss French': 'fr-CH-ArianeNeural',
    'Modern Standard Arabic': 'ar-SA-ZariyahNeural',
    'Egyptian Arabic': 'ar-EG-SalmaNeural',
    'Standard German': 'de-DE-KatjaNeural',
    'Standard Japanese': 'ja-JP-NanamiNeural',
    'Mandarin Chinese': 'zh-CN-XiaoxiaoNeural',
    'Brazilian Portuguese': 'pt-BR-FranciscaNeural',
};

const VoiceService = {

    getVoiceName: (dialectCode) => {
        return CODE_VOICE_MAP[dialectCode]
            || NAME_VOICE_MAP[dialectCode]
            || 'en-US-AriaNeural';
    },

    synthesize: async (text, dialectCode) => {
        const voiceName = VoiceService.getVoiceName(dialectCode);
        console.log(`[VoiceService] dialect: "${dialectCode}" → voice: "${voiceName}"`);

        const tts = new MsEdgeTTS();
        await tts.setMetadata(voiceName, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);

        return new Promise((resolve, reject) => {
            const chunks = [];
            const { audioStream } = tts.toStream(text);
            audioStream.on('data', (chunk) => chunks.push(chunk));
            audioStream.on('end', () => resolve(Buffer.concat(chunks)));
            audioStream.on('error', (err) => reject(err));
        });
    }
};

module.exports = VoiceService;