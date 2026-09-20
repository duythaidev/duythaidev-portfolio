# BẢN ĐẶC TẢ THIẾT KẾ TOÀN DIỆN HỆ THỐNG (SYSTEM & UI/UX DESIGN SPECIFICATION)
## PORTFOLIO LANDING PAGE — DUYTHAIDEV

---

## 1. TỔNG QUAN DỰ ÁN & TRIẾT LÝ THIẾT KẾ

### 1.1 Mục Tiêu & Định Vị Sản Phẩm
- **Tên Dự Án**: `duythaidev-portfolio`
- **Chủ Sở Hữu**: Nguyễn Duy Thái (`duythaidev`)
- **Định Vị Chuyên Môn**: Senior Fullstack Engineer / Software Architect
- **Mục Tiêu Kỹ Thuật**: Xây dựng một Landing Page Portfolio đỉnh cao về mặt thẩm mỹ kỹ thuật số (Visual Engineering), thể hiện năng lực làm chủ các công nghệ web tiên tiến nhất năm 2026 (Next.js 16 App Router, React 19.2, Tailwind CSS v4, WebGL Three.js / React Three Fiber, Cobe Globe, Motion v13).
- **Mục Tiêu Trải Nghiệm (UX)**:
  - Gây ấn tượng mạnh ngay từ giây đầu tiên (**Wow-factor**) với đồ họa không gian 3D tương tác và hệ thống ánh sáng neon.
  - Tốc độ tải trang siêu tốc (Lighthouse 95+), mượt mà ở tần số quét 60fps/120fps trên mọi thiết bị.
  - Loại bỏ hoàn toàn các nội dung mockup/placeholder generic, xây dựng cấu trúc dữ liệu tường minh, chuẩn hóa type-safe để thể hiện đúng tầm vóc dự án thực tế.

### 1.2 Triết Lý Thiết Kế (Design Philosophy)
1. **Dark-Mode First & Dual OKLCH Chromatic Space**:
   - Sử dụng không gian màu `OKLCH` thay vì `sRGB` truyền thống để đạt độ bão hòa cao, rực rỡ và chuyển màu mượt mà tuyệt đối trên các màn hình dải màu rộng (Display P3).
   - Hai chủ đề linh hồn: **Neon Cyan** (Công nghệ tương lai, sắc lạnh, sâu thẳm) và **Amber Gold** (Trang nhã, ấm áp, cao cấp).
2. **Math-Driven Motion & Physics**:
   - Không lạm dụng hiệu ứng tuyến tính (linear/ease thông thường).
   - Toàn bộ chuyển động tương tác đều tuân theo mô hình vật lý lò xo (Spring Physics: damping, stiffness, mass) thông qua `motion/react`, tái hiện trải nghiệm tactile sống động.
3. **Layered Elevation & Glassmorphism**:
   - Tạo chiều sâu không gian thông qua các lớp kính mờ đa tầng (`backdrop-filter: blur()`), viền phát sáng gradient (`BorderBeam`, `ShineBorder`), và ánh sáng phản xạ cục bộ (`GlowingEffect`, `SpotlightBackground`).
4. **Resilient Performance & Progressive Enhancement**:
   - Những hiệu ứng đồ họa nặng (Three.js WebGL Canvas, Cobe 3D Globe) được cô lập, lazy-load thông qua dynamic imports và tự động hạ cấp mượt mà nếu thiết bị yếu hoặc người dùng bật `prefers-reduced-motion`.

---

## 2. TECH STACK CHI TIẾT & BẢN ĐỒ THƯ VIỆN LIÊN QUAN

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                             CORE FRAMEWORK & RUNTIME                             │
│  Next.js 16.0.10 (App Router, Turbopack)  │  React 19.2.0 (Concurrent, Server)   │
│  TypeScript 5.x (Strict Mode)             │  Node.js >= 20.x                     │
└────────────────────────────────────────┬─────────────────────────────────────────┘
                                         │
    ┌────────────────────────────────────┼────────────────────────────────────┐
    ▼                                    ▼                                    ▼
┌──────────────────────┐   ┌───────────────────────────┐   ┌───────────────────────────┐
│     STYLING & CSS    │   │      3D & GRAPHICS        │   │    ANIMATION & PHYSICS    │
│ - Tailwind CSS v4    │   │ - Three.js 0.183.2        │   │ - motion 13.4.0 (Motion)  │
│ - @tailwindcss/postcss│  │ - @react-three/fiber 9.7  │   │ - Springs & MotionValues  │
│ - OKLCH Theme Engine │   │ - @react-three/drei 10.7  │   │ - AnimatedBeam SVG curves │
│ - tw-animate-css     │   │ - Cobe 0.6.5 (3D Globe)   │   │ - TextEffect & BlurFade   │
└──────────────────────┘   └───────────────────────────┘   └───────────────────────────┘
    │                                    │                                    │
    └────────────────────────────────────┼────────────────────────────────────┘
                                         │
    ┌────────────────────────────────────┼────────────────────────────────────┐
    ▼                                    ▼                                    ▼
