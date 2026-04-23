const STORAGE_KEY = 'raxit_skill_tracker';
const FORMAT_KEY = 'raxit_tracker_format';
const THEME_KEY = 'raxit_tracker_theme';

const PHASES = [
  { label: 'Phase 1', style: 'background:#DBEAFE;color:#1D4ED8', weeks: [1, 2, 3, 4, 5, 6] },
  { label: 'Phase 2', style: 'background:#D1FAE5;color:#047857', weeks: [7, 8, 9, 10, 11, 12, 13, 14] },
  { label: 'Phase 3', style: 'background:#FEF3C7;color:#B45309', weeks: [15, 16, 17, 18, 19, 20, 21, 22, 23, 24] }
];

const PHASE_COLORS = ['#2563EB', '#059669', '#D97706'];

const MONTHS = [
  { m: 1, label: 'January', weeks: [1] },
  { m: 2, label: 'February', weeks: [2] },
  { m: 3, label: 'March', weeks: [3] },
  { m: 4, label: 'April', weeks: [4] },
  { m: 5, label: 'May', weeks: [5] },
  { m: 6, label: 'June', weeks: [6] },
  { m: 7, label: 'July', weeks: [7, 8] },
  { m: 8, label: 'August', weeks: [9, 10] },
  { m: 9, label: 'September', weeks: [11, 12] },
  { m: 10, label: 'October', weeks: [13, 14] },
  { m: 11, label: 'November', weeks: [15, 16, 17, 18] },
  { m: 12, label: 'December', weeks: [19, 20, 21, 22, 23, 24] }
];

