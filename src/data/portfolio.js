// =====================================================================
//  CENTRALIZED PORTFOLIO DATA (English-only)
//  - Empty/pending fields: set to null -> displays [To be added] when
//    showPlaceholders = true, or hides when showPlaceholders = false.
// =====================================================================

export const settings = {
  showPlaceholders: false, // false = hide any missing/pending fields
  enable3D: true, // false = always use static illustration instead of 3D
  sections: {
    about: true,
    skills: true,
    certifications: true,
    projects: true,
    experience: true,
    education: true,
    references: true,
    contact: true,
  },
}

export const profile = {
  name: 'Pham Thi Thanh Huong',
  title: 'Supplier Quality Engineer',
  tagline:
    'Ensuring quality of metal, plastic and assembly parts — from APQP/PPAP to mass production.',
  about:
    'Supplier Quality Engineer experienced in metal, plastic and assembly commodities. Skilled in APQP/PPAP, supplier audits and 8D root cause analysis, with a focus on supplier development and continuous improvement.',
  // Portrait photo: place file in public/ and set path e.g. '/avatar.jpg'. null = show initials.
  avatar: './images/avatar.jpg',
  location: 'Bien Hoa City, Dong Nai, Vietnam',
  highlights: [
    { value: '6+', label: 'Years in quality (since Oct 2020)' },
    { value: '3', label: 'Manufacturing companies' },
    { value: '3', label: 'Commodities: metal, plastic, assembly' },
  ],
}

export const contact = {
  email: 'phamthithanhhuong2512@gmail.com',
  phone: '0913510071',
  cvUrl: './cv.pdf',
  socials: [
    { label: 'LinkedIn', url: null },
  ],
}

export const skills = [
  {
    group: 'Supplier Quality',
    items: ['APQP', 'PPAP', 'FMEA', 'Supplier audit (QMS & process)', 'SCAR / CAPA'],
  },
  {
    group: 'Problem Solving',
    items: ['8D', '7 QC Tools', '5 Why', 'Fishbone'],
  },
  {
    group: 'Data & Tools',
    items: ['Power BI (PBI)', 'AI Tools'],
  },
  {
    group: 'Soft Skills',
    items: ['Negotiation', 'Cross-functional teamwork', 'Time management'],
  },
  {
    group: 'Languages',
    items: ['English (700)', 'Chinese (communication)'],
  },
]

export const certifications = [
  {
    name: 'Microsoft Power BI for Data Visualization and Analysis',
    issuer: 'Gitiho.com',
    year: '2026',
    credentialId: 'ID: gLXoR_QKtIY9Z8Bep07MnPz6v2fa',
    image: './images/power-bi-gitiho.jpg',
    url: './images/power-bi-gitiho.jpg',
  },
  {
    name: 'ISO 9001:2015 Awareness',
    issuer: 'CEFTWORKS',
    year: '2020',
    credentialId: 'No. QMS052020-0073',
    image: './images/iso-9001-2015-ceftworks.jpg',
    url: './images/iso-9001-2015-ceftworks.jpg',
  },
  {
    name: 'IATF 16949',
    issuer: 'Internal certificate',
    year: 'Jun 2021',
    credentialId: null,
    image: null,
    url: null,
  },
]

