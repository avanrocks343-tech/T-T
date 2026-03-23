const API = 'http://localhost:3000/api/feedback';

// Mobile nav toggle
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
  });
});

// Gallery tabs
function showTab(tab, btn) {
  document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));
  document.getElementById(tab).classList.add('active');
  btn.classList.add('active');
}

// Submit feedback to backend
async function submitFeedback(e) {
  e.preventDefault();
  const body = {
    name: document.getElementById('fb-name').value.trim(),
    email: document.getElementById('fb-email').value.trim(),
    subject: document.getElementById('fb-subject').value.trim(),
    message: document.getElementById('fb-message').value.trim()
  };
  try {
    const res = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    if (res.ok) {
      document.getElementById('feedbackForm').reset();
      const msg = document.getElementById('fb-success');
      msg.style.display = 'block';
      setTimeout(() => msg.style.display = 'none', 4000);
    } else {
      alert('Failed to send feedback. Please try again.');
    }
  } catch {
    alert('Cannot connect to server. Make sure server.js is running.');
  }
}

// Admin panel toggle
function toggleAdmin() {
  const panel = document.getElementById('adminPanel');
  panel.style.display = panel.style.display === 'none' ? 'flex' : 'none';
  document.getElementById('feedbackList').innerHTML = '';
}

// Admin login
async function checkAdmin() {
  const pass = document.getElementById('adminPass').value;
  try {
    const res = await fetch(`${API}?password=${encodeURIComponent(pass)}`);
    if (res.status === 401) { alert('Incorrect password!'); return; }
    const feedbacks = await res.json();
    const list = document.getElementById('feedbackList');
    if (feedbacks.length === 0) {
      list.innerHTML = '<p style="color:#555;margin-top:10px;">No feedback yet.</p>';
      return;
    }
    list.innerHTML = feedbacks.map(f => `
      <div class="fb-entry">
        <strong>${f.name}</strong> &mdash; ${f.subject}
        <p>${f.message}</p>
        <div class="fb-meta">${f.email} &bull; ${f.time}</div>
      </div>
    `).join('');
  } catch {
    alert('Cannot connect to server. Make sure server.js is running.');
  }
}

// Team batch tabs
function showTeamTab(tab, btn) {
  document.querySelectorAll('.team-tab-content').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.team-tab-btn').forEach(el => el.classList.remove('active'));
  document.getElementById(tab).classList.add('active');
  btn.classList.add('active');
}

// Toggle department members
function toggleDept(btn) {
  const members = btn.nextElementSibling;
  btn.classList.toggle('open');
  members.classList.toggle('open');
}

// Navbar active highlight on scroll
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 80) current = sec.getAttribute('id');
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? 'var(--red)' : '';
  });
});
