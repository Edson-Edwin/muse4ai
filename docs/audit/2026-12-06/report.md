# Muse4AI — Rà soát cuối Build 4.0 (P12)

Ngày: **06/12/2026 UTC** · Run: `AUD-B4-20261206` · Loại: technical-audit đọc tĩnh, bốn nhánh song song (A quyền/bảo mật, B toàn vẹn dữ liệu, C màn hình, D tài liệu/dòng lệnh/đóng gói) · Revision được rà: `d185dd55` → `1e941954`.

Bốn nhánh chỉ đọc mã, không chạy app. Mọi phát hiện dưới đây là **tĩnh** lúc tìm ra; cột "Kiểm sau sửa" ghi bài kiểm đã chạy thật sau khi sửa. Phần chưa rà ghi ở mục 4 — không được hiểu là đạt.

## 1. Kết luận

- 14 phát hiện: 3 mức cao (dữ liệu/khoá), 11 mức vừa/thấp. Không có phát hiện mức nghiêm trọng.
- Trạng thái từng phát hiện ở bảng mục 2; cập nhật mỗi lượt Execution.
- Chưa có nhánh nào chạy thử trên Muse thật: SSH tới VPS còn hỏng, chỉ tài khoản thử A đăng nhập được (xem ledger Build 4.0).

## 2. Phát hiện và trạng thái

| ID | Mức | Phát hiện | Sửa | Kiểm sau sửa |
|---|---|---|---|---|
| TECH-A-01 | Vừa | Thẻ nhân viên (REST/MCP danh sách + chi tiết) lộ mã, tiêu đề việc đang làm của khoá API khác — trái AC-TSK-11 | `7ef0e7ad`: việc hiện tại lấy theo người hỏi; khoá `staff` và app thấy hết | `api-staff.test.ts` "AC-TSK-11 what an employee's card says about its tasks" PASS |
| TECH-A-02 | Vừa | Link tải ZIP có chữ ký chỉ trừ lượt sau khi đã đóng gói xong (tới 64 MiB mỗi lần) | `7ef0e7ad`: kiểm chữ ký → trừ lượt của khoá → mới đóng gói | `api-staff.test.ts` "counted before it costs" PASS |
| TECH-A-03 = TECH-D-01 | Cao | Dòng lệnh vẫn dùng khoá trong tệp cấu hình người khác đọc được khi không khoá lại được quyền — trái AC-API-07 | `36e31b37`: không khoá lại được thì không dùng khoá trong tệp, nói cách sửa; `MUSE4AI_KEY` vẫn dùng được; tệp tạm ghi dở bị xoá | `cli.test.ts` "a saved file other users can read that cannot be closed again" PASS |
| TECH-B-01 | Cao | App tắt giữa lúc giao việc cho hàng chờ có thể để lại job mồ côi → một việc gửi hai lần | `7ef0e7ad`: tạo job, gắn lượt, đổi trạng thái việc là một lần ghi; báo sự kiện sau khi ghi xong | `employee-tasks-coordinator.test.ts` (lỗi ghi lượt → không còn job, chạy lại gửi đúng một lần) PASS |
| TECH-B-02 | Cao | "Hoàn tác" đổi tài khoản xoá/ghi đè tệp người dùng (hoặc Muse) đã sửa sau lần đổi bị lỗi | `7ef0e7ad` + `25009a0e`: chỉ trả lại đường dẫn lần nạp có thể đổi **và** còn đúng như lần nạp để lại (hoặc là tệp chính lần nạp báo lỗi); tệp đã đổi sau đó giữ nguyên, có thông báo nêu tệp | `employee-rules.test.ts` (undoScope) + `employee-swap.test.ts` 3 ca Hoàn tác PASS |
| TECH-B-03 | Vừa | Chuyển nhân viên sang tài khoản mới và ghi lịch sử "xong" là hai lần ghi: tắt app giữa chừng → lần đổi bị ghi "lỗi" mà không thử lại/hoàn tác được | `7ef0e7ad`: một lần ghi | `employee-swap.test.ts` "the move and the history entry that says done are one write" PASS |
| TECH-C-01 | Vừa | Danh sách việc: trang kế tải lỗi thì bị gọi lại liên tục khi cuối danh sách còn trong tầm nhìn | `4d4fa6c7`: trang lỗi chờ người dùng bấm "Thử lại"; "Thử lại" tải đúng trang còn thiếu | xem mục 3 |
| TECH-C-02 | Vừa | Trang nhân viên và bảng chi tiết việc: tải lại lỗi thì im lặng, vẫn hiện dữ liệu cũ như mới | `4d4fa6c7`: băng báo "không tải lại được… bên dưới là dữ liệu đã tải lần trước" + "Thử lại" (Việt/Anh) | xem mục 3 |
| TECH-C-03 | Vừa | Hộp "Giao việc" đóng được khi yêu cầu đang đi → mở lại là mã yêu cầu mới, giao trùng | `4d4fa6c7`: đang gửi thì không đóng được (Esc, nền, X, Huỷ) | xem mục 3 |
| TECH-C-04 | Vừa | Hộp xác nhận (khôi phục bản sao lưu, gỡ tài khoản…) đóng được khi thao tác đang chạy; bấm xác nhận lại gửi lần hai | `4d4fa6c7`: hộp xác nhận dùng chung không đóng được khi đang chạy; khôi phục/gỡ có chốt một-lần | xem mục 3 |
| TECH-D-02 | Vừa | `--timeout` của dòng lệnh không giới hạn thời gian chờ khi app không trả lời (70 giây × 3 lần thử) | `36e31b37`: mọi lần thử và nghỉ giữa các lần nằm trong hạn `--timeout` + 10 giây | `cli.test.ts` "--timeout bounds the waiting even when the app stops answering" PASS (2 giây yêu cầu → thoát mã 2 sau ~12 giây, đúng một yêu cầu) |
| TECH-D-03 | Vừa | CI chưa đóng gói và thử khói bản Linux (AC-LNX-01/02 có thể hỏng mà CI vẫn xanh) | xem mục 3 | xem mục 3 |
| TECH-D-04 | Vừa | Kiểm thông tin bản phát hành không chứng minh tệp cài tồn tại và khớp băm/kích thước (AC-REL-03) | xem mục 3 | xem mục 3 |

