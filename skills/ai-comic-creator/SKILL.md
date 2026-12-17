---
name: ai-comic-creator
description: "Chuyển ý tưởng thành truyện tranh hoàn chỉnh cho người viết truyện: thiết kế Character Sheet giữ đồng nhất nhân vật, chia nhịp 4-panel hoặc Webtoon cuộn dọc, viết kịch bản từng khung (Góc máy, Prompt, Thoại, SFX) và bố cục bong bóng thoại."
metadata:
  code: "AI-42"
  title: "AI Comic Creator"
  group: "Dễ lan truyền"
  priority: null
  target_users: "Người viết truyện"
  menu_categories: ["Design", "Writing"]
  version: "1.0.0"
---

# AI Comic Creator - Chuyển ý tưởng thành truyện tranh

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Skill hỗ trợ người viết truyện, tác giả nghiệp dư và nhà sáng tạo nội dung biến một ý tưởng sơ khai (1 câu hoặc 1 đoạn văn ngắn) thành **kịch bản phân khung (storyboard)** và **bộ prompt đồng nhất nhân vật** sẵn sàng dựng thành truyện tranh 4 khung (4-koma), truyện ngắn mạng xã hội hoặc Webtoon cuộn dọc.

## Khi nào kích hoạt (When to Use)

Kích hoạt skill này khi người dùng:
- Có một ý tưởng câu chuyện, mẩu hội thoại hài hước hoặc tình huống đời thường và muốn chuyển thành truyện tranh nhiều khung hình.
- Gặp vấn đề **nhân vật bị biến đổi ngoại hình** qua từng khung hình khi vẽ bằng AI (đổi kiểu tóc, đổi màu áo, lệch nét mặt).
- Chưa biết cách chia nhịp (pacing), chọn góc máy (shot/angle), viết hiệu ứng âm thanh (SFX) hoặc sắp xếp thứ tự bong bóng thoại (reading order) cho dễ đọc trên điện thoại.
- Muốn chọn phong cách mỹ thuật phù hợp (Manga trắng đen, Webtoon màu Hàn Quốc, Slice-of-life nét mảnh, hoặc Chibi 4-panel).

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Nếu người dùng chỉ đưa ra ý tưởng cốt truyện ngắn, áp dụng **Smart Defaults** để lên ngay bản nháp hoàn chỉnh:

| Tham số | Mô tả | Smart Default |
|---|---|---|
| Định dạng truyện (Format) | 4-panel (Kishōtenketsu), Carousel Instagram (`4:5`), hay Webtoon cuộn dọc (`9:16`) | **4-Panel (4 khung vuông/dọc)** cho truyện ngắn, hoặc **Webtoon 6-8 khung** cho truyện có cốt truyện |
| Phong cách vẽ (Art Style) | Anime/Webtoon màu, Manga nét mực, Chibi dễ thương, hay Western Comic | **Modern Webtoon / Slice-of-life màu tươi sáng** (nét sạch, biểu cảm rõ) |
| Số lượng nhân vật chính | 1-3 nhân vật (càng ít càng dễ giữ đồng nhất bằng AI) | **2 nhân vật** (1 chính + 1 phụ đối thoại) |
| Độ dài thoại mỗi khung | Ngắn gọn cho điện thoại hay nhiều lời dẫn | **Tối đa 1-2 bong bóng/khung**, mỗi bong bóng `≤ 12 từ` |
| Ngôn ngữ SFX (Hiệu ứng âm thanh) | Tiếng Việt thuần (*BỤP, XOẢNG, RẦM*) hay tiếng Anh/Nhật | **Tiếng Việt tự nhiên** (kèm gợi ý vị trí đặt chữ) |

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

Thực hiện tuần tự 5 bước để đảm bảo câu chuyện có nhịp điệu cuốn hút và hình ảnh đồng nhất:

