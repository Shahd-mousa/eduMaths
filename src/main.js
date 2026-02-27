import './style.css'
import { setLanguage, getLanguage } from './i18n.js';

const lang = getLanguage();
document.documentElement.lang = lang;
document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

document.querySelector('#app').innerHTML = `
  <div class="fade-in">
    <header style="margin-bottom: 4rem; display: flex; justify-content: space-between; align-items: center;">
      <h1 class="logo" data-i18n="app.title">EduMatch</h1>
      <div style="display: flex; gap: 1rem;">
        <button id="lang-toggle" class="btn" style="padding: 0.5rem 1rem; font-size: 0.9rem;">
          ${lang === 'en' ? 'العربية' : 'English'}
        </button>
        <a href="/dashboard.html" class="btn" style="padding: 0.5rem 1rem; font-size: 0.9rem; background: transparent; border: 1px solid var(--glass-border); text-decoration: none; display: inline-flex; align-items: center;" data-i18n="dashboard.nav.dashboard">
          Dashboard
        </a>
      </div>
    </header>
    
    <main>
      <h1 data-i18n="landing.title">Unlock Your Potential with <br/> Personalized Learning</h1>
      <p data-i18n="landing.subtitle" style="max-width: 600px; margin: 0 auto 3rem auto; font-size: 1.25rem;">
        Discover your unique learning style and get tailored resources to help you master any subject faster and more effectively.
      </p>
      
      <div style="display: flex; gap: 1rem; justify-content: center;">
        <a href="/assessment.html" class="btn" data-i18n="landing.cta">Start Assessment</a>
      </div>

      <div style="margin-top: 5rem; display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem; text-align: left;">
        <div class="card">
          <h3 data-i18n="feature.adaptive.title">🧠 Adaptive</h3>
          <p data-i18n="feature.adaptive.desc">Our algorithm adapts to your responses to find the perfect match for your cognitive style.</p>
        </div>
        <div class="card">
          <h3 data-i18n="feature.targeted.title">🎯 Targeted</h3>
          <p data-i18n="feature.targeted.desc">Get resources that specifically target your strengths, whether you're a visual, auditory, or kinesthetic learner.</p>
        </div>
        <div class="card">
          <h3 data-i18n="feature.efficient.title">🚀 Efficient</h3>
          <p data-i18n="feature.efficient.desc">Stop wasting time on methods that don't work. Learn smarter, not harder.</p>
        </div>
      </div>

      <!-- Benefits Section -->
      <section style="margin-top: 6rem; text-align: center;">
        <h2 data-i18n="benefits.title" style="margin-bottom: 3rem; font-size: 2.5rem;">Why Individual Learning?</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem;">
          <div style="padding: 1rem;">
            <div style="font-size: 3rem; margin-bottom: 1rem;">📈</div>
            <h3 data-i18n="benefits.retention.title">Higher Retention</h3>
            <p data-i18n="benefits.retention.desc">Learning in your preferred style helps you retain information up to 50% longer.</p>
          </div>
          <div style="padding: 1rem;">
            <div style="font-size: 3rem; margin-bottom: 1rem;">🔥</div>
            <h3 data-i18n="benefits.engagement.title">Increased Engagement</h3>
            <p data-i18n="benefits.engagement.desc">When content resonates with how you think, learning becomes enjoyable, not a chore.</p>
          </div>
          <div style="padding: 1rem;">
            <div style="font-size: 3rem; margin-bottom: 1rem;">💪</div>
            <h3 data-i18n="benefits.confidence.title">Boosted Confidence</h3>
            <p data-i18n="benefits.confidence.desc">Mastering difficult concepts quickly builds academic self-esteem and motivation.</p>
          </div>
        </div>
      </section>

      <!-- Guestbook Section -->
      <section style="margin-top: 6rem; text-align: center; margin-bottom: 4rem;">
        <h2 data-i18n="guestbook.title" style="margin-bottom: 1rem; font-size: 2.5rem;">Student Voices</h2>
        <p data-i18n="guestbook.subtitle" style="margin-bottom: 3rem; color: var(--text-secondary);">Hear what others are saying about their personalized learning journey.</p>
        
        <div class="card" style="max-width: 500px; margin: 0 auto; text-align: left; margin-bottom: 3rem;">
          <h3 data-i18n="guestbook.form.title" style="margin-bottom: 1.5rem;">Leave a Comment</h3>
          <form id="guestbook-form" style="display: flex; flex-direction: column; gap: 1rem;">
            <input type="text" name="name" placeholder="Your Name" required style="padding: 0.8rem; border-radius: 8px; border: 1px solid var(--glass-border); background: rgba(255, 255, 255, 0.05); color: white;">
            <textarea name="message" placeholder="Your Message" required rows="3" style="padding: 0.8rem; border-radius: 8px; border: 1px solid var(--glass-border); background: rgba(255, 255, 255, 0.05); color: white;"></textarea>
            <button type="submit" class="btn" data-i18n="guestbook.form.submit">Submit Comment</button>
          </form>
        </div>

        <div id="comments-list" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; margin-bottom: 3rem;">
          <!-- Comments injected here -->
        </div>
      </section>
    </main>
  </div>
`;

