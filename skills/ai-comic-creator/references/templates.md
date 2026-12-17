# Templates & Worked Example — AI Comic Creator

Tài liệu cung cấp 2 mẫu chuẩn (copy-ready) cho người viết truyện và 1 ví dụ thực tế tiếng Việt hoàn chỉnh.

---

## Template 1: Character Sheet & Style Anchor (Khóa Đồng Nhất Nhân Vật)

```markdown
### CHARACTER SHEET & STYLE ANCHOR
- **Style Anchor (Dán vào cuối mọi prompt):**
  `modern Korean webtoon illustration style, clean crisp lineart, soft cel-shading, vibrant pastel color palette, expressive anime-inspired faces, no text, no speech bubbles, no watermark`
- **Nhân vật A — [Tên]:**
  - *Consistency Token (Tiếng Anh):* `[e.g., Minh, 24yo Vietnamese male, messy black hair, round thin glasses, wearing an oversized sage-green hoodie and dark jeans]`
- **Nhân vật B — [Tên]:**
  - *Consistency Token (Tiếng Anh):* `[e.g., Linh, 23yo Vietnamese female, shoulder-length brown bob hair with bangs, wearing a cream cardigan over a white t-shirt]`
- **Quy tắc ghép:** Luôn giữ nguyên cụm Consistency Token ở đầu prompt và Style Anchor ở cuối prompt để tránh đổi trang phục hoặc kiểu tóc.
```

---

## Template 2: Bảng Kịch Bản Phân Khung (Panel-by-Panel Storyboard)

```markdown
### KỊCH BẢN PHÂN KHUNG (4-PANEL / WEBTOON)
| Panel # | Shot / Angle | Visual Prompt (Copy-Ready) | Dialogue Bubble (Thứ tự đọc) | SFX |
|---|---|---|---|---|
| **1** | Wide Shot, Eye-level | `[Character A Token] sitting at [location]..., generous empty space at top-left for dialogue, [Style Anchor]` | **A (trên-trái):** "..." | *...* |
| **2** | Medium Shot, Over-the-shoulder | `[Character A Token] talking to [Character B Token]..., empty space at top, [Style Anchor]` | **B (trên-phải):** "..." | *...* |
| **3** | Close-up / Dutch Angle | `Close-up of [Character A Token] shocked expression..., dramatic speed lines, [Style Anchor]` | **A (giữa-trên):** "..." | *CHOÁNG!* |
| **4** | Medium Wide, Reaction | `[Character A & B Tokens]..., comedic calm ending, empty space at top, [Style Anchor]` | **B (trên-trái):** "..." | *...* |
```

---

## Ví Dụ Thực Tế (Worked Vietnamese Example)

**Ý tưởng đầu vào:** *"Nam bảo với bạn thân là tối nay quyết tâm đi ngủ sớm lúc 10 giờ để sống lành mạnh, nhưng vừa nằm xuống lại mở điện thoại xem video cắt xà phòng tới 2 giờ sáng."*

### 1. Character Sheet & Style Anchor
- **Format:** 4-Panel (Kishōtenketsu) ghép lưới 2×2 (`2048 × 2048 px`, viền trắng giữa các khung `24 px`).
- **Style Anchor:** `clean slice-of-life webtoon style, expressive cartoon faces, soft warm indoor lighting, crisp lineart, no text, no speech bubbles`
- **Nam (Chính):** `Nam, 22yo Vietnamese guy, short black hair, wearing round black-framed glasses and a plain navy blue t-shirt`
- **Huy (Bạn cùng phòng):** `Huy, 22yo Vietnamese guy, tousled brown hair, wearing a yellow striped pajama shirt`

### 2. Bảng Kịch Bản Phân Khung

| Panel # | Shot / Angle | Visual Prompt (Copy-Ready) | Dialogue Bubble | SFX |
|---|---|---|---|---|
| **1 (Khai)** | Medium Shot, Eye-level | `Nam (22yo Vietnamese guy, short black hair, round black-framed glasses, navy blue t-shirt) standing proudly in a cozy bedroom pointing at a wall clock showing 10:00 PM, Huy (tousled brown hair, yellow striped pajama) looking impressed, generous empty space at top, clean slice-of-life webtoon style, no text, no speech bubbles.` | **Nam (trên-trái):** "Từ hôm nay tao sẽ sống healthy, 10 giờ lên giường!" | *QUYẾT TÂM!* |
| **2 (Thừa)** | Medium Wide, High Angle | `Nam (short black hair, round black-framed glasses, navy blue t-shirt) tucked neatly under a warm blanket in bed, peaceful smile, room lights off, moonlight through window, empty space at top-right, clean slice-of-life webtoon style, no text, no speech bubbles.` | **Nam (bong bóng suy nghĩ):** "Chỉ cần nhắm mắt lại là ngủ ngon thôi..." | *Yên ắng~* |
| **3 (Chuyển)** | Close-up, Low Angle | `Close-up of Nam (short black hair, round black-framed glasses, navy blue t-shirt) lying on his side under blanket, bright blue smartphone screen glowing intensely on his wide-awake hypnotized face, clock in background showing 1:45 AM, clean slice-of-life webtoon style, no text, no speech bubbles.` | **Nam (lẩm bẩm):** "Xem nốt clip cắt xà phòng này rồi ngủ..." | *Lướt... lướt...* |
| **4 (Hợp)** | Wide Shot, Doorway Angle | `Next morning bright sunlight, Huy (yellow striped pajama) opening bedroom door looking shocked, Nam (navy blue t-shirt, round glasses crooked) sitting upright like a zombie with huge dark circles holding phone, empty space at top, clean slice-of-life webtoon style, no text, no speech bubbles.` | **Huy (trên-trái):** "Ủa tưởng 10 giờ ngủ?"<br>**Nam (dưới-phải):** "10 giờ... sáng." | *CẠCH...* |

### 3. Ghi chú dựng trang & Lettering
- **Thứ tự đọc Khung 4:** Đặt bong bóng của Huy ở **trên-trái**, bong bóng của Nam ở **dưới-phải** để người đọc bắt đúng nhịp tung hứng hài hước.
- **Kiểu bong bóng:** Khung 1 dùng viền tròn nét đậm; Khung 2 dùng bong bóng suy nghĩ (viền mây); Khung 3 dùng chữ nhỏ không viền sát miệng; Khung 4 dùng viền tròn thường, chữ *"10 giờ... sáng."* in đậm.
- **Font chữ gợi ý:** `Nunito ExtraBold` hoặc `Anime Ace Việt hóa`, cỡ chữ đồng đều `14–16 pt` trên canvas `2048 × 2048 px`.
- **Xuất file:** Lưu 1 bản PNG không nén để lưu trữ và 1 bản JPG (`1080 × 1080 px`, quality `92%`) để đăng Facebook/Instagram sắc nét.
- **Kiểm tra đồng nhất:** Xác nhận cả 4 khung đều giữ đúng kính gọng tròn đen và áo thun xanh navy của Nam trước khi ghép trang.
