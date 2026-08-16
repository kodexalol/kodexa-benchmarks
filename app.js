/**
 * Kodexa Luau-Bench - Core Application Logic & Data Engine
 * 18 AI Models Evaluated across 21 Luau Tasks
 */

const DISCORD_WEBHOOK_URL = "https://discord.com/api/webhooks/1538610551301734503/jzkiTCxqgK86xSRaxUxgzCSPyTtvjE0p9_2j_CRDo1n4ga-9Tme08LVyV6XLtjAzYeqD";

// 18 AI Models Benchmark Results on Luau-Bench (21 Tasks)
const BENCHMARK_DATA = [
  {
    id: "cursor-grok-4-6",
    name: "Cursor Grok 4.6",
    cost: 0.27,
    score: 99.10,
    timeStr: "03:11",
    seconds: 191,
    tier: "Elite",
    summary: "Highest overall score on Kodexa Luau-Bench (99.10%). Aces strict Luau generic type solving, binary buffer serialization, and complex metamethod hierarchies with exceptional speed (03:11)."
  },
  {
    id: "mimo-v2-5-pro",
    name: "mimo-v2.5-pro",
    cost: 0.01362,
    score: 96.90,
    timeStr: "02:04",
    seconds: 124,
    tier: "Elite Speed & Value",
    summary: "Evaluated in 21-task suite. Scored 96.90% (188/194 points earned) in blazing 02:04 total runtime at only $0.0136 cost."
  },
  {
    id: "glm-5-2",
    name: "GLM-5.2",
    cost: 0.42,
    score: 96.70,
    timeStr: "05:18",
    seconds: 318,
    tier: "Frontier",
    summary: "Strong spatial mathematics and reasoning capability (96.70% score). Carries higher per-suite cost ($0.42) with stable mid-range latency."
  },
  {
    id: "gpt-5-6-luna",
    name: "gpt-5.6 luna",
    cost: 0.02,
    score: 96.00,
    timeStr: "06:15",
    seconds: 375,
    tier: "Best Value",
    summary: "Best accuracy-to-cost ratio in Luau synthesis. Achieves 96.00% pass rate at merely $0.02 per 21 tasks."
  },
  {
    id: "minimax-m3",
    name: "MiniMax M3",
    cost: 0.10,
    score: 95.60,
    timeStr: "05:30",
    seconds: 330,
    tier: "High Perf",
    summary: "95.60% score with high consistency across Parallel Luau Actor tasks and metamethod OOP design at a $0.10 price point."
  },
  {
    id: "tencent-hy3",
    name: "Tencent Hy3",
    cost: 0.09,
    score: 93.70,
    timeStr: "08:22",
    seconds: 502,
    tier: "High Perf",
    summary: "93.70% accuracy with high adherence to strict type syntax. Execution latency is 08:22 across 21 workloads."
  },
  {
    id: "gemini-3-7-flash",
    name: "Gemini 3.7 Flash",
    cost: 0.07,
    score: 93.50,
    timeStr: "04:45",
    seconds: 285,
    tier: "High Perf",
    summary: "Fast (04:45), lean inference cost ($0.07), and strong 93.50% pass rate on Luau buffer and actor concurrency."
  },
  {
    id: "deepseek-v4-pro",
    name: "Deepseek V4 Pro 08/13",
    cost: 0.17,
    score: 91.60,
    timeStr: "03:21",
    seconds: 201,
    tier: "Fast Pro",
    summary: "High-throughput model delivering 91.60% accuracy in just 03:21 total runtime for $0.17."
  },
  {
    id: "qwen3-7-plus",
    name: "qwen3.7-plus",
    cost: 0.0905,
    score: 89.70,
    timeStr: "07:55",
    seconds: 475,
    tier: "High Perf",
    summary: "Evaluated in 21-task suite. Scored 89.70% (192/214 points earned) in 07:55 with 76,539 tokens ($0.0905 cost)."
  },
  {
    id: "mimo-v2-5",
    name: "mimo-v2.5",
    cost: 0.0098,
    score: 88.30,
    timeStr: "02:25",
    seconds: 145,
    tier: "Ultra Fast Value",
    summary: "Evaluated in 21-task suite. Scored 88.30% (189/214 points earned) in only 02:25 with 38,843 tokens ($0.0098 cost)."
  },
  {
    id: "step-3-5-flash",
    name: "Step 3.5 Flash",
    cost: 0.02,
    score: 86.40,
    timeStr: "08:31",
    seconds: 511,
    tier: "Economy",
    summary: "Affordable ($0.02) with solid performance on fundamental Luau OOP and typing tasks (86.40%)."
  },
  {
    id: "deepseek-v4-flash",
    name: "Deepseek V4 Flash 07/31",
    cost: 0.0093,
    score: 82.20,
    timeStr: "03:21",
    seconds: 201,
    tier: "Economy",
    summary: "High ROI: generates 82.20% accuracy in 03:21 for less than one cent ($0.0093) across the entire 21-task benchmark."
  },
  {
    id: "muse-spark-1-2",
    name: "Muse Spark 1.2",
    cost: 0.29,
    score: 100.00,
    timeStr: "07:19",
    seconds: 439,
    tier: "Specialized",
    summary: "Reported 100% benchmark score (allegedly) with $0.29 suite cost and 07:19 runtime across 21 unit suites."
  },
  {
    id: "muse-glimmer-30b",
    name: "Muse Glimmer 30B",
    cost: 0.07,
    score: 79.40,
    timeStr: "04:24",
    seconds: 264,
    tier: "Mid-Weight",
    summary: "Balanced mid-weight model scoring 79.40% with fast 04:24 turnaround and $0.07 cost."
  },
  {
    id: "kimi-k2-7-code",
    name: "Kimi K2.7 code",
    cost: 0.22,
    score: 73.50,
    timeStr: "07:20",
    seconds: 440,
    tier: "Code Specialist",
    summary: "Specialized coding model scoring 73.50% at $0.22 with 07:20 turnaround time."
  },
  {
    id: "qwen3-7-flash",
    name: "qwen3.7-flash",
    cost: 0.0134,
    score: 70.60,
    timeStr: "03:33",
    seconds: 213,
    tier: "Fast Economy",
    summary: "Evaluated in 21-task suite. Scored 70.60% (151/214 points earned) in 03:33 with 109,192 tokens ($0.0134 cost)."
  },
  {
    id: "step-3-7-flash",
    name: "Step 3.7 Flash",
    cost: 0.20,
    score: 70.60,
    timeStr: "12:08",
    seconds: 728,
    tier: "Standard",
    summary: "70.60% pass rate across 21 tasks with 12:08 minutes total runtime."
  },
  {
    id: "gpt-oss-20b",
    name: "gpt-oss-20b",
    cost: 0.006,
    score: 66.80,
    timeStr: "01:57",
    seconds: 117,
    tier: "Fastest / Cheapest",
    summary: "Fastest model tested (01:57) and cheapest at $0.006. Excels at high-throughput classification and rapid boilerplate synthesis."
  }
];

