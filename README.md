# Nihongo Pro Journey
> Bản mở rộng của [Nihongo Pro](https://github.com/vanthuckma/Nihongo-Learn): giữ các tính năng cơ bản (flashcard SRS, từ vựng, kanji, ngữ pháp, hội thoại, shadowing, phát âm, nhạc, kiểm tra, cập nhật dữ liệu, sao lưu, tự báo bản mới) và thêm lộ trình 180 ngày.

**Học chắc mà yêu tiếng Nhật.** Phiên bản độc lập dành cho lộ trình 180 ngày đến N2, có kho N1 thực tế tự chọn.

<!-- stats:start -->
> **Bản dựng 2** (1.0.0) · 11.261 thẻ (gồm 2.215 kanji) · 431 mẫu ngữ pháp · 70 bài hội thoại (70 có ảnh riêng) · 222 mẫu câu · 50 bài hát
<!-- stats:end -->

## Chạy trên Windows (không cần npm install)
1. Giải nén ZIP rồi mở thư mục `AppNihongoProJourney`.
2. Cài Node.js (Node 22/24 LTS phù hợp); chạy `start.bat`, hoặc mở Terminal tại thư mục này và chạy `npm start`.
3. Mở http://localhost:8080. Nếu cổng bận, PowerShell: `$env:PORT=8081; npm start` rồi mở http://localhost:8081.
4. Chạy `npm run check` để kiểm tra dữ liệu/JS/Store. Không cần npm install để chạy web hoặc test.

## GitHub Pages – repo riêng, không ghi đè Nihongo-Learn
- Mã nguồn: https://github.com/vanthuckma/Nihongo-Learn-Journey
- Bật Pages một lần: GitHub → **Settings → Pages → Deploy from a branch → `main` / `(root)` → Save**.
- Địa chỉ app: **https://vanthuckma.github.io/Nihongo-Learn-Journey/www/** (trang root tự chuyển tới `www/`).
- iPhone Safari → Chia sẻ → Thêm vào màn hình chính. Mở lần đầu có mạng, chờ tải bộ cache rồi thử Airplane Mode. SRS, học liệu, nhắc trong app lưu local; xuất sao lưu JSON định kỳ.
- Không trộn thư mục www/ với Classic. Dữ liệu localStorage Journey dùng prefix `journey-`, ID gói native riêng, cache riêng; backup từ Classic không được phục hồi trực tiếp vào Journey.

## Cập nhật app lên GitHub (giống Nihongo Pro)
1. Cài **Git for Windows** và **Node.js LTS** (một lần). Thư mục này phải là bản clone có `.git` (không phải bản giải nén ZIP).
2. Sửa nội dung/code. Có thể soạn sẵn ghi chú phát hành trong `tools/next-notes.txt` (mỗi dòng một ý).
3. Nhấp đúp **`update.bat`** → gõ nội dung cập nhật (nhiều ý cách nhau bằng `;`) → `y`. Script sẽ:
   - tăng số bản dựng (build) trong `www/version.json`, `www/js/main.js`, `www/sw.js` (`journey-b<N>`), `package.json`, ghi `CHANGELOG.md` và số liệu README;
   - chạy `npm run check`, lưu kết quả vào `tests/last-run.txt`; có lỗi thì dừng, không đưa lên;
   - commit, gắn tag `b<N>` và push lên `main`.
   Dùng `update.bat patch|minor|major` để tăng cả số phiên bản hiển thị.
4. Sau 1–2 phút GitHub Pages cập nhật; người dùng mở app sẽ thấy **🎉 Có bản cập nhật mới** → *Cập nhật ngay* (app kiểm tra `version.json` khi mở, khi quay lại app và mỗi 30 phút). Trước khi đổi bản, app tự lưu bản sao tiến độ (`journey-autobak`).
5. Bản mới có lỗi: nhấp đúp **`rollback.bat`** → chọn số bản dựng cũ → nội dung `www/` cũ được phát hành lại thành bản dựng mới. Dữ liệu học trên máy người dùng không bị xóa.

Công cụ khác: `node tools/pack-checksum.cjs goi.json --write` (checksum gói cập nhật dữ liệu trong app), `node tools/import-vocab.cjs tools/example.json` (thêm từ vào `content.js`).

## Native iOS (cần Mac + Xcode + Apple signing)
```bash
npm install
npx cap add ios
npx cap sync ios
npx cap open ios
```
Chọn signing team và Bundle Identifier `com.nihongopro.journey` (đổi nếu cần), thiết bị thật, Build/Run. Local Notifications adapter có trong mã, phải xác minh quyền, lặp lịch, nền, múi giờ trên iPhone thật. Đây là source chưa ký, không phải IPA. Android tùy chọn `npx cap add android`, `npx cap sync android`, `npx cap open android`. Không sử dụng node_modules trong bản ZIP.

## Lộ trình và cách học
* 180 phiên học theo kế hoạch: 120 ngày kiến thức, 24 luyện thi, 24 ôn, 12 dự phòng. Sáu chặng 30 ngày, ngày số 7/14… theo tuần học; mục Ôn tuần theo lịch thứ Hai–Chủ nhật thực tế.
* 5.228 từ N5–N2, 979 Kanji N5–N2, 295 mẫu ngữ pháp N5–N2 từ source cũ **được gắn ID vào ngày**. Các thẻ đã học ở kho khác được dùng chung; không nhân bản SRS.
* Thẻ mới là thẻ chưa tự chấm; sau khi chấm, tất cả đi vào SRS. Quên/Khó trở lại sớm theo lịch, Nhớ/Dễ giãn dần. Cột 'nhớ lâu' là interval ≥21 ngày, không phải đảm bảo nhớ.
* Mỗi lượt tối đa 30 từ / 15 Kanji; phạm vi một ngày có thể nhiều hơn. Học tiếp các lượt, hoặc chia ngày thành nhiều buổi. Học viên mới hoàn toàn cần kéo dài tiến độ nếu cần. Không cam kết đỗ sau 180 ngày.
* Một ngày kiến thức chỉ hoàn thành sau khi tiếp cận hết thẻ, xác nhận mẫu ngữ pháp, đọc/nghe và kiểm tra nội bộ đạt 80%. Không tự bỏ ngày chưa xong. Ngày luyện thi dùng thẻ đã học và mục Luyện thi nội bộ.
* Ôn Chủ nhật lấy nhật ký tự chấm từ thứ Hai–Chủ nhật, không tự đưa từ chưa học vào. Lượt ôn tuần và đến hạn độc lập.
* 16 linh vật watercolor, 11 nhóm từ nối (ví dụ do Journey biên soạn), 32 cặp từ/biểu đạt; N1 tự chọn.
* Giọng đọc: TTS Nhật trên hệ điều hành. Cài đặt → giọng Nhật chất lượng cao trên iOS. Nếu thiết bị chưa tải giọng offline, một số âm thanh có thể cần mạng hoặc không phát.
* PWA: nhắc khi app mở, có lịch .ics lặp 180 ngày (nhập Apple Calendar/Google Calendar). Không giả định thông báo nền web hoạt động.

## Cấu trúc bảo trì
- `www/data/journey-course.js`: 180 ngày, các ID tham chiếu DB. Bản gốc kế hoạch trong `docs/course-source.json`.
- `www/data/journey-connectors.js`: 11 nhóm biểu đạt.
- `www/data/journey-relations.js`: cặp từ và cách dùng đối chiếu.
- `www/data/journey-practice.js`: bài đọc/nghe mini và câu hỏi tự biên soạn.
- `www/js/journey-model.js`: tiến độ, queue, SRS, nhật ký ôn, nhắc nhở.
- `www/js/journey-assess.js`: đánh giá giai đoạn (ngày 30/60/90/120/150/180), phân tích kỹ năng, huy hiệu, thời gian học, học bù.
- `www/js/views-journey.js` / `www/css/journey.css`: giao diện Journey.
- `www/js/store.js`: duy nhất hệ SRS, sao lưu và khôi phục.
- `www/data/*`, `www/js/views-*.js`: học liệu và chức năng giữ lại từ Classic. `www/sw.js`: cache offline.
- Thêm nội dung: giữ ID ổn định và bổ sung credit, chạy kiểm tra, cập nhật danh sách SW/mã build và version.json. Không xóa ID cũ khi đang có tiến độ.

## Giới hạn nội dung trước phát hành thương mại
- 180 phiên có phạm vi ID thật, nhưng chưa phải 180 đoạn đọc và nghe độc lập; 18 đoạn đọc + 18 đoạn nghe mới được luân phiên theo giai đoạn để ôn sâu. Các hội thoại kế thừa 70 bài; ảnh riêng từng bài.
- Không có 8.000 từ N5–N2 riêng biệt (JLPT không công bố danh sách từ chính thức); toàn bộ kho có thêm N1, chuyên ngành, kanji, kana, mẫu câu. Nhiều từ nguồn chưa có ví dụ, chưa phân loại ngữ nghĩa từng từ theo chủ đề ngày. Không sinh ví dụ/ảnh giả để lấp chỗ trống.
- Hình minh họa riêng chỉ cho các thẻ được tạo ảnh, các thẻ khác dùng chữ/nghĩa/ví dụ thật nếu có. Ảnh minh họa mới và linh vật là tài nguyên tạo riêng; nguồn ảnh cũ cần chủ dự án xác nhận quyền phân phối.
- File MP3 thương mại không được kèm; TTS không phải bản thu người Nhật. Tài liệu chuẩn/đề thi thật chỉ dùng khi có quyền.
- Bài kiểm tra nội bộ là công cụ luyện, không phải đề thi JLPT chuẩn hóa. Cần kiểm định người Nhật, rà giấy phép từng tài nguyên, thêm bài đọc/nghe đa dạng và thử nghiệm trên máy iPhone thật trước phát hành.
- `www/data/journey-work.js`: từ vựng chuyên ngành bổ sung, giữ ID từ cũ nếu trùng; thêm 32 ảnh gợi nhớ từ (16 đời sống, 16 IT/nhà máy) riêng trong Flashcard Journey.
