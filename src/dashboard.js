import { setLanguage, getLanguage, t } from './i18n.js';

function init() {
    const style = localStorage.getItem("learningStyle") || "visual";
    const styleName = t(`style.${style}`);
    const styleEl = document.getElementById("user-style");
    if (styleEl) {
        styleEl.textContent = styleName;
    }
}

// Language Toggle Logic
const toggleBtn = document.getElementById('lang-toggle');
if (toggleBtn) {
    const updateBtnText = () => {
        toggleBtn.textContent = getLanguage() === 'en' ? 'العربية' : 'English';
    };

    updateBtnText();

    toggleBtn.addEventListener('click', () => {
        const currentLang = getLanguage();
        const newLang = currentLang === 'en' ? 'ar' : 'en';
        setLanguage(newLang);
        updateBtnText();
        init(); // Re-render dynamic content
    });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    init();
});
