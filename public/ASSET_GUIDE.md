# 📦 Hướng dẫn tải Assets (Ảnh / Video / Nhạc / CV)

File này CHỈ để bạn đọc — không được website sử dụng. Bạn có thể xoá sau khi hoàn thiện.

Nguyên tắc chung: **giữ nguyên tên file & đường dẫn bên dưới** thì mọi thứ tự động hiện lên đúng chỗ.
Nếu muốn đặt tên khác, mở file tương ứng trong `src/data/` và sửa lại đường dẫn.

---

## 1. Ảnh cá nhân — `public/images/profile/`
| File cần tải | Dùng ở đâu |
|---|---|
| `avatar.jpg` | Avatar nhỏ (dự phòng cho tương lai) |
| `hero-portrait.jpg` | Ảnh lớn ở Hero trang chủ — nên là ảnh dọc (tỉ lệ 3:4), rõ mặt, phong cách chuyên nghiệp nhưng năng động |

## 2. CV — `public/cv/`
| File cần tải | Dùng ở đâu |
|---|---|
| `Hang-Doan-CV.pdf` | Nút "Download CV" ở Trang chủ & trang Contact |

## 3. Nhạc nền — `public/audio/`
| File cần tải | Dùng ở đâu |
|---|---|
| `bg-music.mp3` | Nhạc phát lặp lại, nút play góc dưới bên trái. Nên chọn nhạc không lời, tiết tấu nhẹ nhàng — tích cực, dài 1–3 phút là đủ (sẽ tự lặp lại) |

## 4. Ảnh bìa từng dự án (Case Study) — `public/images/projects/<tên-dự-án>/`
| Thư mục | File cần tải |
|---|---|
| `sky-pacific/` | `cover.jpg` — ảnh bìa hiển thị ở card + đầu trang case study |
| `sac-cham/` | `cover.jpg` |
| `tedxftu/` | `cover.jpg` |

Tỉ lệ khuyến nghị: **4:3** cho ảnh card, ảnh nên rõ nét, ưu tiên ảnh có yếu tố con người/sự kiện thật.

## 5. Video từng dự án — `public/videos/projects/<tên-dự-án>/`
| Thư mục | File cần tải |
|---|---|
| `sky-pacific/` | `highlight.mp4` |
| `sac-cham/` | `highlight.mp4` |
| `tedxftu/` | `highlight.mp4` |

Video này nằm ở mục "Proof & Links" cuối mỗi case study, **tự động phát (muted) khi cuộn tới**, bấm loa để bật tiếng.

## 6. Gallery — ấn phẩm thiết kế rời — `public/images/gallery/design/`
Đặt tên đúng theo `src/data/gallery.js`:
- `duyen-dang-ngoai-thuong.jpg`
- `love-box.jpg`
- `blood-donation.jpg`
- `phe-la-tvc.jpg`

## 7. Gallery — hệ thống quản lý (screenshots) — `public/images/gallery/management/`
- `gantt-chart.jpg`
- `kanban-board.jpg`
- `drive-structure.jpg`

## 8. Gallery — Video Reel (TikTok/Event) — `public/videos/gallery/`
- `reel-1.mp4` + ảnh poster `public/images/gallery/reel-1-poster.jpg`
- `reel-2.mp4` + ảnh poster `public/images/gallery/reel-2-poster.jpg`
- (tuỳ chọn) `phe-la-tvc.mp4` nếu có

---

## Muốn thêm / bớt / đổi tên dự án?
Mở các file sau — mọi nội dung chữ + đường dẫn ảnh/video đều nằm ở đây, không cần đụng vào code giao diện:

- `src/data/site.js` → Thông tin cá nhân, số liệu, timeline, học vấn, kỹ năng
- `src/data/projects.js` → 3 case study chính (đúng như trong CV)
- `src/data/gallery.js` → ấn phẩm thiết kế rời + hệ thống quản lý + video reel

## Format khuyến nghị
- Ảnh: `.jpg` hoặc `.webp`, nén dưới ~500KB/ảnh để web load nhanh (dùng [squoosh.app](https://squoosh.app) để nén miễn phí)
- Video: `.mp4` (H.264), nén dưới ~15MB/video nếu có thể — dùng HandBrake hoặc CapCut export "Web/Compress"
