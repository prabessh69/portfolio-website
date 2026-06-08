/* ================================================
   PRABESH BHANDARI — PORTFOLIO SCRIPT
   Features:
    - Matrix rain canvas
    - Custom cursor
    - Terminal typing effect
    - Role text typewriter
    - Scroll reveal
    - Skill bar animation
    - Stat counter
    - Contact form feedback
================================================ */

// ---- Matrix Rain ----
(function initMatrix() {
  const canvas  = document.getElementById('matrixCanvas');
  const ctx     = canvas.getContext('2d');
  const CHARS   = 'アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ABCDEF<>{}[]|/\\';
  let   cols, drops;

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    cols  = Math.floor(canvas.width / 18);
    drops = Array(cols).fill(1);
  }

  function draw() {
    ctx.fillStyle = 'rgba(5,10,14,0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#00ff88';
    ctx.font      = '14px Share Tech Mono, monospace';
    drops.forEach((y, i) => {
      const char = CHARS[Math.floor(Math.random() * CHARS.length)];
      ctx.fillText(char, i * 18, y * 18);
      if (y * 18 > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    });
  }

  resize();
  window.addEventListener('resize', resize);
  setInterval(draw, 55);
})();


// ---- Custom Cursor ----
(function initCursor() {
  const cursor = document.getElementById('cursor');
  let   mx = 0, my = 0, cx = 0, cy = 0;

  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  function animate() {
    cx += (mx - cx) * 0.18;
    cy += (my - cy) * 0.18;
    cursor.style.left = cx + 'px';
    cursor.style.top  = cy + 'px';
    requestAnimationFrame(animate);
  }
  animate();

  document.querySelectorAll('a, button, .skill-card, .project-card, input, textarea')
    .forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
    });
})();


// ---- Terminal Typing Sequence ----
(function initTerminal() {
  const body = document.getElementById('terminalBody');
  if (!body) return;

  const lines = [
    { prompt: 'root@prabesh:~$', cmd: ' whoami',             delay: 300  },
    { output: 'prabesh_bhandari',                             delay: 600  },
    { prompt: 'root@prabesh:~$', cmd: ' cat profile.txt',    delay: 1000 },
    { output: '> Ethical Hacker | Cybersecurity Student',     delay: 1400 },
    { output: '> Softwarica College of IT & E-Commerce',      delay: 1700 },
    { output: '> Kathmandu, Nepal',                           delay: 1900 },
    { prompt: 'root@prabesh:~$', cmd: ' nmap -sV localhost',  delay: 2300 },
    { warn:   'Starting Nmap scan...',                        delay: 2700 },
    { success:'PORT   STATE SERVICE   VERSION',               delay: 3000 },
    { success:'443/tcp open  https     passion-for-security', delay: 3200 },
    { success:'22/tcp open  ssh       ethical-hacking',       delay: 3400 },
    { success:'80/tcp open  http      portfolio-v1.0',        delay: 3600 },
    { prompt: 'root@prabesh:~$', cmd: '',                     delay: 4000 },
  ];

  lines.forEach(line => {
    setTimeout(() => {
      const div = document.createElement('div');
      div.className = 'terminal-line';

      if (line.prompt) {
        div.innerHTML =
          `<span class="prompt">${line.prompt}</span><span class="output">${line.cmd}</span>`;
      } else if (line.output) {
        div.innerHTML = `<span class="output">${line.output}</span>`;
      } else if (line.success) {
        div.innerHTML = `<span class="success">${line.success}</span>`;
      } else if (line.warn) {
        div.innerHTML = `<span class="warn">${line.warn}</span>`;
      }

      // blinking cursor on last line
      if (line.prompt && line.cmd === '') {
        div.innerHTML +=
          `<span class="blink" style="color:var(--green)">█</span>`;
      }

      body.appendChild(div);
      body.scrollTop = body.scrollHeight;
    }, line.delay);
  });
})();


// ---- Role Typewriter ----
(function initRoleTyper() {
  const el    = document.getElementById('roleTyped');
  if (!el) return;
  const roles = [
    'Ethical Hacker',
    'Cybersecurity Student',
    'Penetration Tester',
    'Bug Hunter',
    'CTF Player',
  ];
  let ri = 0, ci = 0, deleting = false;

  function tick() {
    const role = roles[ri];
    if (!deleting) {
      el.textContent = role.slice(0, ++ci);
      if (ci === role.length) { deleting = true; setTimeout(tick, 1800); return; }
    } else {
      el.textContent = role.slice(0, --ci);
      if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
    }
    setTimeout(tick, deleting ? 50 : 100);
  }
  tick();
})();


// ---- Navbar scroll shadow ----
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  nav.style.borderBottomColor =
    window.scrollY > 60 ? 'rgba(0,255,136,0.3)' : 'rgba(0,255,136,0.18)';
});


// ---- Scroll Reveal ----
(function initReveal() {
  const targets = document.querySelectorAll(
    '.skill-card, .project-card, .about-grid, .stat-box, .contact-item, .contact-form, .contact-info'
  );
  targets.forEach(el => el.classList.add('reveal'));

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach(el => obs.observe(el));
})();


// ---- Skill Bar Animation ----
(function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.width = e.target.dataset.width + '%';
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  fills.forEach(f => obs.observe(f));
})();


// ---- Stat Counter ----
(function initCounters() {
  const statEls = document.querySelectorAll('.stat-num');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const target = parseInt(e.target.dataset.target, 10);
        let current = 0;
        const step  = Math.max(1, Math.floor(target / 30));
        const timer = setInterval(() => {
          current = Math.min(current + step, target);
          e.target.textContent = current + (e.target.dataset.suffix || '+');
          if (current >= target) clearInterval(timer);
        }, 50);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  statEls.forEach(el => obs.observe(el));
})();


// ---- Contact Form ----
function handleSubmit(e) {
  e.preventDefault();
  const notice = document.getElementById('formNotice');
  notice.style.color = 'var(--yellow)';
  notice.textContent = '// Transmitting...';
  setTimeout(() => {
    notice.style.color = 'var(--green)';
    notice.textContent = '✔ Message transmitted successfully. I will respond soon!';
    e.target.reset();
  }, 1200);
}


// ---- Active nav link on scroll ----
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    links.forEach(l => {
      l.style.color = l.getAttribute('href') === '#' + current
        ? 'var(--green)'
        : '';
    });
  });
})();
