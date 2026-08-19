# Hang Doan — Portfolio

Portfolio cá nhân của **Đoàn Thị Minh Hằng** (Marketing Specialist & Project Leader). React + Vite + Tailwind CSS v4 + Framer Motion.

**Tông màu:** navy blue × white/cream, điểm nhấn be (sand) & vàng nắng (sun) — năng động, tích cực.
**Font chữ:** `Fraunces` (display, hơi nghệ thuật) + `Caveat` (script, dùng cho tagline/nhãn) + `Plus Jakarta Sans` (nội dung).

## Tính năng

- **Intro "Folder"** — màn hình mở đầu hình folder mang tên bạn, bấm vào mới vào portfolio (chạy 1 lần/phiên trình duyệt).
- **Nhạc nền** — nút play/pause góc dưới trái, phát lặp lại, tự bật khi mở portfolio.
- **Multi-page routing** — Home / Projects / Case Study chi tiết / Gallery / Contact, chuyển trang có hiệu ứng fade.
- **Case study đầy đủ** cho 3 dự án chính trong CV: Overview → Challenge → Strategy & Execution → Results → Proof & Links.
- **Gallery** — ấn phẩm thiết kế rời + hệ thống quản lý (Gantt/Kanban/Drive) + video reel.
- **Video tự phát khi cuộn tới** (muted, đúng chuẩn trình duyệt), bấm loa để bật tiếng.
- **Bento grid** ở trang chủ tổng hợp số liệu, timeline, học vấn, kỹ năng — HR lướt 30 giây là nắm hết.
- Responsive, tôn trọng `prefers-reduced-motion`, hover/scroll animation bằng Framer Motion.

## Cấu trúc thư mục

```
src/
  data/            <- SUA NOI DUNG O DAY (khong can dung code UI)
    site.js        thong tin ca nhan, so lieu, timeline, hoc van, ky nang
    projects.js     3 case study chinh
    gallery.js      an pham roi + he thong quan ly + video reel
  components/       Nav, Footer, MusicPlayer, IntroFolder, ProjectCard, AutoPlayVideo...
  pages/            Home, Projects, ProjectDetail, Gallery, Contact
public/
  ASSET_GUIDE.md    <- doc file nay de biet tai anh/video/nhac/CV vao dau
  images/, videos/, audio/, cv/   <- thu muc trong, cho ban tai assets vao
```

## Chạy thử local

```bash
npm install
npm run dev
```
Mở `http://localhost:5173`.

## Build production

```bash
npm run build
npm run preview   # xem thử bản build
```

## Tải ảnh / video / nhạc / CV

Đọc kỹ **`public/ASSET_GUIDE.md`** — liệt kê chính xác tên file & thư mục cho từng phần
(hero portrait, cover từng dự án, video case study, gallery thiết kế, video reel, nhạc nền, CV PDF).
Không có asset thì các khung ảnh/video sẽ tự ẩn, không vỡ layout.

## Đưa lên GitHub & Deploy

### 1. Đẩy code lên GitHub
```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<username>/<repo-name>.git
git push -u origin main
```

### 2a. Deploy bằng GitHub Pages (miễn phí, nhanh)
Project đã cấu hình sẵn để chạy đúng trên GitHub Pages (asset dùng đường dẫn tương đối, routing dùng HashRouter) — không cần sửa gì thêm.
1. Chạy:
   ```bash
   npm run deploy
   ```
2. Vào **Settings → Pages** trên GitHub, chọn branch `gh-pages` làm nguồn (Source).
3. Đợi 1–2 phút rồi mở link `https://<username>.github.io/<repo-name>/`.

**Nếu vẫn trắng trang:** mở DevTools (F12) → tab Console, thường sẽ thấy lỗi 404 cho file JS/CSS — cho biết `dist/` chưa được publish đúng branch, hoặc bạn đang bật Pages ở branch/thư mục sai (phải là `gh-pages`, không phải `main`).

### 2b. Deploy bằng Vercel / Netlify (khuyên dùng — không cần chỉnh `base`)
- Import repo trên vercel.com hoặc netlify.com, build command `npm run build`, output `dist` — xong, tự động deploy mỗi lần push.

## Form liên hệ

Form ở trang Contact hiện mở email client (mailto) có sẵn nội dung — không cần backend.
Muốn nhận submit trực tiếp vào hộp thư mà không cần mở email app, thay thế phần `handleSubmit`
trong `src/pages/Contact.jsx` bằng Formspree (formspree.io) hoặc EmailJS (emailjs.com) — đều có gói miễn phí.

## Đổi màu / font

Toàn bộ token màu & font nằm ở đầu file `src/index.css` (khối `@theme`). Đổi giá trị hex ở đó,
mọi nơi trong site sẽ tự cập nhật theo.
