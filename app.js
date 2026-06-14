const screenHistory = [];

function showScreen(id) {
  const current = document.querySelector('.screen.active');
  if (current) {
    current.classList.remove('active');
    screenHistory.push(current.id);
  }
  const next = document.getElementById(id);
  if (next) {
    next.classList.add('active');
    window.scrollTo(0, 0);
  }
}

window.addEventListener('popstate', () => {
  if (screenHistory.length > 0) {
    const prev = screenHistory.pop();
    const current = document.querySelector('.screen.active');
    if (current) current.classList.remove('active');
    const prevScreen = document.getElementById(prev);
    if (prevScreen) prevScreen.classList.add('active');
  }
});

document.addEventListener('click', (e) => {
  if (e.target.classList.contains('toggle-btn')) {
    const group = e.target.closest('.toggle-group');
    if (group) {
      group.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
    }
  }

  if (e.target.classList.contains('chip')) {
    const group = e.target.closest('.filter-chips');
    if (group) {
      group.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      e.target.classList.add('active');
    }
  }

  if (e.target.closest('.radio-card')) {
    const group = e.target.closest('.radio-group');
    if (group) {
      group.querySelectorAll('.radio-card').forEach(r => {
        r.style.borderColor = '';
        r.style.background = '';
      });
      const card = e.target.closest('.radio-card');
      card.style.borderColor = 'var(--orange)';
      card.style.background = '#FFF8F0';
    }
  }
});

function addSkill(el) {
  el.classList.toggle('selected');
  const input = el.closest('.form-group').querySelector('.input-field');
  if (!input) return;
  const selected = el.closest('.skill-suggestions').querySelectorAll('.selected');
  const skills = Array.from(selected).map(s => s.textContent.trim());
  input.value = skills.join(', ');
}

function sendMessage() {
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!text) return;

  const chatBody = document.getElementById('chat-body');
  const bubble = document.createElement('div');
  bubble.className = 'chat-bubble sent';
  bubble.textContent = text;
  chatBody.appendChild(bubble);
  input.value = '';
  chatBody.scrollTop = chatBody.scrollHeight;

  setTimeout(() => {
    const replies = [
      "Thanks for your message! I'll get back to you shortly.",
      "Sounds great! Let's discuss the details.",
      "Sure, I'm available. When would you like to start?",
      "That works for me. I'll send over the requirements.",
    ];
    const reply = document.createElement('div');
    reply.className = 'chat-bubble received';
    reply.textContent = replies[Math.floor(Math.random() * replies.length)];
    chatBody.appendChild(reply);
    chatBody.scrollTop = chatBody.scrollHeight;
  }, 1200);
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && document.getElementById('chat-input') === document.activeElement) {
    sendMessage();
  }
});

document.addEventListener('click', (e) => {
  if (e.target.classList.contains('save-btn')) {
    const btn = e.target;
    if (btn.textContent === '🔖') {
      btn.textContent = '🔖';
      btn.style.color = 'var(--orange)';
      showToast('Job saved!');
    }
  }
});

function showToast(msg) {
  const t = document.createElement('div');
  t.style.cssText = `
    position:fixed;bottom:90px;left:50%;transform:translateX(-50%);
    background:var(--navy);color:#fff;padding:10px 20px;border-radius:50px;
    font-size:.85rem;font-weight:600;z-index:9999;
    animation:slideUp .3s ease;white-space:nowrap;
    box-shadow:0 4px 20px rgba(0,0,0,.2)
  `;
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2000);
}

let deferredPrompt = null;

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  const toast = document.getElementById('pwa-toast');
  if (toast) {
    setTimeout(() => toast.classList.remove('hidden'), 3000);
  }
});

function installPWA() {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  deferredPrompt.userChoice.then((choice) => {
    if (choice.outcome === 'accepted') showToast('LINKCAD installed!');
    deferredPrompt = null;
    dismissToast();
  });
}

function dismissToast() {
  const toast = document.getElementById('pwa-toast');
  if (toast) toast.classList.add('hidden');
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js')
      .then(reg => console.log('SW registered:', reg.scope))
      .catch(err => console.log('SW error:', err));
  });
}

document.addEventListener('DOMContentLoaded', () => {
  // Ensure landing screen is shown
  const active = document.querySelector('.screen.active');
  if (!active) showScreen('screen-landing');
});