export const projects = [
  {
    id: 'supplier-quality-management',
    category: 'Interactive Dashboard',
    title: 'Supplier Quality Management',
    company: 'Interactive Demo · Anonymized Data',
    tools: ['SCAR Summary', 'Weekly Issue', 'SQE Report', 'Plastic Commodity'],
    image: null,
    demoUrl: './demos/supplier-quality-management.html',
    context:
      'Unified Supplier Quality Management portal for Plastic Commodity combining interactive SCAR Summary and Weekly Issue Summary dashboards (2026–2027, anonymized data).',
    process: [
      'Centralized SQE Report hub providing quick navigation between SCAR tracking and weekly quality issue reports',
      'SCAR Summary module: overview KPIs, monthly trends, repeat issues, pending/overdue aging, and PIC workload',
      'Weekly Issue Summary module: defect rate trends, anonymized supplier ranking, defect categories, and Excel (.xlsx) upload',
    ],
    result: 'Live interactive portal available',
  },
  {
    id: 'demo-weekly-plastic',
    category: 'Interactive Dashboard',
    title: 'Weekly Issue Dashboard — Plastic Commodity',
    company: 'Interactive Demo · Anonymized Data',
    tools: ['Weekly Trend', 'Defect Rate', 'Repeat Cases', 'Excel Upload'],
    image: null,
    demoUrl: './demos/weekly-issue-plastic.html',
    context:
      'Interactive 2026–2027 weekly quality issue dashboard for plastic components tracking defect rates, top suppliers (anonymized A–AP), repeat cases, and detection points.',
    process: [
      'Multi-dimensional filtering by year, month, week, PIC, product type, detection point, defect category, and anonymized supplier (Supplier A–AP)',
      'Weekly issue trend chart (case volume vs. defect rate), top 10 supplier ranking, and week-over-week comparison',
      'Repeat case tracking (same supplier & part no.), searchable issue table, and client-side Excel (.xlsx) upload for 2026 & 2027',
    ],
    result: 'Live interactive demo available',
  },
  {
    id: 'demo-project',
    category: 'Interactive Dashboard',
    title: 'Quality Project Management Dashboard',
    company: 'Interactive Demo · Sample Data',
    tools: ['Project Tracking', 'Milestones', 'Gantt Chart', 'Risk Log'],
    image: null,
    demoUrl: './demos/project-dashboard.html',
    context:
      'Portfolio dashboard tracking quality improvement projects (plastic QC, chargeback reduction, supplier audits) with milestones and Gantt timeline.',
    process: [
      'Executive KPI overview and project progress cards',
      'Drill-down view for milestones, risks, and task status',
      'Gantt schedule bar highlighting 2-week pre-deadline windows',
    ],
    result: 'Live interactive demo available',
  },
  {
    id: 'apqp-npi',
    category: 'APQP / PPAP',
    title: 'APQP for New Product Introduction',
    company: 'Techtronic Industries Vietnam (TTI)',
    tools: ['APQP', 'FMEA', 'PPAP'],
    image: './images/apqp-553418-cover.png',
    demoUrl: './demos/apqp-553418.pdf',
    context:
      'Led APQP for new product introductions with NPD/NPI, Production, Sourcing teams and suppliers. Sample: APQP plan for a plastic 21" Gen II Deck (P/N 553418001).',
    process: [
      'Plan APQP with stakeholders across 5 phases gated back from SOP',
      'Apply FMEA to identify key risks and proposed controls',
      'Track the 18-element PPAP package before mass production',
    ],
    result: 'APQP plan available (PDF)',
  },
  {
    id: '8d-scar',
    category: '8D / SCAR',
    title: 'Non-conformity Resolution with 8D & SCAR',
    company: 'Techtronic Industries Vietnam (TTI)',
    tools: ['8D', 'SCAR', '5 Why', 'Fishbone', '7 QC Tools'],
    image: null,
    demoUrl: './demos/scar-summary-plastic.html',
    context:
      'Resolved non-conformities from metal, plastic and assembly suppliers, supported by an interactive SCAR Summary dashboard tracking monthly trends, repeat issues, overdue aging, and PIC workload (anonymized data).',
    process: [
      'Issue SCAR to supplier and track on-time reply, overdue aging, and repeat cases',
      'Root cause analysis with 5 Why, Fishbone, and 7 QC Tools',
      'Verify corrective actions via 8D and monitor closure status across commodities',
    ],
    result: 'Live interactive SCAR dashboard available',
  },
  {
    id: 'supplier-data',
    category: 'Data Analysis',
    title: 'Supplier Quality Data Analytics',
    company: 'Plastic Supplier Scorecard · Nov 2026',
    tools: ['Supplier Scorecard', 'KPI Analysis', '7 QC Tools'],
    image: null,
    demoUrl: './demos/plastic-supplier-scorecard.html',
    context:
      'Analyzed supplier quality data to identify potential risks, presented as an interactive Plastic Supplier Scorecard (cut-off 30-Nov-2026).',
    process: [
      'Collect and analyze supplier quality data',
      'Score and rank plastic suppliers by quality performance',
      'Identify potential risks and plan preventive actions',
    ],
    result: 'Live interactive scorecard available',
  },
]

export const experience = [
  {
    period: 'Mar 2023 — Present',
    role: 'Supplier Quality Engineer & System Control',
    place: 'Techtronic Industries Vietnam (TTI) Co., Ltd',
    points: [
      'Lead APQP for new product introductions with NPD/NPI, Production, Sourcing teams and suppliers, applying FMEA and PPAP through to mass production',
      'Manage supplier quality for metal, plastic and assembly commodities',
      'Lead system and process audits, evaluate supplier performance and drive QMS improvement',
      'Resolve non-conformities through SCAR and 8D, using 7 QC Tools, 5 Why and Fishbone to verify root causes and corrective actions',
      'Strengthen supplier process control and inspection capability',
    ],
  },
  {
    period: 'May 2022 — Jan 2023',
    role: 'Supplier Quality Engineer & System Control',
    place: 'Fischer Asia (Vietnam) Co., Ltd',
    points: [
      'Audited new and existing suppliers to assess capability and capacity',
      'Partnered with suppliers to improve production processes and product quality',
      'Analyzed supplier quality data to identify potential risks and plan preventive actions',
    ],
  },
  {
    period: 'Oct 2020 — Apr 2022',
    role: 'Quality Technology Executive',
    place: 'Sailun (Vietnam) Co., Ltd',
    points: [
      'Ran product trials and first-launch follow-up, and prepared reports for mass production approval',
      'Investigated non-conformities with cross-functional teams to find root causes and protect production plans',
      'Joined the APQP team for new product development, meeting customer, ISO 9001:2015 and IATF 16949 requirements',
    ],
  },
]

export const education = [
  {
    school: 'Ho Chi Minh City University of Industry and Trade',
    major: 'Chemical Engineering',
    period: null,
    details: ['GPA: 3.04/4.0', 'English: 700'],
  },
]

export const references = {
  note: 'References available upon request.',
  items: [
    {
      name: 'Nguyen Dang Truong',
      role: 'Assistant Manager',
      phone: '0962418340',
    },
  ],
}
