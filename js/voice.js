/* GovSchemes AI — Voice Assistant */

let voiceState = 'idle'; // idle, listening, processing
let voicePanelOpen = false;

function toggleVoice() {
    const panel = document.getElementById('voice-panel');
    voicePanelOpen = !voicePanelOpen;
    panel.classList.toggle('open', voicePanelOpen);
    if (voicePanelOpen && voiceState === 'idle') {
        startListening();
    } else if (!voicePanelOpen) {
        stopListening();
    }
}

function startListening() {
    voiceState = 'listening';
    updateVoiceUI();
    const bars = document.querySelectorAll('.voice-panel__bar');
    bars.forEach(bar => bar.classList.add('animating'));
    // Simulate listening for 3 seconds
    setTimeout(() => {
        if (voiceState === 'listening') {
            processVoice();
        }
    }, 3000);
}

function processVoice() {
    voiceState = 'processing';
    updateVoiceUI();
    const bars = document.querySelectorAll('.voice-panel__bar');
    bars.forEach(bar => bar.classList.remove('animating'));
    // Simulate processing
    setTimeout(() => {
        showVoiceResult();
    }, 1500);
}

function showVoiceResult() {
    voiceState = 'idle';
    const result = document.getElementById('voice-result');
    const results = {
        en: '🎯 Found 6 schemes matching your profile. Showing results on dashboard…',
        ta: '🎯 உங்கள் சுயவிவரத்திற்கு பொருத்தமான 6 திட்டங்கள் கண்டறியப்பட்டன…',
        hi: '🎯 आपकी प्रोफ़ाइल से मेल खाती 6 योजनाएं मिलीं…'
    };
    result.textContent = results[currentLang] || results.en;
    result.classList.add('show');
    updateVoiceUI();
    setTimeout(() => {
        result.classList.remove('show');
    }, 4000);
}

function stopListening() {
    voiceState = 'idle';
    const bars = document.querySelectorAll('.voice-panel__bar');
    bars.forEach(bar => bar.classList.remove('animating'));
    updateVoiceUI();
}

function updateVoiceUI() {
    const status = document.getElementById('voice-status');
    if (voiceState === 'listening') {
        status.textContent = t('voiceListening');
    } else if (voiceState === 'processing') {
        status.textContent = t('voiceProcessing');
    } else {
        status.textContent = t('voiceIdle');
    }
}

// Spacebar shortcut
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        e.preventDefault();
        if (!voicePanelOpen) {
            toggleVoice();
        } else if (voiceState === 'idle') {
            startListening();
        }
    }
});
