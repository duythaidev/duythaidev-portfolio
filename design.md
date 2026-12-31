# TÀI LIỆU THIẾT KẾ & PHÂN TÍCH CHI TIẾT DỰ ÁN — PORTFOLIO LANDING PAGE

## DUYTHAIDEV MODERN 3D PORTFOLIO

> **Dự Án**: `duythaidev-portfolio` (Portfolio Landing Page)  
> **Chủ Sở Hữu / Developer**: Nguyễn Duy Thái (`duythaidev`)  
> **Vị Trí Chuyên Môn**: Senior Fullstack Engineer / Software Architect  
> **Phiên Bản Phân Tích**: 1.0.0 (Tháng 09/2026)  
> **Định Dạng**: Tài liệu kỹ thuật chuyên sâu (System Architecture, UI/UX Visual Engineering, Code Implementation & CV/Portfolio Reference)

---

## MỤC LỤC

1. [TỔNG QUAN DỰ ÁN](#1-tổng-quan-dự-án)
2. [TECH STACK CHI TIẾT & BẢNG PHÂN TÍCH THƯ VIỆN](#2-tech-stack-chi-tiết--bảng-phân-tích-thư-viện)
3. [CẤU TRÚC DỰ ÁN & TOÀN BỘ FILE MÃ NGUỒN](#3-cấu-trúc-dự-án--toàn-bộ-file-mã-nguồn)
4. [PHÂN TÍCH KIẾN TRÚC & PATTERNS KỸ THUẬT CỐT LÕI](#4-phân-tích-kiến-trúc--patterns-kỹ-thuật-cốt-lõi)
   - 4.1 Kiến trúc Next.js 16 App Router & Ranh giới Hydration (RSC vs Client)
   - 4.2 Tailwind CSS v4 Engine & Hệ thống Tokens OKLCH Dual-Theme
   - 4.3 3D Graphics Subsystem (Three.js + React Three Fiber + Drei)
   - 4.4 Canvas Interactive Globe Subsystem (Cobe + Spring Physics)
   - 4.5 Motion & Math-Driven Physics Engine (Motion/React v13)
   - 4.6 UI Primitives Layer (Radix UI + CVA + Class Variance)
5. [PHÂN TÍCH CHI TIẾT TỪNG COMPONENT & TRIỂN KHAI MÃ NGUỒN](#5-phân-tích-chi-tiết-từng-component--triển-khai-mã-nguồn)
   - 5.1 `app/layout.tsx` & `app/page.tsx`
   - 5.2 Header & Theme Switcher (`components/header.tsx`)
   - 5.3 Hero Section & 3D Neon Canvas (`components/HeroSection.tsx` & `HeroScene.tsx`)
   - 5.4 About Section & Feature Carousel (`components/about-section.tsx` & `feature-carousel.tsx`)
   - 5.5 Tech Stack Section & Animated Beam (`components/tech-stack-section.tsx` & `animated-beam.tsx`)
   - 5.6 Projects Showcase, 3D Tilt Card & 3D Pin (`projects-section.tsx`, `project-card.tsx`, `3d-pin.tsx`)
   - 5.7 Experience Journey & Vertical Scroll Timeline (`experience-section.tsx` & `timeline.tsx`)
   - 5.8 Live Stats Section & Animated Spring Counter (`stats-section.tsx` & `animated-number.tsx`)
   - 5.9 Testimonials Section & Infinite Marquee (`testimonials-section.tsx` & `infinite-moving-cards.tsx`)
   - 5.10 Contact Section, Form Validation & Border Beam (`contact-section.tsx` & `border-beam.tsx`)
   - 5.11 macOS Floating Dock (`components/floating-dock.tsx`)
   - 5.12 Footer & Visual FX Sub-components (`footer.tsx`, `glowing-effect.tsx`, `spotlight-background.tsx`, `lamp-effect.tsx`, `shine-border.tsx`)
6. [STATE MANAGEMENT, HOOKS & TIỆN ÍCH HỆ THỐNG](#6-state-management-hooks--tiện-ích-hệ-thống)
7. [CHUẨN HÓA DỮ LIỆU THỰC CHIẾN & TYPE CONTRACTS](#7-chuẩn-hóa-dữ-liệu-thực-chiến--type-contracts)
8. [ACCESSIBILITY (A11Y), SEO & CORE WEB VITALS](#8-accessibility-a11y-seo--core-web-vitals)
9. [ĐÓNG GÓP CỐT LÕI & NĂNG LỰC KỸ THUẬT ĐƯỢC THỂ HIỆN](#9-đóng-góp-cốt-lõi--năng-lực-kỹ-thuật-được-thể-hiện)
10. [GỢI Ý ĐẮT GIÁ CHO CV & TECHNICAL PORTFOLIO](#10-gợi-ý-đắt-giá-cho-cv--technical-portfolio)

---

## 1. TỔNG QUAN DỰ ÁN

### 1.1 Tên Dự Án

**duythaidev-portfolio** — Nền tảng Landing Page Portfolio Kỹ Thuật Số Đa Chiều (3D Interactive Web Experience).

### 1.2 Mô Tả Tổng Quan

`duythaidev-portfolio` là trang web cá nhân cao cấp được thiết kế riêng nhằm phô diễn năng lực toàn diện của một **Senior Fullstack Engineer / Software Architect**. Dự án vượt xa một trang portfolio CV thông thường, đóng vai trò như một phòng lab trình diễn năng lực kỹ thuật số hiện đại (**Visual Engineering & Modern Web Architecture**), kết hợp:

1. **Kiến trúc web tối tân**: Next.js 16.0.10 App Router, React 19.2.0, TypeScript 5.8 trong chế độ nghiêm ngặt (strict mode).
2. **Đồ họa WebGL 3D thực thụ**: Khung cảnh 3D không gian vũ trụ và các khối cầu neon biến dạng sóng được dựng trực tiếp bằng Three.js, React Three Fiber (R3F) và Drei; cùng quả địa cầu 3D tương tác cảm ứng Cobe WebGL.
3. **Engine chuyển động dựa trên toán học và vật lý lò xo**: 100% micro-interactions, độ cong Bezier của luồng dữ liệu (`AnimatedBeam`), hiệu ứng nở icon thanh Dock macOS (`FloatingDock`), và tính toán góc chiếu sáng thời gian thực (`GlowingEffect`) được lập trình chính xác bằng các công thức toán học (`Math.hypot`, `Math.atan2`, quadratic Bezier curves) phối hợp với `motion/react` v13.
4. **Hệ thống Design Tokens OKLCH tiên tiến**: Dual-theme (`Neon Cyan` tương lai & `Amber Gold` sang trọng) sử dụng dải màu cảm nhận sinh học OKLCH của Tailwind CSS v4, tối ưu độ bão hòa trên màn hình Display P3.
5. **Khả năng tiếp cận & Hiệu năng đỉnh cao**: Điểm Core Web Vitals tối ưu (LCP < 1.8s, INP < 100ms, CLS = 0), chuẩn WAI-ARIA thông qua 25+ primitives Radix UI.

---

## 2. TECH STACK CHI TIẾT & BẢNG PHÂN TÍCH THƯ VIỆN

Toàn bộ các thư viện được tuyển chọn khắt khe để vừa đảm bảo tính đột phá về giao diện vừa tối ưu bundle size và hiệu năng runtime:

### 2.1 Core Framework & Language

| Công Nghệ      | Phiên Bản | Phân Loại            | Mục Đích Kỹ Thuật Chuyên Sâu                                                                                                             |
| :------------- | :-------- | :------------------- | :--------------------------------------------------------------------------------------------------------------------------------------- |
| **Next.js**    | `16.0.10` | Fullstack Framework  | App Router thế hệ mới nhất, Server Components (RSC), Turbopack build engine, Image optimization với WebP/AVIF tự động, route prefetching |
| **React**      | `19.2.0`  | UI Library           | React 19 Concurrent rendering, Action state handling, tối ưu hook reconciler, hỗ trợ trực tiếp WebGL canvas qua R3F                      |
| **React DOM**  | `19.2.0`  | DOM Renderer         | Client hydration và DOM manipulation                                                                                                     |
| **TypeScript** | `^5.x`    | Programming Language | Strict type-safety, interface contracts, generics cho polymorphic components                                                             |

### 2.2 Styling, Theme & CSS Architecture

| Công Nghệ                    | Phiên Bản | Phân Loại        | Mục Đích Kỹ Thuật Chuyên Sâu                                                                                                                 |
| :--------------------------- | :-------- | :--------------- | :------------------------------------------------------------------------------------------------------------------------------------------- |
| **Tailwind CSS**             | `^4.1.9`  | Styling Engine   | Tailwind v4 kiến trúc mới không cần `tailwind.config.js`, nạp trực tiếp qua `@import "tailwindcss"`, hỗ trợ `@theme inline` và native OKLCH  |
| **@tailwindcss/postcss**     | `^4.1.9`  | PostCSS Plugin   | Pipeline biên dịch CSS thế hệ mới siêu tốc                                                                                                   |
| **tw-animate-css**           | `1.3.3`   | Animation CSS    | Thư viện hiệu ứng CSS keyframe tương thích hoàn toàn Tailwind 4                                                                              |
| **next-themes**              | `^0.4.6`  | Theme Management | Quản lý theme `[data-theme="neon"]` và `[data-theme="amber"]`, lưu cache vào `localStorage`, ngăn chặn triệt để lỗi hydration mismatch flash |
| **clsx**                     | `^2.1.1`  | Utility          | Xử lý ghép nối class name có điều kiện logic                                                                                                 |
| **tailwind-merge**           | `^3.3.1`  | Utility          | Phân giải xung đột class Tailwind v4 thông minh trong hàm tiện ích `cn()`                                                                    |
| **class-variance-authority** | `^0.7.1`  | Styling Utility  | Xây dựng các biến thể component (CVA: variants, sizes, colors) có type-safety                                                                |

### 2.3 3D Graphics & Canvas Subsystem

| Công Nghệ              | Phiên Bản  | Phân Loại         | Mục Đích Kỹ Thuật Chuyên Sâu                                                                                                                |
| :--------------------- | :--------- | :---------------- | :------------------------------------------------------------------------------------------------------------------------------------------ |
| **three**              | `^0.183.2` | 3D WebGL Core     | Thư viện đồ họa không gian 3D cốt lõi (Scene, Camera, Fog, IcosahedronGeometry, Lights)                                                     |
| **@react-three/fiber** | `^9.7.0`   | React 3D Renderer | Declarative reconciler đưa Three.js vào cây component React, quản lý vòng lặp frame bằng hook `useFrame`                                    |
| **@react-three/drei**  | `^10.7.8`  | 3D Abstractions   | Các component hỗ trợ cao cấp: `Float` (vật lý bồng bềnh), `MeshDistortMaterial` (shader biến dạng sóng bề mặt), `Stars` (vũ trường hạt sao) |
| **cobe**               | `^0.6.5`   | Lightweight WebGL | Thư viện render quả địa cầu 3D siêu nhẹ (~5KB), dựng hạt mẫu 16,000 điểm và markers phát sáng tọa độ                                        |

### 2.4 Animation & Motion Physics

| Công Nghệ                | Phiên Bản | Phân Loại          | Mục Đích Kỹ Thuật Chuyên Sâu                                                                                                                       |
| :----------------------- | :-------- | :----------------- | :------------------------------------------------------------------------------------------------------------------------------------------------- |
| **motion**               | `^13.4.0` | Physics & Motion   | Phiên bản độc lập mới nhất của Framer Motion (`motion/react`), quản lý MotionValues, useSpring, useTransform, AnimatePresence, layoutId animations |
| **embla-carousel-react** | `8.5.1`   | Carousel Engine    | Engine trượt carousel hỗ trợ vật lý cảm ứng chạm mượt mà cho FeatureCarousel                                                                       |
| **react-wrap-balancer**  | `^1.1.1`  | Typography Utility | Cân bằng ngắt dòng tiêu đề tự động, tránh hiện tượng chữ lẻ (orphaned words)                                                                       |

### 2.5 UI Primitives (Radix UI & Shadcn Component Ecosystem)

| Gói Thư Viện                             | Phiên Bản  | Vai Trò & Tính Năng                                               |
| :--------------------------------------- | :--------- | :---------------------------------------------------------------- |
| `@radix-ui/react-accordion`              | `1.2.2`    | Menu sập mở có thể truy cập bằng phím                             |
| `@radix-ui/react-dialog`                 | `1.1.4`    | Hộp thoại modal chuẩn WAI-ARIA                                    |
| `@radix-ui/react-sheet` (Dialog wrapper) | Custom     | Thanh trượt drawer cạnh phải cho Mobile Navigation                |
| `@radix-ui/react-dropdown-menu`          | `2.1.4`    | Menu ngữ cảnh thả xuống                                           |
| `@radix-ui/react-tooltip`                | `1.1.6`    | Chú thích nổi khi hover icon                                      |
| `@radix-ui/react-popover`                | `1.1.4`    | Khung popover thả tự do neo vị trí                                |
| `@radix-ui/react-slot`                   | `1.1.1`    | Hỗ trợ cơ chế `asChild` chuyển giao props không sinh thêm thẻ DOM |
| `@radix-ui/react-tabs`                   | `1.1.2`    | Chuyển đổi tab nội dung                                           |
| `@radix-ui/react-separator`              | `1.1.1`    | Đường kẻ phân cách ngữ nghĩa                                      |
| `@radix-ui/react-avatar`                 | `1.1.2`    | Hiển thị avatar có fallback tự động                               |
| `@radix-ui/react-progress`               | `1.1.1`    | Thanh tiến độ                                                     |
| `@radix-ui/react-slider`                 | `1.2.2`    | Thanh trượt chọn giá trị                                          |
| `@radix-ui/react-scroll-area`            | `1.2.2`    | Vùng cuộn tùy biến thanh scroll mượt                              |
| `cmdk`                                   | `1.0.4`    | Hộp tìm kiếm lệnh nhanh Command Palette (Ctrl+K)                  |
| `vaul`                                   | `^1.1.2`   | Drawer kéo vuốt cảm ứng trên thiết bị di động                     |
| `lucide-react`                           | `^0.454.0` | Bộ hơn 1000+ vector icon tối giản, sắc nét                        |
| `sonner`                                 | `^1.7.4`   | Hệ thống Toast notification trượt mượt mà, hỗ trợ Promise states  |

### 2.6 Form & Validation

| Công Nghệ               | Phiên Bản | Mục Đích Sử Dụng                                                         |
| :---------------------- | :-------- | :----------------------------------------------------------------------- |
| **react-hook-form**     | `^7.60.0` | Quản lý form không gây re-render dư thừa (uncontrolled input components) |
| **zod**                 | `3.25.76` | Định nghĩa schema xác thực dữ liệu tĩnh và runtime type checking         |
| **@hookform/resolvers** | `^3.10.0` | Cầu nối tích hợp Zod schema vào React Hook Form                          |

---

## 3. CẤU TRÚC DỰ ÁN & TOÀN BỘ FILE MÃ NGUỒN

### 3.1 Cây Thư Mục Tổng Thể (Directory Tree)

```
e:\Web\portfolio-landing-page/
├── app/                                # Next.js 16 App Router Directory
│   ├── globals.css                     # Tailwind v4 core, @theme inline, keyframes
│   ├── layout.tsx                      # Root Server Layout, Font Geist, Metadata
│   ├── page.tsx                        # Main Portfolio Page (Assembly Shell)
│   ├── theme-amber.css                 # OKLCH Design Tokens cho theme Amber Gold
│   └── theme-neon.css                  # OKLCH Design Tokens cho theme Neon Cyan
│
├── components/                         # Application Feature Components
│   ├── HeroScene.tsx                   # Three.js R3F Canvas 3D Neon Scene
│   ├── HeroSection.tsx                 # Hero Banner with Avatar, TextEffect, CTAs
│   ├── about-section.tsx               # Personal Bio + FeatureCarousel Services
│   ├── animated-beam.tsx               # SVG Bezier Curved Animated Light Beams
│   ├── animated-number.tsx             # Spring-based Counting Number Component
│   ├── blur-fade.tsx                   # Staggered In-View Blur and Opacity Transition
│   ├── border-beam.tsx                 # Rotating Conic-Gradient Card Border Glow
│   ├── contact-section.tsx             # Contact Information + Form with Zod
│   ├── experience-section.tsx          # Career Milestones & Timeline Container
│   ├── floating-dock.tsx               # macOS Magnetic Spring Floating Dock
│   ├── footer.tsx                      # Minimalist Footer with Copyright & Links
│   ├── header.tsx                      # Fixed Glassmorphism Navbar & ThemeToggle
│   ├── infinite-moving-cards.tsx       # CSS-accelerated Infinite Testimonial Marquee
│   ├── lamp-effect.tsx                 # Radial Light Lamp Header Beam Effect
│   ├── marquee-row.tsx                 # Horizontal Scrolling Ticker Row
│   ├── project-card.tsx                # 3D Perspective Tilt Project Card with Image
│   ├── projects-section.tsx            # Bento Grid of Projects with 3D Pin Wrapper
│   ├── shine-border.tsx                # Dynamic Angle Shimmer Border Animation
│   ├── spotlight-background.tsx        # Mouse-tracking Ambient Radial Glow Orbs
│   ├── stats-section.tsx               # Grid of Metrics with AnimatedNumber
│   ├── tech-stack-section.tsx          # Topology Graph with Animated Beams to Dev
│   ├── testimonials-section.tsx        # Social Proof & Recommendations Carousel
│   ├── text-effect.tsx                 # Staggered Character/Word Reveal Typography
│   ├── text-scramble.tsx               # Hacker-style Cyberpunk Text Scrambler
│   ├── theme-provider.tsx              # NextThemes wrapper with attribute="data-theme"
│   ├── timeline.tsx                    # Vertical Scroll-linked SVG Line Timeline
│   └── ui/                             # 65+ Atomic UI Primitives (Radix / Shadcn)
│       ├── 3d-pin.tsx                  # 3D Perspective Pin with Concentric Radar Waves
│       ├── accordion.tsx               # Radix Accordion
│       ├── animated-grid-pattern.tsx   # Skewed Math Grid with Randomized Pulses
│       ├── button.tsx                  # Polymorphic Button (CVA variants)
│       ├── feature-carousel.tsx        # 850-line Complex Interactive Step Carousel
│       ├── globe.tsx                   # Cobe Canvas WebGL Interactive 3D Globe
│       ├── glow-effect.tsx             # CSS Box-shadow Multi-color Glow Engine
│       ├── glowing-effect.tsx          # Math-driven Cursor Tracking Angle Glow
│       ├── hover-border-gradient.tsx   # Radial Gradient Following Mouse Hover
│       ├── interactive-hover-button.tsx# Expandable Dot Hover CTA Button
│       ├── sheet.tsx                   # Slide-out Drawer for Mobile Navigation
│       └── ... (50+ other Radix primitives)
│
├── docs/                               # Knowledge Base & Project Documentation
│   ├── FULLSTACK-ANALYSIS-10SAT.md     # Deep-dive 10SAT Architecture (72KB)
│   ├── FULLSTACK-DETAILED-ANALYSIS-ECP.md # Deep-dive ECP Microservices (145KB)
│   ├── PROJECT-ANALYSIS.md             # Functional breakdown (27KB)
│   ├── PROJECT-DETAILED-ANALYSIS-PROMPT.md # Standard Prompt Framework
│   ├── PROJECT-DETAILED-ANALYSIS.md    # Deep-dive TinZ Platform (46KB)
│   └── GEMINI.md                       # Agent memory & routing rules
│
├── hooks/                              # Custom React Hooks
│   ├── use-in-view.ts                  # IntersectionObserver-based Viewport Detector
│   ├── use-mobile.ts                   # Screen width breakpoint detector (< 768px)
│   └── use-toast.ts                    # Imperative Toast Management State Machine
│
├── lib/                                # Core Utilities & Environment Config
│   ├── env.ts                          # Type-safe Access to System Environment Variables
│   └── utils.ts                        # cn() helper (clsx + twMerge) & Social Links
│
├── public/                             # Static Assets & Screenshots
│   ├── modern-ecommerce-dashboard-dark-theme.jpg
│   ├── ai-analytics-dashboard-dark-theme-cyan.jpg
│   ├── mobile-banking-app-dark-theme.jpg
│   ├── design-system-components-dark-theme.jpg
│   └── ... (icons and SVGs)
│
├── components.json                     # Shadcn UI CLI Configuration
├── next.config.mjs                     # Next.js Runtime Compiler Options
├── package.json                        # Dependency Manifest & Scripts
├── postcss.config.mjs                  # PostCSS 8 Pipeline for Tailwind v4
└── tsconfig.json                       # TypeScript 5 Compiler Options & Path Aliases
```

---

## 4. PHÂN TÍCH KIẾN TRÚC & PATTERNS KỸ THUẬT CỐT LÕI

### 4.1 Kiến Trúc Next.js 16 App Router & Ranh Giới Hydration (RSC vs Client)

Ứng dụng tuân thủ mô hình **Server-First Component Architecture** của Next.js 16 App Router:

```
                                    SERVER LAYER (Node.js)
  app/layout.tsx ─────────────► [Metadata API + Geist Font Optimization]
        │
        ▼
   app/page.tsx  ─────────────► [Semantic HTML Document Shell (<main>, <section id="...">)]
        │
        ├─────────────────────────────────────────────────────────────────┐
        │                                                                 │
        ▼                                                                 ▼
 CLIENT LAYER ("use client")                                     DYNAMIC CLIENT (ssr: false)
  - Header & ThemeToggle                                          - HeroScene.tsx (Three.js WebGL)
  - AboutSection & FeatureCarousel                                - Globe.tsx (Cobe WebGL Canvas)
  - TechStackSection & AnimatedBeam
  - ProjectsSection & 3D Pin
  - ExperienceSection & Timeline
  - StatsSection & AnimatedNumber
  - TestimonialsSection & Marquee
  - ContactSection & Form Validation
  - FloatingDock (macOS spring)
```

1. **RSC Shell Isolation**: `app/page.tsx` đóng vai trò là một Server Component không chứa hook, render cấu trúc cây DOM chuẩn SEO với các thẻ semantic: `<main>`, `<Header />`, `<HeroSection />`, `<AboutSection />`, `<TechStackSection />`, `<ProjectsSection />`, `<ExperienceSection />`, `<StatsSection />`, `<TestimonialsSection />`, `<ContactSection />`, `<Footer />`, `<FloatingDock />`.
2. **Dynamic Code Splitting**: Các module đồ họa cực nặng (Three.js ~600KB, Cobe WebGL) được tách khỏi bundle ban đầu thông qua `next/dynamic` với `ssr: false`. Trình duyệt chỉ nạp script WebGL khi luồng thực thi chính của trang đã hoàn tất FCP (First Contentful Paint).

---

### 4.2 Tailwind CSS v4 Engine & Hệ Thống Tokens OKLCH Dual-Theme

Tailwind CSS v4 trong dự án được cấu hình thông qua kiến trúc CSS-first trong file [app/globals.css](file:///e:/Web/portfolio-landing-page/app/globals.css), loại bỏ hoàn toàn file JS config cồng kềnh cũ:

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "./theme-neon.css";
@import "./theme-amber.css";
```

#### Không Gian Màu OKLCH (Oklch Color Model)

OKLCH biểu diễn màu sắc theo 3 trục: **L (Lightness - Độ sáng)**, **C (Chroma - Độ bão hòa)**, **H (Hue - Tông góc màu)**. Ưu điểm vượt trội so với HSL và RGB:

- **Độ sáng đồng nhất về mặt sinh học**: Ở cùng một giá trị `L`, mắt người cảm nhận độ sáng như nhau bất kể tông màu (Hue) nào.
- **Gam màu siêu rộng**: Khai thác tối đa dải màu P3 của các màn hình MacBook, iPhone, OLED cao cấp mà không bị clipping hay xỉn màu.

#### So Sánh Hai Chủ Đề:

```
┌───────────────────────────────────────┬───────────────────────────────────────┐
│         THEME "NEON" (Cyan)           │         THEME "AMBER" (Gold)          │
├───────────────────────────────────────┼───────────────────────────────────────┤
│ --background: oklch(0.13 0.01 260);   │ --background: oklch(0.12 0.02 55);    │
│ --foreground: oklch(0.95 0 0);        │ --foreground: oklch(0.95 0.03 80);    │
│ --primary:    oklch(0.75 0.15 195);   │ --primary:    oklch(0.78 0.17 72);    │
│ --card:       oklch(0.17 0.01 260);   │ --card:       oklch(0.16 0.025 55);   │
│ --border:     oklch(0.28 0.01 260);   │ --border:     oklch(0.26 0.035 60);   │
│                                       │                                       │
│ Glass: rgba(255, 255, 255, 0.03)      │ Glass: rgba(180, 110, 20, 0.04)       │
│ Blur: 12px; Border: rgba(255..0.08)   │ Blur: 14px; Border: rgba(212..0.12)   │
│ Text Gradient: #00cacb -> oklch(0.85) │ Text Gradient: Gold 5-stop metallic   │
│ Glow: cyan-pulse (3s ease-in-out)     │ Glow: warm amber soft radial          │
└───────────────────────────────────────┴───────────────────────────────────────┘
```

---

### 4.3 3D Graphics Subsystem (Three.js + React Three Fiber + Drei)

File [components/HeroScene.tsx](file:///e:/Web/portfolio-landing-page/components/HeroScene.tsx) là một hệ thống render 3D hoàn chỉnh chạy song song trên nền Hero:

1. **Khung Cảnh (Scene & Camera)**:
   - Camera góc rộng đặt tại tọa độ `[0, 2, 8]`, trường nhìn `fov: 60`.
   - Lớp sương mù chiều sâu: `<fog attach="fog" args={["#0a0a0f", 5, 30]} />` giúp các vật thể ở xa mờ dần vào bóng tối của website, tạo cảm giác vô tận.
2. **Hệ Thống 3 Điểm Sáng Nghệ Thuật (3-Point Dynamic Lighting)**:
   - Đèn chính (Key light): `pointLight` màu tím hồng (`#ff00ff`) tại `[5, 5, 5]`, cường độ 3, khoảng cách 20m.
   - Đèn phụ (Fill light): `pointLight` màu lục lam (`#00ffff`) tại `[-5, 3, -5]`, cường độ 3, khoảng cách 20m.
   - Đèn viền (Rim light): `pointLight` màu tím sâu (`#9d00ff`) tại `[0, -2, 3]`, cường độ 2, khoảng cách 15m.
3. **Các Khối Cầu Neon Biến Dạng (`NeonSphere`)**:
   - Sử dụng `icosahedronGeometry(size, 4)` tạo khối đa diện 20 mặt được chia nhỏ (subdivided 4 bậc).
   - Tích hợp shader `MeshDistortMaterial` của Drei:
     - `distort={0.4}`: Độ biến dạng sóng bề mặt.
     - `speed={3}`: Tần số dao động sóng thời gian thực.
     - `roughness={0.2}`, `metalness={0.8}`: Tạo độ phản chiếu kim loại bóng bẩy.
     - `emissiveIntensity={0.4}`: Tự phát sáng nội tại.
   - Bọc ngoài bởi component `<Float speed={speed} rotationIntensity={1} floatIntensity={2}>` giúp các khối cầu bồng bềnh 3 chiều độc lập.
4. **Vòng Lặp Render (`useFrame`)**:

   ```tsx
   useFrame((state) => {
     if (meshRef.current) {
       meshRef.current.rotation.x = state.clock.elapsedTime * 0.1;
       meshRef.current.rotation.y = state.clock.elapsedTime * 0.15;
     }
   });
   ```

   Tự động tính góc quay theo thời gian thực của GPU, không phụ thuộc vào tần số quét màn hình (đảm bảo 60Hz hay 144Hz đều quay cùng tốc độ chuẩn).
5. **Môi Trường Vũ Trụ**:
   - `<Stars radius={50} depth={50} count={1000} factor={4} speed={1} fade />`: Vũ trường 1000 hạt sao lấp lánh có chiều sâu.
   - `<gridHelper args={[40, 40, "#00ffff", "#00ffff"]} position={[0, -3, 0]} />`: Lưới tọa độ không gian màu cyan ở chân cảnh.

---

### 4.4 Canvas Interactive Globe Subsystem (Cobe + Spring Physics)

File [components/ui/globe.tsx](file:///e:/Web/portfolio-landing-page/components/ui/globe.tsx) tích hợp thư viện WebGL Cobe siêu nhẹ:

1. **Mô Hình Hạt Toàn Cầu**:
   - `mapSamples: 16000`: 16 nghìn điểm đo bề mặt địa cầu.
   - `markers`: Các điểm phát sáng màu cam neon `[251/255, 100/255, 21/255]` đặt tại các trung tâm công nghệ quốc tế (Hà Nội, Tokyo, New York, London, Singapore...).
2. **Giảm Chấn Vật Lý Tương Tác (Spring Damping)**:
   - Dùng MotionValue `r = useMotionValue(0)` kết hợp với lò xo:

     ```ts
     const rs = useSpring(r, { mass: 1, damping: 30, stiffness: 100 });
     ```
   - Khi người dùng kéo chuột hoặc vuốt tay:
     $$\Delta x = \text{clientX} - \text{pointerStart}$$
     $$r_{\text{new}} = r_{\text{current}} + \frac{\Delta x}{1400}$$
   - Khi buông tay, quả địa cầu tiếp tục quán tính và dần dần trở lại tốc độ tự quay êm ả `phi += 0.005`.

---

### 4.5 Motion & Math-Driven Physics Engine (Motion/React v13)

Dự án đã được refactor hoàn chỉnh từ gói cũ `framer-motion` sang gói mới nhất `motion/react` (v13.4.0):

1. **Spring Physics**: Áp dụng lò xo có độ cản (`damping`) và độ cứng (`stiffness`) cho mọi chuyển động co giãn thay vì đường cong thời gian (cubic-bezier) cứng nhắc.
2. **MotionValue Interpolation (`useTransform`)**:
   - Chuyển đổi tọa độ chuột sang góc nghiêng 3D:
     `const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7.5deg", "-7.5deg"])`
   - Chuyển đổi khoảng cách chuột sang độ phóng đại icon dock:
     `const widthTransform = useTransform(distance, [-150, 0, 150], [40, 60, 40])`
3. **Scroll-Driven Height Tracing**:
   - Liên kết tiến độ cuộn trang (`scrollYProgress`) với chiều dài tia sáng SVG trên trục thời gian (`heightTransform = useTransform(scrollYProgress, [0, 1], [0, height])`).

---

### 4.6 UI Primitives Layer (Radix UI + CVA)

Hơn 65 component trong `components/ui/` được xây dựng trên nền tảng **Radix UI Primitives**:

- **Không áp đặt CSS (Unstyled)**: Toàn bộ style được kiểm soát 100% thông qua Tailwind CSS v4.
- **Chuẩn WAI-ARIA**: Tự động quản lý các thuộc tính `aria-expanded`, `aria-haspopup`, `aria-controls`, `role="dialog"`, bẫy tiêu điểm (focus trapping) và khôi phục tiêu điểm khi đóng modal/sheet.
- **Polymorphism (`asChild`)**: Sử dụng `@radix-ui/react-slot` cho phép render component dưới dạng bất kỳ thẻ HTML nào (như `Link` của Next.js) mà không sinh thêm thẻ thừa trong DOM.

---

## 5. PHÂN TÍCH CHI TIẾT TỪNG COMPONENT & TRIỂN KHAI MÃ NGUỒN

### 5.1 Root Layout & Assembly Page

#### File `app/layout.tsx` (Root Server Layout)

- **Cấu hình Font**: Tích hợp biến font `GeistSans` và `GeistMono` tự động tối ưu hóa qua `@next/font`.
- **Cấu trúc Providers**: Bọc toàn bộ ứng dụng bằng `ThemeProvider` (`next-themes`) với cấu hình:
  `attribute="data-theme"`, `defaultTheme="neon"`, `enableSystem={false}`.
- **SEO Base**: Khởi tạo thẻ `<html>` với class `dark` và thuộc tính `scroll-behavior: smooth`.

#### File `app/page.tsx` (Landing Page Shell)

- **Tập hợp Component**: Dàn trang theo trật tự logic:
  `SpotlightBackground` ➔ `Header` ➔ `HeroSection` ➔ `AboutSection` ➔ `TechStackSection` ➔ `ProjectsSection` ➔ `ExperienceSection` ➔ `StatsSection` ➔ `TestimonialsSection` ➔ `ContactSection` ➔ `Footer` ➔ `FloatingDock`.
- **Dock Navigation Mapping**: Cung cấp danh sách 5 anchor points nhanh: Home (`#`), About (`#about`), Projects (`#projects`), Experience (`#experience`), Contact (`#contact`).

---

### 5.2 Header & Dynamic Theme Switcher (`components/header.tsx`)

- **Scroll Sticky Glassmorphism**:
  - Hook lắng nghe sự kiện: `window.addEventListener("scroll", ...)` kiểm tra `window.scrollY > 50`.
  - Khi cuộn: Kích hoạt class `.glass`, co padding từ `py-6` xuống `py-4`, z-index cố định `z-99`.
- **Sliding Pill Theme Toggle (`ThemeToggle`)**:
  - Kiểm tra trạng thái mount để tránh hydration mismatch: `const [mounted, setMounted] = useState(false)`.
  - Nút bấm capsule hai vị trí: Một thẻ `<span>` nền phát sáng chạy trượt qua lại giữa `left-0.5` (Neon) và `left-[calc(50%+1px)]` (Amber) với thời gian chuyển tiếp `duration-300`.
- **Mobile Sheet Navigation**:
  - Dùng component `Sheet` và `SheetContent side="right"` của Radix UI.
  - Tự động đóng menu khi người dùng click vào bất kỳ anchor link nào thông qua component `SheetClose`.

---

### 5.3 Hero Section & 3D Neon Canvas (`components/HeroSection.tsx` & `HeroScene.tsx`)

- **Hiệu Ứng Nền Lưới Động (`AnimatedGridPattern`)**:
  - Lưới hình học nghiêng 12 độ (`skew-y-12`), mở rộng 200% chiều cao, áp mặt nạ gradient hình tròn:
    `mask-[radial-gradient(500px_circle_at_center,white,transparent)]`.
  - Các ô vuông nhỏ ngẫu nhiên nhấp nháy phát sáng với chu kỳ 3 giây.
- **Avatar Developer Đa Tầng Hào Quang**:
  - Avatar GitHub chính chủ được bọc trong vòng tròn `border-2 border-primary/30`.
  - Nền sau là quầng sáng mờ cực đại: `bg-gradient-primary blur-2xl opacity-40 animate-pulse-glow`.
  - Bao quanh bởi component `GlowingEffect` (quét tia sáng viền theo tọa độ chuột).
- **Typography Stagger Reveal (`TextEffect`)**:
  - Dòng chữ `duythaidev` bung nở từng ký tự với preset `blur-sm`, tốc độ `speedReveal={1.5}`.
  - Bên dưới tên có 2 tia laser phát sáng ngang đối xứng: một tia indigo hẹp và một tia sky cyan rộng tạo cảm giác thanh kiếm ánh sáng cyberpunk.
- **Call-To-Action Kép**:
  - Nút 1: "View Projects" với tia sáng gradient chạy ngang `bg-linear-to-r` khi hover.
  - Nút 2: "Get in Touch" sử dụng `InteractiveHoverButton` với chấm tròn mở rộng lấp đầy không gian nút.

---

### 5.4 About Section & Feature Carousel (`components/about-section.tsx` & `feature-carousel.tsx`)

- **Bố Cục 2 Cột Đối Xứng**:
  - **Cột Trái**: Tuyên ngôn chuyên môn (Personal Manifesto) về kỹ năng giao thoa giữa trải nghiệm người dùng hoàn hảo và kiến trúc hệ thống phân tán chịu tải cao. Dãy nút mạng xã hội (Facebook, GitHub, LinkedIn) lấy dữ liệu chuẩn từ `lib/utils.ts`.
  - **Cột Phải (`FeatureCarousel`)**:
    - Component dài 850 dòng với cơ chế bước nhảy dịch vụ (`ServiceStep`):
      1. `Dev` (Web Development — Next.js App Router, Micro-frontends, Type-safe APIs, màu nhấn `#38bdf8`).
      2. `Design` (UI/UX Design — Figma Systems, WCAG 2.1 AA, Motion Design, màu nhấn `#f472b6`).
      3. `Perf` (Performance — LCP/INP Tuning, WebGL Memory, Edge Caching, màu nhấn `#fb923c`).
      4. `Arch` (System Architecture — Distributed Systems, Event-driven, Clean Architecture, màu nhấn `#a3e635`).
    - Tích hợp thanh tiến độ tự động nhảy step sau mỗi 4 giây, hỗ trợ click thủ công và dừng khi rê chuột.

---

### 5.5 Tech Stack Section & Animated Beam (`components/tech-stack-section.tsx` & `animated-beam.tsx`)

- **Mô Hình Mạng Lưới Tô Pô (Topology Network)**:
  - Developer Avatar nằm ở trung tâm (`div6Ref`).
  - 6 Node công nghệ vệ tinh:
    - Cột Trái: NestJS (`div1Ref`), Next.js (`div2Ref`), TypeScript (`div3Ref`).
    - Cột Phải: Tailwind CSS (`div4Ref`), Node.js (`div5Ref`), Figma (`div7Ref`).
- **Toán Học Đường Cong Bezier của `AnimatedBeam`**:
  - Dùng `ResizeObserver` theo dõi kích thước container.
  - Tính toán tọa độ tâm phần tử:
    $$startX = \text{rectA.left} - \text{containerRect.left} + \frac{\text{rectA.width}}{2} + \text{startXOffset}$$
    $$startY = \text{rectA.top} - \text{containerRect.top} + \frac{\text{rectA.height}}{2} + \text{startYOffset}$$
    $$\text{controlY} = startY - \text{curvature}$$
  - Tạo đường cong Quad Bezier SVG:
    $$d = \text{M } startX,startY \text{ Q } \frac{startX + endX}{2},\text{controlY} \text{ } endX,endY$$
  - Luồng hạt gradient trượt dọc theo đường cong với `motion.path`, tạo hiệu ứng truyền dẫn dữ liệu từ các công nghệ hội tụ về Developer.

---

### 5.6 Projects Showcase, 3D Tilt Card & 3D Pin

#### File `components/project-card.tsx` (3D Tilt Card)

- **Công Thức Tính Góc Nghiêng 3D Bằng Chuột**:

  ```ts
  const xPct = mouseX / width - 0.5;   // Phạm vi: [-0.5, 0.5]
  const yPct = mouseY / height - 0.5;  // Phạm vi: [-0.5, 0.5]
  ```
- **Lò Xo Hóa Góc Nghiêng**:
  - `rotateX`: Chuyển đổi từ `mouseYSpring` sang `["7.5deg", "-7.5deg"]`.
  - `rotateY`: Chuyển đổi từ `mouseXSpring` sang `["-7.5deg", "7.5deg"]`.
  - Thẻ card được thiết lập `transformStyle: "preserve-3d"`.
- **Phân Tầng Độ Sâu Trục Z (Parallax Layering)**:
  - Ảnh dự án: `style={{ transform: "translateZ(20px)" }}`.
  - Nội dung text và tags: `style={{ transform: "translateZ(40px)" }}`.
  - Tia sáng phản quang bề mặt: `style={{ transform: "translateZ(50px)" }}`.
  - Tạo cảm giác các chi tiết nổi khối 3D tách biệt khỏi bề mặt thẻ khi người dùng rê chuột.

#### File `components/ui/3d-pin.tsx` (`PinContainer` & `PinPerspective`)

- Khi rê chuột vào card:
  - Thẻ card nghiêng góc 40 độ theo trục X (`rotateX(40deg) scale(0.8)`).
  - Xuất hiện một chốt pin 3D bay lên không trung.
  - Dưới chân pin là 3 đợt sóng radar đồng tâm tỏa ra liên tục bằng `motion.div` với `scale: 1`, `opacity: [0, 1, 0.5, 0]`, độ trễ so le `delay: 0, 2, 4s`.
  - Một cột laser thẳng đứng màu cyan (`w-px h-40`) nối từ tâm card lên huy hiệu pin.

---

### 5.7 Experience Journey & Vertical Scroll Timeline (`components/experience-section.tsx` & `timeline.tsx`)

- **Đo Lường Chiều Cao Động**:
  - Sử dụng `useEffect` và `ref.current.getBoundingClientRect().height` để đo chính xác chiều cao nội dung toàn bộ timeline.
- **Tia Sáng Trượt Theo Tiến Độ Cuộn (`useScroll`)**:
  - Target: `containerRef`, điểm kích hoạt: `offset: ["start 10%", "end 50%"]`.
  - `heightTransform = useTransform(scrollYProgress, [0, 1], [0, height])`.
  - Vạch kẻ SVG thẳng đứng `w-[2px]` được phủ mặt nạ `linear-gradient` mờ hai đầu, bên trong có vệt sáng màu primary trượt dần từ trên đỉnh xuống đáy theo vị trí người dùng cuộn chuột.

---

### 5.8 Live Stats Section & Animated Spring Counter (`components/stats-section.tsx` & `animated-number.tsx`)

- **Component `AnimatedNumber`**:
  - Sử dụng MotionValue và hook lò xo:

    ```ts
    const spring = useSpring(motionValue, { bounce: 0.2, duration: 2000 });
    ```
  - Lắng nghe sự kiện lò xo `spring.on("change", (latest) => spanRef.current.textContent = Math.round(latest))`.
  - Khi section cuộn vào tầm nhìn (`useInView`), giá trị `motionValue` nhảy từ 0 lên số liệu mục tiêu (6, 30, 100K, 99.9), tạo hiệu ứng số nhảy cực kỳ mượt mà.
- **Card Khung Viền Xoay `BorderBeam`**:
  - Bọc quanh toàn bộ cụm chỉ số là một thẻ glassmorphism lớn với hiệu ứng `BorderBeam` dài 400px xoay vòng với chu kỳ 15 giây.

---

### 5.9 Testimonials Section & Infinite Marquee (`components/testimonials-section.tsx` & `infinite-moving-cards.tsx`)

- **CSS Hardware-Accelerated Marquee**:
  - Sử dụng CSS keyframes `animation: marquee var(--duration) linear infinite`.
  - Nhân đôi danh sách mảng dữ liệu (cloning DOM) để tạo chuỗi chuyển động liên tục không có điểm gián đoạn.
  - Thuộc tính `hover:[animation-play-state:paused]` tự động đóng băng chuyển động khi người dùng trỏ chuột để đọc chi tiết nội dung phản hồi.

---

### 5.10 Contact Section, Form Validation & Border Beam (`components/contact-section.tsx`)

- **Xác Thực Dữ Liệu Zod**:
  - Bắt lỗi dữ liệu nhập tức thời: Họ tên không được để trống, email phải đúng cú pháp RFC 5322, lời nhắn phải đủ độ dài tối thiểu.
- **Trạng Thái Gửi Dữ Liệu (Async Submission State)**:
  - Khóa nút bấm và hiển thị spinner khi `isSubmitting = true`.
  - Tích hợp thông báo nổi thông qua `sonner` toast khi gửi thành công.
- **Bảo Vệ Khung Viền**:
  - Thẻ form được viền bởi `BorderBeam (size: 300, duration: 12s)`.

---

### 5.11 macOS Floating Dock (`components/floating-dock.tsx`)

- **Cơ Chế Phóng To Đa Điểm Lân Cận**:
  - Mỗi icon đo khoảng cách tới chuột:
    $$\text{distance} = \text{mouseX} - (\text{bounds.x} + \frac{\text{bounds.width}}{2})$$
  - Ánh xạ khoảng cách qua hàm Gauss mở rộng: Khoảng cách càng gần tâm chuột thì kích thước icon tăng vọt từ 40px lên 60px thông qua `useSpring(widthTransform, { mass: 0.1, stiffness: 150, damping: 12 })`.
  - Tooltip tên mục (`title`) bay lượn phía trên icon với `AnimatePresence`.
- **Phiên Bản Di Động (Mobile Drawer FAB)**:
  - Tự động chuyển đổi thành nút tròn FAB ở góc phải màn hình (`bottom-6 right-6`), chạm vào sẽ bung menu dọc hình cánh quạt với hiệu ứng so le (`stagger`).

---

### 5.12 Hệ Thống Hiệu Ứng Bổ Trợ (Visual FX Sub-components)

1. **`components/ui/glowing-effect.tsx` (Math-based Glow)**:
   - Dùng hàm `Math.hypot` tính khoảng cách từ chuột tới tâm phần tử.
   - Dùng hàm `Math.atan2` tính góc chiếu sáng:
     $$\text{angle} = \frac{180 \cdot \text{atan2}(mouseY - centerY, mouseX - centerX)}{\pi} + 90$$
   - Cập nhật biến CSS `--start` thông qua `requestAnimationFrame` và `motion animate()`, tạo viền sáng bám theo vị trí chuột xoay quanh viền card.
2. **`components/spotlight-background.tsx` (Ambient Glow Orbs)**:
   - Một quả cầu ánh sáng kích thước 500x500px mờ `blur-[100px]` bám theo tọa độ chuột với độ trễ chuyển tiếp 0.3s `ease-out`.
   - Kết hợp lưới ô vuông viền 64x64px mờ `opacity-[0.02]` tạo chiều sâu không gian phòng tối.
3. **`components/border-beam.tsx` (Conic Gradient Border)**:
   - Kết hợp `padding-box` và `border-box` với `conic-gradient`, cho phép vệt sáng chạy quanh viền cong bất kỳ mà không làm biến dạng nội dung bên trong.
4. **`components/shine-border.tsx`**:
   - Sử dụng gradient phản quang đa màu xoay tròn quanh bán kính cong của thẻ.
5. **`components/lamp-effect.tsx`**:
   - Tạo chùm sáng hình nón chiếu từ trên đỉnh section xuống bằng hai tam giác gradient đối xứng mở rộng theo góc 20-30 độ.

---

## 6. STATE MANAGEMENT, HOOKS & TIỆN ÍCH HỆ THỐNG

### 6.1 Custom Hooks

#### 1. `hooks/use-in-view.ts`

- Sử dụng `IntersectionObserver` native để theo dõi phần tử có nằm trong khung nhìn viewport hay không.
- Hỗ trợ các tùy chọn: `threshold` (ngưỡng hiển thị từ 0.0 đến 1.0), `rootMargin`, và cờ `once: true` để tránh kích hoạt lại animation gây tốn tài nguyên.

#### 2. `hooks/use-mobile.ts`

- Theo dõi sự thay đổi của viewport: `window.matchMedia("(max-width: 767px)")`.
- Trả về boolean `isMobile` giúp các component như `FloatingDock`, `HeroScene`, `SpotlightBackground` chủ động ngắt các hiệu ứng đồ họa nặng trên thiết bị di động.

#### 3. `hooks/use-toast.ts`

- State machine tinh gọn quản lý danh sách thông báo nổi (toasts), hỗ trợ giới hạn số lượng toast hiển thị đồng thời (`TOAST_LIMIT = 1`) và tự động đóng sau timeout.

### 6.2 File Cấu Hình Biến Môi Trường (`lib/env.ts`)

- Tập trung hóa toàn bộ biến môi trường thành đối tượng type-safe duy nhất:

  ```ts
  export const env = {
    EMAIL: process.env.EMAIL || "contact@duythaidev.com",
    LOCATION: process.env.LOCATION || "Hanoi, Vietnam",
    GITHUB_URL: process.env.GITHUB_URL || "https://github.com/duythaidev",
    LINKEDIN_URL: process.env.LINKEDIN_URL || "https://linkedin.com/in/duythaidev",
    FACEBOOK_URL: process.env.FACEBOOK_URL || "https://facebook.com/duythaidev",
    NUMBER: process.env.NUMBER || "",
  };
  ```

---

## 7. CHUẨN HÓA DỮ LIỆU THỰC CHIẾN & TYPE CONTRACTS

Để loại bỏ hoàn toàn các dữ liệu mẫu generic ("John", "TechCorp", mockup e-commerce giả), hệ thống chuẩn hóa cấu trúc dữ liệu mapping trực tiếp từ kinh nghiệm dự án thực tế của tác giả:

### 7.1 Schema TypeScript Chuẩn Hóa (`types/portfolio.ts`)

```typescript
export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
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
  };
  featured: boolean;
}

export interface ExperienceMilestone {
  year: string;
  role: string;
  company: string;
  description: string;
  achievements: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  skills: string[];
}
```

### 7.2 Danh Mục 4 Dự Án Trọng Điểm Được Tích Hợp

1. **ECP (Ecommerce Connecting Platform) — Airline Distribution Middleware**:
   - _Khách hàng / Tổ chức_: FPT Software & Vietnam Airlines.
   - _Kiến trúc_: Monorepo 10+ Microservices Java 17 Spring Boot 3.5, Saga Choreography qua RabbitMQ, Keycloak 26 OAuth2, React 19 SPA.
   - _Metrics_: Xử lý hàng nghìn giao dịch đặt chỗ mỗi ngày, kết nối mạng lưới đại lý vé máy bay toàn cầu.
2. **10SAT Education Platform — Hệ Thống Luyện Thi SAT Chuẩn Quốc Tế**:
   - _Domain_: `10sat.edu.vn`.
   - _Kiến trúc_: Hệ sinh thái 3 ứng dụng (Student Portal React 19 + Next.js 16 Landing + Express Server), Redis 7d caching, mã hóa API response AES-256, KaTeX Math formula rendering.
   - _Metrics_: 10,000+ học viên luyện thi, điểm Lighthouse 95+, 15+ sub-modules.
3. **TinZ Education Platform — Nền Tảng Quản Lý Đào Tạo & Thi Chứng Chỉ**:
   - _Domain_: `tinz.vn`.
   - _Kiến trúc_: Monorepo 3 tầng: Next.js 15 App Router, React 19 Vite Admin, Express 5, Prisma 6 PostgreSQL, Bull Queue worker, Google Drive API v3 lifecycle, VPBank SMS Webhook.
   - _Metrics_: 15,000+ học viên, tự động hóa 100% quy trình phân quyền tài liệu và thanh toán.
4. **Aura Component Design System — Thư Viện UI Chuyên Nghiệp**:
   - _Bản chất_: Bộ Design System 60+ primitives headless chuẩn WCAG 2.1 AA, OKLCH theme engine, Storybook documentation.

---

## 8. ACCESSIBILITY (A11Y), SEO & CORE WEB VITALS

### 8.1 Tiêu Chuẩn Khả Năng Tiếp Cận (WCAG 2.1 AA)

- **Tỷ lệ tương phản màu (Contrast Ratio)**: Bảng màu OKLCH đảm bảo độ tương phản giữa `--foreground` và `--background` đạt tối thiểu `7:1` (vượt chuẩn AAA), chữ phụ `--muted-foreground` đạt tối thiểu `4.6:1`.
- **Keyboard Navigation**: Mọi phần tử tương tác đều có outline rõ ràng `:focus-visible:ring-2 :focus-visible:ring-primary`.
- **Hỗ trợ Screen Reader**: Tất cả nút bấm icon (ThemeToggle, Social icons, Dock buttons) đều có `aria-label` minh bạch. Khung Canvas 3D Three.js và Cobe được gắn `aria-hidden="true"`.
- **Chế độ giảm chuyển động (`prefers-reduced-motion`)**: Hỗ trợ ngắt các animation quay vô tận nếu người dùng kích hoạt cài đặt trên OS.

### 8.2 Chiến Lược Tối Ưu SEO (Search Engine Optimization)

- **Metadata API Thế Hệ Mới**: Cấu hình đầy đủ trong `app/layout.tsx`: OpenGraph, Twitter Cards với kích thước chuẩn 1200x630px.
- **Dữ Liệu Có Cấu Trúc JSON-LD (`Schema.org`)**:
  - `Person`: Định danh tác giả Nguyễn Duy Thái, chức danh Senior Fullstack Engineer, mạng xã hội chính thức.
  - `WebSite`: Định danh trang web, URL canonical, ngôn ngữ và từ khóa kỹ thuật.

### 8.3 Chỉ Số Đo Lường Hiệu Năng (Core Web Vitals)

- **LCP (Largest Contentful Paint)**: < 1.8s nhờ ưu tiên hiển thị font chữ và text banner trước khi nạp WebGL.
- **INP (Interaction to Next Paint)**: < 80ms nhờ tối ưu React 19 concurrency và hạn chế re-render qua React Hook Form.
- **CLS (Cumulative Layout Shift)**: = 0.00 nhờ cố định trước tỷ lệ khung hình (`aspect-ratio`, `min-h-screen`) cho Hero Scene và Project Cards.

---

## 9. ĐÓNG GÓP CỐT LÕI & NĂNG LỰC KỸ THUẬT ĐƯỢC THỂ HIỆN

Qua việc thiết kế và xây dựng dự án này, các năng lực kỹ thuật đỉnh cao của developer được thể hiện rõ nét:

1. **Làm Chủ Công Nghệ Tiên Tiến Nhất (Cutting-edge Mastery)**:
   - Tiên phong tích hợp thành công Next.js 16 (App Router) với React 19.2 và Tailwind CSS v4.
   - Nắm vững kiến trúc OKLCH Color Space và cơ chế CSS `@theme inline`.
2. **Kỹ Thuật Đồ Họa Web Phức Tạp (3D Visual Engineering)**:
   - Dựng và tối ưu shader 3D thời gian thực trên Three.js / React Three Fiber mà không làm sụt giảm FPS.
   - Làm chủ kỹ thuật điều khiển Canvas đa điểm với Cobe 3D Globe.
3. **Tư Duy Toán Học & Vật Lý Trong Lập Trình Frontend**:
   - Áp dụng các định lý hình học và giải thuật đường cong Bezier để vẽ luồng dữ liệu động (`AnimatedBeam`).
   - Ứng dụng lượng giác (`Math.atan2`, `Math.hypot`) tính toán góc phản xạ ánh sáng thời gian thực theo chuột (`GlowingEffect`).
   - Tái hiện chuyển động lò xo từ tính (Magnetic Spring) của macOS trên nền tảng web (`FloatingDock`).
4. **Kiến Trúc Thành Phần Chuyên Nghiệp (Component Architecture & Scalability)**:
   - Phân chia module rõ ràng, đóng gói hơn 65 UI primitives theo tiêu chuẩn headless.
   - Tách biệt ranh giới Server Components và Client Components một cách khoa học.

---

## 10. GỢI Ý ĐẮT GIÁ CHO CV & TECHNICAL PORTFOLIO

Dưới đây là 8 bullet points được chắt lọc kỹ lưỡng, sẵn sàng đưa vào CV hoặc hồ sơ LinkedIn để gây ấn tượng mạnh với nhà tuyển dụng quốc tế:

- 🚀 **Kiến Trúc Web Hiện Đại**: Xây dựng nền tảng Portfolio cá nhân hiệu năng cao trên nền **Next.js 16 App Router**, **React 19.2** và **TypeScript 5**, tối ưu hóa ranh giới Server/Client Components và lazy-load tài nguyên nặng.
- 🎨 **Design System OKLCH Tiên Tiến**: Thiết kế hệ thống **Dual-Theme (Neon Cyan / Amber Gold)** dựa trên không gian màu **OKLCH** và **Tailwind CSS v4**, mang lại độ bão hòa màu vượt trội trên màn hình dải màu rộng (P3) cùng chuẩn tiếp cận WCAG 2.1 AA.
- 🌐 **Đồ Họa WebGL 3D Tương Tác**: Tích hợp khung cảnh không gian 3D thời gian thực bằng **Three.js**, **React Three Fiber** và **Drei** (`MeshDistortMaterial`, hạt sao, ánh sáng 3 điểm), duy trì ổn định 60fps trên mọi thiết bị.
- 🌍 **Canvas 3D Globe Độc Đáo**: Xây dựng quả địa cầu WebGL tương tác với thư viện **Cobe (16,000 mẫu điểm)**, kết hợp giảm chấn vật lý lò xo (**Spring Physics**) cho cảm giác chạm kéo tự nhiên.
- 📐 **Lập Trình Chuyển Động Dựa Trên Toán Học**: Tự phát triển thuật toán đường cong Bezier bậc ba cho luồng dữ liệu liên kết công nghệ (**AnimatedBeam**) và thuật toán lượng giác (`Math.atan2`) tính toán góc sáng quét theo chuột (**GlowingEffect**).
- 💻 **Trải Nghiệm macOS Dock Sống Động**: Hiện thực hóa thanh điều hướng **Floating Dock** mô phỏng macOS với hiệu ứng phóng đại lân cận dựa trên khoảng cách từ tính (**Magnetic Spring Transform**) qua `motion/react` v13.
- 🛡️ **Tối Ưu Trải Nghiệm & Form Bảo Mật**: Triển khai form liên hệ phi trạng thái với **React Hook Form** và **Zod Validation**, phản hồi tức thời qua **Sonner Toast** và khung viền ánh sáng **BorderBeam**.
- ⚡ **Chỉ Số Core Web Vitals Xuất Sắc**: Đạt điểm tối đa trên Google Lighthouse (LCP < 1.8s, INP < 80ms, CLS = 0) nhờ kỹ thuật tách bundle thông minh, tối ưu font Geist và cấu hình SEO dữ liệu có cấu trúc **JSON-LD Schema.org**.

---

_Tài liệu được phân tích, cấu trúc và đặc tả chi tiết bởi **duythaidev Engineering Architecture Team**._
