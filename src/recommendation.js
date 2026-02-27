// recommendation.js – reads stored learning style and shows resources
import { setLanguage, getLanguage, t } from './i18n.js';

const resources = {
    en: {
        visual: [
            "Infographic on topic X",
            "Diagrammatic explanation of concept Y",
            "Video with visual animations"
        ],
        auditory: [
            "Podcast episode about Z",
            "Audio lecture on topic A",
            "Music‑based mnemonic"
        ],
        reading: [
            "Article on subject B",
            "E‑book chapter on topic C",
            "Detailed documentation"
        ],
        kinesthetic: [
            "Interactive simulation",
            "Hands‑on lab activity",
            "DIY project tutorial"
        ]
    },
    ar: {
        visual: [
            "إنفوجرافيك حول الموضوع س",
            "شرح تخطيطي للمفهوم ص",
            "فيديو مع رسوم متحركة مرئية"
        ],
        auditory: [
            "حلقة بودكاست حول ع",
            "محاضرة صوتية حول الموضوع أ",
            "فن الاستذكار القائم على الموسيقى"
        ],
        reading: [
            "مقال حول الموضوع ب",
            "فصل من كتاب إلكتروني حول الموضوع ج",
            "وثائق مفصلة"
        ],
        kinesthetic: [
            "محاكاة تفاعلية",
            "نشاط معملي عملي",
            "برنامج تعليمي لمشروع افعله بنفسك"
        ]
    }
};

function renderResources(style) {
    const lang = getLanguage();
    const list = document.createElement("ul");
    const currentResources = resources[lang][style] || resources['en'][style];

    currentResources.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
    });
    const container = document.getElementById("resources");
    container.innerHTML = ""; // clear any placeholder
    container.appendChild(list);
}

function init() {
    const style = localStorage.getItem("learningStyle") || "visual";
    // Translate the style name
    const styleName = t(`style.${style}`);
    document.getElementById("style-name").textContent = styleName;

    // Show Analysis
    const analysisText = t(`analysis.${style}`);
    // Use innerHTML to render bold tags
    document.querySelector("#style-analysis p").innerHTML = analysisText;

    renderResources(style);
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
        init(); // Re-render resources
    });
}

// Upload Logic
const transformBtn = document.getElementById('transform-btn');
if (transformBtn) {
    transformBtn.addEventListener('click', () => {
        const fileInput = document.getElementById('file-upload');
        const resultDiv = document.getElementById('upload-result');

        if (fileInput.files.length === 0) {
            alert("Please select a file first.");
            return;
        }

        resultDiv.textContent = t('upload.processing');
        resultDiv.style.color = "var(--text-secondary)";

        setTimeout(() => {
            resultDiv.textContent = t('upload.success');
            resultDiv.style.color = "var(--success)";
        }, 2000);
    });
}

init();