// Community Wishlist Data
let COMMUNITY_MODELS = [
  { id: "cm-1", name: "Claude 3.7 Sonnet", provider: "Anthropic", type: "Commercial API", notes: "Hybrid reasoning model", votes: 142, upvoted: false },
  { id: "cm-2", name: "Qwen 2.5 Coder 32B Instruct", provider: "Alibaba", type: "Open Weights", notes: "Open-weight coding specialist", votes: 98, upvoted: false },
  { id: "cm-3", name: "Llama 3.3 70B Instruct", provider: "Meta", type: "Open Weights", notes: "General open weights model", votes: 84, upvoted: false },
  { id: "cm-4", name: "DeepSeek Coder V2.5", provider: "DeepSeek", type: "Commercial API", notes: "MoE coding architecture", votes: 76, upvoted: false }
];

let COMMUNITY_TASKS = [
  { id: "ct-1", title: "Luau Buffer BitStream Serialization", domain: "Buffers / Memory", diff: "Hard", notes: "Zero-copy bit-packing protocol over raw buffers", votes: 118, upvoted: false },
  { id: "ct-2", title: "Dynamic 3D Quadtree Partitioning", domain: "Math & Physics", diff: "Hard", notes: "Dynamic bounding box node subdivision queries", votes: 89, upvoted: false },
  { id: "ct-3", title: "Typed Event Bus with Generic Invariants", domain: "Strict Typing", diff: "Medium", notes: "Type-safe publisher-subscriber pattern", votes: 74, upvoted: false },
  { id: "ct-4", title: "SIMD 4x4 Matrix Multiply Engine", domain: "Math & Physics", diff: "Expert", notes: "Vector3 SIMD register parallel multiplication", votes: 63, upvoted: false }
];

