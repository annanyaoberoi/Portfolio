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
    diffColor: '#FF6B6B',
    pitch:
      'An AI-powered security layer between an app and its LLM — detecting and filtering prompt injection and jailbreak attacks in real time through input classification and adversarial pattern detection.',
    tech: ['Python', 'NLP', 'Flask'],
    imgLabel: 'GATEWAY PIPELINE — prompt inspection flow',
    role: 'Solo builder',
    stack: 'Python, Flask, NLP classification, demo shopbot app',
    status: 'IN PROGRESS — ACTIVE DEV',
    objectives: [
      'Sit between the app and the model: inspect every prompt and response in real time',
      'Detect prompt injection and jailbreaks via input classification and adversarial pattern detection',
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
    diffColor: '#C9A227',
    pitch:
      'Full SIEM deployment on a local network — bare-metal and VM configurations, threat hunting, MITRE ATT&CK mapping, and compliance monitoring, the way a real SOC runs it.',
    tech: ['Wazuh', 'VirtualBox', 'MITRE ATT&CK', 'DQL'],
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
      'End-to-end SIEM operation: endpoint monitoring, alert triage, custom detection rules for network anomalies',
      'Detections mapped across defense evasion, privilege escalation, and persistence tactics',
      'CIS benchmark and PCI DSS compliance monitoring — core SOC-analyst workflows',
    ],
    demo: null,
    repo: 'https://github.com/annanyaoberoi/wazuh_siem_homelab',
  },
  {
    slug: 'fake-news-detection',
    num: '03',
    name: 'TRUTHSIEVE',
    subtitle: 'Fake News Detection System',
    featured: false,
    difficulty: 'MEDIUM 5.8',
    diffColor: '#8A92A6',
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
    num: '04',
    name: 'LEDGERLOCK',
    subtitle: 'Bank Management System',
    featured: false,
    difficulty: 'MEDIUM 5.5',
    diffColor: '#8A92A6',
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
    num: '05',
    name: 'KPIRADAR',
    subtitle: 'Power BI Data Analytics Dashboard',
    featured: false,
    difficulty: 'MEDIUM 5.0',
    diffColor: '#8A92A6',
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
