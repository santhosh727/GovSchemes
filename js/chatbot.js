/* GovSchemes AI — Chatbot */

const chatResponses = {
    'schemes for farmers': {
        en: "Here are top farmer schemes:\n\n🌾 **PM Kisan** — ₹6,000/year income support\n🛡️ **PM Fasal Bima** — Crop insurance\n💳 **Kisan Credit Card** — Affordable farm credit\n💧 **PM Sinchai Yojana** — Irrigation support\n\nWould you like details on any of these?",
        ta: "விவசாயிகளுக்கான முக்கிய திட்டங்கள்:\n\n🌾 **PM கிசான்** — ₹6,000/ஆண்டு\n🛡️ **PM பசல் பீமா** — பயிர் காப்பீடு\n💳 **KCC** — கடன்\n💧 **PM சிஞ்சாய்** — நீர்ப்பாசனம்",
        hi: "किसानों के लिए प्रमुख योजनाएं:\n\n🌾 **PM किसान** — ₹6,000/वर्ष\n🛡️ **PM फसल बीमा** — फसल बीमा\n💳 **KCC** — ऋण\n💧 **PM सिंचाई** — सिंचाई सहायता"
    },
    'scholarships for students': {
        en: "Top scholarships for students:\n\n🎓 **National Scholarship Portal** — Multiple central/state scholarships\n🏦 **PM Vidyalakshmi** — Education loans with subsidy\n🔬 **INSPIRE** — ₹80,000/year for science students\n🛠️ **Skill India** — Free training + certification\n\nShall I check your eligibility?",
        ta: "மாணவர்களுக்கான முக்கிய உதவித்தொகைகள்:\n\n🎓 **தேசிய உதவித்தொகை** — பல உதவித்தொகைகள்\n🏦 **வித்யாலக்ஷ்மி** — கல்விக் கடன்\n🔬 **INSPIRE** — ₹80,000/ஆண்டு",
        hi: "छात्रों के लिए प्रमुख छात्रवृत्तियां:\n\n🎓 **राष्ट्रीय छात्रवृत्ति** — कई छात्रवृत्तियां\n🏦 **विद्यालक्ष्मी** — शिक्षा ऋण\n🔬 **INSPIRE** — ₹80,000/वर्ष"
    },
    'am i eligible?': {
        en: "To check your eligibility, I need a few details:\n\n1️⃣ Are you a **Student** or **Farmer**?\n2️⃣ What is your **age**?\n3️⃣ What is your **annual family income**?\n\nYou can also login and select your profile for automatic recommendations!",
        ta: "தகுதியை சரிபார்க்க, சில விவரங்கள் தேவை:\n\n1️⃣ நீங்கள் **மாணவர்** அல்லது **விவசாயி**?\n2️⃣ உங்கள் **வயது**?\n\nதானியங்கு பரிந்துரைகளுக்கு உள்நுழையவும்!",
        hi: "पात्रता जांचने के लिए कुछ जानकारी चाहिए:\n\n1️⃣ आप **छात्र** हैं या **किसान**?\n2️⃣ आपकी **उम्र**?\n\nस्वचालित अनुशंसाओं के लिए लॉगिन करें!"
    }
};

const defaultResponse = {
    en: "I can help you with:\n\n• Finding government schemes\n• Checking eligibility\n• Understanding scheme benefits\n\nTry asking: \"Schemes for farmers\" or \"Scholarships for students\"",
    ta: "நான் உதவ முடியும்:\n\n• அரசு திட்டங்களைக் கண்டறிதல்\n• தகுதி சரிபார்ப்பு\n\n\"விவசாயிகளுக்கான திட்டங்கள்\" என்று கேளுங்கள்",
    hi: "मैं मदद कर सकता हूं:\n\n• सरकारी योजनाएं खोजना\n• पात्रता जांचना\n\n\"किसानों के लिए योजनाएं\" पूछें"
};

function toggleChat() {
    const panel = document.getElementById('chat-panel');
    panel.classList.toggle('open');
}

function sendChatSuggestion(text) {
    addChatMessage(text, 'user');
    const suggestions = document.getElementById('chat-suggestions');
    if (suggestions) suggestions.style.display = 'none';
    setTimeout(() => { showTyping(); }, 300);
    setTimeout(() => {
        removeTyping();
        const key = text.toLowerCase();
        const resp = chatResponses[key];
        const msg = resp ? (resp[currentLang] || resp.en) : (defaultResponse[currentLang] || defaultResponse.en);
        addChatMessage(msg, 'bot');
    }, 1500);
}

function sendChatMessage() {
    const input = document.getElementById('chat-input');
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    addChatMessage(text, 'user');
    setTimeout(() => { showTyping(); }, 300);
    setTimeout(() => {
        removeTyping();
        const key = text.toLowerCase();
        const resp = chatResponses[key];
        const msg = resp ? (resp[currentLang] || resp.en) : (defaultResponse[currentLang] || defaultResponse.en);
        addChatMessage(msg, 'bot');
    }, 1500);
}

function addChatMessage(text, type) {
    const container = document.getElementById('chat-messages');
    const div = document.createElement('div');
    div.className = `chat-msg chat-msg--${type}`;
    div.innerHTML = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
}

function showTyping() {
    const container = document.getElementById('chat-messages');
    const div = document.createElement('div');
    div.className = 'chat-msg chat-msg--typing';
    div.id = 'typing-indicator';
    div.innerHTML = '<span></span><span></span><span></span>';
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
}

function removeTyping() {
    const el = document.getElementById('typing-indicator');
    if (el) el.remove();
}