// Enrich data with derived ROI metrics
BENCHMARK_DATA.forEach(d => {
  d.roi = Math.round(d.score / d.cost);
});

// Global state
let currentSortCol = "score";
let currentSortAsc = false;
let selectedModelIdForModal = null;
let currentScopeFilter = 'all';

// Chart instances
let chartBubble = null;
let chartScore = null;
let chartTime = null;
let chartRoi = null;
let chartRadar = null;

// Initialize on DOM ready
document.addEventListener("DOMContentLoaded", () => {
  initChartDefaults();
  renderOverviewCharts(BENCHMARK_DATA);
  renderTable(BENCHMARK_DATA);
  renderWishlist();
  populateComparatorSelects();
  updateComparison();
  updateEstimates(2100);
});

/**
 * Configure Chart.js global theme
 */
function initChartDefaults() {
  Chart.defaults.color = '#64748B';
  Chart.defaults.font.family = "'Plus Jakarta Sans', sans-serif";
  Chart.defaults.font.size = 11;
  Chart.defaults.plugins.tooltip.backgroundColor = '#FFFFFF';
  Chart.defaults.plugins.tooltip.titleColor = '#0F172A';
  Chart.defaults.plugins.tooltip.bodyColor = '#475569';
  Chart.defaults.plugins.tooltip.borderColor = '#E2E8F0';
  Chart.defaults.plugins.tooltip.borderWidth = 1;
  Chart.defaults.plugins.tooltip.padding = 10;
  Chart.defaults.plugins.tooltip.cornerRadius = 8;
  Chart.defaults.plugins.tooltip.boxShadow = '0 6px 16px rgba(0, 0, 0, 0.08)';
  Chart.defaults.plugins.tooltip.displayColors = false;
}

/**
 * Switch top-level views
 */
function switchView(viewName) {
  const views = ['overview', 'leaderboard', 'compare', 'calculator', 'suggestions', 'about'];

  views.forEach(v => {
    const panel = document.getElementById(`view-${v}`);
    const btn = document.getElementById(`tab-btn-${v}`);
    if (panel && btn) {
      if (v === viewName) {
        panel.classList.add('active');
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
      } else {
        panel.classList.remove('active');
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
      }
    }
  });

  if (viewName === 'overview') {
    setTimeout(() => {
      if (chartBubble) chartBubble.resize();
      if (chartScore) chartScore.resize();
      if (chartTime) chartTime.resize();
      if (chartRoi) chartRoi.resize();
    }, 50);
  } else if (viewName === 'compare') {
    setTimeout(() => {
      if (chartRadar) chartRadar.resize();
    }, 50);
  }
}

/**
 * Handle Scope Change Dropdown
 */
function handleScopeChange(val) {
  currentScopeFilter = val;
  let filtered = [...BENCHMARK_DATA];
  if (val === 'highScore') filtered = filtered.filter(d => d.score >= 90);
  else if (val === 'budget') filtered = filtered.filter(d => d.cost <= 0.10);
  else if (val === 'fast') filtered = filtered.filter(d => d.seconds <= 300);

  renderOverviewCharts(filtered);
}

/**
 * Render/Update charts
 */