const DEFAULT_WEEKS = [
  { w: 1, title: 'React advanced optimisation', tasks: [
    { t: 'useMemo, useCallback, React.memo — when and why', tag: 'up', done: false },
    { t: 'Code splitting with React.lazy + Suspense', tag: 'up', done: false },
    { t: 'Audit e-commerce app — fix 3 unnecessary re-renders', tag: 'ap', done: false },
    { t: 'Arrays: two-sum, find duplicates, max subarray', tag: 'dsa', done: false }
  ] },
  { w: 2, title: 'React Query + advanced state patterns', tasks: [
    { t: 'TanStack React Query — useQuery, useMutation, caching', tag: 'new', done: false },
    { t: 'Redux Toolkit — upgrade to RTK slices', tag: 'up', done: false },
    { t: 'Replace 2–3 fetch calls with React Query in e-commerce', tag: 'ap', done: false },
    { t: 'Strings: reverse words, anagram check, longest substring', tag: 'dsa', done: false }
  ] },
  { w: 3, title: 'TypeScript fundamentals', tasks: [
    { t: 'Types, interfaces, generics, union types, enums', tag: 'new', done: false },
    { t: 'TypeScript with React — typing props, hooks, events', tag: 'new', done: false },
    { t: 'Convert 1 component in Ledzz AI to TypeScript', tag: 'ap', done: false },
    { t: 'Hashmaps: frequency counters, group anagrams', tag: 'dsa', done: false }
  ] },
  { w: 4, title: 'Deploy all 3 projects', tasks: [
    { t: 'Ledzz AI — Vercel frontend + Railway backend', tag: 'ap', done: false },
    { t: 'E-commerce — Docker on Railway with PostgreSQL', tag: 'ap', done: false },
    { t: 'Smart Farming dashboard — Vercel with mock data', tag: 'ap', done: false },
    { t: 'Add README + screenshots + live links to GitHub repos', tag: 'ap', done: false },
    { t: 'Sliding window: max sum subarray, k distinct chars', tag: 'dsa', done: false }
  ] },
  { w: 5, title: 'Node.js advanced + Redis caching', tasks: [
    { t: 'Redis — set/get/expire, caching API responses', tag: 'new', done: false },
    { t: 'Node.js middleware — error handler, rate limiter', tag: 'up', done: false },
    { t: 'Add Redis caching to 2 API endpoints in e-commerce', tag: 'ap', done: false },
    { t: 'Linked lists: reverse, detect cycle, merge sorted', tag: 'dsa', done: false }
  ] },
  { w: 6, title: 'WebSockets + real-time data', tasks: [
    { t: 'Socket.io — connection lifecycle, rooms, emit/on', tag: 'new', done: false },
    { t: 'Real-time sensor dashboard for Smart Farming', tag: 'ap', done: false },
    { t: 'Live order status in e-commerce admin via Socket.io', tag: 'ap', done: false },
    { t: 'Stacks: valid parentheses, min stack, daily temperatures', tag: 'dsa', done: false }
  ] },
  { w: 7, title: 'MQTT protocol for IoT', tasks: [
    { t: 'MQTT concepts — broker, pub/sub, QoS, retained messages', tag: 'new', done: false },
    { t: 'MQTT.js in Node.js — connect, subscribe, publish', tag: 'new', done: false },
    { t: 'Full chain: ESP32 → MQTT → Node → WebSocket → React', tag: 'ap', done: false },
    { t: 'Queues: implement queue using stacks, sliding window max', tag: 'dsa', done: false }
  ] },
  { w: 8, title: 'Time-series DB for IoT', tasks: [
    { t: 'TimescaleDB — hypertables, time_bucket queries', tag: 'new', done: false },
    { t: 'Store sensor readings with historical querying', tag: 'ap', done: false },
    { t: 'Chart last 24hrs of soil moisture / temperature', tag: 'ap', done: false },
    { t: 'Binary search: rotated array, first and last position', tag: 'dsa', done: false }
  ] },
  { w: 9, title: 'LangChain + AI agents basics', tasks: [
    { t: 'LangChain.js — chains, prompts, output parsers, memory', tag: 'new', done: false },
    { t: 'AI agent patterns — ReAct, tool calling, decision loops', tag: 'new', done: false },
    { t: 'Upgrade one Ledzz AI MCP server to use LangChain', tag: 'ap', done: false },
    { t: 'Trees: inorder/preorder/postorder, max depth, path sum', tag: 'dsa', done: false }
  ] },
  { w: 10, title: 'RAG architecture + vector databases', tasks: [
    { t: 'RAG — embeddings, chunking, similarity search', tag: 'new', done: false },
    { t: 'pgvector or Pinecone — store and query embeddings', tag: 'new', done: false },
    { t: 'Add RAG to Ledzz AI — upload product catalogue PDFs', tag: 'ap', done: false },
    { t: 'BST: validate BST, lowest common ancestor', tag: 'dsa', done: false }
  ] },
  { w: 11, title: 'System design — fundamentals', tasks: [
    { t: 'Scaling: vertical vs horizontal, load balancers', tag: 'new', done: false },
    { t: 'Caching strategies: cache-aside, write-through, TTL', tag: 'new', done: false },
    { t: 'DB design: indexing, sharding basics, CAP theorem', tag: 'new', done: false },
    { t: 'Design a URL shortener end-to-end out loud', tag: 'iv', done: false },
    { t: 'Graphs: BFS, DFS, number of islands', tag: 'dsa', done: false }
  ] },
  { w: 12, title: 'System design — applied to your projects', tasks: [
    { t: 'Message queues — BullMQ patterns in Node.js', tag: 'new', done: false },
    { t: 'API best practices — versioning, pagination, rate limiting', tag: 'up', done: false },
    { t: 'Design Ledzz AI at scale — 10,000 daily requests', tag: 'iv', done: false },
    { t: 'DP: climbing stairs, coin change, LCS', tag: 'dsa', done: false }
  ] },
  { w: 13, title: 'CI/CD + GitHub Actions', tasks: [
    { t: 'GitHub Actions — workflows, triggers, jobs, secrets', tag: 'new', done: false },
    { t: 'CI pipeline for Ledzz AI: lint → test → build → deploy', tag: 'ap', done: false },
    { t: 'Docker multi-stage builds — reduce image size', tag: 'up', done: false },
    { t: 'DP: house robber, longest increasing subsequence', tag: 'dsa', done: false }
  ] },
  { w: 14, title: 'AWS basics (EC2, S3, Lambda)', tasks: [
    { t: 'AWS: EC2, S3, IAM, VPC basics — use free tier', tag: 'new', done: false },
    { t: 'AWS Lambda — serverless functions, API Gateway', tag: 'new', done: false },
    { t: 'Move Ledzz AI file storage to S3', tag: 'ap', done: false },
    { t: 'Intervals: merge intervals, meeting rooms', tag: 'dsa', done: false }
  ] },
  { w: 15, title: 'TypeScript advanced + full migration', tasks: [
    { t: 'Utility types: Partial, Pick, Omit, Record, mapped types', tag: 'up', done: false },
    { t: 'TypeScript with Node.js — Express middleware, Sequelize', tag: 'up', done: false },
    { t: 'Migrate Ledzz AI backend to TypeScript fully', tag: 'ap', done: false },
    { t: 'Heaps: kth largest element, top K frequent', tag: 'dsa', done: false }
  ] },
  { w: 16, title: 'AI automation + streaming responses', tasks: [
    { t: 'Streaming AI via SSE — show content generating live', tag: 'up', done: false },
    { t: 'BullMQ — queue AI jobs, retry on failure, progress', tag: 'new', done: false },
    { t: 'Add streaming output to Ledzz AI generator', tag: 'ap', done: false },
    { t: 'Greedy: jump game, gas station, task scheduler', tag: 'dsa', done: false }
  ] },
  { w: 17, title: 'Microservices concepts', tasks: [
    { t: 'Microservices vs monolith — when to use each', tag: 'new', done: false },
    { t: 'Event-driven architecture — eventual consistency', tag: 'new', done: false },
    { t: 'Document Ledzz AI MCP as formal microservice architecture', tag: 'ap', done: false },
    { t: 'Backtracking: subsets, permutations, combination sum', tag: 'dsa', done: false }
  ] },
  { w: 18, title: 'Edge computing for IoT + Razorpay', tasks: [
    { t: 'Edge computing — local processing on ESP32', tag: 'new', done: false },
    { t: 'Smart Farming: local threshold alerts before cloud', tag: 'ap', done: false },
    { t: 'E-commerce: Razorpay gateway — orders, webhooks', tag: 'ap', done: false },
    { t: 'Tries: implement trie, word search II', tag: 'dsa', done: false }
  ] },
  { w: 19, title: 'Interview prep — technical (week 1)', tasks: [
    { t: '10 LeetCode medium — arrays, strings, trees', tag: 'iv', done: false },
    { t: 'System design: design Twitter feed end-to-end', tag: 'iv', done: false },
    { t: 'React deep-dive: virtual DOM, fiber, reconciliation', tag: 'iv', done: false },
    { t: 'Node.js: event loop, streams, cluster, async patterns', tag: 'iv', done: false }
  ] },
  { w: 20, title: 'Interview prep — technical (week 2)', tasks: [
    { t: '10 LeetCode medium — DP and graphs focus', tag: 'iv', done: false },
    { t: 'System design: design Smart Farming platform at scale', tag: 'iv', done: false },
    { t: 'PostgreSQL questions: indexing, explain analyze, joins', tag: 'iv', done: false },
    { t: 'Docker questions: layers, networking, compose, volumes', tag: 'iv', done: false }
  ] },
  { w: 21, title: 'Interview prep — HR round', tasks: [
    { t: 'STAR stories: biggest challenge, conflict, failure, pride', tag: 'iv', done: false },
    { t: '2-min intro: React + Node + AI + IoT + MCP — rehearse', tag: 'iv', done: false },
    { t: 'Salary research: Glassdoor, AmbitionBox, LinkedIn Salary', tag: 'iv', done: false },
    { t: 'Anchor salary at ₹70–80k, min ₹55k, never reveal current', tag: 'iv', done: false }
  ] },
  { w: 22, title: 'Portfolio final polish', tasks: [
    { t: 'All 3 projects live with custom domains if possible', tag: 'ap', done: false },
    { t: 'GitHub profile README with stats, tech stack, projects', tag: 'ap', done: false },
    { t: 'LinkedIn: update headline, about, all 3 projects', tag: 'ap', done: false },
    { t: 'Record a 2-min demo video for Ledzz AI', tag: 'ap', done: false }
  ] },
  { w: 23, title: 'Apply + mock interviews', tasks: [
    { t: 'Send 10+ applications: Wellfound, LinkedIn, Instahyre', tag: 'iv', done: false },
    { t: '2–3 mock interviews per week, record and review', tag: 'iv', done: false },
    { t: 'List Ledzz AI as freelance AI service on Upwork', tag: 'ap', done: false },
    { t: 'Target: Full Stack Dev, AI Full Stack, IoT SDE-1', tag: 'iv', done: false }
  ] },
  { w: 24, title: 'Land the offer', tasks: [
    { t: 'Follow up on all pending applications', tag: 'iv', done: false },
    { t: 'Negotiate offer: anchor high, justify with projects', tag: 'iv', done: false },
    { t: 'Freelance: first client outreach for Ledzz AI service', tag: 'ap', done: false },
    { t: 'Reflect: what to learn next for 12-month goal', tag: 'ap', done: false }
  ] }
];