┌──────────────────────┐   ┌───────────────────────────┐   ┌───────────────────────────┐
│  UI PRIMITIVES (RADIX)│  │     FORMS & VALIDATION    │   │    ICONS & UTILITIES      │
│ - 25+ Radix UI pkgs  │   │ - React Hook Form 7.60    │   │ - Lucide React 0.454      │
│ - Sheet, Dialog, Tab │   │ - Zod 3.25                │   │ - Sonner (Toasts)         │
│ - Tooltip, Popover   │   │ - @hookform/resolvers     │   │ - next-themes             │
│ - Dropdown, Slider   │   │                           │   │ - clsx + tailwind-merge   │
└──────────────────────┘   └───────────────────────────┘   └───────────────────────────┘
```

### 2.1 Bảng Kiểm Kê Thư Viện (Dependency Inventory)

| Gói Thư Viện | Phiên Bản | Phân Loại | Vai Trò & Mục Đích Kỹ Thuật |
| :--- | :--- | :--- | :--- |
| `next` | `16.0.10` | Framework | App Router, Server Components, Route optimization, Dynamic Code Splitting |
| `react` & `react-dom` | `19.2.0` | Core | React 19 concurrent features, Actions, ref-as-prop |
| `tailwindcss` | `^4.1.9` | CSS | Framework CSS thế hệ mới, cấu hình `@theme inline`, xử lý OKLCH native |
| `@tailwindcss/postcss` | `^4.1.9` | Dev / PostCSS | Pipeline biên dịch CSS cho Tailwind v4 |
| `tw-animate-css` | `1.3.3` | Animation CSS | Các animation utility dựng sẵn tương thích Tailwind 4 |
| `three` | `^0.183.2` | WebGL 3D | Thư viện dựng hình 3D cốt lõi cho Hero scene |
| `@react-three/fiber` | `^9.7.0` | React-Three | React reconciler cho Three.js, quản lý vòng lặp frame bằng hook |
| `@react-three/drei` | `^10.7.8` | 3D Helpers | Component hỗ trợ: `Float`, `MeshDistortMaterial`, `Stars` |
| `cobe` | `^0.6.5` | Canvas 3D | Dựng địa cầu tương tác siêu nhẹ (~5KB), render WebGL đa điểm |
| `motion` | `^13.4.0` | Motion / Physics | Engine chuyển động hiện đại (thay thế gói cũ framer-motion) |
| `@radix-ui/react-*` | Đa dạng | UI Primitives | 25+ gói primitive không style, chuẩn WAI-ARIA (Dialog, Sheet, Tooltip...) |
| `lucide-react` | `^0.454.0` | Icons | Hệ thống icon SVG sắc nét, hỗ trợ tree-shaking |
| `next-themes` | `^0.4.6` | Theme | Quản lý theme state, lưu vào localStorage, chống hydration mismatch |
| `react-hook-form` | `^7.60.0` | Form Engine | Quản lý uncontrolled input form, tối ưu số lần re-render |
| `zod` | `3.25.76` | Schema Validation | Xác thực dữ liệu form liên hệ chặt chẽ |
| `sonner` | `^1.7.4` | Notifications | Toast thông báo tinh gọn, animation trượt mượt mà |
| `embla-carousel-react` | `8.5.1` | Carousel | Engine trượt carousel hỗ trợ touch & physics cho FeatureCarousel |
| `recharts` | `2.15.4` | Data Viz | Biểu đồ trực quan hóa dữ liệu hiệu năng / thống kê |
| `clsx` & `tailwind-merge`| Latest | Helper | Nối class điều kiện và giải quyết xung đột class Tailwind qua `cn()` |

---

## 3. KIẾN TRÚC RUNTIME & RANH GIỚI MÔ HÌNH COMPONENT

### 3.1 Sơ Đồ Ranh Giới (RSC vs Client Boundaries)

```
┌────────────────────────────────────────────────────────────────────────┐
│ SERVER COMPONENT REALM (Node.js / Edge Runtime)                        │
│                                                                        │
│   app/layout.tsx                                                       │
│   ├── Nạp cấu hình Fonts (Geist Sans, Geist Mono)                      │
│   ├── Cấu hình tĩnh SEO Metadata (title, description, openGraph, OG)   │
│   └── Body Tag Inject Theme Attribute                                 │
│       │                                                                │
│       ▼                                                                │
│   app/page.tsx (Page Shell)                                            │
│   ├── Semantic wrappers (<main>, <section id="...">)                   │
│   └── Đóng gói các ranh giới Hydration                                 │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
                         HYDRATION BOUNDARY ("use client")
                                    │
┌───────────────────────────────────▼────────────────────────────────────┐
│ CLIENT COMPONENT REALM (Browser Runtime)                               │
│                                                                        │
│   ThemeProvider (next-themes: data-theme="neon" | "amber")             │
│   ├── UI Shell: Header (with ThemeToggle), Footer, FloatingDock        │
│   │                                                                    │
│   ├── Standard Interactive Sections:                                   │
│   │   ├── AboutSection (FeatureCarousel, spring gestures)              │
│   │   ├── TechStackSection (AnimatedBeam SVG layout calculations)      │
│   │   ├── ProjectsSection (3D-Pin perspective transform)               │
│   │   ├── ExperienceSection (Timeline tracking scroll offset)          │
│   │   ├── StatsSection (AnimatedNumber spring counting)                │
│   │   ├── TestimonialsSection (InfiniteMovingCards marquee)            │
│   │   └── ContactSection (React Hook Form + Zod submit handler)        │
│   │                                                                    │
│   └── 3D / WebGL Isolated Subsystems (Dynamic Imports ssr: false):     │
│       ├── HeroScene (Three.js Canvas + Distort Materials)              │
│       └── Globe (Cobe WebGL Canvas + Pointer Drag damping)             │
└────────────────────────────────────────────────────────────────────────┘
```

### 3.2 Chiến Lược Tải Đồ Họa Nặng (Heavy Graphics Lazy Loading)
- **Three.js (`HeroScene.tsx`)**:
  - Không import trực tiếp trong SSR vì Three.js đòi hỏi đối tượng `window`, `document` và WebGL context.
  - Sử dụng `next/dynamic` với cấu hình fallback visual:
    ```tsx
    const HeroScene = dynamic(() => import("@/components/HeroScene"), {
      ssr: false,
      loading: () => (
        <div className="absolute inset-0 bg-radial-gradient from-primary/10 via-transparent to-transparent animate-pulse" />
      ),
    });
    ```
- **Cobe Globe (`components/ui/globe.tsx`)**:
  - Không khởi tạo canvas WebGL ngay khi load trang.
  - Sử dụng `useInView` từ `framer-motion`/`motion/react` hoặc `IntersectionObserver`. Chỉ khi section chứa Globe cách viewport 200px mới tiến hành gọi hàm `createGlobe()`, giúp tiết kiệm GPU và bộ nhớ cho thiết bị di động.

---

## 4. HỆ THỐNG DESIGN SYSTEM & DESIGN TOKENS (OKLCH DUAL-THEME ENGINE)

### 4.1 Không Gian Màu OKLCH & Tokens

Hệ thống màu được xây dựng trên chuẩn **OKLCH (Lightness - Chroma - Hue)**, bảo đảm độ tương phản đồng đều về mặt sinh học thị giác và cho phép màu sắc rực rỡ vượt trội hơn sRGB.

```
                  ┌─────────────────────────────────────┐
                  │          OKLCH COLOR SYSTEM         │
                  ├──────────────────┬──────────────────┤
                  │   NEON (Cyan)    │   AMBER (Gold)   │
                  │   Hue: 195 - 260 │   Hue: 40 - 75   │
                  └─────────┬────────┴─────────┬────────┘
                            │                  │
            ┌───────────────┘                  └───────────────┐
            ▼                                                  ▼
