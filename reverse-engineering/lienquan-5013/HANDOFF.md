# Bàn giao source tái dựng LIÊN QUÂN .5013

## Đọc trước

Đây là kết quả dịch ngược để đọc và đối chiếu, không phải source gốc đã được chứng minh tương đương hoặc một dự án có thể build lại IPA. Mục tiêu tiếp theo là tiếp tục kiểm chứng source tái dựng; không nhầm với bộ nhập file cục bộ Bola.

## Nội dung trên nhánh

- `reverse-engineering/lienquan-5013/source/`: source đọc trực tiếp (Lua, QuickJS recovered.mjs, JavaScript gốc, IFix pseudo/vm C#, TDR header) và báo cáo v5.
- `reverse-engineering/lienquan-5013/archive.parts/`: các phần nhị phân của bộ đầy đủ, gồm bytecode, disassembly, instruction JSON, công cụ và dependency source đã pin, dictionary, manifest và sáu replacement. SHA-256: `8421e8029a906a8b6bd6b058764c772eb433009166536a7ff45a2aa048715859`.
- `reverse-engineering/lienquan-5013/SHA256SUMS.json`: hash các file đọc trực tiếp và archive để kiểm tra sau khi clone.
- `reviews/local-file-import/`: báo cáo rà soát và bộ tái hiện riêng cho importer Bola. Ba phát hiện trong báo cáo này chưa được sửa.

Giải nén archive vào một thư mục riêng để có đầy đủ cây và công cụ. README gốc cùng `SHA256SUMS.json` bên trong archive mô tả tái tạo. Các đường dẫn `/workspace/analysis/...` trong báo cáo thử nghiệm importer là đường dẫn môi trường cũ; đổi theo checkout của bạn nếu chạy lại.

```sh
git switch handoff/recovered-5013-20261210
python3 reverse-engineering/lienquan-5013/restore_archive.py --extract recovery-work
cd recovery-work
python3 -m pip install -r requirements.txt
make -C tools/JARONA -j2
make -C tools/lua-5.3.6/src -j2 luac
python3 export_readable.py
python3 recover_v5.py
```

Để tái tạo cần Python 3, Java 21, Node 24, GCC/G++ và make; xem `tools/dependencies.json` sau giải nén. Những lệnh trên là quy trình tái tạo đã được ghi nhận trước đó; việc upload GitHub không phải một lần chạy lại toàn bộ pipeline.

## Dữ liệu đã kiểm chứng trước bàn giao

- 199 entry được giải các lớp dữ liệu; sáu replacement khớp SHA-256 trong manifest đã trích.
- Lua: 27 source qua cú pháp; 26 chunk bytecode assemble/disassemble roundtrip khớp.
- QuickJS: 169 bản qua cú pháp; disassembly cho 2.878 hàm. Bộ fixture độc lập kiểm tra một số cấu trúc generator/iterator/optional call, không chứng minh toàn bộ game logic.
- IFix: 95 block, 43 hook, 10.750 instruction và 5 slot inline; bốn payload roundtrip khớp. Các file C# là mã giả.
- TDR: 33 kiểu, 182 trường; header qua 215 static_assert layout, không phải wire serializer.
- Core importer: build thành công, 45 kiểm tra cũ + 10 kiểm tra rà soát đạt trong thư mục tạm. Chưa typecheck/link app iOS hoặc chạy trên game thật.

## Việc còn mở của phần tái dựng

1. Tìm đúng quy tắc AAD của bộ xuất `.5013` để xác thực tag GCM payload. Key unwrap đã xác thực và fingerprint khớp; hash nội bộ không thay thế xác thực payload. Không hạ tiêu chuẩn chấp nhận tag sai.
2. Kiểm chứng ngữ nghĩa của QuickJS/Lua ngoài các fixture đã có; không coi cú pháp đúng là hành vi tương đương.
3. IFix: giải đầy đủ external-call types/signatures và luồng điều khiển để thay mã giả bằng biểu diễn có kiểu, luôn đối chiếu lại bytecode.
4. Xác minh dữ liệu theo đúng build và thử nghiệm trên môi trường game có quyền truy cập; chưa có kết quả runtime.

## Provenance

`.5013` đầu vào: SHA-256 `38acf5517d64f077b90f221c348bbb4c28d6ed0412f032ae10db865d2833d67e`.

IPA dùng đối chiếu: SHA-256 `bbc19ba8303f4a03e6180edd930ef5d5924ca9855428c8620889d5b6e34a8ff7`, bundle `com.garena.game.kgvn`, shortVersion `1.64.11810130`, build `1.64.1.1810130`. IPA không được đưa vào nhánh này.

Không chứa token Telegram hoặc license key do người dùng cung cấp. Không có IPA mới được build/gửi trong bước bàn giao này.
