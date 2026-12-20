// =====================================================================
//  FILE DỮ LIỆU TẬP TRUNG — chỉ cần sửa file này để thay nội dung.
//  - Văn bản song ngữ: { vi: '...', en: '...' }. Văn bản chung: 'chuỗi'.
//  - Trường chưa có dữ liệu: để null  → hiện nhãn [Cần bổ sung] (nếu showPlaceholders = true)
//                                      hoặc ẩn đi (nếu showPlaceholders = false).
//  - Nguồn: CV của Phạm Thị Thanh Hương. KHÔNG tự thêm số liệu không có trong CV.
// =====================================================================

export const settings = {
  defaultLang: 'vi', // 'vi' | 'en'
  showPlaceholders: true, // false = ẩn mọi trường/mục còn thiếu dữ liệu
  enable3D: true, // false = luôn dùng hình tĩnh thay cho 3D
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
  name: 'Phạm Thị Thanh Hương',
  nameEn: 'Pham Thi Thanh Huong',
  title: { vi: 'Kỹ sư Chất lượng Nhà cung cấp (SQE)', en: 'Supplier Quality Engineer' },
  tagline: {
    vi: 'Đảm bảo chất lượng linh kiện kim loại, nhựa và lắp ráp — từ APQP/PPAP đến sản xuất hàng loạt.',
    en: 'Ensuring quality of metal, plastic and assembly parts — from APQP/PPAP to mass production.',
  },
  about: {
    vi: 'Kỹ sư Chất lượng Nhà cung cấp có kinh nghiệm với các nhóm hàng kim loại, nhựa và lắp ráp. Thành thạo APQP/PPAP, audit nhà cung cấp và phân tích nguyên nhân gốc bằng 8D, tập trung vào phát triển nhà cung cấp và cải tiến liên tục.',
    en: 'Supplier Quality Engineer experienced in metal, plastic and assembly commodities. Skilled in APQP/PPAP, supplier audits and 8D root cause analysis, with a focus on supplier development and continuous improvement.',
  },
  // Ảnh chân dung: đặt file vào thư mục public/ rồi ghi đường dẫn, ví dụ '/avatar.jpg'. null = hiện chữ viết tắt.
  avatar: null,
  location: { vi: 'TP. Biên Hòa, Đồng Nai', en: 'Bien Hoa City, Dong Nai' },
  // Số liệu nổi bật: chỉ lấy từ CV. Thêm số thật vào đây nếu có.
  highlights: [
    { value: '6+', label: { vi: 'Năm kinh nghiệm chất lượng (từ 10/2020)', en: 'Years in quality (since Oct 2020)' } },
    { value: '3', label: { vi: 'Công ty sản xuất FDI', en: 'Manufacturing companies' } },
    { value: '3', label: { vi: 'Nhóm hàng: kim loại, nhựa, lắp ráp', en: 'Commodities: metal, plastic, assembly' } },
  ],
}

export const contact = {
  email: 'phamthithanhhuong2512@gmail.com',
  phone: '0913510071',
  // File CV: đặt vào public/cv.pdf. null = ẩn nút / hiện "CV đang cập nhật".
  cvUrl: '/cv.pdf',
  socials: [
    { label: 'LinkedIn', url: null },
  ],
}

export const skills = [
  { group: { vi: 'Chất lượng nhà cung cấp', en: 'Supplier Quality' }, items: ['APQP', 'PPAP', 'FMEA', 'Supplier audit (QMS & process)', 'SCAR / CAPA'] },
  { group: { vi: 'Giải quyết vấn đề', en: 'Problem Solving' }, items: ['8D', '7 QC Tools', '5 Why', 'Fishbone'] },
  { group: { vi: 'Kỹ năng mềm', en: 'Soft Skills' }, items: [{ vi: 'Đàm phán', en: 'Negotiation' }, { vi: 'Phối hợp liên phòng ban', en: 'Cross-functional teamwork' }, { vi: 'Quản lý thời gian', en: 'Time management' }] },
  { group: { vi: 'Ngoại ngữ', en: 'Languages' }, items: [{ vi: 'Tiếng Anh (700)', en: 'English (700)' }, { vi: 'Tiếng Trung giao tiếp', en: 'Chinese (communication)' }] },
]