// Guestbook Logic
const defaultComments = [
  { name: "Sarah M.", message: "EduMatch helped me realize I'm a visual learner. My grades have improved so much!" },
  { name: "Ahmed K.", message: "The auditory resources are fantastic. I listen to them on my commute." }
];

function loadComments() {
  const stored = localStorage.getItem('guestbook_comments');
  return stored ? JSON.parse(stored) : defaultComments;
}

function saveComments(comments) {
  localStorage.setItem('guestbook_comments', JSON.stringify(comments));
  renderComments();
}

let editingIndex = -1;

function renderComments() {
  const comments = loadComments();
  const list = document.getElementById('comments-list');
  if (!list) return;

  list.innerHTML = comments.map((c, index) => {
    if (index === editingIndex) {
      return `
        <div class="card" style="text-align: left;">
          <textarea id="edit-message-${index}" rows="3" style="width: 100%; padding: 0.5rem; margin-bottom: 0.5rem; background: rgba(255, 255, 255, 0.05); color: white; border: 1px solid var(--glass-border); border-radius: 4px;">${c.message}</textarea>
          <div style="display: flex; gap: 0.5rem;">
            <button class="btn save-btn" data-index="${index}" style="padding: 0.3rem 0.8rem; font-size: 0.8rem;">Save</button>
            <button class="btn cancel-btn" style="padding: 0.3rem 0.8rem; font-size: 0.8rem; background: transparent; border: 1px solid var(--glass-border);">Cancel</button>
          </div>
        </div>
      `;
    } else {
      return `
        <div class="card" style="text-align: left;">
          <p style="font-size: 1.1rem; margin-bottom: 0.5rem;">"${c.message}"</p>
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <p style="color: var(--accent-secondary); font-weight: bold; margin: 0;">- ${c.name}</p>
            <div style="display: flex; gap: 0.5rem;">
              <button class="btn edit-btn" data-index="${index}" style="padding: 0.3rem 0.6rem; font-size: 0.8rem; background: transparent; border: 1px solid var(--glass-border);">Edit</button>
              <button class="btn delete-btn" data-index="${index}" style="padding: 0.3rem 0.6rem; font-size: 0.8rem; background: rgba(255, 0, 0, 0.2); border: 1px solid rgba(255, 0, 0, 0.3);">Delete</button>
            </div>
          </div>
        </div>
      `;
    }
  }).join('');
}

// Handle Form Submit
document.addEventListener('submit', (e) => {
  if (e.target.id === 'guestbook-form') {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newComment = {
      name: formData.get('name'),
      message: formData.get('message')
    };

    const comments = loadComments();
    comments.unshift(newComment); // Add to top
    saveComments(comments);
    e.target.reset();
  }
});

// Handle Actions (Edit, Delete, Save, Cancel)
document.getElementById('comments-list').addEventListener('click', (e) => {
  const target = e.target;

  if (target.classList.contains('delete-btn')) {
    const index = parseInt(target.dataset.index);
    const comments = loadComments();
    comments.splice(index, 1);
    saveComments(comments);
  }

  if (target.classList.contains('edit-btn')) {
    editingIndex = parseInt(target.dataset.index);
    renderComments();
  }

  if (target.classList.contains('cancel-btn')) {
    editingIndex = -1;
    renderComments();
  }

  if (target.classList.contains('save-btn')) {
    const index = parseInt(target.dataset.index);
    const newMessage = document.getElementById(`edit-message-${index}`).value;
    const comments = loadComments();
    comments[index].message = newMessage;
    saveComments(comments);
    editingIndex = -1;
    renderComments();
  }
});

// Initial render
renderComments();


// Initialize translations
import { t } from './i18n.js';
// We need to manually trigger updatePageContent-like behavior or just reload for simplicity on toggle
// But i18n.js runs on DOMContentLoaded to set initial text. 
// However, since we are injecting HTML via JS here, the DOMContentLoaded event might have already fired or we need to call it manually.
// Actually, i18n.js listens to DOMContentLoaded. 
// But since main.js runs, we are building the DOM.
// We should call the update function.

// Better approach: The HTML is injected, so we can just call a function to update it.
// Or, since we are generating the HTML here, we could just use `t()` directly in the template string?
// That would be cleaner for the initial render. 
// But for the toggle to work without reload, we need dynamic updates.
// For simplicity, I'll reload the page on language toggle.

document.getElementById('lang-toggle').addEventListener('click', () => {
  const currentLang = getLanguage();
  const newLang = currentLang === 'en' ? 'ar' : 'en';
  setLanguage(newLang);
  window.location.reload();
});
