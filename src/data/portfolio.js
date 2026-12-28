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
    name: 'ISO 9001:2015 Awareness',
    issuer: 'CEFTWORKS',
    year: '2020',
    credentialId: 'No. QMS052020-0073',
    image: './images/iso-9001-2015-ceftworks.jpg',
    url: './images/iso-9001-2015-ceftworks.jpg',
  },
  {
    name: 'IATF 16949',
    issuer: null,
    year: null,
    credentialId: null,
    image: null,
    url: null,
  },
]

export const projects = [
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
    id: 'demo-scar',
    category: 'Interactive Dashboard',
    title: 'SCAR Dashboard — Plastic Components',
    company: 'Interactive Demo · Sample Data',
    tools: ['SCAR', 'KPI Tracking', 'Supplier Filter', 'HTML/JS'],
    image: null,
    demoUrl: './demos/scar-dashboard.html',
    context:
      'Interactive dashboard tracking supplier SCAR status, weekly issues, and overdue alerts (sample data).',
    process: [
      'Multi-supplier filter (SUP-A to SUP-E)',
      'Auto-calculates closure/overdue rates while excluding cancelled cases',
      'Stacked status chart by supplier and detailed SCAR table',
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
    id: 'demo-production',
    category: 'Interactive Dashboard',
    title: 'Production Line Monitoring Demo',
    company: 'Interactive Demo · Sample Data',
    tools: ['OEE', 'FPY', 'UPH', 'NG Tracking'],
    image: null,
    demoUrl: './demos/production-monitoring.html',
    context:
      'Shop-floor board monitoring 12 production lines by status (running, changeover, quality issue, stopped) with FPY, OEE, and NG defect drill-down.',
    process: [
      'Color-coded status grid across 12 production lines',
      'Interactive line detail drawer showing shift plan vs. actual variance',
      'Tracks UPH, FPY, OEE, and NG defect breakdown',
    ],
    result: 'Live interactive demo available',
  },
  {
    id: 'apqp-npi',
    category: 'APQP / PPAP',
    title: 'APQP for New Product Introduction',
    company: 'Techtronic Industries Vietnam (TTI)',
    tools: ['APQP', 'FMEA', 'PPAP'],
    image: null,
    context:
      'Led APQP for new product introductions with NPD/NPI, Production, Sourcing teams and suppliers.',
    process: [
      'Plan APQP with stakeholders',
      'Apply FMEA to identify risks',
      'Approve PPAP before mass production',
    ],
    result: null,
  },
  {
    id: 'supplier-audit',
    category: 'Audit',
    title: 'Supplier System & Process Audits',
    company: 'TTI · Fischer Asia',
    tools: ['QMS audit', 'Process audit', 'Supplier evaluation'],
    image: null,
    context:
      'Assessed new and existing suppliers for capability and capacity; evaluated supplier performance.',
    process: [
      'System (QMS) and process audits',
      'Supplier performance evaluation',
      'Drive QMS improvement',
    ],
    result: null,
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
    title: 'Supplier Quality Data Analysis',
    company: 'Fischer Asia (Vietnam)',
    tools: ['7 QC Tools'],
    image: null,
    context:
      'Analyzed supplier quality data to identify potential risks.',
    process: [
      'Collect and analyze quality data',
      'Identify potential risks',
      'Plan preventive actions',
    ],
    result: null,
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

// References: do not publish other people's phone numbers on a public website.
export const references = {
  note: 'References available upon request.',
}