// Chứng chỉ: CV chỉ ghi tên. Đơn vị cấp / năm / link xác minh để null cho tới khi có thông tin.
export const certifications = [
  { name: 'ISO 9001:2015', issuer: null, year: null, url: null },
  { name: 'IATF 16949', issuer: null, year: null, url: null },
]

// Case study theo chuẩn QA/QC: Bối cảnh → Quy trình → Kết quả.
// Bối cảnh & quy trình lấy từ CV; kết quả/số liệu để null — bổ sung số thật sau.
export const projects = [
  {
    id: 'demo-scar',
    category: { vi: 'Dashboard tương tác', en: 'Interactive Dashboard' },
    title: { vi: 'SCAR Dashboard — Linh kiện nhựa', en: 'SCAR Dashboard — Plastic Components' },
    company: 'Interactive Demo · Sample Data',
    tools: ['SCAR', 'KPI Tracking', 'Supplier Filter', 'HTML/JS'],
    image: null,
    demoUrl: '/demos/scar-dashboard.html',
    context: {
      vi: 'Dashboard tương tác theo dõi trạng thái SCAR theo từng nhà cung cấp, so sánh issue hàng tuần và cảnh báo quá hạn (bản tiếng Anh, dữ liệu mẫu).',
      en: 'Interactive dashboard tracking supplier SCAR status, weekly issues, and overdue alerts (sample data).',
    },
    process: {
      vi: [
        'Lọc đa nhà cung cấp (SUP-A đến SUP-E)',
        'Tự động tính tỷ lệ đóng/quá hạn và loại trừ case đã hủy khỏi tổng SCAR',
        'Biểu đồ trạng thái theo nhà cung cấp và bảng chi tiết SCAR',
      ],
      en: [
        'Multi-supplier filter (SUP-A to SUP-E)',
        'Auto-calculates closure/overdue rates while excluding cancelled cases',
        'Stacked status chart by supplier and detailed SCAR table',
      ],
    },
    result: { vi: 'Xem và tương tác trực tiếp ngay trên web', en: 'Live interactive demo available' },
  },
  {
    id: 'demo-project',
    category: { vi: 'Dashboard tương tác', en: 'Interactive Dashboard' },
    title: { vi: 'Dashboard Quản lý Dự án Chất lượng', en: 'Quality Project Management Dashboard' },
    company: 'Interactive Demo · Sample Data',
    tools: ['Project Tracking', 'Milestones', 'Gantt Chart', 'Risk Log'],
    image: null,
    demoUrl: '/demos/project-dashboard.html',
    context: {
      vi: 'Dashboard quản lý danh mục dự án cải tiến chất lượng (nhựa, giảm chargeback, audit NCC mới) kèm tiến độ, cột mốc và lịch công việc Gantt.',
      en: 'Portfolio dashboard tracking quality improvement projects (plastic QC, chargeback reduction, supplier audits) with milestones and Gantt timeline.',
    },
    process: {
      vi: [
        'Tổng quan KPI danh mục dự án và thanh tiến độ công việc',
        'Bấm vào từng dự án để xem cột mốc, rủi ro và danh sách công việc',
        'Biểu đồ Gantt hiển thị lịch trình 2 tuần trước hạn của từng hạng mục',
      ],
      en: [
        'Executive KPI overview and project progress cards',
        'Drill-down view for milestones, risks, and task status',
        'Gantt schedule bar highlighting 2-week pre-deadline windows',
      ],
    },
    result: { vi: 'Xem và tương tác trực tiếp ngay trên web', en: 'Live interactive demo available' },
  },
  {
    id: 'demo-production',
    category: { vi: 'Dashboard tương tác', en: 'Interactive Dashboard' },
    title: { vi: 'Demo Theo dõi Dây chuyền Sản xuất', en: 'Production Line Monitoring Demo' },
    company: 'Interactive Demo · Sample Data',
    tools: ['OEE', 'FPY', 'UPH', 'NG Tracking'],
    image: null,
    demoUrl: '/demos/production-monitoring.html',
    context: {
      vi: 'Bảng giám sát 12 dây chuyền sản xuất theo mã màu trạng thái (đang chạy, đổi model, lỗi chất lượng, dừng) cùng chi tiết FPY, OEE và lỗi NG.',
      en: 'Shop-floor board monitoring 12 production lines by status (running, changeover, quality issue, stopped) with FPY, OEE, and NG defect drill-down.',
    },
    process: {
      vi: [
        'Hiển thị trạng thái 12 dây chuyền theo mã màu trực quan',
        'Bấm vào từng dây chuyền để xem kế hoạch ca, sản lượng thực tế và chênh lệch',
        'Theo dõi chỉ số UPH, FPY, OEE và danh sách lỗi NG phát sinh',
      ],
      en: [
        'Color-coded status grid across 12 production lines',
        'Interactive line detail drawer showing shift plan vs. actual variance',
        'Tracks UPH, FPY, OEE, and NG defect breakdown',
      ],
    },
    result: { vi: 'Xem và tương tác trực tiếp ngay trên web', en: 'Live interactive demo available' },
  },
  {
    id: 'apqp-npi',
    category: 'APQP / PPAP',
    title: { vi: 'APQP cho sản phẩm mới (NPI)', en: 'APQP for New Product Introduction' },
    company: 'Techtronic Industries Vietnam (TTI)',
    tools: ['APQP', 'FMEA', 'PPAP'],
    image: null,
    context: {
      vi: 'Dẫn dắt APQP cho các sản phẩm mới cùng NPD/NPI, Sản xuất, Sourcing và nhà cung cấp.',
      en: 'Led APQP for new product introductions with NPD/NPI, Production, Sourcing teams and suppliers.',
    },
    process: {
      vi: ['Lập kế hoạch APQP cùng các bên liên quan', 'Áp dụng FMEA để nhận diện rủi ro', 'Duyệt hồ sơ PPAP trước sản xuất hàng loạt'],
      en: ['Plan APQP with stakeholders', 'Apply FMEA to identify risks', 'Approve PPAP before mass production'],
    },
    result: null,
  },
  {
    id: 'supplier-audit',
    category: 'Audit',
    title: { vi: 'Audit hệ thống & quy trình nhà cung cấp', en: 'Supplier System & Process Audits' },
    company: 'TTI · Fischer Asia',
    tools: ['QMS audit', 'Process audit', 'Supplier evaluation'],
    image: null,
    context: {
      vi: 'Đánh giá nhà cung cấp mới và hiện hữu về năng lực và công suất; theo dõi hiệu suất nhà cung cấp.',
      en: 'Assessed new and existing suppliers for capability and capacity; evaluated supplier performance.',
    },
    process: {
      vi: ['Audit hệ thống (QMS) và quy trình sản xuất', 'Đánh giá hiệu suất nhà cung cấp', 'Thúc đẩy cải tiến QMS'],
      en: ['System (QMS) and process audits', 'Supplier performance evaluation', 'Drive QMS improvement'],
    },
    result: null,
  },
  {
    id: '8d-scar',
    category: '8D / SCAR',
    title: { vi: 'Xử lý không phù hợp bằng 8D & SCAR', en: 'Non-conformity Resolution with 8D & SCAR' },
    company: 'Techtronic Industries Vietnam (TTI)',
    tools: ['8D', 'SCAR', '5 Why', 'Fishbone', '7 QC Tools'],
    image: null,
    context: {
      vi: 'Xử lý các vấn đề không phù hợp từ nhà cung cấp kim loại, nhựa và lắp ráp.',
      en: 'Resolved non-conformities from metal, plastic and assembly suppliers.',
    },
    process: {
      vi: ['Phát hành SCAR tới nhà cung cấp', 'Phân tích nguyên nhân gốc bằng 5 Why, Fishbone, 7 QC Tools', 'Xác minh hành động khắc phục theo 8D'],
      en: ['Issue SCAR to supplier', 'Root cause analysis with 5 Why, Fishbone, 7 QC Tools', 'Verify corrective actions via 8D'],
    },
    result: null,
  },
  {
    id: 'supplier-data',
    category: { vi: 'Phân tích dữ liệu', en: 'Data Analysis' },
    title: { vi: 'Phân tích dữ liệu chất lượng nhà cung cấp', en: 'Supplier Quality Data Analysis' },
    company: 'Fischer Asia (Vietnam)',
    tools: ['7 QC Tools'],
    image: null,
    context: {
      vi: 'Phân tích dữ liệu chất lượng nhà cung cấp để nhận diện rủi ro tiềm ẩn.',
      en: 'Analyzed supplier quality data to identify potential risks.',
    },
    process: {
      vi: ['Thu thập và phân tích dữ liệu chất lượng', 'Nhận diện rủi ro tiềm ẩn', 'Lập kế hoạch hành động phòng ngừa'],
      en: ['Collect and analyze quality data', 'Identify potential risks', 'Plan preventive actions'],
    },
    result: null,
  },
]

