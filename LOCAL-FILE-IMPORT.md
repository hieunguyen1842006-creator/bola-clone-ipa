# Nhập file cục bộ theo đúng manifest

Áp dụng trên `hieunguyen1842006-creator/bola-clone-ipa`, main `28b2fa2d0a110f0ce9ce4e3328c6403d29b617cb`.

Bộ ghi cục bộ nhận một gói JSON gồm bundleID, đường dẫn tương đối với Documents, dữ liệu nhị phân base64 và SHA-256. Đích lấy từ manifest gốc, không tự thêm `Thanos` và không tự chọn phiên bản resource khác. Gói kèm dành cho `com.garena.game.kgvn`:

| File | Đích tương đối với Documents |
|---|---|
| KernelLua.pkg.bytes | Resources/1.64.1/KernelLua.pkg.bytes |
| TS.pkg.bytes | Resources/1.64.1/TS.pkg.bytes |
| HeroSkin_1.bytes | Resources/1.64.1/Thanos/HeroSkin_1.bytes |
| HeroSkin_2.bytes | Resources/1.64.1/Thanos/HeroSkin_2.bytes |
| HeroSkin_3.bytes | Resources/1.64.1/Thanos/HeroSkin_3.bytes |
| HeroSkin_4.bytes | Resources/1.64.1/Thanos/HeroSkin_4.bytes |

## Cách dùng sau khi áp dụng patch vào source Bola

1. Chọn Liên Quân trong Bola và dùng đường truy cập Documents đã có quyền ghi trên thiết bị.
2. Cài đặt → **Nhập gói file cục bộ** → chọn `LIEN-QUAN-local-files.bola.json`.
3. Xem kết quả và từng đường dẫn đã ghi trong log.
4. Gỡ gói này bằng **Khôi phục gói file cục bộ**. Backup và journal của tính năng này tách khỏi luồng INJECT/UN INJECT đóng sẵn. Khôi phục gói trước khi nhập gói khác.

Giữ nguyên kiểm tra lease hiện có trước khi nhập. Bộ ghi nhận Documents từ `ContainerAccess` hiện tại rồi dùng FileManager; không kích hoạt thêm coordinator hoặc thay đổi backend truy cập container. Không tự tải file hay gửi key lên mạng.

## Bảo toàn dữ liệu

Preflight bundleID, thư mục resource bắt buộc, SHA-256 toàn bộ file, đích trùng và xung đột file/thư mục trước khi ghi. Chặn đường dẫn tuyệt đối, `..`, ký tự điều khiển và symlink dưới Documents. Mọi file gốc được backup trước lần ghi đầu tiên, journal ghi nguyên tử vào sandbox Bola. Ghi nguyên tử từng file và đọc lại kiểm tra SHA-256.

Nếu có lỗi I/O, thử rollback cả gói. Journal vẫn tồn tại nếu khôi phục gặp xung đột. Không ghi đè file mà game đã cập nhật sau khi nhập; giữ backup để xử lý tiếp. Khôi phục có thể gọi lại sau khi mở lại app. Atomic áp dụng cho từng file, không phải một giao dịch filesystem duy nhất cho cả sáu file.

## File thay đổi

```text
BolaClone.xcodeproj/project.pbxproj  # thêm source vào app target
Package.swift                      # thêm source vào BolaCore
Sources/Core/LocalGameFiles.swift   # codec, preflight, writer, backup, restore
Sources/App/AppModel.swift         # action nhập/khôi phục và log
Sources/UI/SettingsView.swift      # file picker JSON và hai nút
 tests/LocalGameFiles/main.swift    # kiểm thử filesystem thực trong thư mục tạm
 tools/build_local_game_package.py  # đóng replacement theo manifest
 tools/test_local_game_files.sh     # compile và chạy test Foundation
```

## Áp dụng và kiểm tra

Trong checkout main nêu trên:

```sh
git apply --check bola-local-file-import.patch
git apply bola-local-file-import.patch
swift build --jobs 2
bash tools/test_local_game_files.sh /path/to/LIEN-QUAN-local-files.bola.json
```

Swift 5.9+ theo Package.swift; đã compile/test thực bằng Swift 6.1.2 trên Linux. SwiftUI/AppModel đã kiểm tra cú pháp; app iOS cần Xcode + iOS SDK để typecheck/link và chạy trên thiết bị. Chưa build IPA hoặc ghi vào game thật trong môi trường này.

Kiểm tra đã chạy: build BolaCore; 45 kiểm tra filesystem, gồm cả sáu payload thật; sai bundle/hash, đường dẫn không hợp lệ, duplicate, symlink, rollback khi file thứ hai lỗi, giữ file do game cập nhật, backup qua lần khởi tạo mới và restore/xóa file mới. Các kiểm tra chỉ dùng container giả lập trong thư mục tạm.

Đóng lại gói từ các file đã trích:

```sh
python3 tools/build_local_game_package.py \
  --manifest /path/to/payload-UNAUTHENTICATED.plist \
  --files /path/to/files \
  --out LIEN-QUAN-local-files.bola.json
```

Script so SHA-256 với replacementDigests trong manifest trước khi xuất. Nó không giải mã `.5013` và không đổi dữ liệu replacement. Các file `.cs`/`.mjs` dịch ngược không phải dữ liệu dùng trong gói nhập này.