let weeks = [];
let openItems = new Set([1]);
let currentFormat = 'weekly';
let modalMode = null, modalWeekIdx = null, modalTaskIdx = null;

function loadFromStorage() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      const data = JSON.parse(saved);
      weeks = data.weeks || JSON.parse(JSON.stringify(DEFAULT_WEEKS));
      openItems = new Set(data.openItems || [1]);
    } catch (e) {
      weeks = JSON.parse(JSON.stringify(DEFAULT_WEEKS));
      openItems = new Set([1]);
    }
  } else {
    weeks = JSON.parse(JSON.stringify(DEFAULT_WEEKS));
    openItems = new Set([1]);
  }
}

function saveToStorage() {
  const data = {
    weeks: weeks,
    openItems: Array.from(openItems)
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function saveFormat() {
  localStorage.setItem(FORMAT_KEY, currentFormat);
}

function resetData() {
  if (confirm('Reset all progress? This will clear all your completed tasks.')) {
    weeks = JSON.parse(JSON.stringify(DEFAULT_WEEKS));
    openItems = new Set([1]);
    saveToStorage();
    render();
  }
}

function tagClass(t) {
  return { new: 'tag-new', up: 'tag-up', ap: 'tag-ap', iv: 'tag-iv', dsa: 'tag-dsa' }[t] || 'tag-new';
}

function tagLabel(t) {
  return { new: 'New', up: 'Upgrade', ap: 'Apply', iv: 'Interview', dsa: 'DSA' }[t] || t;
}

function phaseFor(w) {
  return PHASES.findIndex(p => p.weeks.includes(w));
}

function phaseColor(w) {
  return PHASE_COLORS[phaseFor(w)] || '#888';
}

function weekProgress(wk) {
  if (!wk.tasks.length) return 0;
  return Math.round(wk.tasks.filter(t => t.done).length / wk.tasks.length * 100);
}

function allStats() {
  const total = weeks.reduce((s, w) => s + w.tasks.length, 0);
  const done = weeks.reduce((s, w) => s + w.tasks.filter(t => t.done).length, 0);
  const doneWeeks = weeks.filter(w => weekProgress(w) === 100).length;
  const inprog = weeks.filter(w => { const p = weekProgress(w); return p > 0 && p < 100; }).length;
  return { total, done, doneWeeks, inprog };
}

function renderStats() {
  const s = allStats();
  const pct = s.total ? Math.round(s.done / s.total * 100) : 0;
  document.getElementById('stats-row').innerHTML = `
    <div class="stat-card">
      <div class="stat-val">${s.done}/${s.total}</div>
      <div class="stat-lbl">Tasks done</div>
      <div class="prog-bar-wrap"><div class="prog-bar" style="width:${pct}%;background:#059669"></div></div>
    </div>
    <div class="stat-card">
      <div class="stat-val">${pct}%</div>
      <div class="stat-lbl">Overall progress</div>
      <div class="prog-bar-wrap"><div class="prog-bar" style="width:${pct}%;background:#2563EB"></div></div>
    </div>
    <div class="stat-card">
      <div class="stat-val">${s.doneWeeks}</div>
      <div class="stat-lbl">Weeks complete</div>
      <div class="prog-bar-wrap"><div class="prog-bar" style="width:${Math.round(s.doneWeeks / 24 * 100)}%;background:#D97706"></div></div>
    </div>
    <div class="stat-card">
      <div class="stat-val">${s.inprog}</div>
      <div class="stat-lbl">In progress</div>
      <div class="prog-bar-wrap"><div class="prog-bar" style="width:${Math.round(s.inprog / 24 * 100)}%;background:#7C3AED"></div></div>
    </div>
  `;
}

function getViewData() {
  if (currentFormat === 'monthly') {
    return MONTHS.map(m => {
      const monthWeeks = weeks.filter(w => m.weeks.includes(w.w));
      const tasks = monthWeeks.flatMap(w => w.tasks);
      const done = tasks.filter(t => t.done).length;
      const total = tasks.length;
      return {
        id: m.m,
        label: m.label,
        weeks: m.weeks,
        weekObjs: monthWeeks,
        tasks: tasks,
        done,
        total,
        pct: total ? Math.round(done / total * 100) : 0
      };
    }).filter(m => m.weekObjs.length > 0);
  } else if (currentFormat === 'daily') {
    return weeks.flatMap(w => w.tasks.map((t, ti) => ({
      id: `${w.w}-${ti}`,
      week: w.w,
      weekTitle: w.title,
      task: t,
      done: t.done
    })));
  } else {
    return weeks.map(w => ({
      id: w.w,
      label: `Week ${w.w}`,
      title: w.title,
      tasks: w.tasks,
      done: w.tasks.filter(t => t.done).length,
      total: w.tasks.length,
      pct: weekProgress(w),
      phase: phaseFor(w.w)
    }));
  }
}

function renderView() {
  const container = document.getElementById('timeline-container');
  const viewData = getViewData();
  
  let html = '';
  
  if (currentFormat === 'daily') {
    const grouped = {};
    viewData.forEach(item => {
      if (!grouped[item.week]) grouped[item.week] = { week: item.week, weekTitle: item.weekTitle, tasks: [] };
      grouped[item.week].tasks.push(item);
    });
    
    Object.values(grouped).forEach(g => {
      const isOpen = openItems.has(g.week);
      const wi = weeks.findIndex(w => w.w === g.week);
      const total = g.tasks.length;
      const done = g.tasks.filter(t => t.done).length;
      const pct = total ? Math.round(done / total * 100) : 0;
      
      html += `<div class="timeline-card">
        <div class="timeline-head" data-week="${g.week}">
          <div class="timeline-label">
            <span class="timeline-num">Week ${g.week}</span>
            <span class="timeline-title-text">${g.weekTitle}</span>
          </div>
          <div class="timeline-meta">
            <span class="timeline-prog">${pct}%</span>
            <div class="timeline-mini-bar"><div class="timeline-mini-fill" style="width:${pct}%;background:${phaseColor(g.week)}"></div></div>
            <span class="chev ${isOpen ? 'open' : ''}">▼</span>
          </div>
        </div>
        <div class="timeline-body ${isOpen ? 'open' : ''}" data-week-body="${g.week}">
          ${g.tasks.map((tk, ti) => {
            const taskIdx = weeks[wi].tasks.findIndex(t => t === tk.task);
            return `<div class="task-row">
              <input type="checkbox" class="task-check" ${tk.done ? 'checked' : ''} data-wi="${wi}" data-ti="${taskIdx}">
              <span class="task-text ${tk.done ? 'done' : ''}">${tk.task.t}</span>
              <span class="tag ${tagClass(tk.task.tag)}">${tagLabel(tk.task.tag)}</span>
              <button class="edit-btn" data-edit-task="${wi},${taskIdx}" title="Edit">✎</button>
              <button class="del-btn" data-del-task="${wi},${taskIdx}" title="Remove">✕</button>
            </div>`;
          }).join('')}
        </div>
      </div>`;
    });
  } else if (currentFormat === 'monthly') {
    viewData.forEach(m => {
      const isOpen = openItems.has(`month-${m.id}`);
      const allDone = m.tasks.filter(t => t.done).length;
      const allTotal = m.tasks.length;
      const pct = allTotal ? Math.round(allDone / allTotal * 100) : 0;
      const phaseIdx = m.weeks[0] ? phaseFor(m.weeks[0]) : 0;
      const color = PHASE_COLORS[phaseIdx] || '#888';
      
      html += `<div class="timeline-card">
        <div class="timeline-head" data-month="${m.id}">
          <div class="timeline-label">
            <span class="timeline-num">Month ${m.id}</span>
            <span class="timeline-title-text">${m.label}</span>
          </div>
          <div class="timeline-meta">
            <span class="timeline-prog">${pct}%</span>
            <div class="timeline-mini-bar"><div class="timeline-mini-fill" style="width:${pct}%;background:${color}"></div></div>
            <span class="chev ${isOpen ? 'open' : ''}">▼</span>
          </div>
        </div>
        <div class="timeline-body ${isOpen ? 'open' : ''}" data-month-body="${m.id}">
          <div style="font-size: 0.8125rem; color: var(--muted-foreground); margin-bottom: 14px; padding-bottom: 14px; border-bottom: 1px solid var(--border);">
            Weeks ${m.weeks.join(', ')} • ${allTotal} tasks • ${allDone} completed
          </div>
          ${m.weekObjs.map(wk => {
            const wi = weeks.findIndex(w => w.w === wk.w);
            return `<div style="margin-bottom: 16px;">
              <div style="font-size: 0.875rem; font-weight: 600; color: var(--foreground); margin-bottom: 8px;">Week ${wk.w}: ${wk.title}</div>
              ${wk.tasks.map((tk, ti) => `
                <div class="task-row">
                  <input type="checkbox" class="task-check" ${tk.done ? 'checked' : ''} data-wi="${wi}" data-ti="${ti}">
                  <span class="task-text ${tk.done ? 'done' : ''}">${tk.t}</span>
                  <span class="tag ${tagClass(tk.tag)}">${tagLabel(tk.tag)}</span>
                </div>`).join('')}
            </div>`;
          }).join('')}
        </div>
      </div>`;
    });
  } else {
    let lastPhase = -1;
    viewData.forEach(wk => {
      if (wk.phase !== lastPhase) {
        const p = PHASES[wk.phase];
        html += `<div class="phase-div">
          <div class="phase-line"></div>
          <span class="phase-badge" style="${p ? p.style : ''}">${p ? p.label : ''}</span>
          <div class="phase-line"></div>
        </div>`;
        lastPhase = wk.phase;
      }
      
      const wi = weeks.findIndex(w => w.w === wk.id);
      const isOpen = openItems.has(wk.id);
      const color = phaseColor(wk.id);
      
      html += `<div class="timeline-card">
        <div class="timeline-head" data-week="${wk.id}">
          <div class="timeline-label">
            <span class="timeline-num">Week ${wk.id}</span>
            <span class="timeline-title-text">${wk.title}</span>
          </div>
          <div class="timeline-meta">
            <button class="week-edit-btn" data-week-idx="${wi}" title="Rename week">✎</button>
            <span class="timeline-prog">${wk.pct}%</span>
            <div class="timeline-mini-bar"><div class="timeline-mini-fill" style="width:${wk.pct}%;background:${color}"></div></div>
            <span class="chev ${isOpen ? 'open' : ''}">▼</span>
          </div>
        </div>
        <div class="timeline-body ${isOpen ? 'open' : ''}" data-week-body="${wk.id}">
          ${wk.tasks.map((tk, ti) => `
            <div class="task-row">
              <input type="checkbox" class="task-check" ${tk.done ? 'checked' : ''} data-wi="${wi}" data-ti="${ti}">
              <span class="task-text ${tk.done ? 'done' : ''}">${tk.t}</span>
              <span class="tag ${tagClass(tk.tag)}">${tagLabel(tk.tag)}</span>
              <button class="edit-btn" data-edit-task="${wi},${ti}" title="Edit">✎</button>
              <button class="del-btn" data-del-task="${wi},${ti}" title="Remove">✕</button>
            </div>`).join('')}
          <div class="add-task-row">
            <input id="newtask-${wk.id}" placeholder="Add a task...">
            <select id="newtag-${wk.id}">
              <option value="new">New</option>
              <option value="up">Upgrade</option>
              <option value="ap">Apply</option>
              <option value="iv">Interview</option>
              <option value="dsa">DSA</option>
            </select>
            <button data-add-task="${wk.id},${wi}">+ Add</button>
          </div>
        </div>
      </div>`;
    });
  }
  
  container.innerHTML = html;
  attachEventListeners();
}

function attachEventListeners() {
  document.querySelectorAll('.timeline-head').forEach(el => {
    el.addEventListener('click', (e) => {
      if (e.target.classList.contains('week-edit-btn')) return;
      if (currentFormat === 'monthly') {
        const id = parseInt(el.dataset.month);
        key = `month-${id}`;
        if (openItems.has(key)) openItems.delete(key);
        else openItems.add(key);
      } else {
        const id = parseInt(el.dataset.week);
        if (openItems.has(id)) openItems.delete(id);
        else openItems.add(id);
      }
      saveToStorage();
      render();
    });
  });

  document.querySelectorAll('.week-edit-btn').forEach(el => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      openEditWeek(parseInt(el.dataset.weekIdx));
    });
  });

  document.querySelectorAll('.task-check').forEach(el => {
    el.addEventListener('change', () => {
      toggleTask(parseInt(el.dataset.wi), parseInt(el.dataset.ti));
    });
  });

  document.querySelectorAll('.edit-btn').forEach(el => {
    el.addEventListener('click', () => {
      const [wi, ti] = el.dataset.editTask.split(',').map(Number);
      openEditTask(wi, ti);
    });
  });

  document.querySelectorAll('.del-btn').forEach(el => {
    el.addEventListener('click', () => {
      const [wi, ti] = el.dataset.delTask.split(',').map(Number);
      deleteTask(wi, ti);
    });
  });

  document.querySelectorAll('[data-add-task]').forEach(el => {
    el.addEventListener('click', () => {
      const [wnum, wi] = el.dataset.addTask.split(',').map(Number);
      addTask(wi, wnum);
    });
  });

  document.querySelectorAll('[id^="newtask-"]').forEach(el => {
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const wnum = parseInt(e.target.id.replace('newtask-', ''));
        const wi = weeks.findIndex(w => w.w === wnum);
        addTask(wi, wnum);
      }
    });
  });
}

