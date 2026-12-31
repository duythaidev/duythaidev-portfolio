import { env } from "@/lib/env";
import type { ExperienceItem, Project } from "./portfolio";

export type { ExperienceItem, Project, ProjectCategory } from "./portfolio";

export const profile: typeof import("./portfolio").profile = {
  name: "duythaidev",
  role: "Lập trình viên Full-stack",
  email: env.EMAIL,
  location: env.LOCATION,
  availability: "Sẵn sàng nhận dự án",
  headline: ["Xây sản phẩm nơi", "thiết kế gặp kỹ thuật"],
  sub: "Lập trình viên full-stack xây sản phẩm trên toàn bộ stack, từ hệ thống phân phối hàng không đến nền tảng luyện thi SAT.",
  trustLine: ["Lập trình viên Full-stack", "30+ sản phẩm", "100K+ người dùng"],
  socials: [
    { label: "GitHub", href: env.GITHUB_URL },
    { label: "LinkedIn", href: env.LINKEDIN_URL },
    { label: "Facebook", href: env.FACEBOOK_URL },
  ],
};

export const companies: typeof import("./portfolio").companies = [
  "Vietnam Airlines",
  "FPT Software",
  "10SAT",
  "TinZ",
  "10 Group",
];

export const about: typeof import("./portfolio").about = {
  lead: "Một kỹ sư quan tâm đến",
  leadAccent: "10% cuối cùng",
  tail: "mà người dùng thực sự cảm nhận được.",
  body: "Mình làm ở điểm giao giữa kiến trúc và giao diện: thiết kế luồng dữ liệu, rồi xây màn hình đặt lên trên. Phần lớn việc mình làm không lộ ra: câu query trả về trong 40ms, state machine không bao giờ kẹt, layout vẫn giữ được ở 320px.",
  stats: [
    {
      value: "20",
      label: "Dự án",
      note: "Dự án mình xây và bàn giao từ đầu đến cuối.",
      tone: "photo",
    },
    {
      value: "100%",
      label: "Cam kết",
      note: "Ship nhỏ, ship thường, đo lường mọi thứ.",
      tone: "muted",
    },
    {
      value: "30+",
      label: "Sản phẩm",
      note: "Nền tảng và hệ thống đã đến tay người dùng thật.",
      tone: "lime",
    },
    {
      value: "100K+",
      label: "Người dùng",
      note: "Người dùng hoạt động hằng tháng trên hệ thống mình xây.",
      tone: "ink",
    },
  ],
};

export const services: typeof import("./portfolio").services = [
  {
    title: "Xây sản phẩm",
    body: "Xây sản phẩm trọn vòng với Next.js, React và TypeScript, từ schema đến màn hình lên production.",
    image: "/aeline/work-1.webp",
  },
  {
    title: "Design system",
    body: "Thư viện component, token và nguyên tắc chuyển động để đội và sản phẩm lớn lên mà giao diện vẫn nhất quán.",
    image: "/aeline/work-2.webp",
  },
  {
    title: "Kiến trúc & hiệu năng",
    body: "Microservices, luồng hướng sự kiện và tối ưu Core Web Vitals để giao diện phản hồi gần như tức thì.",
    image: "/aeline/work-3.webp",
  },
];

export const expertise: typeof import("./portfolio").expertise = [
  {
    title: "Kỹ thuật giao diện",
    body: "UI chuẩn pixel, dễ truy cập, xây trên primitive chịu được nhiều lần redesign.",
    visual: "ui",
  },
  {
    title: "Backend hướng sự kiện",
    body: "Service trao đổi qua queue và saga thay vì khăng khít với nhau.",
    visual: "flow",
  },
  {
    title: "Kỷ luật hiệu năng",
    body: "Coi LCP, INP và ngân sách bundle là yêu cầu của sản phẩm, không phải việc dọn dẹp về sau.",
    visual: "perf",
  },
  {
    title: "Thiết kế hệ thống",
    body: "Chốt ranh giới, contract API và cách xử lý lỗi trước khi viết dòng code đầu tiên.",
    visual: "orbit",
  },
];

