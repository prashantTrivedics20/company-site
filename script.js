'use strict';

/* ===== LOADER ===== */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 1900);
});

/* ===== CANVAS PARTICLE BG ===== */
(function () {
  const canvas = document.getElementById('heroCanvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.r = Math.random() * 1.5 + 0.3;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = (Math.random() - 0.5) * 0.3;
      this.alpha = Math.random() * 0.4 + 0.1;
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(59,130,246,${this.alpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < 80; i++) particles.push(new Particle());

  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(59,130,246,${0.06 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawLines();
    requestAnimationFrame(animate);
  }
  animate();
})();

/* ===== TYPED EFFECT ===== */
(function () {
  const words = ['AI Chatbots', 'Custom Software', 'Stunning Websites', 'Mobile Apps', 'AI Automation'];
  let wi = 0, ci = 0, deleting = false;
  const el = document.getElementById('typed');
  if (!el) return;

  function type() {
    const word = words[wi];
    if (!deleting) {
      el.textContent = word.slice(0, ++ci);
      if (ci === word.length) { deleting = true; setTimeout(type, 1800); return; }
    } else {
      el.textContent = word.slice(0, --ci);
      if (ci === 0) { deleting = false; wi = (wi + 1) % words.length; }
    }
    setTimeout(type, deleting ? 60 : 90);
  }
  setTimeout(type, 800);
})();

/* ===== NAVBAR SCROLL ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  document.getElementById('scrollTop').classList.toggle('visible', window.scrollY > 400);
});

/* ===== MOBILE MENU ===== */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ===== SCROLL TOP ===== */
document.getElementById('scrollTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ===== ANIMATED COUNTERS ===== */
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current);
    if (current >= target) clearInterval(timer);
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCounter(e.target);
      counterObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-n').forEach(el => counterObserver.observe(el));

/* ===== VIDEO TABS ===== */
document.querySelectorAll('.vtab').forEach(tab => {
  tab.addEventListener('click', () => {
    const idx = tab.dataset.tab;
    document.querySelectorAll('.vtab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.vpanel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.querySelector(`.vpanel[data-panel="${idx}"]`).classList.add('active');
  });
});

/* ===== PRICING TOGGLE ===== */
document.querySelectorAll('.ptog').forEach(tog => {
  tog.addEventListener('click', () => {
    const cat = tog.dataset.cat;
    document.querySelectorAll('.ptog').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.ppanel').forEach(p => p.classList.remove('active'));
    tog.classList.add('active');
    document.querySelector(`.ppanel[data-pcat="${cat}"]`).classList.add('active');
  });
});

/* ===== TESTIMONIAL SLIDER ===== */
(function () {
  const track = document.getElementById('testiTrack');
  const dotsContainer = document.getElementById('testiDots');
  if (!track) return;

  const cards = track.querySelectorAll('.t-card');
  let current = 0;
  const perView = () => window.innerWidth <= 768 ? 1 : window.innerWidth <= 1024 ? 2 : 3;

  // Build dots
  const totalSlides = () => Math.ceil(cards.length / perView());
  function buildDots() {
    dotsContainer.innerHTML = '';
    for (let i = 0; i < totalSlides(); i++) {
      const dot = document.createElement('span');
      if (i === current) dot.classList.add('active');
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    }
  }

  function goTo(idx) {
    current = Math.max(0, Math.min(idx, totalSlides() - 1));
    const cardW = cards[0].offsetWidth + 24;
    track.style.transform = `translateX(-${current * perView() * cardW}px)`;
    dotsContainer.querySelectorAll('span').forEach((d, i) => d.classList.toggle('active', i === current));
  }

  document.getElementById('tPrev').addEventListener('click', () => goTo(current - 1));
  document.getElementById('tNext').addEventListener('click', () => goTo(current + 1));

  buildDots();
  window.addEventListener('resize', () => { current = 0; buildDots(); goTo(0); });

  // Auto-play
  setInterval(() => goTo((current + 1) % totalSlides()), 5000);
})();

/* ===== FAQ ACCORDION ===== */
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

/* ===== CONTACT FORM → WHATSAPP ===== */
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const name    = document.getElementById('name').value.trim();
  const phone   = document.getElementById('phone').value.trim();
  const email   = document.getElementById('email').value.trim();
  const service = document.getElementById('service').value;
  const budget  = document.getElementById('budget').value;
  const message = document.getElementById('message').value.trim();

  const text = [
    `Hi Prashant! I found you on Nexaura Tech website.`,
    ``,
    `*Name:* ${name}`,
    `*Phone:* ${phone}`,
    `*Email:* ${email}`,
    `*Service:* ${service}`,
    `*Budget:* ${budget || 'Not specified'}`,
    `*Details:* ${message || 'N/A'}`,
  ].join('\n');

  window.open(`https://wa.me/917991666248?text=${encodeURIComponent(text)}`, '_blank');
});

/* ===== SCROLL REVEAL ===== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('revealed');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll(
  '.svc-card, .tech-category, .p-card, .t-card, .proc-card, .faq-item, .c-item, .vpanel-info, .video-frame'
).forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = `opacity 0.55s ease ${(i % 4) * 0.08}s, transform 0.55s ease ${(i % 4) * 0.08}s`;
  revealObserver.observe(el);
});

document.addEventListener('animationend', () => {}, { once: true });

// Add revealed class styles via JS
const style = document.createElement('style');
style.textContent = '.revealed { opacity: 1 !important; transform: translateY(0) !important; }';
document.head.appendChild(style);

/* ===== CHATBOT DEMO ===== */
(function () {
  const responses = {
    'book an appointment': ['Sure! What date works best for you? 📅', 'Got it! I\'ve scheduled your appointment for tomorrow at 3 PM. ✅ You\'ll receive a confirmation shortly.'],
    'what services do you offer?': ['We offer: 🤖 AI Chatbots, 💻 Custom Software, 🌐 Web Development, 📱 Mobile Apps, and 🎨 UI/UX Design. Which interests you?'],
    'what is the pricing?': ['Our pricing starts at ₹10,000 for a basic chatbot and ₹12,000 for a starter website. Want a custom quote? 💰'],
    'default': ['Thanks for reaching out! Let me connect you with Prashant. 🚀', 'I\'ve captured your query. Prashant will respond within 24 hours. ✅']
  };

  const body = document.getElementById('chatBody');
  const input = document.getElementById('chatInput');
  const sendBtn = document.getElementById('chatSend');

  function addMsg(text, type) {
    const div = document.createElement('div');
    div.className = `af-msg ${type}`;
    if (type === 'bot') div.innerHTML = `<i class="fa-solid fa-robot"></i><span>${text}</span>`;
    else div.innerHTML = `<span>${text}</span>`;
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
  }

  function showTyping() {
    const div = document.createElement('div');
    div.className = 'af-msg bot typing-indicator';
    div.innerHTML = `<i class="fa-solid fa-robot"></i><span><span class="dot-pulse"></span><span class="dot-pulse"></span><span class="dot-pulse"></span></span>`;
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
    return div;
  }

  function sendMessage(text) {
    if (!text.trim()) return;
    addMsg(text, 'user');
    input.value = '';
    const typing = showTyping();
    const key = text.toLowerCase();
    const reply = responses[key] || responses['default'];
    let i = 0;
    function nextReply() {
      if (i === 0) typing.remove();
      if (i < reply.length) {
        addMsg(reply[i], 'bot');
        i++;
        if (i < reply.length) setTimeout(nextReply, 900);
      }
    }
    setTimeout(nextReply, 1000);
  }

  sendBtn && sendBtn.addEventListener('click', () => sendMessage(input.value));
  input && input.addEventListener('keydown', e => { if (e.key === 'Enter') sendMessage(input.value); });
  document.querySelectorAll('.chip').forEach(c => {
    c.addEventListener('click', () => sendMessage(c.dataset.msg));
  });

  // Auto-demo sequence
  const demoMsgs = ['What services do you offer?', 'What is the pricing?'];
  let di = 0;
  function autoDemo() {
    if (di < demoMsgs.length && body.querySelectorAll('.af-msg').length < 3) {
      setTimeout(() => { sendMessage(demoMsgs[di++]); autoDemo(); }, 2500 + di * 1000);
    }
  }
  setTimeout(autoDemo, 2000);
})();

/* ===== API DEMO ===== */
(function () {
  const codeEl = document.getElementById('apiCode');
  if (!codeEl) return;

  const lines = [
    '<span style="color:#10b981">// Response: 200 OK</span>',
    '<span style="color:#6366f1">{</span>',
    '  <span style="color:#06b6d4">"status"</span>: <span style="color:#10b981">"success"</span>,',
    '  <span style="color:#06b6d4">"data"</span>: [',
    '    <span style="color:#6366f1">{</span> <span style="color:#06b6d4">"id"</span>: <span style="color:#f59e0b">1</span>, <span style="color:#06b6d4">"name"</span>: <span style="color:#10b981">"Alex"</span> <span style="color:#6366f1">}</span>,',
    '    <span style="color:#6366f1">{</span> <span style="color:#06b6d4">"id"</span>: <span style="color:#f59e0b">2</span>, <span style="color:#06b6d4">"name"</span>: <span style="color:#10b981">"Sarah"</span> <span style="color:#6366f1">}</span>',
    '  ],',
    '  <span style="color:#06b6d4">"total"</span>: <span style="color:#f59e0b">1284</span>',
    '<span style="color:#6366f1">}</span>',
  ];

  let li = 0;
  function typeLine() {
    if (li < lines.length) {
      codeEl.innerHTML += lines[li] + '<br/>';
      li++;
      setTimeout(typeLine, 180);
    } else {
      setTimeout(() => { codeEl.innerHTML = ''; li = 0; typeLine(); }, 3500);
    }
  }
  setTimeout(typeLine, 800);

  // Animate ms counter
  const msEl = document.getElementById('apiMs');
  const reqEl = document.getElementById('apiReq');
  if (msEl) setInterval(() => { msEl.textContent = (Math.floor(Math.random() * 30) + 28) + 'ms'; }, 1800);
  if (reqEl) {
    let v = 1200;
    setInterval(() => { v += Math.floor(Math.random() * 40) - 15; reqEl.textContent = (v / 1000).toFixed(1) + 'k'; }, 2000);
  }

  // Sidebar route cycling
  const routes = document.querySelectorAll('.api-route');
  let ri = 0;
  setInterval(() => {
    routes.forEach(r => r.classList.remove('active'));
    ri = (ri + 1) % routes.length;
    routes[ri].classList.add('active');
  }, 2500);
})();

/* ===== MOBILE APP DEMO ===== */
(function () {
  const stat1 = document.getElementById('appStat1');
  const stat2 = document.getElementById('appStat2');
  if (!stat1) return;

  const revenues = ['$12,450', '$13,820', '$11,990', '$15,340', '$14,200'];
  const users = ['1,284', '1,391', '1,256', '1,502', '1,448'];
  let idx = 0;
  setInterval(() => {
    idx = (idx + 1) % revenues.length;
    stat1.style.opacity = '0';
    stat2.style.opacity = '0';
    setTimeout(() => {
      stat1.textContent = revenues[idx];
      stat2.textContent = users[idx];
      stat1.style.opacity = '1';
      stat2.style.opacity = '1';
    }, 300);
  }, 3000);

  // Animate bars
  const bars = document.querySelectorAll('.app-bar');
  setInterval(() => {
    bars.forEach(b => {
      const h = Math.floor(Math.random() * 60) + 30;
      b.style.setProperty('--h', h + '%');
    });
  }, 2500);
})();