function toggleItem(id, type) {
  const key = type === 'month' ? `month-${id}` : id;
  if (openItems.has(key)) openItems.delete(key);
  else openItems.add(key);
  saveToStorage();
  render();
}

function toggleTask(wi, ti) {
  weeks[wi].tasks[ti].done = !weeks[wi].tasks[ti].done;
  saveToStorage();
  render();
}

function deleteTask(wi, ti) {
  weeks[wi].tasks.splice(ti, 1);
  saveToStorage();
  render();
}

function addTask(wi, wnum) {
  const inp = document.getElementById('newtask-' + wnum);
  const sel = document.getElementById('newtag-' + wnum);
  const txt = inp.value.trim();
  if (!txt) return;
  weeks[wi].tasks.push({ t: txt, tag: sel.value, done: false });
  inp.value = '';
  saveToStorage();
  render();
}

function openEditTask(wi, ti) {
  modalMode = 'task';
  modalWeekIdx = wi;
  modalTaskIdx = ti;
  document.getElementById('modal-title').textContent = 'Edit task';
  document.getElementById('modal-text').value = weeks[wi].tasks[ti].t;
  document.getElementById('modal-tag').value = weeks[wi].tasks[ti].tag;
  document.getElementById('modal-tag').style.display = 'block';
  document.getElementById('modal-wrap').classList.add('open');
}