1. **Khóa Thiết Kế Nhân Vật (Character Sheet & Consistency Tokens):**
   - Trước khi viết prompt từng khung, tạo **Character Token** cố định cho mỗi nhân vật: *Giới tính/Độ tuổi + Kiểu tóc & Màu tóc + Đặc điểm mặt/kính + Trang phục cố định + Bảng màu chủ đạo*.
   - Quy tắc vàng: Mọi prompt khung hình đều phải copy nguyên văn cụm **Character Token** và **Style Anchor** (mỏ neo phong cách) để AI không vẽ lệch nhân vật.
   - Nếu công cụ vẽ hỗ trợ ảnh tham chiếu (Character Reference / Seed lock), hướng dẫn người dùng tạo 1 tấm *Character Turnaround Sheet* (chính diện + góc nghiêng) trước khi vẽ các khung truyện.
2. **Chia Nhịp Kể Chuyện (Story Pacing):**
   - Với **4-panel (Kishōtenketsu):** Khung 1 *Khai (Giới thiệu bối cảnh)* → Khung 2 *Thừa (Phát triển tình huống)* → Khung 3 *Chuyển (Cao trào/Bất ngờ)* → Khung 4 *Hợp (Kết đọng/Gây cười)*.
   - Với **Webtoon cuộn dọc:** Xen kẽ khung rộng toàn cảnh (establishing shot) với khung cận mặt (close-up) và chừa khoảng trắng chuyển cảnh (vertical gutters `150-300 px`) để tạo nhịp thở cảm xúc.
3. **Phân Khung Chi Tiết (Panel-by-Panel Script):**
   - Lập bảng đầy đủ 5 cột cho từng khung:
     `Panel # | Shot/Angle (Góc máy) | Visual Prompt (Tiếng Anh) | Dialogue Bubble (Thoại tiếng Việt) | SFX (Âm thanh)`.
   - Đa dạng hóa góc máy để tránh đơn điệu: *Wide shot* (mở cảnh), *Medium shot* (đối thoại), *Over-the-shoulder* (tương tác 2 người), *Extreme close-up* (nhấn cảm xúc sốc/buồn), *Dutch angle* (kịch tính).
   - Mỗi khung chỉ nên chứa **1 hành động chính** và **1 nhịp cảm xúc rõ ràng**.
4. **Quy Hoạch Bong Bóng Thoại & Thứ Tự Đọc (Speech Bubble Layout):**
   - Quy tắc đọc chuẩn Việt Nam/quốc tế: **Từ trái sang phải, từ trên xuống dưới (Z-pattern)**.
   - Phân biệt kiểu bong bóng theo ngữ cảnh: *Viền tròn liền* (nói thường), *Đám mây/bong bóng nhỏ* (suy nghĩ), *Viền răng cưa* (hét lớn/hoảng hốt), *Hộp chữ nhật* (lời dẫn/thời gian).
   - Luôn chỉ định trong Visual Prompt vùng trống (negative space ở góc trên trái/phải) để tác giả tự chèn bong bóng thoại bằng công cụ thiết kế, tuyệt đối không để AI tự vẽ chữ tiếng Việt.
5. **Hướng Dẫn Ghép Trang & Hậu Kỳ (Assembly & Lettering):**
   - Ghép các khung theo lưới (Grid 2×2 `2048 × 2048 px` cho 4-panel hoặc dải dọc `800 × 1280 px` mỗi lát cắt cho Webtoon).
   - Dùng font truyện tranh Việt hóa nét tròn dễ đọc (như *UVN Bút Lông, Anime Ace Việt hóa, hoặc Nunito Bold*), mũi tên đuôi bong bóng chỉ thẳng về miệng người nói, không che khuất mắt nhân vật.

### Bảng chọn Góc máy & Nhịp kể (Shot & Pacing Guide)

| Loại góc máy (Shot/Angle) | Mục đích kể chuyện | Vị trí khuyên dùng trong truyện |
|---|---|---|
| **Wide / Establishing Shot** | Giới thiệu không gian, thời gian và vị trí các nhân vật | Khung 1 (Khai) hoặc khi chuyển sang bối cảnh mới |
| **Medium Shot / Over-the-shoulder** | Thể hiện hội thoại, tương tác ánh mắt giữa 2 nhân vật | Khung 2 (Thừa) hoặc các khung đối đáp liên tiếp |
| **Close-up / Extreme Close-up** | Nhấn mạnh biểu cảm sốc, giận dữ, rung động hoặc chi tiết nhỏ | Khung 3 (Chuyển) để đẩy cao trào cảm xúc |
| **High Angle / Dutch Angle** | Tạo cảm giác nhỏ bé, bất an hoặc tình huống trớ trêu | Khung cao trào hoặc khung chuyển biến tâm lý |
| **Reaction Wide Shot** | Thu lại toàn cảnh hậu quả hài hước sau cú twist | Khung 4 (Hợp) để chốt hạ nhịp cười |

