# Rà soát bộ nhập file cục bộ — 2026-12-10

Phạm vi: các thay đổi LocalGameFiles, generator Python, AppModel và Settings. Không build IPA, không kích hoạt backend khai thác, không sửa hoặc push source trong lần rà soát này.

Kết luận: sáu đích và dữ liệu gói hiện tại khớp manifest đã trích, nhưng chưa đủ căn cứ xác nhận tích hợp và thuật toán đúng 100%.

## Phát hiện

1. **P1 — Có đường gọi thao tác gỡ trong khi đang nhập.** `Sources/UI/SettingsView.swift:67` gọi `removePatch()` và không có `.disabled(model.busy)`. `Sources/App/AppModel.swift:1099` chỉ gọi `throttle()`; hàm throttle tại dòng 1380 chỉ kiểm tra thời gian, không kiểm tra busy. Trong khi đó tác vụ nhập ở dòng 1458 chạy trên Task.detached. Khóa NSLock của LocalGameFileInstaller chỉ dùng cho install/restore của chính lớp đó. Hai luồng có thể cùng thao tác dữ liệu, journal hoặc trạng thái busy. Đây là phát hiện từ call path; chưa tái hiện trên UI iOS. Cần tuần tự hóa các tác vụ thay đổi cùng container và bảo vệ ở entry point, ngoài việc khóa nút.

2. **P2 — Generator và installer chưa cùng bộ quy tắc xác thực.** `tools/build_local_game_package.py:6` không chặn control characters; dòng 29 chỉ lowercase, không chuẩn hóa Unicode; không kiểm tra quan hệ file/cha như Swift. Đã tái hiện generator xuất thành công cả ba gói: tên chứa newline, hai đích Unicode NFC/NFD tương đương, file vừa là cha của file khác. Swift từ chối cả ba. Generator cũng không thực thi các giới hạn 128 entries/32 MB/48 MB của installer. Gói sáu file hiện tại không gặp các trường hợp này. Cần đồng nhất validator và thêm kiểm tra đối chiếu ở CI.

3. **P2 — Kiểm tra hash không gắn nguyên tử với thao tác ghi.** `Sources/Core/LocalGameFiles.swift:173–181` kiểm tra đường dẫn/hash trước khi ghi theo tên; tại restore dòng 218 tạo URL trong preflight, sau đó dòng 230–236 dùng lại URL. Một tiến trình khác có thể sửa file hoặc thay thư mục cha trong khoảng giữa kiểm tra và thao tác. NSLock không khóa game/tiến trình khác. Không nên diễn giải các guard này thành bảo đảm tuyệt đối chống cập nhật đồng thời hoặc symlink thay đổi trong lúc ghi. Chưa chạy thử cạnh tranh trên iOS. Cần xác định rõ điều kiện game đã dừng; nếu cần bảo đảm chống thay đường dẫn, dùng thao tác dựa trên descriptor/no-follow và thiết kế xử lý đồng thời phù hợp.

## Kiểm tra thực tế

- Swift 6.1.2, Linux x86_64: `swift build --jobs 2` thành công (Core; không phải app iOS).
- Bộ test hiện có với gói sáu file thực: **45 kiểm tra đạt**.
- Bộ kiểm tra bổ sung trong `main.swift`: **10 kiểm tra đạt**. Bao gồm trạng thái journal có một file đã cài và một file còn gốc, backup hỏng được phát hiện trước khi restore file đầu tiên, giữ journal và thử lại sau sửa backup, Unicode tương đương và ba gói generator/installer không đồng nhất.
- `check_generator.py`: đối chiếu sáu đường dẫn, sáu byte payload, SHA-256 theo replacementDigests trong plist thô, package ID và requiredDirectories đều khớp.
- AppModel/Settings parse cú pháp thành công; `git diff HEAD --check` không báo lỗi.
- `Package.swift` khai báo Core/LocalGameFiles.swift; project.pbxproj có reference/group/build source; project.yml quét Sources nên bao gồm file mới.

Tái hiện kiểm tra bổ sung:

```sh
cd /workspace/bola-clone-ipa
python3 /workspace/analysis/local-import-review-20261210/check_generator.py
/workspace/toolchains/swift-6.1.2/usr/bin/swiftc Sources/Core/Crypto.swift Sources/Core/LocalGameFiles.swift /workspace/analysis/local-import-review-20261210/main.swift -o /workspace/analysis/local-import-review-20261210/review-check
/workspace/analysis/local-import-review-20261210/review-check /workspace/analysis/local-import-review-20261210/control.json /workspace/analysis/local-import-review-20261210/unicode.json /workspace/analysis/local-import-review-20261210/file-parent.json
```

## Giới hạn kết luận

- Chưa typecheck/link SwiftUI bằng Apple SDK; chưa chạy trên iPhone hoặc ghi/khôi phục container game thật.
- Chỉ xác nhận dữ liệu replacement khớp manifest đã trích. Payload GCM của .5013 vẫn chưa xác thực tag bằng AAD gốc; SHA-256 nội bộ không thay thế xác thực đó.
- Gói chọn resource directory 1.64.1 và bundle ID; không kiểm tra hash của bản game/file gốc để chứng minh tương thích đúng build.
- Journal + ghi atomic từng file hỗ trợ khôi phục logic; không tạo một transaction atomic cho cả gói và chưa kiểm chứng mất điện, hết dung lượng, ứng dụng bị kill ở mọi điểm hoặc fsync/durability.
- Giới hạn kích thước từng file gốc là 48 MB nhưng chưa có ngân sách tổng cho backup. Restore giữ toàn bộ original trong plan nên bộ nhớ có thể lớn với gói khác; chưa kiểm tra áp lực bộ nhớ trên thiết bị.
- Những phát hiện trên chưa được sửa trong source/GitHub. Không build hoặc gửi IPA/Telegram.
