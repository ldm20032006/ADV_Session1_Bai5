# Nhật ký giao việc cho Claude Code

## Trước khi giao

- **Việc:** Thêm hàm `countDone(tasks)` vào `src/filters.js` để đếm số công việc đã hoàn thành (`done` là `true`), không làm thay đổi danh sách gốc, và bổ sung test ở một tệp mới.
- **Tiêu chí xong:**
  - `countDone(tasks)` với danh sách `T1`–`T3` trả về `1`.
  - `countDone([])` trả về `0`.
  - Không làm thay đổi danh sách gốc; sau `markDone(tasks, 'T2')` trả về `2`.
  - Không sửa ba tệp test cũ (`test/filters.test.js`, `test/render.test.js`, `test/tasks.test.js`).
  - `npm test` chạy qua hết (`# fail 0`).
- **Đã commit trước khi giao:** `453c48f` (`Ung dung Todo ban dau`).
- **Mở công cụ ở thư mục:** `D:\ADV\Sesion01\S2\S2\todo-app`; **Chế độ:** `plan mode` (duyệt từng điểm dừng).
- **`npm test` trước khi giao:** `# tests 4`, `# pass 4`, `# fail 0`.

## Kế hoạch

| Điểm dừng | Đọc thấy | Quyết định |
|---|---|---|
| Kế hoạch | Đề xuất 3 bước: (1) thêm `countDone(tasks)` dùng `tasks.filter(t => t.done).length` và export trong `src/filters.js`; (2) tạo tệp test mới `test/countDone.test.js` kiểm tra 3 trường hợp (`T1`–`T3` -> `1`, `[]` -> `0`, sau `markDone` -> `2`), giữ nguyên 3 tệp test cũ; (3) chạy `npm test` kiểm chứng. | Đồng ý; đúng phạm vi việc nhỏ, đủ tiêu chí xong và không đụng vào 3 tệp test cũ. |

## Diff

| Điểm dừng | Đọc thấy | Quyết định |
|---|---|---|
| Diff (`src/filters.js`) | Thêm hàm `countDone(tasks)` (`return tasks.filter(t => t.done).length;`) và xuất thêm `countDone` ở `module.exports` (`+4/-1` dòng). Không thay đổi `todayLocal` và `overdue`. | Đồng ý áp dụng diff. |
| Diff (`test/countDone.test.js`) | Tạo tệp mới 18 dòng gồm 3 test cho `countDone` (`T1`–`T3` trả về `1`, `[]` trả về `0`, sau `markDone(tasks, 'T2')` trả về `2` và mảng gốc vẫn là `1`). Kiểm tra `git status` thấy 3 tệp test cũ không thay đổi. | Đồng ý tạo tệp test mới. |

## Lệnh

| Điểm dừng | Đọc thấy | Quyết định |
|---|---|---|
| Lệnh | `npm test` (thực thi `node --test`), chỉ chạy bộ kiểm thử cục bộ, không sửa mã hay cài gói bên ngoài. | Đồng ý; `# tests 7`, `# pass 7`, `# fail 0` (4 test cũ vẫn pass, 3 test mới pass). |

## Sau khi duyệt

- **`npm test` trước:** `# tests 4`, `# pass 4`, `# fail 0`
- **`npm test` sau:** `# tests 7`, `# pass 7`, `# fail 0`
- **`git diff --stat 453c48f..8eb31b3`:**
  - `src/filters.js | 5 ++++-`
  - `test/countDone.test.js | 18 ++++++++++++++++++`
  - Tổng: `2 files changed, 22 insertions(+), 1 deletion(-)` (3 tệp test cũ hoàn toàn không đổi).
- **`git status`:** sạch sau khi commit (`working tree clean`).
- **Commit code & test:** `8eb31b3` (`Them ham countDone(tasks) va test moi`).
- **Số lượt gửi đã dùng:** `2/3` (lượt 1: giao việc ở plan mode; lượt 2: duyệt kế hoạch, diff và lệnh).
