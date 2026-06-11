let mx = 0, my = 0, rx = 0, ry = 0;




// Scroll Reveal
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      // Animate skill bars
      const bars = e.target.querySelectorAll('.skill-bar-fill');
      bars.forEach(bar => {
        const w = bar.getAttribute('data-width');
        if (w) setTimeout(() => { bar.style.width = w + '%'; }, 200);
      });
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => observer.observe(el));

// Also animate skill bars when parent reveals
document.querySelectorAll('.skill-bar-fill').forEach(bar => {
  const parent = bar.closest('.reveal');
  if (!parent) return;
  const parentObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      const w = bar.getAttribute('data-width');
      if (w) setTimeout(() => { bar.style.width = w + '%'; }, 400);
    }
  }, { threshold: 0.1 });
  parentObserver.observe(parent);
});

// Subtle 3D tilt on project cards
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * 6}deg) rotateX(${-y * 4}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(800px) rotateY(0) rotateX(0)';
    card.style.transition = 'transform 0.5s ease';
  });
  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform 0.1s ease';
  });
});

// Nav shrink on scroll
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    nav.style.padding = '12px 60px';
  } else {
    nav.style.padding = '20px 60px';
  }
});

// Particle canvas background
(function() {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:0;opacity:0.4';
  document.body.prepend(canvas);
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < 60; i++) {
    particles.push({
      x: Math.random() * 9999, y: Math.random() * 9999,
      vx: (Math.random() - 0.5) * 0.2,
      vy: (Math.random() - 0.5) * 0.2,
      r: Math.random() * 1.5 + 0.3,
      a: Math.random() * 0.5 + 0.1
    });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x % W, p.y % H, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(12,150,156,${p.a})`;
      ctx.fill();
    });
    // Connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = (particles[i].x % W) - (particles[j].x % W);
        const dy = (particles[i].y % H) - (particles[j].y % H);
        const d = Math.sqrt(dx*dx + dy*dy);
        if (d < 140) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x % W, particles[i].y % H);
          ctx.lineTo(particles[j].x % W, particles[j].y % H);
          ctx.strokeStyle = `rgba(10,112,117,${0.12 * (1 - d/140)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});


// ── TERMINAL ──
const screen = document.getElementById("screen");
const inp = document.getElementById("cmd-input");
let history = [],
  histIdx = -1;

function print(parts) {
  const div = document.createElement("div");
  div.className = "line";
  if (!parts) return;
  if (typeof parts === "string") {
    div.className = "line c-white";
    div.textContent = parts;
  } else
    parts.forEach((p) => {
      const s = document.createElement("span");
      s.className = p.c || "c-white";
      s.textContent = p.t;
      div.appendChild(s);
    });
  screen.appendChild(div);
  screen.scrollTop = screen.scrollHeight;
}

function printBlank() {
  print([{ t: " ", c: "c-dim" }]);
}

function boot() {
  print([{ t: "Developer Portfolio v3.0", c: "c-cyan" }]);
  print([
    { t: "Type ", c: "c-dim" },
    { t: '"help"', c: "c-yellow" },
    { t: " to see available commands.", c: "c-dim" },
  ]);
  printBlank();
}

const COMMANDS = {
  help() {
    return [
      { t: "Available commands: ", c: "c-dim" },
      { t: "about, skills, projects, clear\n", c: "c-cyan" },
      { t: "Fun commands: ", c: "c-dim" },
      { t: "guess, rps", c: "c-yellow" },
    ];
  },

  about() {
    return [
      { t: "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n", c: "c-dim" },
      { t: "  Rahul\n", c: "c-white" },
      { t: "  Full-Stack Developer\n", c: "c-green" },
      { t: "  Mumbai, India\n", c: "c-cyan" },
      { t: "  rahulsahu6869@gmail.com\n", c: "c-yellow" },
      { t: "  github.com/RahulSahu0009\n", c: "c-cyan" },
      { t: "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", c: "c-dim" },
    ];
  },
  skills() {
    return [
      { t: "[Languages]   ", c: "c-yellow" },
      { t: "JavaScript · TypeScript · Python · Rust\n", c: "c-white" },
      { t: "[Frontend]    ", c: "c-yellow" },
      { t: "React · Next.js · TailwindCSS · Framer\n", c: "c-white" },
      { t: "[Backend]     ", c: "c-yellow" },
      { t: "Node.js · Express · FastAPI · PostgreSQL\n", c: "c-white" },
      { t: "[Tools]       ", c: "c-yellow" },
      { t: "Git · Docker · AWS · Figma · Linux", c: "c-white" },
    ];
  },
  projects() {
    return [
      { t: "01. ", c: "c-green" },
      { t: "Nexus", c: "c-white" },
      { t: " — SaaS platform · Next.js + Supabase\n", c: "c-dim" },
      { t: "02. ", c: "c-green" },
      { t: "Pulse", c: "c-white" },
      { t: " — analytics dashboard · React + D3.js\n", c: "c-dim" },
      { t: "03. ", c: "c-green" },
      { t: "Echo", c: "c-white" },
      { t: " — social network · React Native + GraphQL\n", c: "c-dim" },
      { t: "04. ", c: "c-green" },
      { t: "Forge", c: "c-white" },
      { t: " — e-commerce · Next.js + Stripe", c: "c-dim" },
    ];
  },
  guess() {
    window._guessNum = Math.floor(Math.random() * 100) + 1;
    window._guessMode = true;
    window._guessAttempts = 0;
    return [{ t: "Guess a number between 1 and 100! (type 'quit' to exit)", c: "c-yellow" }];
  },
  rps() {
    window._rpsMode = true;
    return [
      { t: "Rock Paper Scissors!\n", c: "c-cyan" },
      { t: "Type ", c: "c-dim" },
      { t: "rock, paper", c: "c-yellow" },
      { t: " or ", c: "c-dim" },
      { t: "scissors", c: "c-yellow" },
      { t: " to play. (type 'quit' to exit)", c: "c-dim" },
    ];
  },
  clear() {
    screen.innerHTML = "";
    boot();
    return null;
  },
};

function escHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function printPrompt(cmd) {
  const div = document.createElement("div");
  div.className = "line";
  div.innerHTML = `<span class="c-green">guest@rahul:~$ </span><span class="c-white">${escHtml(cmd)}</span>`;
  screen.appendChild(div);
}

function handleGuess(cmd) {
  const n = parseInt(cmd);
  if (isNaN(n)) {
    print([{ t: "Enter a valid number!", c: "c-red" }]);
    return;
  }
  window._guessAttempts++;
  if (n === window._guessNum) {
    print([
      { t: `Correct in ${window._guessAttempts} ${window._guessAttempts === 1 ? 'try' : 'tries'}! Type 'guess' to play again.`, c: "c-green" },
    ]);

    window._guessMode = false;
  } else if (n < window._guessNum) {
    print([{ t: "↑ Too low! Try again.", c: "c-yellow" }]);
  } else {
    print([{ t: "↓ Too high! Try again.", c: "c-yellow" }]);
  }
}


function handleRps(cmd) {
  const choices = ["rock", "paper", "scissors"];
  if (!choices.includes(cmd)) {
    print([{ t: "Type rock, paper, or scissors.", c: "c-red" }]);
    return;
  }
  const cpu = choices[Math.floor(Math.random() * 3)];
  const res =
    cmd === cpu
      ? "draw"
      : (cmd === "rock" && cpu === "scissors") ||
          (cmd === "paper" && cpu === "rock") ||
          (cmd === "scissors" && cpu === "paper")
        ? "win"
        : "lose";
  const colors = { win: "c-green", lose: "c-red", draw: "c-yellow" };
  print([
    { t: `You: ${cmd}  CPU: ${cpu}  `, c: "c-white" },
    {
      t:
        res === "win"
          ? "You win!"
          : res === "draw"
            ? "Draw!"
            : "You lose!",
      c: colors[res],
    },
  ]);
  
  window._rpsMode = false;
  print([{ t: "Type 'rps' to play again.", c: "c-dim" }]);
}

function run(raw) {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return;
  history.unshift(raw);
  histIdx = -1;
  printPrompt(raw);
  if (cmd === "quit") {
    window._guessMode = false;
    window._rpsMode = false;
    print([{ t: "Exited game mode.", c: "c-dim" }]);
    return;
  }
  if (window._guessMode) {
    handleGuess(cmd);
    return;
  }
  if (window._rpsMode) {
    handleRps(cmd);
    return;
  }
  const [base] = cmd.split(" ");
  if (COMMANDS[base]) {
    const res = COMMANDS[base]();
    if (res) print(res);
  } else {
    print([
      { t: `command not found: ${base}. Type `, c: "c-red" },
      { t: "help", c: "c-yellow" },
      { t: " for commands.", c: "c-dim" },
    ]);
  }
}

inp.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const v = inp.value;
    inp.value = "";
    run(v);
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    if (histIdx < history.length - 1) {
      histIdx++;
      inp.value = history[histIdx];
    }
  } else if (e.key === "ArrowDown") {
    e.preventDefault();
    if (histIdx > 0) {
      histIdx--;
      inp.value = history[histIdx];
    } else {
      histIdx = -1;
      inp.value = "";
    }
  }
});
document.querySelector(".wrap").addEventListener("click", () => inp.focus());

boot();