export const stackGroups: typeof import("./portfolio").stackGroups = [
  {
    label: "Frontend",
    items: ["TypeScript", "React 19", "Next.js", "Tailwind CSS", "Motion"],
  },
  {
    label: "Backend",
    items: ["Node.js", "NestJS", "Express", "Java 17", "Spring Boot"],
  },
  {
    label: "Dữ liệu",
    items: ["PostgreSQL", "Prisma", "MongoDB", "Redis"],
  },
  {
    label: "Messaging & hạ tầng",
    items: ["RabbitMQ", "Kafka", "Docker", "Keycloak"],
  },
];

export const experience: ExperienceItem[] = [
  {
    period: "Thg 9 2026 - Hiện tại",
    role: "Lập trình viên Full-stack",
    company: "10 Group / Pencil LMS",
    milestone: "Nền tảng học tập",
    points: [
      "Xây bảng trắng cộng tác thời gian thực với Excalidraw và LiveKit data channels trên kiến trúc microservices 8 service.",
      "Tối ưu bảng trắng giữ ổn định 60 FPS và phát thay đổi sang client trong khoảng 300ms khi lớp có 100 người tham gia.",
      "Xây module MCP server multi-tenant mở tool nằm trong allowlist cho AI agent, rút 80% thời gian giáo viên chuẩn bị bài và báo cáo lớp.",
      "Xây ổ đĩa tệp multi-tenant với không gian chung của tổ chức và không gian cá nhân, kèm giới hạn dung lượng theo từng người dùng.",
    ],
    tags: ["Next.js", "Java 21", "Spring Boot", "PostgreSQL", "RabbitMQ", "MCP"],
    current: true,
  },
  {
    period: "Thg 2 2026 - Hiện tại",
    role: "Lập trình viên Full-stack",
    company: "10 Group / SAT Global",
    milestone: "Nền tảng luyện thi SAT",
    points: [
      "Tái cấu trúc ứng dụng React cũ thành Next.js dễ mở rộng, tách component dùng lại và xoá hơn 5.000 dòng code trùng lặp.",
      "Chuyển lọc và phân trang đề thi thử sang server-side kèm Redis caching và ảnh S3, đưa thời gian tải từ 7s xuống 100ms.",
      "Xây CMS đa ngôn ngữ trên headless WordPress, xuất bản hơn 500 bài bản địa hoá bằng 5 ngôn ngữ.",
      "Xây pipeline tuyển chọn đề SAT thành hơn 8.000 trang có thể index, với mobile LCP 0.73s.",
    ],
    tags: ["Next.js", "Java 17", "Spring Boot", "WordPress", "Redis", "Three.js"],
    current: true,
  },
  {
    period: "Thg 7 2025 - Thg 1 2026",
    role: "Lập trình viên Full-stack",
    company: "FPT Software / ECP",
    milestone: "Phân phối hàng không",
    points: [
      "Xây cổng quản trị và cổng developer trên Spring Boot Clean Architecture 7 service, dùng contract OpenAPI-first.",
      "Xây tra cứu giao dịch và xem trace từng bước của service, giải mã SOAP XML bằng gzip ngay trên client.",
      "Xây trang báo cáo đơn hàng và job đồng bộ, bỏ ba phép join bảng và rút khoảng 70% thời gian tải báo cáo.",
      "Xây màn hình theo dõi môi trường và job cảnh báo định kỳ trên Prometheus cho đội vận hành.",
    ],
    tags: ["React", "Java 17", "Spring Boot", "RabbitMQ", "Prometheus"],
  },
  {
    period: "Thg 9 2024 - Thg 6 2025",
    role: "Lập trình viên Backend part-time",
    company: "10 Group / TinZ",
    milestone: "Nền tảng đào tạo",
    points: [
      "Phát triển module backend quản lý người dùng, mở lớp với lịch lồng nhau và báo cáo Excel trên hơn 30.000 hồ sơ học viên.",
      "Xây job định kỳ cấp quyền thư mục Google Drive khi học viên ghi danh và thu hồi quyền sau khi khoá học hết hạn.",
    ],
    tags: ["Java 17", "Spring Boot", "PostgreSQL", "Redis", "Google Drive API"],
  },
];