export const experience = [
  {
    period: { vi: '03/2023 — Nay', en: 'Mar 2023 — Present' },
    role: 'Supplier Quality Engineer & System Control',
    place: 'Techtronic Industries Vietnam (TTI) Co., Ltd',
    points: {
      vi: [
        'Dẫn dắt APQP cho sản phẩm mới cùng NPD/NPI, Sản xuất, Sourcing và nhà cung cấp; áp dụng FMEA và PPAP đến sản xuất hàng loạt',
        'Quản lý chất lượng nhà cung cấp nhóm hàng kim loại, nhựa và lắp ráp',
        'Dẫn dắt audit hệ thống và quy trình, đánh giá hiệu suất nhà cung cấp, thúc đẩy cải tiến QMS',
        'Xử lý không phù hợp qua SCAR và 8D, dùng 7 QC Tools, 5 Why, Fishbone để xác minh nguyên nhân gốc và hành động khắc phục',
        'Tăng cường kiểm soát quy trình và năng lực kiểm tra của nhà cung cấp',
      ],
      en: [
        'Lead APQP for new product introductions with NPD/NPI, Production, Sourcing teams and suppliers, applying FMEA and PPAP through to mass production',
        'Manage supplier quality for metal, plastic and assembly commodities',
        'Lead system and process audits, evaluate supplier performance and drive QMS improvement',
        'Resolve non-conformities through SCAR and 8D, using 7 QC Tools, 5 Why and Fishbone to verify root causes and corrective actions',
        'Strengthen supplier process control and inspection capability',
      ],
    },
  },
  {
    period: { vi: '05/2022 — 01/2023', en: 'May 2022 — Jan 2023' },
    role: 'Supplier Quality Engineer & System Control',
    place: 'Fischer Asia (Vietnam) Co., Ltd',
    points: {
      vi: [
        'Audit nhà cung cấp mới và hiện hữu để đánh giá năng lực và công suất',
        'Phối hợp với nhà cung cấp cải tiến quy trình sản xuất và chất lượng sản phẩm',
        'Phân tích dữ liệu chất lượng nhà cung cấp để nhận diện rủi ro và lập kế hoạch phòng ngừa',
      ],
      en: [
        'Audited new and existing suppliers to assess capability and capacity',
        'Partnered with suppliers to improve production processes and product quality',
        'Analyzed supplier quality data to identify potential risks and plan preventive actions',
      ],
    },
  },
  {
    period: { vi: '10/2020 — 04/2022', en: 'Oct 2020 — Apr 2022' },
    role: 'Quality Technology Executive',
    place: 'Sailun (Vietnam) Co., Ltd',
    points: {
      vi: [
        'Chạy thử sản phẩm, theo dõi lần ra mắt đầu tiên và lập báo cáo phê duyệt sản xuất hàng loạt',
        'Điều tra không phù hợp cùng các phòng ban để tìm nguyên nhân gốc và bảo vệ kế hoạch sản xuất',
        'Tham gia nhóm APQP phát triển sản phẩm mới, đáp ứng yêu cầu khách hàng, ISO 9001:2015 và IATF 16949',
      ],
      en: [
        'Ran product trials and first-launch follow-up, and prepared reports for mass production approval',
        'Investigated non-conformities with cross-functional teams to find root causes and protect production plans',
        'Joined the APQP team for new product development, meeting customer, ISO 9001:2015 and IATF 16949 requirements',
      ],
    },
  },
]

export const education = [
  {
    school: { vi: 'Trường Đại học Công Thương TP.HCM', en: 'Ho Chi Minh City University of Industry and Trade' },
    major: { vi: 'Kỹ thuật Hóa học', en: 'Chemical Engineering' },
    period: null,
    details: ['GPA: 3.04/4.0', { vi: 'Tiếng Anh: 700', en: 'English: 700' }],
  },
]

// Người tham chiếu: KHÔNG đăng số điện thoại của người khác lên web công khai.
export const references = {
  note: {
    vi: 'Thông tin người tham chiếu sẽ được cung cấp khi có yêu cầu.',
    en: 'References available upon request.',
  },
}
