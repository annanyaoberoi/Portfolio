// Capability matrix — evidence, not scores. Domains follow the resume's
// skill categories; each row cross-references the case file that proves it.
export const matrix = [
  {
    domain: 'Cybersecurity & Threat Detection',
    tools: 'Network Security · Wazuh · Threat Detection · MITRE ATT&CK',
    caseNum: '02',
    caseSlug: 'wazuh-siem-homelab',
  },
  {
    domain: 'AI & LLM Security',
    tools: 'NLP · input classification · adversarial pattern detection',
    caseNum: '01',
    caseSlug: 'promptshield',
  },
  {
    domain: 'Languages & CS Core',
    tools: 'Python · Java · C++ · SQL · Data Structures · OOP',
    caseNum: '04',
    caseSlug: 'bank-management-system',
  },
  {
    domain: 'Data & BI',
    tools: 'Power BI · Excel · MySQL · Data Visualization',
    caseNum: '05',
    caseSlug: 'powerbi-analytics-dashboard',
  },
  {
    domain: 'Machine Learning & NLP',
    tools: 'scikit-learn · TF-IDF · Python · Google Colab',
    caseNum: '03',
    caseSlug: 'fake-news-detection',
  },
]

export const alsoEquipped =
  'GCP · Git/GitHub · DBMS · Software Engineering · Data Analysis · Excel'