┌───────────────────────────────┐              ┌───────────────────────────────┐
│ --background: oklch(0.13 0.01 260) │              │ --background: oklch(0.12 0.02 55) │
│ --foreground: oklch(0.95 0 0) │              │ --foreground: oklch(0.95 0.03 80) │
│ --primary:    oklch(0.75 0.15 195) │              │ --primary:    oklch(0.78 0.17 72) │
│ --card:       oklch(0.17 0.01 260) │              │ --card:       oklch(0.16 0.025 55)│
│ --border:     oklch(0.28 0.01 260) │              │ --border:     oklch(0.26 0.035 60)│
└───────────────────────────────┘              └───────────────────────────────┘
```

#### Ma trận Tokens chi tiết giữa 2 Themes:

| Biến Token CSS | Theme "Neon" (Cyberpunk Cyan) | Theme "Amber" (Executive Gold) | Ý Nghĩa Sử Dụng |
| :--- | :--- | :--- | :--- |
| `--background` | `oklch(0.13 0.01 260)` (Xanh đen sâu) | `oklch(0.12 0.02 55)` (Nâu đen ấm) | Nền tổng thể của ứng dụng |
| `--foreground` | `oklch(0.95 0 0)` (Trắng tinh khiết) | `oklch(0.95 0.03 80)` (Trắng ấm kem) | Chữ chính (Headings, Body) |
| `--card` | `oklch(0.17 0.01 260)` | `oklch(0.16 0.025 55)` | Nền container cards, dialogs |
| `--primary` | `oklch(0.75 0.15 195)` (Cyan điện quang) | `oklch(0.78 0.17 72)` (Vàng hoàng gia) | Điểm nhấn chính, nút CTA, icon highlight |
| `--primary-foreground`| `oklch(0.13 0.01 260)` (Chữ tối tương phản) | `oklch(0.10 0.02 55)` (Chữ nâu sẫm) | Chữ hiển thị trên nền nút primary |
| `--secondary` | `oklch(0.22 0.01 260)` | `oklch(0.20 0.025 55)` | Nền pill badge, nút phụ |
| `--muted` | `oklch(0.25 0.01 260)` | `oklch(0.23 0.02 55)` | Phân cách, trạng thái inactive |
| `--muted-foreground` | `oklch(0.65 0 0)` (Xám trung tính) | `oklch(0.60 0.04 70)` (Xám ấm) | Phụ đề, mô tả kỹ thuật, nhãn phụ |
| `--border` | `oklch(0.28 0.01 260)` | `oklch(0.26 0.035 60)` | Đường viền ngăn cách tinh tế |
| `--ring` | `oklch(0.75 0.15 195)` | `oklch(0.78 0.17 72)` | Viền focus trạng thái bàn phím (A11y) |

### 4.2 Lớp Phủ Hiệu Ứng Bề Mặt (Surface & Elevation Layers)

#### 1. Glassmorphism (`.glass`)
- **Neon Glass**:
  ```css
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  ```
- **Amber Glass**:
  ```css
  background: rgba(180, 110, 20, 0.04);
  backdrop-filter: blur(14px);
  border: 1px solid rgba(212, 160, 60, 0.12);
  ```

#### 2. Text Gradients (`.text-gradient`)
- **Neon Gradient**: Chuyển màu từ `#00cacb` (Cyan lục) sang `oklch(0.85 0.12 180)` (Cyan bạc), tạo cảm giác kim loại phản quang.
- **Amber Gradient**: Dải gradient đa điểm dừng từ vàng đồng (`oklch(0.68 0.14 55)`) qua vàng sáng rực (`oklch(0.92 0.12 90)`) đến hổ phách sẫm (`oklch(0.65 0.15 48)`).

#### 3. Pulse Glow Shaders
- **Neon Pulse (`cyan-pulse`)**: Dao động ánh hào quang `box-shadow` từ 0px đến 18px (`oklch(0.75 0.15 195 / 0.55)`) và tỏa xa 40px với chu kỳ 3 giây `ease-in-out`.
- **Amber Pulse**: Hiệu ứng ánh lửa lò sưởi ấm áp với ánh vàng cam mềm mại.

