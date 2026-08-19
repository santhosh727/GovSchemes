/* GovSchemes AI — App Router & Logic */

window.appState = {
    loggedIn: false,
    role: null,
    currentPage: 'home',
    previousPage: 'home'
};

/* ── Navigation / Router ── */
function navigateTo(page) {
    appState.previousPage = appState.currentPage;
    appState.currentPage = page;
    document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
    const target = document.getElementById('page-' + page);
    if (target) {
        target.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    window.location.hash = page;
    updateNavAuth();
}

function goBack() {
    if (appState.previousPage === 'dashboard' || appState.loggedIn) {
        navigateTo('dashboard');
    } else {
        navigateTo('home');
    }
}

function handleFindSchemes() {
    if (appState.loggedIn) {
        navigateTo('dashboard');
    } else {
        navigateTo('login');
    }
}

function handleSearch() {
    const q = document.getElementById('hero-search')?.value;
    if (appState.loggedIn) {
        navigateTo('dashboard');
        setTimeout(() => {
            const searchInput = document.getElementById('dashboard-search');
            if (searchInput && q) { searchInput.value = q; filterDashboardSchemes(); }
        }, 100);
    } else {
        showToast(currentLang === 'ta' ? 'பரிந்துரைகளுக்கு உள்நுழையவும்' : currentLang === 'hi' ? 'अनुशंसाओं के लिए लॉगिन करें' : 'Login for personalized recommendations');
        navigateTo('login');
    }
}

function showSchemeDetails(id) {
    renderSchemeDetails(id);
    navigateTo('scheme-details');
}

/* ── Auth ── */
function handleSendOtp() {
    const mobile = document.getElementById('mobile-input')?.value;
    if (!mobile || mobile.length < 10) {
        showToast('Please enter a valid mobile number');
        return;
    }
    document.getElementById('otp-group').classList.remove('hidden');
    document.getElementById('verify-otp-btn').classList.remove('hidden');
    document.getElementById('send-otp-btn').textContent = t('otpSent').replace('!', '');
    document.getElementById('send-otp-btn').disabled = true;
    showToast(t('otpSent'));
    // Auto-focus first OTP input
    document.getElementById('otp-1')?.focus();
}

function handleVerifyOtp() {
    completeLogin();
}

function handleEmailLogin() {
    completeLogin();
}

function handleAadhaarLogin() {
    completeLogin();
}

function completeLogin() {
    appState.loggedIn = true;
    showToast(t('loginSuccess'));
    updateNavAuth();
    navigateTo('role');
}

function handleLogout() {
    appState.loggedIn = false;
    appState.role = null;
    updateNavAuth();
    showToast(t('logoutSuccess'));
    navigateTo('home');
}

function updateNavAuth() {
    const loginArea = document.getElementById('nav-auth');
    const userArea = document.getElementById('nav-user');
    if (appState.loggedIn) {
        loginArea.classList.add('hidden');
        userArea.classList.remove('hidden');
        const roleLabel = appState.role === 'farmer' ? t('roleFarmerLabel') : appState.role === 'student' ? t('roleStudentLabel') : '';
        document.getElementById('user-role-label').textContent = roleLabel;
        document.getElementById('user-name').textContent = currentLang === 'ta' ? 'பயனர்' : currentLang === 'hi' ? 'उपयोगकर्ता' : 'User';
        document.getElementById('user-avatar').textContent = appState.role === 'farmer' ? '🌾' : appState.role === 'student' ? '🎓' : 'U';
    } else {
        loginArea.classList.remove('hidden');
        userArea.classList.add('hidden');
    }
}

/* ── Role Selection ── */
function selectRole(role) {
    appState.role = role;
    document.querySelectorAll('.role-card').forEach(c => c.classList.remove('selected'));
    document.querySelector(`.role-card[data-role="${role}"]`)?.classList.add('selected');
    document.getElementById('role-continue-btn').disabled = false;
}

function handleRoleContinue() {
    if (!appState.role) return;
    // Update dashboard
    const emoji = appState.role === 'farmer' ? '🌾' : '🎓';
    const roleText = appState.role === 'farmer' ? t('roleFarmerLabel') : t('roleStudentLabel');
    document.getElementById('dashboard-role-emoji').textContent = emoji;
    document.getElementById('dashboard-role-text').textContent = roleText;
    updateNavAuth();
    renderDashboardSchemes();
    navigateTo('dashboard');
}

/* ── Tabs ── */
function initTabs() {
    // Category tabs
    document.querySelectorAll('#category-tabs .tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('#category-tabs .tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderCategoryGrid(tab.dataset.tab);
        });
    });

    // Login tabs
    document.querySelectorAll('#login-tabs .tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('#login-tabs .tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById('login-mobile').classList.add('hidden');
            document.getElementById('login-email').classList.add('hidden');
            document.getElementById('login-aadhaar').classList.add('hidden');
            document.getElementById('login-' + tab.dataset.tab).classList.remove('hidden');
        });
    });

    // OTP auto-advance
    document.querySelectorAll('.otp-row input').forEach((input, i, arr) => {
        input.addEventListener('input', () => {
            if (input.value.length === 1 && i < arr.length - 1) arr[i + 1].focus();
        });
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && !input.value && i > 0) arr[i - 1].focus();
        });
    });
}

/* ── Toast ── */
function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

/* ── Hash Router ── */
function handleHashChange() {
    const hash = window.location.hash.replace('#', '') || 'home';
    if (hash.startsWith('scheme/')) {
        const id = hash.split('/')[1];
        if (id) { renderSchemeDetails(id); navigateTo('scheme-details'); return; }
    }
    const validPages = ['home', 'login', 'role', 'dashboard', 'scheme-details'];
    if (validPages.includes(hash)) {
        navigateTo(hash);
    }
}

/* ── Init ── */
function initApp() {
    initLanguageSwitcher();
    initTabs();
    renderCategoryGrid();
    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
}

document.addEventListener('DOMContentLoaded', initApp);
