// assessment.js – processes the questionnaire and stores the detected learning style
import { setLanguage, getLanguage } from './i18n.js';

function calculateStyle(formData) {
  const scores = { visual: 0, auditory: 0, reading: 0, kinesthetic: 0 };
  for (const [key, value] of Object.entries(formData)) {
    if (scores[value] !== undefined) {
      scores[value]++;
    }
  }
  // Find the style with the highest score (simple tie‑break by order)
  const styleOrder = ["visual", "auditory", "reading", "kinesthetic"];
  let best = styleOrder[0];
  for (const s of styleOrder) {
    if (scores[s] > scores[best]) best = s;
  }
  return best;
}

function handleSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const data = new FormData(form);
  const formData = {};
  for (const [name, value] of data.entries()) {
    formData[name] = value;
  }
  const style = calculateStyle(formData);
  // Store in localStorage for later use
  localStorage.setItem("learningStyle", style);
  // Redirect to recommendation page
  window.location.href = "/recommendation.html";
}

document.getElementById("assessment-form").addEventListener("submit", handleSubmit);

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
  });
}