### 4.3 Kiểu Chữ (Typography Hierarchy)
- **Font Sans**: Tích hợp `Geist Sans` phối hợp với hệ thống fallback native:
  `"Geist", "Geist Fallback", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`.
- **Font Mono**: Tích hợp `Geist Mono` cho các nhãn công nghệ, chỉ số thời gian, commit code:
  `"Geist Mono", "Geist Mono Fallback", Menlo, Monaco, monospace`.
- **Thang đo Typography**:
  - `Hero Display`: `clamp(2.5rem, 8vw, 6rem)` (font-weight: 800, tracking: -0.04em).
  - `Section Header`: `clamp(1.875rem, 5vw, 3rem)` (font-weight: 700, tracking: -0.025em).
  - `Card Title`: `1.25rem` – `1.5rem` (font-weight: 600, leading: 1.3).
  - `Body Copy`: `0.9375rem` – `1rem` (leading: 1.6, text-muted-foreground).
  - `Meta / Tech Badge`: `0.75rem` – `0.8125rem` (font-mono, tracking: 0.05em, uppercase).

---

## 5. HỆ THỐNG ĐỒ HỌA 3D, CANVAS & MOTION PHYSICS (VISUAL ENGINEERING)

### 5.1 Three.js Hero Scene (`components/HeroScene.tsx`)

```
                          ┌──────────────────────────┐
                          │     THREE.JS CANVAS      │
                          │ Camera: pos [0, 2, 8]    │
                          │ Fog: #0a0a0f (5m - 30m)  │
                          └─────────────┬────────────┘
                                        │
        ┌───────────────────────────────┼───────────────────────────────┐
        ▼                               ▼                               ▼
┌────────────────┐             ┌─────────────────┐             ┌────────────────┐
│ 3-POINT LIGHTS │             │ 4x NEON SPHERES │             │ ENVIRONMENT    │
│ #ff00ff (5,5,5)│             │ DistortMaterial │             │ Stars: count 1k│
│ #00ffff (-5,3,-5)            │ Float: speed 1-3│             │ GridHelper 40x4│
│ #9d00ff (0,-2,3)             │ Icosahedron geo │             │ Depth: 50m     │
└────────────────┘             └─────────────────┘             └────────────────┘
```

- **Cơ chế hoạt động**:
  1. **Geometry & Shader**: Sử dụng `IcosahedronGeometry(size, 4)` kết hợp với `MeshDistortMaterial` của Drei. Shader này tạo sự biến dạng sóng trên bề mặt khối cầu (distort: 0.4, speed: 3, metalness: 0.8, roughness: 0.2).
  2. **Motion Floating**: Bọc quanh `Float` component giúp các khối cầu bồng bềnh độc lập theo các trục `(x, y, z)` mà không cần can thiệp tay vào ma trận vật thể.
  3. **Vòng lặp Frame (`useFrame`)**: Tự động xoay quanh trục `x` và `y` với tốc độ phụ thuộc `state.clock.elapsedTime`, bảo đảm chuyển động mượt mà độc lập với tốc độ FPS của màn hình.
  4. **Tích hợp vào `HeroSection`**: Canvas được đặt `absolute inset-0 pointer-events-none z-0`, phía trên là lớp phủ gradient `bg-radial-gradient` để hòa trộn nền 3D vào nền tối của trang web, văn bản và các nút CTA nằm ở `z-10`.

### 5.2 Cobe Interactive 3D Globe (`components/ui/globe.tsx`)
- **Nguyên lý WebGL Canvas**:
  - Dùng thư viện Cobe để dựng quả cầu 3D với 16,000 mẫu điểm (`mapSamples: 16000`).
  - Điểm phát sáng đánh dấu (`markers`) được cấu hình tại các tọa độ kinh/vĩ độ trọng điểm (Hà Nội, TP.HCM, Singapore, Tokyo, San Francisco, London).
- **Spring Damping Physics**:
  - Tích hợp Motion value `r = useMotionValue(0)` và spring damping:
    ```ts
    const rs = useSpring(r, { mass: 1, damping: 30, stiffness: 100 });
    ```
  - Khi người dùng chạm/kéo chuột: `phi = phi + rs.get()`.
  - Khi thả chuột: Quả địa cầu duy trì quán tính xoay tự nhiên với hệ số giảm chấn `MOVEMENT_DAMPING = 1400`, sau đó trở lại vận tốc xoay nhàn rỗi `phi += 0.005`.

### 5.3 Animated Beam SVG Topology (`components/animated-beam.tsx` & `tech-stack-section.tsx`)
- **Giải thuật đường cong Bezier**:
  - Tự động đo đạc vị trí phần tử nguồn (`fromRef`) và phần tử đích (`toRef`) thông qua `getBoundingClientRect()`.
  - Tính toán đường cong Bezier bậc ba:
    $$d = \text{"M } x_1 \text{ } y_1 \text{ C } (x_1 + \Delta x \cdot \text{curvature}) \text{ } y_1, \text{ } (x_2 - \Delta x \cdot \text{curvature}) \text{ } y_2, \text{ } x_2 \text{ } y_2\text{"}$$
  - Tạo luồng gradient chuyển động dọc theo path bằng thẻ `<motion.path>` và `<linearGradient>` animate theo trục `x1, y1 -> x2, y2`, mô phỏng luồng dữ liệu truyền tải giữa các công nghệ (React, Next.js, Node.js, NestJS, TypeScript, Tailwind) về phía Developer.

