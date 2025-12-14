(() => {
  const handles = ['zeroDay', 'bitPhantom', 'ghostline', 'stackGhost', 'midnightX', 'nullroute', 'voidpulse'];
  const roles = [
    'Offensive Security Engineer',
    'Red Team Operator',
    'Full-Stack Mercenary',
    'Security Researcher',
    'Systems Engineer',
    'Reverse Engineer',
    'Low-Level Specialist'
  ];
  const locations = ['Neo Tokyo', 'Singapore', 'Reykjavik', 'Berlin', 'Toronto', 'Seoul', 'Seattle', 'Remote // UTC'];
  const statuses = ['online // ready', 'idle // mapping surface', 'deploying // stealth', 'monitoring // darknet'];

  const summaries = [
    'Builds lean systems, ships fast, and leaves no log behind. Comfort zone spans from silicon to CSS.',
    'Designs resilient stacks with an offensive mindset. Automates everything that repeats twice.',
    'Loves small, sharp tools. Thrives on low latency paths and high trust teams.',
    'Breaks, learns, hardens. Minimalist by default, verbose when debugging.',
    'Turns chaos into signal. Draws straight lines from problem to patch.'
  ];

  const skills = [
    'Offensive tooling (C, Rust, Go)',
    'Node.js + fastify microservices',
    'React/Vanilla UI systems',
    'Linux internals & eBPF tracing',
    'Reverse engineering & protocol fuzzing',
    'Container hardening & supply-chain hygiene',
    'Observability: OpenTelemetry, Grafana, Loki',
    'CI/CD pipelines with GitHub Actions',
    'SQLite/Postgres tuning',
    'Edge deployments (Cloudflare Workers)'
  ];

  const tools = [
    'tmux + neovim + ripgrep',
    'Wireshark, ghidra, radare2',
    'Burp Suite, zap, mitmproxy',
    'Docker, podman, k8s',
    'Terraform + IaC hygiene',
    'git, tig, lazygit',
    'Python scripting arsenals',
    'Playwright / Cypress for E2E'
  ];

  const certs = [
    'OSCP (offensive security)',
    'CRTO / red teaming',
    'SANS SEC560',
    'First responder // blue-purple drills',
    'Cloud native security // CNCF'
  ];

  const comms = [
    'matrix: @signal:matrix.org',
    'pgp: 0xD34D 0xBEEF',
    'proton: alias@pm.me',
    'signal: +000.0000.0000',
    'github: github.com/leiziwen'
  ];

  const experiences = [
    {
      title: 'Lead Offensive Engineer · Blacklight Ops',
      window: '2023 — present',
      detail: 'Built repeatable breach-and-build playbooks; delivered hardened services with <50ms p99 across three regions.'
    },
    {
      title: 'Security Researcher · Nightshift Labs',
      window: '2021 — 2023',
      detail: 'Discovered protocol parsing bugs, authored custom fuzzers, and shipped live patch rollout pipelines.'
    },
    {
      title: 'Full-Stack Engineer · Ghostline Systems',
      window: '2019 — 2021',
      detail: 'Delivered telemetry-heavy dashboards, real-time ingestion, and self-healing deploys.'
    },
    {
      title: 'Red Team Operator · Freelance',
      window: '2017 — 2019',
      detail: 'Simulated adversary tradecraft for fintech teams; trained blue teams with practical labs.'
    }
  ];

  const projects = [
    {
      name: 'Specter Recon',
      desc: 'Headless recon stack with queue-based enrichment, graph store, and one-click exports.',
      tags: ['Node', 'RabbitMQ', 'ClickHouse']
    },
    {
      name: 'Ghostline UI Kit',
      desc: 'Vanilla-first component kit with dark terminals, keyboard-only flows, and a11y baked in.',
      tags: ['Vanilla JS', 'CSS', 'Design systems']
    },
    {
      name: 'PulseWatch',
      desc: 'Zero-config observability layer for edge apps; ships traces + logs under 2ms overhead.',
      tags: ['eBPF', 'Edge', 'OTel']
    },
    {
      name: 'BreachSim',
      desc: 'Purple-team simulator with pluggable scenarios, MITRE ATT&CK mapping, and live coaching.',
      tags: ['Go', 'WebSockets', 'Postgres']
    }
  ];

  const feedTemplates = [
    'ssh handshake hardened with FIDO2',
    'supply chain scan: dependencies clean',
    'new telemetry shipped to Grafana',
    'canary deploy succeeded in 02:11',
    'log volume reduced by 41% via sampling',
    'patched CVE-2025-XXXX in staging',
    'chaos run: 0 critical alerts',
    'dns failover drill: passed',
    'secrets rotated automatically'
  ];

  const el = {
    alias: document.querySelector('#alias'),
    role: document.querySelector('#role'),
    location: document.querySelector('#location'),
    contact: document.querySelector('#contact'),
    status: document.querySelector('#status'),
    summary: document.querySelector('#summary'),
    skills: document.querySelector('#skills'),
    tools: document.querySelector('#tools'),
    certs: document.querySelector('#certs'),
    links: document.querySelector('#links'),
    experience: document.querySelector('#experience'),
    projects: document.querySelector('#projects'),
    feed: document.querySelector('#feed'),
    regen: document.querySelector('#regen')
  };

  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  const pickMany = (arr, n) => {
    const pool = [...arr];
    const out = [];
    const count = Math.min(n, pool.length);
    for (let i = 0; i < count; i += 1) {
      const idx = Math.floor(Math.random() * pool.length);
      out.push(pool.splice(idx, 1)[0]);
    }
    return out;
  };

  const fillList = (target, items) => {
    target.innerHTML = items.map((item) => `<li>${item}</li>`).join('');
  };

  const renderExperience = () => {
    const rows = pickMany(experiences, 3);
    el.experience.innerHTML = rows.map((row) => `
      <div class="timeline-item">
        <h3>${row.title}</h3>
        <div class="meta-line">${row.window}</div>
        <p>${row.detail}</p>
      </div>
    `).join('');
  };

  const renderProjects = () => {
    const rows = pickMany(projects, 3);
    el.projects.innerHTML = rows.map((row) => `
      <article class="card">
        <h3>${row.name}</h3>
        <p>${row.desc}</p>
        <div>${row.tags.map((tag) => `<span class="chip">${tag}</span>`).join('')}</div>
      </article>
    `).join('');
  };

  const renderFeed = () => {
    const entries = pickMany(feedTemplates, 5).map((msg) => ({
      msg,
      ts: new Date(Date.now() - Math.random() * 9_000_00).toISOString().slice(11, 19)
    }));

    el.feed.innerHTML = entries.map((entry, idx) => `
      <li>
        <span class="label">log-${idx}</span>
        <span class="message">${entry.msg}</span>
        <span class="timestamp">${entry.ts}Z</span>
      </li>
    `).join('');
  };

  const hydrate = () => {
    const handle = pick(handles);
    el.alias.textContent = handle;
    el.role.textContent = pick(roles);
    el.location.textContent = pick(locations);
    el.contact.textContent = `${handle}@pm.me`;
    el.status.textContent = pick(statuses);
    el.summary.textContent = pick(summaries);

    fillList(el.skills, pickMany(skills, 6));
    fillList(el.tools, pickMany(tools, 5));
    fillList(el.certs, pickMany(certs, 3));
    fillList(el.links, pickMany(comms, 4));

    renderExperience();
    renderProjects();
    renderFeed();
  };

  hydrate();
  el.regen?.addEventListener('click', hydrate);
})(); 