function renderOverviewCharts(dataToRender) {
  const bubbleCtx = document.getElementById('chart-bubble').getContext('2d');
  const bubblePoints = dataToRender.map(d => {
    const r = 14 - ((d.seconds - 117) / (728 - 117)) * 8;
    let bgColor = 'rgba(59, 130, 246, 0.7)';
    let borderColor = '#2563EB';

    if (d.score >= 95 && d.cost <= 0.02) {
      bgColor = 'rgba(16, 185, 129, 0.9)';
      borderColor = '#059669';
    } else if (d.score >= 95) {
      bgColor = 'rgba(37, 99, 235, 0.85)';
      borderColor = '#1D4ED8';
    } else if (d.cost <= 0.02) {
      bgColor = 'rgba(14, 165, 233, 0.85)';
      borderColor = '#0284C7';
    } else {
      bgColor = 'rgba(236, 72, 153, 0.75)';
      borderColor = '#DB2777';
    }

    return {
      x: d.cost,
      y: d.score,
      r: Math.max(5, r),
      model: d.name,
      cost: d.cost,
      score: d.score,
      time: d.timeStr,
      bgColor: bgColor,
      borderColor: borderColor
    };
  });

  if (chartBubble) chartBubble.destroy();
  chartBubble = new Chart(bubbleCtx, {
    type: 'bubble',
    data: {
      datasets: [{
        label: 'Models',
        data: bubblePoints,
        backgroundColor: bubblePoints.map(p => p.bgColor),
        borderColor: bubblePoints.map(p => p.borderColor),
        borderWidth: 1.5,
        hoverBorderWidth: 2,
        hoverRadius: 16
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            title: (ctx) => ctx[0].raw.model,
            label: (ctx) => [
              `Score: ${ctx.raw.score}%`,
              `Cost: $${ctx.raw.cost} / 21 tasks`,
              `Time: ${ctx.raw.time}`
            ]
          }
        }
      },
      scales: {
        x: {
          title: { display: true, text: 'Cost ($ / 21 tasks) → Lower is better', color: '#64748B', font: { weight: 600 } },
          grid: { color: 'rgba(0, 0, 0, 0.04)' },
          min: 0,
          max: 0.46,
          ticks: { color: '#64748B', callback: v => '$' + v }
        },
        y: {
          title: { display: true, text: 'Score (%) → Higher is better', color: '#64748B', font: { weight: 600 } },
          grid: { color: 'rgba(0, 0, 0, 0.04)' },
          min: 60,
          max: 104,
          ticks: { color: '#64748B', callback: v => v + '%' }
        }
      }
    }
  });

  // Score Ranking Bar
  const scoreCtx = document.getElementById('chart-score').getContext('2d');
  const sortedScore = [...dataToRender].sort((a, b) => b.score - a.score);

  if (chartScore) chartScore.destroy();
  chartScore = new Chart(scoreCtx, {
    type: 'bar',
    data: {
      labels: sortedScore.map(d => d.name),
      datasets: [{
        data: sortedScore.map(d => d.score),
        backgroundColor: sortedScore.map(d => {
          if (d.score >= 95) return '#10B981';
          if (d.score >= 88) return '#3B82F6';
          if (d.score >= 80) return '#6366F1';
          return '#94A3B8';
        }),
        borderRadius: 4,
        barThickness: 10
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) => `Score: ${ctx.raw}%`
          }
        }
      },
      scales: {
        x: {
          min: 50,
          max: 100,
          grid: { color: 'rgba(0, 0, 0, 0.04)' },
          ticks: { color: '#64748B', callback: v => v + '%' }
        },
        y: {
          grid: { display: false },
          ticks: { color: '#1E293B', font: { weight: 600, size: 10 } }
        }
      }
    }
  });

  // Time Duration Bar
  const timeCtx = document.getElementById('chart-time').getContext('2d');
  const sortedTime = [...dataToRender].sort((a, b) => a.seconds - b.seconds);

  if (chartTime) chartTime.destroy();
  chartTime = new Chart(timeCtx, {
    type: 'bar',
    data: {
      labels: sortedTime.map(d => d.name),
      datasets: [{
        data: sortedTime.map(d => +(d.seconds / 60).toFixed(2)),
        backgroundColor: sortedTime.map(d => {
          if (d.seconds <= 220) return '#10B981';
          if (d.seconds <= 360) return '#3B82F6';
          if (d.seconds <= 500) return '#F59E0B';
          return '#EC4899';
        }),
        borderRadius: 4,
        barThickness: 10
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) => {
              const item = sortedTime[ctx.dataIndex];
              return `Time: ${item.timeStr} (${item.seconds}s)`;
            }
          }
        }
      },
      scales: {
        x: {
          title: { display: true, text: 'Minutes (Lower is faster)', color: '#64748B' },
          grid: { color: 'rgba(0, 0, 0, 0.04)' },
          ticks: { color: '#64748B', callback: v => v + 'm' }
        },
        y: {
          grid: { display: false },
          ticks: { color: '#1E293B', font: { weight: 600, size: 10 } }
        }
      }
    }
  });

  // Value ROI Index Chart
  const roiCtx = document.getElementById('chart-roi').getContext('2d');
  const sortedRoi = [...dataToRender].sort((a, b) => b.roi - a.roi);

  if (chartRoi) chartRoi.destroy();
  chartRoi = new Chart(roiCtx, {
    type: 'bar',
    data: {
      labels: sortedRoi.map(d => d.name),
      datasets: [{
        data: sortedRoi.map(d => d.roi),
        backgroundColor: sortedRoi.map(d => {
          if (d.roi >= 5000) return '#10B981';
          if (d.roi >= 1000) return '#06B6D4';
          if (d.roi >= 400) return '#6366F1';
          return '#94A3B8';
        }),
        borderRadius: 4,
        barThickness: 10
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) => {
              const item = sortedRoi[ctx.dataIndex];
              return `Points / $: ${item.roi.toLocaleString()}`;
            }
          }
        }
      },
      scales: {
        x: {
          type: 'logarithmic',
          title: { display: true, text: 'Score Points per $1 (Log Scale)', color: '#64748B' },
          grid: { color: 'rgba(0, 0, 0, 0.04)' },
          ticks: {
            color: '#64748B',
            callback: (val) => [100, 500, 1000, 5000, 10000].includes(val) ? val.toLocaleString() : null
          }
        },
        y: {
          grid: { display: false },
          ticks: { color: '#1E293B', font: { weight: 600, size: 10 } }
        }
      }
    }
  });
}