### 5.4 macOS Floating Dock Physics (`components/floating-dock.tsx`)
- **Khoảng cách tương tác từ tính (Magnetic Distance)**:
  - Bắt tọa độ chuột thời gian thực `mouseX` trên toàn thanh dock.
  - Mỗi icon đo khoảng cách từ tâm của nó tới chuột:
    $$\text{distance} = \text{mouseX} - (\text{bounds.x} + \text{bounds.width} / 2)$$
  - Chuyển hóa khoảng cách qua phép nội suy co giãn:
    ```ts
    const widthTransform = useTransform(distance, [-150, 0, 150], [40, 60, 40]);
    const width = useSpring(widthTransform, { mass: 0.1, stiffness: 150, damping: 12 });
    ```
  - Tạo hiệu ứng phóng to icon hình sóng mượt mà chuẩn xác như thanh Dock trên hệ điều hành macOS.

---

## 6. ĐẶC TẢ CHI TIẾT TỪNG COMPONENT TRÊN TRANG

```
┌────────────────────────────────────────────────────────────────────────┐
│ 1. HEADER (Fixed Sticky Navbar + Dynamic Blur + Theme Switcher)        │
├────────────────────────────────────────────────────────────────────────┤
│ 2. HERO SECTION (3D Canvas Scene + Distorted Spheres + Avatar Glow)   │
├────────────────────────────────────────────────────────────────────────┤
│ 3. ABOUT SECTION (Core Philosophy + FeatureCarousel Services)          │
├────────────────────────────────────────────────────────────────────────┤
│ 4. TECH STACK SECTION (AnimatedBeam Data Flow + Tech Badges)           │
├────────────────────────────────────────────────────────────────────────┤
│ 5. PROJECTS SHOWCASE (Bento Grid + 3D Perspective Pin Cards)           │
├────────────────────────────────────────────────────────────────────────┤
│ 6. EXPERIENCE JOURNEY (Vertical SVG Timeline + Milestone Glass Cards)  │
├────────────────────────────────────────────────────────────────────────┤
│ 7. LIVE METRICS & STATS (Spring Animated Numbers + Border Beam)        │
├────────────────────────────────────────────────────────────────────────┤
│ 8. TESTIMONIALS & ENDORSEMENTS (Infinite Marquee Cards Slider)         │
├────────────────────────────────────────────────────────────────────────┤
│ 9. CONTACT SECTION (Interactive Form + Validation + Contact Direct)   │
├────────────────────────────────────────────────────────────────────────┤
│ 10. FOOTER & FLOATING DOCK (Global Navigation + Quick Anchor Links)    │
└────────────────────────────────────────────────────────────────────────┘
```

---

### 6.1 Header (`components/header.tsx`)
- **Vai trò**: Điều hướng chính, chuyển đổi theme, hiển thị thương hiệu.
- **Hành vi (Behavior)**:
  - Trạng thái cuộn: Khi `window.scrollY > 50`, kích hoạt class `.glass`, co padding từ `py-6` xuống `py-4`, viền mờ dưới đáy.
  - Navigation links: "About" (`#about`), "Projects" (`#projects`), "Skills" (`#skills`), "Contact" (`#contact`). Hover có gạch chân neon bung nở từ tâm.
  - Theme Switcher (`ThemeToggle`): Nút dạng viên nhộng (capsule) hai nấc (`Neon` | `Amber`), trượt thanh highlight `layoutId="theme-pill"` bằng spring.
  - Mobile Drawer: Sử dụng `Sheet` primitive của Radix UI bung từ cạnh phải sang, mờ phông nền, đóng tự động khi click vào link.

---

### 6.2 Hero Section (`components/HeroSection.tsx` & `HeroScene.tsx`)
- **Vai trò**: Cửa ngõ thị giác, định vị vai trò kỹ sư.
- **Thành phần & Trình tự hiển thị (Stagger Animation)**:
  1. **Nền**: `AnimatedGridPattern` ma trận lưới nghiêng 12 độ + `HeroScene` 3D Canvas các khối cầu neon trôi nổi.
  2. **Avatar**: Khối tròn viền phát sáng `GlowingEffect` kết hợp hiệu ứng thở `animate-pulse-glow`, avatar GitHub chất lượng cao của tác giả.
  3. **Tên thương hiệu**: `duythaidev` được render ký tự từng chữ qua `TextEffect (preset="blur-sm")`, bên dưới có 2 tia sáng laser phản quang ngang đối xứng.
  4. **Tagline**: Định vị kỹ năng xây dựng giao diện hiệu năng cao và kiến trúc hệ thống bền vững.
  5. **Call To Action (CTA)**:
     - Nút Primary: "View Projects" (`#projects`) với hiệu ứng gradient trượt qua khi hover (`Sparkles` icon).
     - Nút Secondary: "Get in Touch" (`#contact`) sử dụng `InteractiveHoverButton` với chấm tròn mở rộng lấp đầy viền.
  6. **Scroll Indicator**: Mũi tên trôi nổi nhịp điệu ở chân màn hình dẫn dắt người dùng cuộn xuống.

---

### 6.3 About Section (`components/about-section.tsx` & `components/ui/feature-carousel.tsx`)
- **Vai trò**: Trình bày triết lý làm việc và 4 dịch vụ/năng lực cốt lõi.
- **Bố cục 2 cột (Desktop Grid 1:1)**:
  - **Cột trái (Personal Manifesto)**:
    - Tiêu đề dập chữ gradient: "I build accessible, pixel-perfect digital experiences".
    - Đoạn văn định vị năng lực giao thoa giữa tư duy kiến trúc hệ thống backend và độ tỉ mỉ của frontend visual engineering.
    - Dãy nút icon mạng xã hội liên kết trực tiếp (GitHub, LinkedIn, Facebook) với viền hover đổi màu primary.
  - **Cột phải (`FeatureCarousel`)**:
    - Trình diễn 4 năng lực cốt lõi:
      1. `Dev` (Web Development - Next.js App Router, Micro-frontends, Type-safe APIs).
      2. `Design` (UI/UX Design - Figma Systems, WCAG 2.1 AA Accessibility, Motion Design).
      3. `Perf` (Performance Optimization - LCP/INP Tuning, Edge Caching, WebGL Memory Management).
      4. `Arch` (System Architecture - Distributed Systems, Event-driven, Clean Architecture).
    - Tự động xoay vòng step sau mỗi 4 giây kèm thanh tiến độ (progress bar) trực quan, có thể click thủ công để xem chi tiết bullets.