### Nguyên tắc không làm (Guardrails)

- Không thay đổi tên gọi, màu tóc, kính mắt hoặc trang phục của nhân vật giữa các khung nếu cốt truyện không có cảnh thay đồ.
- Không đặt hai nhân vật đổi vị trí trái-phải đột ngột qua hai khung liên tiếp (vi phạm quy tắc trục 180 độ) khiến người đọc bị mất phương hướng.
- Không nhồi quá 25 từ vào một khung truyện tranh ngắn; nếu lời thoại dài, hãy tách thành 2 khung hoặc chuyển bớt thông tin sang biểu cảm hình ảnh.
- Không để AI tự sinh chữ trong khung tranh vì chữ tiếng Việt rất dễ bị lỗi dấu và sai chính tả.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Mỗi lần chuyển ý tưởng thành truyện tranh, trả về đủ 4 phần rõ ràng:
1. **Tóm tắt cốt truyện & Nhịp 4 hồi (Story Arc):** Tên truyện, thông điệp/cú twist, định dạng xuất bản.
2. **Character Sheet & Style Anchor:** Bộ từ khóa mô tả cố định cho từng nhân vật và phong cách vẽ chung.
3. **Bảng Kịch Bản Phân Khung (Panel-by-Panel Table):** Đầy đủ `Panel # | Shot/Angle | Visual Prompt | Dialogue Bubble | SFX`.
4. **Sơ đồ bố cục thoại & Ghi chú dựng trang:** Thứ tự đọc bong bóng (A → B), kiểu đuôi thoại và kích thước xuất file.
5. **Hướng dẫn đồng bộ khi vẽ lại (Regeneration Tips):** Cách giữ hạt giống (seed), ảnh tham chiếu và sửa lỗi nhỏ nếu AI vẽ lệch phụ kiện ở 1 khung.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Kiểm tra toàn bộ danh sách sau trước khi hoàn thiện bản dựng và đối chiếu mẫu tại [references/templates.md](./references/templates.md):

- [ ] **Đồng nhất nhân vật 100%:** Character Token (tóc, áo, phụ kiện) được lặp lại chính xác trong mọi Visual Prompt của các khung có nhân vật đó xuất hiện.
- [ ] **Đa dạng góc máy:** Không dùng cùng một góc máy (medium shot) cho 3 khung liên tiếp gây nhàm chán.
- [ ] **Thứ tự đọc không bị rối:** Bong bóng thoại đầu tiên luôn nằm cao hơn và/hoặc bên trái bong bóng trả lời (theo quy tắc Z-pattern).
- [ ] **Thoại ngắn gọn, đúng ngữ điệu:** Mỗi bong bóng ≤ 12 từ, đọc tự nhiên như lời nói thật, không bị văn viết cứng nhắc.
- [ ] **Chừa không gian thoại trong Prompt:** Mọi prompt đều có chỉ dẫn chừa khoảng trống trên đầu nhân vật và cấm AI tự render chữ (`no text, no speech bubbles`).
- [ ] **Đuôi bong bóng & SFX rõ ràng:** Đuôi thoại chỉ đúng hướng nhân vật đang nói, không che mắt; chữ SFX đặt đúng điểm nhấn chuyển động.
- [ ] **Tối ưu đọc trên di động:** Cỡ chữ đủ lớn để đọc thoải mái trên màn hình điện thoại mà không cần phóng to từng khung.
- [ ] **Nhịp truyện trọn vẹn:** Có mở đầu rõ ràng, cao trào chuyển cảnh hợp lý và cú chốt ở khung cuối đúng ý đồ tác giả.
- [ ] **File xuất chuẩn nét:** Khung lưới ghép trang căn đều khoảng cách (gutter), xuất PNG lưu trữ và JPG chất lượng ≥ 90% để đăng mạng xã hội.