function openEditWeek(wi) {
  modalMode = 'week';
  modalWeekIdx = wi;
  document.getElementById('modal-title').textContent = 'Rename week';
  document.getElementById('modal-text').value = weeks[wi].title;
  document.getElementById('modal-tag').style.display = 'none';
  document.getElementById('modal-wrap').classList.add('open');
}

function closeModal() {
  document.getElementById('modal-wrap').classList.remove('open');
  modalMode = null;
}

function saveModal() {
  const txt = document.getElementById('modal-text').value.trim();
  if (!txt) { closeModal(); return; }
  if (modalMode === 'task') {
    weeks[modalWeekIdx].tasks[modalTaskIdx].t = txt;
    weeks[modalWeekIdx].tasks[modalTaskIdx].tag = document.getElementById('modal-tag').value;
  } else if (modalMode === 'week') {
    weeks[modalWeekIdx].title = txt;
  }
  closeModal();
  saveToStorage();
  render();
}

function render() {
  renderStats();
  renderView();
}

document.getElementById('modal-wrap').addEventListener('click', function (e) {
  if (e.target === this) closeModal();
});

document.getElementById('btn-cancel').addEventListener('click', closeModal);
document.getElementById('btn-save').addEventListener('click', saveModal);

document.getElementById('reset-btn').addEventListener('click', resetData);

document.getElementById('format-sel').addEventListener('change', (e) => {
  currentFormat = e.target.value;
  saveFormat();
  render();
});

function initTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
  setTheme(savedTheme);
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_KEY, theme);
  updateThemeIcon(theme);
}

function updateThemeIcon(theme) {
  const icon = document.querySelector('.theme-icon');
  icon.textContent = theme === 'dark' ? '☀️' : '🌙';
}

function toggleTheme() {
  const current = localStorage.getItem(THEME_KEY) || 'light';
  const newTheme = current === 'dark' ? 'light' : 'dark';
  setTheme(newTheme);
}

document.getElementById('theme-toggle').addEventListener('click', toggleTheme);

loadFromStorage();
currentFormat = localStorage.getItem(FORMAT_KEY) || 'weekly';
document.getElementById('format-sel').value = currentFormat;
initTheme();
render();