export const projects: Project[] = [
  {
    title: "ECP: Airline Distribution Platform",
    meta: "Vietnam Airlines / FPT Software",
    summary:
      "10 service chịu lưu lượng đặt chỗ của một hãng hàng không quốc gia, điều phối bằng saga trên RabbitMQ.",
    tags: ["Java 17", "Spring Boot", "RabbitMQ", "Keycloak"],
    image: "/projects/ecp.webp",
    href: "",
    category: "Internal",
    featured: true,
  },
  {
    title: "9Study",
    meta: "9study.vn",
    summary: "Nền tảng tuyển sinh đại học và luyện thi với trang trường tối ưu SEO và đề thi thử.",
    tags: ["Next.js", "SEO", "React"],
    image: "/projects/9study.jpg",
    href: "https://9study.vn",
    category: "Platform",
    featured: true,
  },
  {
    title: "10SAT",
    meta: "10sat.edu.vn",
    summary:
      "Hệ sinh thái luyện thi SAT: ngân hàng câu hỏi, đề thi thử, chấm điểm và bảng điều khiển vận hành.",
    tags: ["React", "Node.js", "MongoDB", "Redis"],
    image: "/projects/10sat.jpg",
    href: "https://10sat.edu.vn",
    category: "Platform",
    featured: true,
  },
  {
    title: "SAT Pencil / Satizen",
    meta: "satizen.ai",
    summary:
      "Luyện thi Digital SAT theo lộ trình thích ứng, kèm trang công khai hướng tới người dùng quốc tế.",
    tags: ["React", "TypeScript", "Vite"],
    image: "/projects/satpencil.jpg",
    href: "https://satizen.ai",
    category: "Platform",
  },
  {
    title: "TOEIC Pencil",
    meta: "penciltest.ai",
    summary: "Luyện TOEIC có AI dẫn dắt, với 7 phần luyện tập và đề thi thử đầy đủ.",
    tags: ["Next.js", "AI", "SEO"],
    image: "/projects/toeic-pencil.jpg",
    href: "https://penciltest.ai",
    category: "Platform",
  },
  {
    title: "LMS Pencil",
    meta: "lmspencil.com",
    summary: "Quản lý trung tâm multi-tenant và nền tảng thi trực tuyến.",
    tags: ["Next.js", "Multi-tenant", "Prisma"],
    image: "/projects/lms-pencil.jpg",
    href: "https://lmspencil.com",
    category: "Platform",
  },
  {
    title: "Chat Pencil",
    meta: "chat.aipencil.ai",
    summary: "Chatbot AI bán hàng và hỗ trợ, kèm luồng dùng thử tự phục vụ.",
    tags: ["Next.js", "LLM", "Chatbot"],
    image: "/projects/aipencil-chat.jpg",
    href: "https://chat.aipencil.ai",
    category: "Platform",
  },
  {
    title: "TinZ",
    meta: "tinz.vn",
    summary: "Cổng đào tạo và chứng nhận với đăng ký lớp và đề thi thử.",
    tags: ["Next.js", "Prisma", "Drive API"],
    image: "/projects/tinz.jpg",
    href: "https://tinz.vn",
    category: "Platform",
  },
  {
    title: "10Tech Solutions",
    meta: "10tech.vn",
    summary: "Trang giới thiệu công nghệ giáo dục với trang dịch vụ, case study và cấu trúc SEO.",
    tags: ["Next.js", "SEO"],
    image: "/projects/10tech.jpg",
    href: "https://10tech.vn",
    category: "Platform",
  },
  {
    title: "10Education",
    meta: "10education.vn",
    summary: "Nền tảng tuyển sinh đại học và luyện thi.",
    tags: ["Next.js", "SEO"],
    image: "/projects/10education.jpg",
    href: "https://10education.vn",
    category: "Platform",
  },
  {
    title: "DragonTest / HSK Pencil",
    meta: "dragontest.ai",
    summary: "Luyện HSK và HSKK miễn phí cùng gia sư AI.",
    tags: ["React", "AI", "HSK"],
    image: "/projects/dragontest.jpg",
    href: "https://dragontest.ai",
    category: "Platform",
  },
  {
    title: "10English: IELTS",
    meta: "ielts-frontend-dev.aipencil.ai",
    summary: "Giao diện frontend cho sản phẩm học IELTS.",
    tags: ["Next.js", "IELTS"],
    image: "/projects/ielts-frontend.jpg",
    href: "https://ielts-frontend-dev.aipencil.ai",
    category: "Platform",
  },
  {
    title: "TuviUni",
    meta: "tuviuni.vn",
    summary: "Nền tảng gợi ý ngành học và trường đại học theo tử vi.",
    tags: ["Next.js", "SEO"],
    image: "/projects/tuviuni.jpg",
    href: "https://tuviuni.vn",
    category: "Platform",
  },
  {
    title: "Tử vi Thiên Phủ",
    meta: "tuvithienphu.vn",
    summary: "Nền tảng nội dung và tư vấn tử vi.",
    tags: ["Next.js", "SEO"],
    image: "/projects/thienphu.jpg",
    href: "https://tuvithienphu.vn",
    category: "Platform",
  },
  {
    title: "Bách Việt Cầm",
    meta: "bachvietcam.io.vn",
    summary: "Trang giới thiệu sản phẩm dành cho công chúng.",
    tags: ["Web", "SEO"],
    image: "/projects/bachvietcam.jpg",
    href: "https://bachvietcam.io.vn",
    category: "Platform",
  },
];

