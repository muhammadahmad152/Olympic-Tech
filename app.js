/* ── Smart Urban Mobility AI — app.js ── */

/* ─── Navbar scroll effect ───────────────────────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

/* ─── Hamburger menu ─────────────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('active');
});
document.addEventListener('click', e => {
  if (!navbar.contains(e.target)) navLinks.classList.remove('open');
});

/* ─── Transport pills ────────────────────────────────────────── */
document.querySelectorAll('.pill').forEach(pill => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
  });
});

/* ─── Swap From / To ─────────────────────────────────────────── */
document.getElementById('swapBtn').addEventListener('click', () => {
  const from = document.getElementById('fromInput');
  const to   = document.getElementById('toInput');
  [from.value, to.value] = [to.value, from.value];
  from.classList.add('swap-flash');
  to.classList.add('swap-flash');
  setTimeout(() => { from.classList.remove('swap-flash'); to.classList.remove('swap-flash'); }, 400);
});

/* ─── Search button animation ────────────────────────────────── */
document.getElementById('searchBtn').addEventListener('click', () => {
  const btn = document.getElementById('searchBtn');
  const from = document.getElementById('fromInput').value.trim();
  const to   = document.getElementById('toInput').value.trim();

  if (!from || !to) {
    if (!from) document.getElementById('fromInput').closest('.field-wrap').style.borderColor = '#ef4444';
    if (!to)   document.getElementById('toInput').closest('.field-wrap').style.borderColor   = '#ef4444';
    setTimeout(() => {
      document.querySelectorAll('.field-wrap').forEach(w => w.style.borderColor = '');
    }, 1500);
    return;
  }

  btn.textContent = '⏳ Optimizing routes…';
  btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg> Find Optimal Routes`;
    btn.disabled = false;
    document.getElementById('routes').scrollIntoView({ behavior: 'smooth' });
    animateCards();
  }, 1800);
});

/* ─── Animate route cards on search ─────────────────────────── */
function animateCards() {
  const cards = document.querySelectorAll('.route-card');
  cards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    setTimeout(() => {
      card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, i * 150);
  });
}

/* ─── Intersection Observer for fade-in sections ─────────────── */
const observerOpts = { threshold: 0.12 };
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
      observer.unobserve(entry.target);
    }
  });
}, observerOpts);

document.querySelectorAll('.route-card, .feature-card, .section-header, .advisor-left, .chatbot-window, .city-text')
  .forEach(el => { el.style.opacity = '0'; observer.observe(el); });

/* ─── AI Chatbot ─────────────────────────────────────────────── */
const chatMessages = document.getElementById('chatMessages');
const chatInput    = document.getElementById('chatInput');
const chatSend     = document.getElementById('chatSend');
const typing       = document.getElementById('typingIndicator');

const botReplies = [
  "🚦 Based on current traffic data, I recommend taking the <strong>Bus Route 42C</strong> → then an <strong>Auto</strong> for the last mile. Total: ₹95, ~38 min.",
  "⚡ Peak congestion detected on your route! The <strong>Fastest option is Ride (Ola/Uber)</strong> at ₹180, arriving in ~28 min.",
  "💰 For budget travel, <strong>Bus + Walking</strong> costs only ₹38. Best for off-peak hours (before 8 AM or after 7 PM).",
  "📊 I've analyzed 1,240 route combinations. Your <strong>optimal balanced route</strong> is Bus + Auto — ₹95, 38 min, 13.5 km.",
  "🌧️ Rain detected in your area — I'd recommend avoiding walking segments. Ride or Auto suggested.",
  "🕐 Your usual departure time is 8:30 AM. I suggest leaving <strong>15 minutes earlier</strong> to avoid peak hour delays.",
];
let replyIdx = 0;

function addMessage(text, type) {
  const now = new Date();
  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const msg = document.createElement('div');
  msg.className = `msg msg-${type}`;
  msg.innerHTML = `<div class="msg-bubble">${text}</div><div class="msg-time">${time}</div>`;
  chatMessages.insertBefore(msg, typing.closest('.msg'));
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function sendMessage() {
  const text = chatInput.value.trim();
  if (!text) return;
  addMessage(text, 'user');
  chatInput.value = '';
  typing.closest('.msg').style.display = 'flex';
  chatMessages.scrollTop = chatMessages.scrollHeight;
  setTimeout(() => {
    typing.closest('.msg').style.display = 'none';
    const reply = botReplies[replyIdx % botReplies.length];
    replyIdx++;
    addMessage(reply, 'bot');
  }, 1400 + Math.random() * 600);
}

chatSend.addEventListener('click', sendMessage);
chatInput.addEventListener('keydown', e => { if (e.key === 'Enter') sendMessage(); });

/* ─── Card "View Details" micro-interaction ───────────────────── */
document.querySelectorAll('.card-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    const original = this.textContent;
    this.textContent = '✓ Details Loaded';
    setTimeout(() => { this.textContent = original; }, 2000);
  });
});

/* ─── Scroll-reveal counter for hero stats ───────────────────── */
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const duration = 1800;
  const step = timestamp => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const val = Math.floor(eased * parseFloat(target));
    el.textContent = val + suffix;
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target + suffix;
  };
  requestAnimationFrame(step);
}

const heroObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    animateCounter(document.querySelectorAll('.stat-num')[0], '2.4', 'M+');
    animateCounter(document.querySelectorAll('.stat-num')[1], '98.7', '%');
    animateCounter(document.querySelectorAll('.stat-num')[2], '150', '+');
    heroObserver.disconnect();
  }
}, { threshold: 0.5 });

const statsEl = document.querySelector('.hero-stats');
if (statsEl) heroObserver.observe(statsEl);

/* ─── Smooth active nav highlighting on scroll ────────────────── */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navAnchors.forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href') === '#' + current) a.classList.add('active');
  });
}, { passive: true });

/* ─── Hide typing indicator initially ────────────────────────── */
if (typing) typing.closest('.msg').style.display = 'none';

console.log('%c🚀 SUMAI — Smart Urban Mobility AI loaded', 'color:#6c63ff;font-weight:700;font-size:14px;');