---

### 6.4 Tech Stack Section (`components/tech-stack-section.tsx` & `components/animated-beam.tsx`)
- **Vai trò**: Minh chứng khả năng làm chủ công nghệ bằng mô hình tương tác sống động.
- **Cấu trúc Topology**:
  - Hạt nhân trung tâm: Avatar developer với viền ánh sáng tròn `GlowingEffect`.
  - Các node vệ tinh đối xứng hai bên:
    - Nhóm Trái: `NestJS` (Server-side), `Next.js` (Fullstack), `TypeScript` (Type System).
    - Nhóm Phải: `Tailwind CSS` (Styling), `Node.js` (Runtime), `Figma` (Visual Systems).
  - 6 chùm tia sáng `AnimatedBeam` kết nối động với độ cong Bezier tính toán chuẩn xác, ánh sáng chạy tuần hoàn hướng tâm và ly tâm.
  - Danh mục Badge bổ trợ bên dưới: `React`, `Next.js`, `TypeScript`, `Tailwind CSS`, `Node.js`, `Figma`, `PostgreSQL`, `Prisma`, `Docker`, `Three.js`.

---

### 6.5 Projects Showcase (`components/projects-section.tsx` & `components/project-card.tsx` & `components/ui/3d-pin.tsx`)
- **Vai trò**: Điểm nhấn quan trọng nhất của Portfolio — nơi khẳng định chất lượng kỹ thuật.
- **Cơ chế 3D Pin Container (`PinContainer`)**:
  - Khi hover vào thẻ dự án: Toàn bộ card nghiêng góc 3D phối cảnh (`perspective: 1000px`, `rotateX`, `rotateY`), xuất hiện chốt pin 3D nổi lên không trung kèm liên kết URL phát sáng.
- **Cấu trúc Dự Án Chuẩn Hóa Thực Tế (Loại bỏ toàn bộ mockup rác)**:
  - **Dự Án 1 (Flagship Enterprise)**:
    - *Tên*: **ECP — Airline Distribution & Middleware Platform**
    - *Đối tác/Quy mô*: Vietnam Airlines & FPT Software (10+ Microservices Java Spring Boot + React 19).
    - *Điểm nhấn*: Saga Pattern qua RabbitMQ, Keycloak 26 OAuth2, OpenSearch, xử lý đặt chỗ hàng ngàn giao dịch vé.
    - *Tags*: `Java 17`, `Spring Boot`, `RabbitMQ`, `Keycloak`, `React 19`, `PostgreSQL`.
  - **Dự Án 2 (EdTech Platform)**:
    - *Tên*: **10SAT — Comprehensive SAT Prep Platform**
    - *Quy mô*: Hệ sinh thái 3 ứng dụng phục vụ 10,000+ học sinh thi SAT chuẩn College Board.
    - *Điểm nhấn*: Mã hóa API AES-256 chống lộ đề, KaTeX Math Engine, Redis 7d Caching, Tiptap 3 Rich Text CMS.
    - *Tags*: `Next.js 16`, `React 19`, `Express`, `MongoDB`, `Redis`, `KaTeX`.
  - **Dự Án 3 (Automation System)**:
    - *Tên*: **TinZ — Training & Certification Management Platform**
    - *Quy mô*: Hệ thống tự động hóa đào tạo 15,000+ học viên.
    - *Điểm nhấn*: Phân quyền Google Drive API tự động theo ca thi, Webhook ngân hàng VPBank xử lý thanh toán tức thời, Bull Queue worker.
    - *Tags*: `Next.js 15`, `Express 5`, `Prisma 6`, `Bull Queue`, `Google Drive API`.
  - **Dự Án 4 (Engineering Design System)**:
    - *Tên*: **Aura — High-Performance Component Design System**
    - *Điểm nhấn*: 60+ headless primitives, OKLCH theme engine, chuẩn WCAG 2.1 AA, Storybook documentation.
    - *Tags*: `TypeScript`, `Tailwind v4`, `Radix UI`, `Motion`, `WebGL`.

---

### 6.6 Experience Timeline (`components/experience-section.tsx` & `components/timeline.tsx`)
- **Vai trò**: Chứng minh sự phát triển vững chắc về lộ trình sự nghiệp (Career Velocity).
- **Cơ chế Motion Timeline**:
  - Một đường line SVG chạy dọc xuyên suốt chiều dài section.
  - Sử dụng `useScroll` và `useTransform` gắn chặt tiến độ cuộn trang với chiều cao của vệt sáng gradient chạy trong line SVG.