/**
 * Render Leaderboard Table
 */
function renderTable(models) {
  const tbody = document.getElementById('table-body');
  
  const sorted = [...models].sort((a, b) => {
    let valA, valB;
    if (currentSortCol === 'rank' || currentSortCol === 'score') {
      valA = a.score; valB = b.score;
    } else if (currentSortCol === 'name') {
      return currentSortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
    } else if (currentSortCol === 'cost') {
      valA = a.cost; valB = b.cost;
    } else if (currentSortCol === 'time') {
      valA = a.seconds; valB = b.seconds;
    } else if (currentSortCol === 'roi') {
      valA = a.roi; valB = b.roi;
    }

    return currentSortAsc ? (valA - valB) : (valB - valA);
  });

  const scoreSortedIds = [...BENCHMARK_DATA].sort((a, b) => b.score - a.score).map(d => d.id);

  tbody.innerHTML = sorted.map(model => {
    const rank = scoreSortedIds.indexOf(model.id) + 1;
    let rankBadgeClass = "rank-badge";
    if (rank === 1) rankBadgeClass += " rank-1";
    else if (rank === 2) rankBadgeClass += " rank-2";
    else if (rank === 3) rankBadgeClass += " rank-3";

    return `
      <tr onclick="openModal('${model.id}')" style="cursor: pointer;">
        <td><span class="${rankBadgeClass}">#${rank}</span></td>
        <td style="font-weight: 700; color: #0F172A;">${model.name}</td>
        <td class="mono-font text-emerald"><strong>${model.score.toFixed(2)}%</strong></td>
        <td class="mono-font">$${model.cost.toFixed(model.cost < 0.01 ? 4 : 3)}</td>
        <td class="mono-font">${model.timeStr}</td>
        <td class="mono-font" style="color: #6366F1;">${model.roi.toLocaleString()}</td>
        <td style="text-align: right;">
          <button class="action-btn-sm" onclick="event.stopPropagation(); openModal('${model.id}')">Details</button>
        </td>
      </tr>
    `;
  }).join('');
}

/**
 * Render Wishlist
 */
function renderWishlist() {
  const modelCont = document.getElementById('models-wishlist-container');
  const taskCont = document.getElementById('tasks-wishlist-container');
  if (!modelCont || !taskCont) return;

  modelCont.innerHTML = COMMUNITY_MODELS.map(m => `
    <div class="wishlist-item-card">
      <div class="wishlist-info-wrap">
        <div class="wishlist-item-title">${m.name} <span class="status-badge badge-blue">${m.provider}</span></div>
        <div class="wishlist-item-sub">${m.type} &bull; ${m.notes}</div>
      </div>
      <button class="upvote-btn ${m.upvoted ? 'upvoted' : ''}" onclick="toggleUpvote('${m.id}', 'model')">
        ▲ ${m.votes}
      </button>
    </div>
  `).join('');

  taskCont.innerHTML = COMMUNITY_TASKS.map(t => `
    <div class="wishlist-item-card">
      <div class="wishlist-info-wrap">
        <div class="wishlist-item-title">${t.title} <span class="status-badge badge-emerald">${t.domain}</span></div>
        <div class="wishlist-item-sub">${t.diff} &bull; ${t.notes}</div>
      </div>
      <button class="upvote-btn ${t.upvoted ? 'upvoted' : ''}" onclick="toggleUpvote('${t.id}', 'task')">
        ▲ ${t.votes}
      </button>
    </div>
  `).join('');

  document.getElementById('model-count-badge').textContent = `${COMMUNITY_MODELS.length}`;
  document.getElementById('task-count-badge').textContent = `${COMMUNITY_TASKS.length}`;
}

