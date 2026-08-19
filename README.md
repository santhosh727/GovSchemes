# 🌾 🎓 GovSchemes AI — Smart Scheme Discovery Platform

An AI-powered web platform designed to help **students** and **farmers** easily discover government welfare schemes, verify their eligibility, and apply directly via official portals[cite: 1, 3, 4].

Built with a lightweight vanilla JavaScript architecture, multi-language internationalization (i18n), an interactive AI chatbot, voice assistant support, and simulated role-based workflows[cite: 1, 2, 3, 5].

---

## 🌟 Key Features

- **Role-Based Recommendations:** Tailored discovery journeys for **Students** (scholarships, education loans, fellowships) and **Farmers** (crop insurance, subsidies, income support)[cite: 1, 3, 4].
- **Dynamic Eligibility Assessment:** Instant breakdown of schemes categorized by eligibility status (`Eligible`, `Possibly Eligible`, `Not Eligible`) with detailed requirements and document checklists.
- **Multi-Language Support (i18n):** Real-time language switching between **English**, **Tamil (தமிழ்)**, and **Hindi (हिन्दी)**[cite: 3].
- **AI Chatbot Assistant:** Interactive assistant to handle common queries regarding farmer schemes, student scholarships, and criteria checks[cite: 2].
- **Voice Assistant Simulation:** Voice interaction support with keyboard trigger (`Space` bar) and audio waveform feedback[cite: 3, 5].
- **Direct Official Portal Integration:** 1-click access to verified central and state portals (e.g., National Scholarship Portal, PM-KISAN, PMFBY)[cite: 4].
- **Authentication Simulation:** Supports Mobile OTP, Email, and Identity card simulated login flows.

---

## 🛠️ Tech Stack & Architecture

- **Frontend:** Vanilla JavaScript (ES6+), Semantic HTML5, Modular CSS3 (Design Tokens & CSS Variables)[cite: 1, 6, 9]
- **State Management & Router:** Custom single-page hash router (`#home`, `#login`, `#role`, `#dashboard`, `#scheme-details`)[cite: 1]
- **Internationalization:** Key-based client-side localization engine[cite: 3]
- **Development Server:** Lightweight local HTTP listener script (`PowerShell`)[cite: 10]

---

## 📁 Project Structure

```text
├── css/
│   ├── tokens.css          # Design tokens (colors, typography, spacing, shadows)
│   ├── base.css            # CSS reset, responsive grids, and layout utilities
│   ├── components.css      # UI components (buttons, cards, search, modals, tabs)
│   └── pages.css           # Page-specific views, chatbot, and voice widgets
├── js/
│   ├── app.js              # State router, navigation, authentication, and event wiring
│   ├── schemes.js          # Schemes dataset and dynamic UI rendering logic
│   ├── i18n.js             # English, Tamil, and Hindi translations dictionary
│   ├── chatbot.js          # Chatbot logic, responses, and message handlers
│   └── voice.js            # Voice assistant simulation and UI listeners
├── index.html              # Core application entry point
├── server.ps1              # Local PowerShell HTTP web server
└── README.md               # Project documentation