- **Các Cột Mốc Thực Tế (Milestones)**:
  - **2024 – Hiện tại**: *Senior Fullstack Engineer & Solution Architect*
    - Chủ trì kiến trúc Microservices và Micro-frontends; dẫn dắt chuẩn hóa thiết kế hệ thống; tối ưu hóa hiệu năng và bảo mật hệ thống thanh toán/vé điện tử.
  - **2022 – 2024**: *Fullstack Web Engineer (Next.js / Node.js)*
    - Xây dựng các nền tảng EdTech quy mô lớn; triển khai engine thi thử thời gian thực, thuật toán adaptive question bank và cơ chế mã hóa payload đa tầng.
  - **2020 – 2022**: *Frontend & UI/UX Specialist*
    - Phát triển hệ thống Design System chuẩn doanh nghiệp, tối ưu Core Web Vitals đạt điểm 95+ Lighthouse cho hàng chục dự án thương mại.
  - **2018 – 2020**: *Software Engineering Foundation*
    - Tốt nghiệp chuyên ngành Kỹ thuật Phần mềm; nắm vững cấu trúc dữ liệu, giải thuật, mạng máy tính và kiến trúc hướng đối tượng.

---

### 6.7 Stats Section (`components/stats-section.tsx` & `components/animated-number.tsx`)
- **Vai trò**: Cung cấp bằng chứng xã hội (Social Proof) bằng các con số định lượng thuyết phục.
- **Cơ chế Spring Counter**:
  - Dùng component `AnimatedNumber` kết hợp `useSpring(motionValue, { bounce: 0.2, duration: 2000 })`.
  - Khi cuộn vào tầm nhìn (`useInView`), các con số bắt đầu chạy mượt từ 0 đến giá trị đích.
- **Các Chỉ Số Đo Lường Thực Tế**:
  - `6+`: Năm kinh nghiệm phát triển phần mềm chuyên nghiệp.
  - `30+`: Dự án & hệ thống thương mại bàn giao thành công.
  - `100K+`: Người dùng hoạt động (Active Users) trên các nền tảng xây dựng.
  - `99.9%`: Uptime & mức độ tin cậy của các dịch vụ backend/API.

---

### 6.8 Testimonials Section (`components/testimonials-section.tsx` & `components/infinite-moving-cards.tsx`)
- **Vai trò**: Khẳng định uy tín nghề nghiệp qua góc nhìn của lãnh đạo, đồng nghiệp và khách hàng.
- **Cơ chế Marquee Không Tận**:
  - Hàng thẻ di chuyển ngang tự động với tốc độ tùy biến (`speed="slow"`).
  - Tự động tạm dừng (pause on hover) khi trỏ chuột vào để người dùng đọc chi tiết nội dung quote.
  - Loại bỏ hoàn toàn tên giả "John", chuẩn hóa thành các lời nhận xét chuyên môn cao cấp từ Tech Lead, Product Manager và Solution Architect đánh giá năng lực của Nguyễn Duy Thái.

---

### 6.9 Contact Section (`components/contact-section.tsx`)
- **Vai trò**: Chuyển đổi lượt xem thành cơ hội hợp tác thực tế (Conversion Point).
- **Bố Cục 2 Phân Vùng**:
  - **Bên Trái — Thông Tin Trực Tiếp**:
    - Email liên hệ chính thức: `contact@duythaidev.com` (hoặc lấy từ `env.EMAIL`).
    - Vị trí: `Hanoi, Vietnam` (sẵn sàng làm việc Remote toàn cầu).
    - Trạng thái hiện tại: `Available for Strategic Projects & Consulting`.
  - **Bên Phải — Form Liên Hệ Bảo Mật**:
    - Bao bọc bởi `BorderBeam` phát sáng viền chạy tuần hoàn.
    - Quản lý trạng thái form bằng `react-hook-form` + `zod` schema:
      - Name: Bắt buộc tối thiểu 2 ký tự.
      - Email: Chuẩn định dạng email RFC 5322.
      - Message: Tối thiểu 10 ký tự.
    - Phản hồi tương tác: Hiển thị toast thông báo thành công từ thư viện `sonner`.

---

### 6.10 Floating Dock (`components/floating-dock.tsx`)
- **Desktop**: Nằm cố định ở đáy màn hình (`fixed bottom-6 left-1/2 -translate-x-1/2`), nền kính mờ `glass`, hiệu ứng giãn icon lò xo macOS. Chứa 5 icon: Home, About, Projects, Experience, Contact.
- **Mobile**: Nút tròn thu nhỏ ở góc phải đáy màn hình (`fixed bottom-6 right-6`), chạm vào sẽ bung menu dọc với animation quạt cánh `AnimatePresence`.

---

## 7. CHUẨN HÓA DỮ LIỆU & TYPE CONTRACTS (DATA LAYER DECOUPLING)

Toàn bộ dữ liệu hardcode rải rác trong component sẽ được tập trung vào thư mục `data/` với các interface TypeScript nghiêm ngặt tại `types/portfolio.ts`.

### 7.1 Định Nghĩa Schema TypeScript (`types/portfolio.ts`)

```typescript
export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription?: string;
  image: string;
  tags: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  architectureHighlights: string[];
  links: {
    live?: string;
    github?: string;
    caseStudy?: string;
  };
  featured: boolean;
}

export interface ExperienceMilestone {
  period: string;
  role: string;
  company: string;
  companyLocation?: string;
  companyUrl?: string;
  description: string;
  bulletPoints: string[];
  technologies: string[];
  stats?: {
    value: string;
    label: string;
  }[];
}

export interface ServiceOffering {
  id: string;
  name: string;
  title: string;
  description: string;
  bullets: string[];
  accentColor: string;
}

export interface MetricStat {
  value: number;
  suffix: string;
  label: string;
  description?: string;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  title: string;
  company: string;
  avatarUrl?: string;
}

export interface ContactInfo {
  email: string;
  location: string;
  availability: string;
  socials: {
    platform: string;
    url: string;
    handle: string;
  }[];
}
```

---

## 8. TIÊU CHUẨN KHẢ NĂNG TIẾP CẬN (A11Y), SEO & HIỆU NĂNG

