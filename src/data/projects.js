// Mission-file project data. Add/edit projects here — pages render from this list.
// `featured: true` projects appear on /projects. Detail copy (objectives/process/
// results) was expanded from resume bullets — review and adjust freely.
// TODO: replace '#' demo/repo links with real URLs.

export const projects = [
  {
    slug: 'web-app-vulnerability-assessment',
    num: '01',
    name: 'VULNSCOPE',
    subtitle: 'Web Application Vulnerability Assessment',
    featured: true,
    difficulty: 'HIGH 8.1',
    diffColor: '#FFC15E',
    pitch:
      'Flask web app built, attacked, and hardened — full OWASP ZAP assessment with documented findings.',
    tech: ['Python', 'Flask', 'OWASP ZAP'],
    imgLabel: 'ZAP SCAN REPORT — alerts triaged by risk level',
    role: 'Solo builder & assessor',
    stack: 'Python, Flask, OWASP ZAP, HTML',
    status: 'COMPLETE — REPORT FILED',
    objectives: [
      'Build a Flask web application with login functionality as a realistic attack surface',
      'Run automated + manual vulnerability scans with OWASP ZAP',
      'Document findings the way a security team would consume them',
    ],
    process:
      'Built the target app first — login flow, session handling, form inputs — then turned OWASP ZAP on it with spidering and active scanning. Triaged every alert in the scan report, separated true positives from noise, and wrote up each finding with its risk level and remediation.',
    results: [
      'Full vulnerability assessment executed across the app surface',
      'Findings documented with severity ratings and fixes',
      'Hands-on OWASP methodology, from recon to report',
    ],
    demo: '#',
    repo: '#',
  },
  {
    slug: 'smart-parking-allocation',
    num: '02',
    name: 'GRIDLOCK',
    subtitle: 'Smart Parking Allocation System',
    featured: true,
    difficulty: 'MEDIUM 6.4',
    diffColor: '#3DF58C',
    pitch:
      "Dijkstra's algorithm in C routing drivers to the nearest open parking slot in real time.",
    tech: ['C', 'Data Structures', 'Graphs'],
    imgLabel: 'GRAPH ROUTING — shortest path across parking nodes',
    role: 'Solo builder',
    stack: 'C, adjacency-matrix graphs, Dijkstra',
    status: 'COMPLETE — v1.0',
    objectives: [
      'Model a parking complex as a weighted graph of nodes and lanes',
      'Compute shortest paths to open slots with Dijkstra on an adjacency matrix',
      'Return nearest-slot routes fast enough for real-time allocation',
    ],
    process:
      'Represented the lot as an adjacency-matrix graph in pure C, then implemented Dijkstra from scratch — no libraries — to compute shortest paths across parking nodes. Tuned the slot-selection logic so the system picks the nearest free slot and the optimal route to it in one pass.',
    results: [
      'Real-time nearest-slot detection over the full graph',
      'Optimized route selection with hand-rolled Dijkstra',
      'Core DSA — graphs, priority scans, matrices — applied to a physical problem',
    ],
    demo: '#',
    repo: '#',
  },
  {
    slug: 'fake-news-detection',
    num: '03',
    name: 'TRUTHSIEVE',
    subtitle: 'Fake News Detection System',
    featured: true,
    difficulty: 'MEDIUM 5.8',
    diffColor: '#3DF58C',
    pitch:
      'NLP classifier that separates fake news from real using TF-IDF and scikit-learn.',
    tech: ['Python', 'ML', 'NLP'],
    imgLabel: 'CLASSIFIER PIPELINE — TF-IDF vectors to verdict',
    role: 'Solo builder',
    stack: 'Python, scikit-learn, TF-IDF, Google Colab',
    status: 'COMPLETE — NOTEBOOK',
    objectives: [
      'Turn raw news text into features a model can reason about',
      'Train a classifier that flags fake articles reliably',
      'Keep the whole pipeline reproducible in a notebook',
    ],
    process:
      'Cleaned and vectorized the corpus with TF-IDF, then trained and compared scikit-learn classifiers on the labeled dataset. Iterated on preprocessing — stopwords, n-grams, feature counts — until the confusion matrix looked honest, all reproducible end-to-end in Google Colab.',
    results: [
      'Working fake-vs-real text classifier on labeled news data',
      'Full NLP pipeline: preprocessing → TF-IDF → model → evaluation',
      'Foundation for the AI & ML specialization coursework',
    ],
    demo: '#',
    repo: '#',
  },
  {
    slug: 'bank-management-system',
    num: '04',
    name: 'LEDGERLOCK',
    subtitle: 'Bank Management System',
    featured: false,
    difficulty: 'MEDIUM 5.5',
    diffColor: '#3DF58C',
    pitch:
      'Full-stack banking app — Python HTTP server, MySQL backend, HTML/CSS/JS front end.',
    tech: ['Python', 'MySQL', 'HTML/CSS'],
    imgLabel: 'BANKING UI — accounts, deposits, statements',
    role: 'Solo builder',
    stack: 'Python HTTP server, MySQL, HTML, CSS, JS',
    status: 'COMPLETE — v1.0',
    objectives: [
      'Ship a working full-stack app with a hand-rolled Python HTTP server',
      'Persist accounts and transactions in MySQL',
      'Cover the core banking flows end to end',
    ],
    process:
      'Wired a Python HTTP server to a MySQL backend and a plain HTML/CSS/JS front end — no frameworks — handling account creation, deposits, withdrawals, balance checks, and statement generation with proper transactional updates.',
    results: [
      'Complete account lifecycle: create, transact, statement',
      'Real SQL schema design and query work',
      'Full-stack plumbing understood from socket to screen',
    ],
    demo: '#',
    repo: '#',
  },
  {
    slug: 'powerbi-analytics-dashboard',
    num: '05',
    name: 'KPIRADAR',
    subtitle: 'Power BI Data Analytics Dashboard',
    featured: false,
    difficulty: 'MEDIUM 5.0',
    diffColor: '#3DF58C',
    pitch:
      'Interactive Power BI dashboard tracking KPIs across Blinkit grocery sales data.',
    tech: ['Power BI', 'Excel'],
    imgLabel: 'BI DASHBOARD — slicers, KPIs, revenue trends',
    role: 'Solo analyst',
    stack: 'Power BI, Excel, DAX',
    status: 'COMPLETE — PUBLISHED',
    objectives: [
      'Model Blinkit grocery sales data for interactive analysis',
      'Track KPIs across product categories and revenue trends',
      'Make the dashboard explorable with dynamic slicers',
    ],
    process:
      'Cleaned the sales dataset in Excel, modeled it in Power BI, and built an interactive dashboard with dynamic slicers over product categories, revenue trends, and customer purchasing patterns.',
    results: [
      'Single-pane KPI view across the full sales dataset',
      'Dynamic slicing by category, trend, and customer pattern',
      'Data storytelling that non-analysts can navigate',
    ],
    demo: '#',
    repo: '#',
  },
]

export const featuredProjects = projects.filter((p) => p.featured)

export const getProject = (slug) => projects.find((p) => p.slug === slug)

export const getNextProject = (slug) => {
  const list = featuredProjects.some((p) => p.slug === slug) ? featuredProjects : projects
  const idx = list.findIndex((p) => p.slug === slug)
  return list[(idx + 1) % list.length]
}