Phát hiện được gộp: TECH-A-03 và TECH-D-01 là một lỗi do hai nhánh cùng thấy.

## 3. Việc còn mở của đợt rà soát

Cập nhật ở cuối mỗi lượt; nguồn trạng thái AC vẫn là `docs/build-4.0/ledger.md`.

- TECH-C-01…04: đã sửa mã (`4d4fa6c7`); **chưa** chạy bộ kiểm màn hình thật sau sửa.
- TECH-D-03, TECH-D-04: chưa sửa.

## 4. Điểm mạnh nên giữ (bốn nhánh xác nhận khi đọc)

- Các lệnh nhạy cảm của nhân viên tự kiểm quyền `staff` (đọc/ghi hồ sơ, ZIP, danh sách tài khoản, đổi tài khoản), không dựa vào việc ẩn nút.
- Link ZIP ký HMAC-SHA256 gắn nhân viên, bản sao lưu, khoá và hạn; so sánh thời gian hằng; kiểm lại khoá còn quyền.
- Nhập ZIP: giới hạn số mục, từng tệp, tổng dung lượng giải nén; kiểm CRC, chặn đường dẫn thoát thư mục, băm từng tệp **trước khi** tạo nhân viên.
- Việc của khoá khác và việc không tồn tại trả cùng một lỗi "không tìm thấy".
- Sao lưu đích trước khi ghi; đọc lại và so băm trước khi chuyển; bản sao lưu gắn lần đổi được ghim; migration v8 chỉ thêm, có sao lưu trước.
- Dòng lệnh không theo chuyển hướng, không in khoá; danh sách ảo hoá, khoá hàng ổn định, đồng hồ chỉ chạy ở hàng đang làm.

## 5. Phạm vi chưa rà (không được coi là đạt)

- Nhánh A: chưa đọc hết `openapiStaff.ts`, `staffTools.ts`, phần còn lại của MCP, vòng đời OAuth, schema IPC, cầu nối trang kênh; chưa lần SQL, lưu idempotency, che lỗi/tên tài khoản, rò rỉ qua log.
- Nhánh B: chưa chạy tiêm lỗi tắt máy trên SQLite thật, chưa thử hồ sơ lớn, chưa thử bản cũ đọc store mới.
- Nhánh C: chưa kiểm trợ năng lúc chạy, bố cục 900 px, giảm chuyển động, hiệu năng, bấm thông báo; catalog dịch chưa đối chiếu đủ.
- Nhánh D: không hoàn thành "5 lỗ hổng kiểm cho mỗi nhóm AC"; chưa đối chiếu đủ hai ngôn ngữ của hướng dẫn, `agent-kit`, OpenAPI, bộ cài Windows, nối dây rollback của updater.
- Chưa có kiểm tốc độ (performance-audit) riêng ngoài các số đo UI-07/G1 trong bộ kiểm màn hình.
- Chưa có kiểm trên Muse thật (VPS).