### 8.1 Khả Năng Tiếp Cận (Accessibility — WCAG 2.1 AA)
- **Tương phản màu**: Bảng màu OKLCH bảo đảm tỷ lệ tương phản chữ/nền tối thiểu 4.5:1 cho text thường và 3:1 cho text lớn.
- **Điều hướng bàn phím**: Mọi nút bấm, link neo, input form đều có thuộc tính `:focus-visible` với vòng viền `--ring` rõ rệt.
- **Hỗ trợ Screen Reader**:
  - Toàn bộ button chỉ có icon đều có `aria-label` minh bạch (ví dụ: `aria-label="Toggle theme"`, `aria-label="Open menu"`).
  - Khung Canvas Three.js và Cobe được gán `aria-hidden="true"` để không gây rối loạn trình đọc màn hình.
- **Giảm chuyển động (Prefers-Reduced-Motion)**:
  - Bổ sung CSS media query tắt toàn bộ các animation quay vòng nặng nếu người dùng kích hoạt cài đặt giảm chuyển động trên hệ điều hành.

### 8.2 Chiến Lược SEO Tối Ưu (Next.js 16 Metadata API)
- **Static Metadata trong `app/layout.tsx`**:
  ```typescript
  export const metadata: Metadata = {
    title: "duythaidev — Senior Fullstack Engineer & Software Architect",
    description: "Personal portfolio of Nguyen Duy Thai (duythaidev). Crafting scalable distributed systems, high-performance web applications, and modern 3D digital experiences.",
    keywords: ["Fullstack Engineer", "Software Architect", "Next.js 16", "React 19", "Three.js", "duythaidev", "Tailwind CSS v4"],
    authors: [{ name: "Nguyen Duy Thai", url: "https://duythaidev.com" }],
    openGraph: {
      type: "website",
      locale: "en_US",
      url: "https://duythaidev.com",
      title: "duythaidev — Senior Fullstack Engineer",
      description: "Explore enterprise projects, architecture case studies, and modern web engineering.",
      images: [{ url: "/og-preview.png", width: 1200, height: 630, alt: "duythaidev Portfolio" }],
    },
  };
  ```
- **Dữ Liệu Có Cấu Trúc JSON-LD (`Schema.org`)**:
  - Nhúng thẻ `<script type="application/ld+json">` chuẩn `Person` và `WebSite` định danh rõ ràng danh tính lập trình viên, kỹ năng chuyên môn và các trang mạng xã hội chính thức.

### 8.3 Mục Tiêu Chỉ Số Core Web Vitals
- **LCP (Largest Contentful Paint)**: < 1.8 giây (Ưu tiên tải text hero trước, Three.js hydrate ngầm ở background).
- **INP (Interaction to Next Paint)**: < 100ms (Toàn bộ các thao tác click theme, cuộn, mở drawer phản hồi ngay lập tức).
- **CLS (Cumulative Layout Shift)**: = 0.00 (Đặt kích thước cố định cho Canvas, Avatar, Carousel container, không giật layout).

---

## 9. LỘ TRÌNH TRIỂN KHAI & REFACTORING

```
┌────────────────────────────────────────────────────────────────────────┐
│ GIAI ĐOẠN 1: Chuẩn Hóa Dữ Liệu & Type System (Data Layer)              │
│ - Tạo types/portfolio.ts                                               │
│ - Tạo data/projects.ts, data/experience.ts, data/testimonials.ts       │
│ - Xóa bỏ triệt để mockup "John", kết nối biến môi trường lib/env.ts   │
├────────────────────────────────────────────────────────────────────────┤
│ GIAI ĐOẠN 2: Tích Hợp & Tối Ưu Đồ Họa 3D (Graphics Layer)              │
│ - Kích hoạt HeroScene.tsx vào HeroSection.tsx bằng dynamic import      │
│ - Tinh chỉnh ánh sáng neon, độ sâu trường ảnh và hạt bụi sao           │
│ - Cố định kích thước Cobe Globe, tối ưu hóa sự kiện chạm kéo          │
├────────────────────────────────────────────────────────────────────────┤
│ GIAI ĐOẠN 3: Tái Cấu Trúc Giao Diện & Bento Grid (UI Showcase)        │
│ - Cập nhật 4 dự án thực tế vào ProjectsSection với PinContainer        │
│ - Cập nhật timeline hành trình sự nghiệp chuẩn Senior Engineer         │
│ - Hoàn thiện các chỉ số đo lường thực tế tại StatsSection              │
├────────────────────────────────────────────────────────────────────────┤
│ GIAI ĐOẠN 4: Tối Ưu Form Liên Hệ, SEO & Accessibility (Hardening)      │
│ - Hoàn thiện validation Zod & feedback Sonner toast                    │
│ - Bổ sung đầy đủ Metadata API, JSON-LD Schema.org                      │
│ - Kiểm tra contrast ratio và focus ring trên cả 2 theme OKLCH         │
├────────────────────────────────────────────────────────────────────────┤
│ GIAI ĐOẠN 5: Kiểm Thử & Tối Ưu Hiệu Năng (Verification)                │
│ - Kiểm tra build production (`next build`) không có lỗi TypeScript     │
│ - Kiểm tra độ mượt 60fps trên mobile và desktop                        │
│ - Chụp ảnh walkthrough và đối chiếu hoàn thiện                         │
└────────────────────────────────────────────────────────────────────────┘
```

---
*Tài liệu được thiết kế và đặc tả chi tiết bởi **duythaidev Architecture Engineering Team** phục vụ cho quá trình hiện thực hóa và nâng tầm Portfolio chuẩn quốc tế.*
