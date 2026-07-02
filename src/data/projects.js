// Mission-file project data. Add/edit projects here — pages render from this list.
// `featured: true` projects appear on /projects. `banner` selects a custom SVG
// banner from src/components/ProjectBanner.jsx; projects without one fall back
// to the striped placeholder with `imgLabel`. Set `demo`/`repo` to null to hide
// that button on the detail page.

export const projects = [
  {
    slug: 'promptshield',
    num: '01',
    name: 'PROMPTSHIELD',
    subtitle: 'LLM Security Gateway',
    featured: true,
    banner: 'promptshield',
    difficulty: 'CRITICAL 9.1',
    diffColor: '#FF5C5C',
    pitch:
      'Cloudflare for LLMs — a layer between an app and its model that inspects every prompt and response in real time to block prompt injection, jailbreaks, and data exfiltration.',
    tech: ['Python', 'LLM Security', 'OWASP'],
    imgLabel: 'GATEWAY PIPELINE — prompt inspection flow',
    role: 'Solo builder',
    stack: 'Python, gateway middleware, demo shopbot app',
    status: 'IN PROGRESS — ACTIVE DEV',
    objectives: [
      'Sit between the app and the model: inspect every prompt and response in real time',
      'Block prompt injection, jailbreaks, and data exfiltration before they reach the LLM or the user',
      'Prove the layer against a realistic target — a demo shopbot wired through the gateway',
    ],
    process:
      'Started from the threat model, not the code — documented attack patterns and OWASP LLM risks first (THREAT_MODEL.md, attack_notes.md), then built the gateway middleware that filters traffic in both directions. A sample shopbot app runs behind the shield to test real attack payloads against it.',
    results: [
      'Working Python gateway inspecting prompts and responses in both directions',
      'Threat model and attack-pattern notes maintained alongside the code',
      'Live testbed: demo shopbot app running behind the shield',
    ],
    demo: null,
    repo: 'https://github.com/annanyaoberoi/PromptShield',
  },
  {
    slug: 'wazuh-siem-homelab',
    num: '02',
    name: 'WATCHTOWER',
    subtitle: 'Wazuh SIEM Homelab',
    featured: true,
    banner: 'wazuh',
    difficulty: 'HIGH 8.5',
    diffColor: '#FFC15E',
    pitch:
      'Full SIEM deployment on a local network — bare-metal and VM configurations, threat hunting, MITRE ATT&CK mapping, and compliance monitoring, the way a real SOC runs it.',
    tech: ['Wazuh', 'MITRE ATT&CK', 'DQL'],
    imgLabel: 'SOC DASHBOARD — alerts, hunts, compliance',
    role: 'Solo operator (built on AAI internship experience)',
    stack: 'Wazuh v4.14.1, VirtualBox OVA, Windows 11 agent, DQL',
    status: 'LIVE — MONITORING',
    objectives: [
      'Deploy Wazuh in two configurations: a bare-metal server and a VirtualBox OVA virtual machine',
      'Monitor a real endpoint with real-time alert analysis across severity levels',
      'Hunt threats with DQL queries and map findings to MITRE ATT&CK techniques',
    ],
    process:
      'Stood up the full SIEM twice — bare metal and OVA — with a Windows 11 agent reporting in. Ran active threat hunts via DQL (authentication failures, agent tampering, audit-log clearing — a classic evasion move), mapped detections to MITRE ATT&CK tactics, and ran CIS benchmark and PCI DSS compliance scans against the endpoint.',
    results: [
      'End-to-end SIEM operation: endpoint monitoring, alert triage, threat hunting',
      'Detections mapped across defense evasion, privilege escalation, and persistence tactics',
      'CIS benchmark and PCI DSS compliance monitoring — core SOC-analyst workflows',
    ],
    demo: null,
    repo: 'https://github.com/annanyaoberoi/wazuh_siem_homelab',
  },
  {
    slug: 'web-app-vulnerability-assessment',
    num: '03',
    name: 'VULNSCOPE',
    subtitle: 'Web Application Vulnerability Assessment',
    featured: true,
    banner: 'vulnscope',
    difficulty: 'HIGH 8.1',
    diffColor: '#FFC15E',
    pitch:
      'Secure coding practices proven under fire — a Flask app built defensively, then assessed with OWASP ZAP and every residual alert triaged.',
    tech: ['Python', 'Flask', 'OWASP ZAP'],
    imgLabel: 'ZAP SCAN REPORT — alerts triaged by risk level',
    role: 'Solo builder & assessor',
    stack: 'Python, Flask, MySQL-backed auth, OWASP ZAP',
    status: 'COMPLETE — REPORT FILED',
    objectives: [
      'Build a Flask web app with login functionality using secure coding practices from the start',
      'Run a full OWASP ZAP vulnerability assessment against it',
      'Triage every alert — separate real risk from scanner noise',
    ],
    process:
      'Built the target app defensively — parameterized queries, session handling — then turned OWASP ZAP on it with spidering and active scanning. Analyzed the full scan report: the SQL-injection alert proved a false positive against the parameterized queries, and low-confidence CSP/CSRF alerts were documented as non-exploitable.',
    results: [
      'Practical vulnerability assessment executed end to end with OWASP ZAP',
      'Residual alerts triaged — a case study in the limits of automated scanners',
      'Findings documented with confidence levels and contextual analysis',
    ],
    demo: null,
    repo: 'https://github.com/annanyaoberoi/Security_project',
  },
  {
    slug: 'smart-parking-allocation',
    num: '04',
    name: 'GRIDLOCK',
    subtitle: 'Smart Parking Allocation System',
    featured: false,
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
    demo: null,
    repo: null,
  },
  {
    slug: 'fake-news-detection',
    num: '05',
    name: 'TRUTHSIEVE',
    subtitle: 'Fake News Detection System',
    featured: false,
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
    demo: null,
    repo: null,
  },
  {
    slug: 'bank-management-system',
    num: '06',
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
    demo: null,
    repo: null,
  },
  {
    slug: 'powerbi-analytics-dashboard',
    num: '07',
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
    demo: null,
    repo: null,
  },
]

export const featuredProjects = projects.filter((p) => p.featured)

export const getProject = (slug) => projects.find((p) => p.slug === slug)

export const getNextProject = (slug) => {
  const list = featuredProjects.some((p) => p.slug === slug) ? featuredProjects : projects
  const idx = list.findIndex((p) => p.slug === slug)
  return list[(idx + 1) % list.length]
}