export const testimonials: typeof import("./portfolio").testimonials = [
  {
    quote:
      "Thái không chỉ viết code. Anh hiểu mục tiêu kinh doanh đằng sau và phản biện khi yêu cầu chưa đúng.",
    name: "Tech Lead",
    org: "Đội nền tảng hàng không",
  },
  {
    quote:
      "Bản redesign lên sóng trước hai tuần, điểm Lighthouse từ 61 lên 97. Không ồn ào, không hồi quy.",
    name: "Product Manager",
    org: "Nền tảng EdTech",
  },
  {
    quote:
      "Anh để lại một design system mà hai năm sau đội vẫn dùng. Chuyện đó, không ai khác làm được.",
    name: "CTO",
    org: "Startup Series A",
  },
  {
    quote:
      "Bình tĩnh khi sát deadline, chính xác khi review, và giỏi giải thích đánh đổi cho người không viết code.",
    name: "Head of Product",
    org: "Fintech",
  },
];

export const engagement: typeof import("./portfolio").engagement = [
  {
    name: "Tư vấn",
    blurb: "Cho đội cần thêm góc nhìn trước khi quyết định.",
    price: "$95",
    unit: "/giờ",
    features: [
      "Review kiến trúc và code",
      "Audit hiệu năng kèm bản sửa",
      "Gợi ý tuyển dụng và stack",
      "Ghi chú tổng kết gửi sau",
    ],
    highlighted: false,
    cta: "Đặt lịch gọi",
  },
  {
    name: "Hợp đồng",
    blurb: "Làm cùng đội của bạn, ship theo roadmap.",
    price: "$5,500",
    unit: "/tháng",
    features: [
      "Lập trình viên full-stack làm riêng cho dự án",
      "Xây sản phẩm trọn vòng",
      "Chịu trách nhiệm design system",
      "Demo hằng tuần và cập nhật bằng văn bản",
    ],
    highlighted: true,
    cta: "Xem lịch trống",
  },
  {
    name: "Full-time",
    blurb: "Tìm một đội để gắn bó và đi sâu.",
    price: "Trao đổi",
    unit: "",
    features: [
      "Vị trí lập trình viên full-stack",
      "Ưu tiên làm từ xa, GMT+7",
      "Viết code có tư duy sản phẩm",
      "Nhận trách nhiệm dài hạn",
    ],
    highlighted: false,
    cta: "Gửi lời giới thiệu",
  },
];
