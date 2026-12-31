# Quy tắc dự án (đọc trước khi sửa code)

Stack: Next.js 16 App Router, TypeScript, Tailwind v4, Biome 2.6, Husky + lint-staged.

## Không viết comment giải thích code

- Không có comment `//` hay `/** */` trong `app/`, `lib/`, `data/`, `components/portfolio/`, `components/blog/`, `components/seo/`, `middleware.ts`.
- Chỉ dùng `// biome-ignore` khi thật sự cần tắt một rule.
- `npm run lint` chạy `scripts/check-comments.mjs` để chặn comment.

## Không ký tự AI slop

- Không emoji, không em dash (`—`), en dash (`–`), curly quotes (`“”‘’`) trong string hiển thị.
- Plugin `plugins/no-ai-slop-chars.grit` chặn khi chạy `npm run lint`.
- Description / micro-label: không dùng dấu `·` (middle dot); dùng `/` hoặc viết lại câu.
- Văn phong copy: đọc skill `stop-slop` trước khi sửa text hiển thị.

## i18n

- Mọi text public đi qua `lib/i18n/dictionaries/en.ts` và `vi.ts`. Không hardcode chuỗi hiển thị.
- `en.ts` là nguồn type `Dictionary`; `vi.ts` phải typed đủ key, văn phong `bạn` + `mình`, tự nhiên, không dịch word-by-word.
- Xưng "anh" chỉ khi nói về Thái (SUGGESTIONS, testimonials).

## Cấu trúc sạch

- `app/` mỏng: chỉ đọc params, gọi guard/DAL/builder rồi render.
- Logic thuần (format, SEO, marquee, guard) đặt trong `lib/`; DAL dùng `server-only`.
- Dùng `parseLocale` / `requireLocale` từ `lib/i18n/guards.ts`, `intlLocale` từ `lib/i18n/format.ts`, builder từ `lib/seo/`.
- Contact links lấy từ `lib/env.ts`, không hardcode.

## Kiểm tra trước khi commit

- Pre-commit tự chạy `tsc --noEmit` và `lint-staged` (Biome + slop chars + comment guard).
- `npm run knip` (audit file/export/dependency thừa, chạy theo yêu cầu; hiện sạch file/dep, còn vài export namespace của `data/portfolio.vi.ts` là chủ đích).