/**
 * Asynchronously Dispatch Discord Webhook
 */
async function postToDiscordWebhook(payload) {
  try {
    await fetch(DISCORD_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
  } catch (err) {
    console.warn("Discord webhook error:", err);
  }
}

/**
 * Handle Upvoting Wishlist Items
 */
function toggleUpvote(id, type) {
  if (type === 'model') {
    const item = COMMUNITY_MODELS.find(m => m.id === id);
    if (item) {
      item.upvoted = !item.upvoted;
      item.votes += item.upvoted ? 1 : -1;
    }
  } else {
    const item = COMMUNITY_TASKS.find(t => t.id === id);
    if (item) {
      item.upvoted = !item.upvoted;
      item.votes += item.upvoted ? 1 : -1;
    }
  }
  renderWishlist();
  showToast('Vote recorded!');
}

/**
 * Handle Model Suggestion Form Submission
 */
function handleModelSuggestion(e) {
  e.preventDefault();
  const name = document.getElementById('input-model-name').value.trim();
  const provider = document.getElementById('input-model-provider').value.trim() || 'Community';
  const type = document.getElementById('input-model-type').value;
  const notes = document.getElementById('input-model-notes').value.trim() || 'No notes provided';

  const newModel = {
    id: `cm-${Date.now()}`,
    name: name,
    provider: provider,
    type: type,
    notes: notes,
    votes: 1,
    upvoted: true
  };

  COMMUNITY_MODELS.unshift(newModel);
  document.getElementById('suggest-model-form').reset();
  renderWishlist();
  showToast(`"${name}" submitted to queue & Discord!`);

  // Discord webhook
  const discordPayload = {
    username: "Kodexa Suggestions Bot",
    embeds: [{
      title: "🆕 Model Suggestion",
      color: 2450411,
      fields: [
        { name: "Model", value: `**${name}**`, inline: true },
        { name: "Provider", value: provider, inline: true },
        { name: "Type", value: type, inline: true },
        { name: "Notes", value: notes, inline: false }
      ],
      footer: { text: "Kodexa Web Portal" },
      timestamp: new Date().toISOString()
    }]
  };
  postToDiscordWebhook(discordPayload);
}

/**
 * Handle Task Suggestion Form Submission
 */
function handleTaskSuggestion(e) {
  e.preventDefault();
  const title = document.getElementById('input-task-title').value.trim();
  const domain = document.getElementById('input-task-domain').value;
  const diff = document.getElementById('input-task-diff').value;
  const notes = document.getElementById('input-task-desc').value.trim() || 'No description provided';

  const newTask = {
    id: `ct-${Date.now()}`,
    title: title,
    domain: domain,
    diff: diff,
    notes: notes,
    votes: 1,
    upvoted: true
  };

  COMMUNITY_TASKS.unshift(newTask);
  document.getElementById('suggest-task-form').reset();
  renderWishlist();
  showToast(`"${title}" submitted to backlog & Discord!`);

  // Discord webhook
  const discordPayload = {
    username: "Kodexa Suggestions Bot",
    embeds: [{
      title: "🛠️ Task Proposal",
      color: 1095937,
      fields: [
        { name: "Task Title", value: `**${title}**`, inline: true },
        { name: "Category", value: domain, inline: true },
        { name: "Difficulty", value: diff, inline: true },
        { name: "Description", value: notes, inline: false }
      ],
      footer: { text: "Kodexa Web Portal" },
      timestamp: new Date().toISOString()
    }]
  };
  postToDiscordWebhook(discordPayload);
}

/**
 * Handle Column Header Sort
 */
function sortTable(col) {
  if (currentSortCol === col) {
    currentSortAsc = !currentSortAsc;
  } else {
    currentSortCol = col;
    currentSortAsc = (col === 'cost' || col === 'time');
  }

  ['rank', 'name', 'score', 'cost', 'time', 'roi'].forEach(c => {
    const el = document.getElementById(`sort-${c}`);
    if (el) el.textContent = '';
  });
  const activeSortEl = document.getElementById(`sort-${col}`);
  if (activeSortEl) {
    activeSortEl.textContent = currentSortAsc ? '▲' : '▼';
  }

  handleTableSearch(document.getElementById('leaderboard-search').value);
}

/**
 * Live Table Search Filter
 */
function handleTableSearch(query) {
  const q = query.trim().toLowerCase();
  const filtered = BENCHMARK_DATA.filter(d => 
    d.name.toLowerCase().includes(q) || 
    d.tier.toLowerCase().includes(q)
  );
  renderTable(filtered);
}

/**
 * Modal Details Dialog
 */
function openModal(modelId) {
  selectedModelIdForModal = modelId;
  const model = BENCHMARK_DATA.find(d => d.id === modelId);
  if (!model) return;

  document.getElementById('modal-model-name').textContent = model.name;
  document.getElementById('modal-model-score').textContent = `${model.score.toFixed(2)}%`;
  document.getElementById('modal-model-cost').textContent = `$${model.cost.toFixed(model.cost < 0.01 ? 4 : 3)}`;
  document.getElementById('modal-model-time').textContent = `${model.timeStr} (${model.seconds}s)`;
  document.getElementById('modal-model-roi').textContent = `${model.roi.toLocaleString()}`;
  document.getElementById('modal-model-summary').textContent = model.summary;

  const modal = document.getElementById('model-modal');
  modal.showModal();
}

function closeModal() {
  const modal = document.getElementById('model-modal');
  modal.close();
}

function compareWithThisModel() {
  if (selectedModelIdForModal) {
    document.getElementById('select-model-a').value = selectedModelIdForModal;
    closeModal();
    switchView('compare');
    updateComparison();
  }
}

/**
 * Head-to-Head Comparator
 */
function populateComparatorSelects() {
  const selectA = document.getElementById('select-model-a');
  const selectB = document.getElementById('select-model-b');

  const options = BENCHMARK_DATA.map(d => `<option value="${d.id}">${d.name}</option>`).join('');
  selectA.innerHTML = options;
  selectB.innerHTML = options;

  selectA.value = "mimo-v2-5-pro";
  selectB.value = "cursor-grok-4-6";
}

function updateComparison() {
  const idA = document.getElementById('select-model-a').value;
  const idB = document.getElementById('select-model-b').value;

  const modelA = BENCHMARK_DATA.find(d => d.id === idA) || BENCHMARK_DATA[0];
  const modelB = BENCHMARK_DATA.find(d => d.id === idB) || BENCHMARK_DATA[1];

  const scoreDiff = modelA.score - modelB.score;
  const costDiff = modelA.cost - modelB.cost;
  const timeDiff = modelA.seconds - modelB.seconds;

  const container = document.getElementById('diff-metrics-container');
  container.innerHTML = `
    <div class="diff-box-item">
      <div class="diff-box-header">
        <span>Score</span>
        <span class="delta-tag ${scoreDiff >= 0 ? 'delta-good' : 'delta-bad'}">${scoreDiff >= 0 ? '+' : ''}${scoreDiff.toFixed(2)}%</span>
      </div>
      <div class="diff-box-values">
        <span class="val-a">${modelA.score}%</span>
        <span class="val-b">${modelB.score}%</span>
      </div>
    </div>

    <div class="diff-box-item">
      <div class="diff-box-header">
        <span>Cost (21 tasks)</span>
        <span class="delta-tag ${costDiff <= 0 ? 'delta-good' : 'delta-bad'}">${costDiff <= 0 ? '-' : '+'}$${Math.abs(costDiff).toFixed(4)}</span>
      </div>
      <div class="diff-box-values">
        <span class="val-a">$${modelA.cost}</span>
        <span class="val-b">$${modelB.cost}</span>
      </div>
    </div>

    <div class="diff-box-item">
      <div class="diff-box-header">
        <span>Time</span>
        <span class="delta-tag ${timeDiff <= 0 ? 'delta-good' : 'delta-bad'}">${timeDiff <= 0 ? '-' : '+'}${Math.abs(timeDiff)}s</span>
      </div>
      <div class="diff-box-values">
        <span class="val-a">${modelA.timeStr}</span>
        <span class="val-b">${modelB.timeStr}</span>
      </div>
    </div>

    <div class="diff-box-item">
      <div class="diff-box-header">
        <span>Score / $</span>
        <span class="delta-tag ${modelA.roi >= modelB.roi ? 'delta-good' : 'delta-bad'}">${modelA.roi >= modelB.roi ? '+' : ''}${(modelA.roi - modelB.roi).toLocaleString()}</span>
      </div>
      <div class="diff-box-values">
        <span class="val-a">${modelA.roi.toLocaleString()}</span>
        <span class="val-b">${modelB.roi.toLocaleString()}</span>
      </div>
    </div>
  `;

  // Radar
  const normalizeScore = s => Math.max(0, Math.min(100, ((s - 60) / 40) * 100));
  const normalizeCost = c => Math.max(0, Math.min(100, (1 - (c / 0.45)) * 100));
  const normalizeSpeed = sec => Math.max(0, Math.min(100, (1 - ((sec - 117) / (728 - 117))) * 100));
  const normalizeRoi = r => Math.max(0, Math.min(100, (Math.log10(r) - 2) / 2.2 * 100));

  const radarDataA = [
    normalizeScore(modelA.score),
    normalizeCost(modelA.cost),
    normalizeSpeed(modelA.seconds),
    normalizeRoi(modelA.roi),
    modelA.score >= 90 ? 95 : 65
  ];

  const radarDataB = [
    normalizeScore(modelB.score),
    normalizeCost(modelB.cost),
    normalizeSpeed(modelB.seconds),
    normalizeRoi(modelB.roi),
    modelB.score >= 90 ? 95 : 65
  ];

  const radarCtx = document.getElementById('chart-radar').getContext('2d');
  if (chartRadar) chartRadar.destroy();

  chartRadar = new Chart(radarCtx, {
    type: 'radar',
    data: {
      labels: ['Typing', 'Cost Savings', 'Speed', 'Points / $', 'Metatables'],
      datasets: [
        {
          label: modelA.name,
          data: radarDataA,
          backgroundColor: 'rgba(37, 99, 235, 0.15)',
          borderColor: '#2563EB',
          borderWidth: 2,
          pointBackgroundColor: '#2563EB'
        },
        {
          label: modelB.name,
          data: radarDataB,
          backgroundColor: 'rgba(124, 58, 237, 0.15)',
          borderColor: '#7C3AED',
          borderWidth: 2,
          pointBackgroundColor: '#7C3AED'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        r: {
          min: 0,
          max: 100,
          ticks: { display: false },
          grid: { color: '#E2E8F0' },
          angleLines: { color: '#E2E8F0' },
          pointLabels: { color: '#334155', font: { size: 10.5, weight: 600 } }
        }
      },
      plugins: {
        legend: {
          position: 'top',
          labels: { color: '#0F172A', usePointStyle: true, boxWidth: 8, font: { weight: 600 } }
        }
      }
    }
  });
}

/**
 * Cost Calculator
 */
function updateEstimates(taskCount) {
  const count = parseInt(taskCount);
  document.getElementById('tasks-display').textContent = `${count.toLocaleString()} tasks`;

  const bundles = count / 21;
  const container = document.getElementById('cost-estimate-container');

  const sortedByEstCost = [...BENCHMARK_DATA].sort((a, b) => (a.cost * bundles) - (b.cost * bundles));

  container.innerHTML = sortedByEstCost.map(model => {
    const monthlyCost = (model.cost * bundles).toFixed(2);
    const totalHours = ((model.seconds * count) / 3600).toFixed(1);

    return `
      <div class="estimate-row-item">
        <div>
          <div class="estimate-model-title">${model.name}</div>
          <span class="status-badge ${model.score >= 95 ? 'badge-emerald' : 'badge-blue'}">${model.score}% Score</span>
        </div>
        <div style="text-align: right;">
          <div class="estimate-cost-tag">$${parseFloat(monthlyCost).toLocaleString()} /mo</div>
          <div class="estimate-hours-sub">~${totalHours} wait hrs</div>
        </div>
      </div>
    `;
  }).join('');
}

function setVolumePreset(volume) {
  const slider = document.getElementById('tasks-slider');
  slider.value = volume;
  
  document.querySelectorAll('.quick-presets-strip .preset-pill').forEach(b => b.classList.remove('active'));
  event.target.classList.add('active');
  
  updateEstimates(volume);
}

/**
 * Export JSON Data
 */
function exportDataJSON() {
  const exportPayload = {
    benchmark: "Kodexa Benchmarks",
    version: "2.4",
    evaluationDate: "2026-08",
    tasksCount: 21,
    modelsCount: BENCHMARK_DATA.length,
    models: BENCHMARK_DATA,
    wishlistModels: COMMUNITY_MODELS,
    wishlistTasks: COMMUNITY_TASKS
  };

  const jsonStr = JSON.stringify(exportPayload, null, 2);
  const blob = new Blob([jsonStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "kodexa_benchmarks_results.json";
  a.click();
  URL.revokeObjectURL(url);
  showToast('JSON Dataset exported');
}

/**
 * UI Helpers
 */
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (toast) {
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 2500);
  }
}
