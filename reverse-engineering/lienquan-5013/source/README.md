# LIÊN QUÂN .5013 — bản đọc v5

Đã khôi phục các lớp dữ liệu của cả 199 mục ZIP và xử lý các cảnh báo dựng mã còn lại trong v4. Đây là bản dịch ngược để đọc/đối chiếu; chưa phải dự án source gốc có thể build thành IPA và chưa kiểm chứng hành vi trên game.

## Kết quả đã kiểm tra

- Lua: 27 file qua luac 5.3.6; 26 bytecode disassemble/assemble khớp từng byte với chunk đã chuẩn hóa. Header/chữ ký gốc còn trong Decoded/.
- QuickJS: 169/169 bản qua node --check, 2.878 hàm có disassembly và instruction JSON. Chạy toàn bộ bằng công cụ với diagnostics: 0 thiếu stack, 0 opcode chưa xử lý; không còn marker _unknown, _iter_catch hay yield* undefined trong source xuất. Đây là kiểm tra cấu trúc, không chứng minh ngữ nghĩa mọi hàm.
- AddressSanitizer: decompile 169/169 file không báo truy cập bộ nhớ lỗi trong công cụ; leak detection tắt. Không thực thi payload.
- Hai bản sao hàm step của helper generator được khôi phục từ tslib 2.6.0 sau khi biên dịch lại: cả 360 instruction, 678 byte mã sau chuẩn hóa (ngoại trừ chỉ số atom đã so tên), 35 atom operand, tham số/local/closure khớp. Guard trong công cụ chỉ áp dụng khi bytecode và bindings khớp; xem step-recovery-proof.json và generator-reference-verification.json.
- TDR: 33 kiểu, 182 trường đã giải type tag, struct/union reference, capacity, offset và liên kết field. Header C++20 lienquan_tdr.hpp qua 215 static_assert kích thước/offset. Cả 10 selector của CSPkgBody khớp bảng MsgID trong TdrProtoCfg.mjs. Đây là layout bộ nhớ packed, không phải wire serializer.
- IFix: 95 block, 43 hook, 10.750 instruction + 5 slot inline. Bốn payload parse/serialize khớp từng byte. C# vẫn là giả mã; kiểu external call và tính tương đương ngữ nghĩa chưa được xác minh đầy đủ.

## Những lỗi đã sửa sau v4

Xử lý đúng cặp giá trị/return-flag sau yield và toàn bộ mẫu delegation yield*. Bộ dò switch kiểm tra stack effect trước khi dịch thử case. Khôi phục destructuring trong for-of, đích continue tại bước iterator-next và đích break tại iterator-close. Optional method call giữ cả receiver lẫn method. Hai nhánh if/else dùng snapshot stack độc lập; nhận diện thêm optional chain kết thúc bằng return và kiểm tra nullish thực sự. Bổ sung typeof_is_function và typeof_is_undefined. Giữ lại các sửa atom table, set_*, generator method và ownership từ v4.

## Cây kết quả

- LuaSources/: 27 file Lua đọc được.
- QuickJS/: qjbc gốc, candidate.mjs, recovered.mjs, disassembly.txt, instructions.json. recovered nghĩa là đã qua cú pháp, chưa phải chứng nhận runtime.
- JavaScript/: SyncBridge.mjs nguyên văn.
- IFix/HeroSkin_N/: index.md, patch.json, bảng và blocks/*.pseudo.cs, *.vm.cs, *.il.txt.
- TDR/lienquan_tdr.hpp: khai báo C++20 và 215 static_assert. TDR/*.json: tên, type tag, reference/selector, offset và raw metadata. Các liên kết chưa mang đủ thông tin để tự động tái tạo toàn bộ wire protocol/version rules.
- Decoded/: mọi entry sau giải ResD/AES/Zstandard, giữ wrapper/chữ ký.
- validation.json, recovery-report.json, asan-report.json, semantic-warnings.json: kết quả kiểm tra và giới hạn.

## Tái tạo từ archive

Cần Python 3, Java 21, Node 24, GCC/G++ và make trên Linux. Dependencies và hash nguồn ghi trong tools/dependencies.json.

```sh
python3 -m pip install -r requirements.txt
make -C tools/JARONA -j2
make -C tools/lua-5.3.6/src -j2 luac
python3 export_readable.py
python3 recover_v5.py
```

export_readable.py ghi IFix vào readable-v2; recover_v5.py mang IFix sang readable-v5, giải 199 mục, kiểm tra Lua roundtrip, JS cú pháp, xuất TDR và compile các static_assert. Không chạy payload hay truy cập URL nằm trong payload.

Các fixture độc lập đã so kết quả source gốc và source dịch lại cho generator next/return, yield* delegation, for-of destructuring/elision, continue/break/early return, optional call giữ receiver và typeof.

Kiểm tra độc lập helper tslib và fixture:

```sh
make -C tools/quickjs-2020-11-08 -j2 qjsc
python3 verify_generator_reference.py
python3 verify_recovery_fixtures.py
```

QuickJS reference có một atom __id thêm đúng vị trí 47 như native IPA. Phần source tslib chỉ dùng khi khớp bytecode; license và copyright kèm tools/tslib-2.6.0-*.

## Xác thực mật mã và runtime

Khóa nội dung unwrap có xác thực; fingerprint khớp. Sáu replacement khớp manifest nội bộ. Tag GCM của payload CHƯA xác thực: kiểm tra AAD rỗng thất bại; chưa biết quy tắc AAD của bộ xuất .5013. Không coi hash nội bộ là thay thế cho xác thực GCM. Cần đối chiếu bộ xuất/nhập tạo file này; IPA hiện có là Liên Quân, bundle com.garena.game.kgvn, không phải một IPA ứng dụng 5013 đã được nhận diện.

Có verify_package_gcm.py để xác thực file gốc khi có AAD chính xác, không xuất khóa hay chấp nhận plaintext khi tag sai:

```sh
python3 verify_package_gcm.py '/path/to/original.5013' --aad-file '/path/to/exact-aad.bin'
```

Script hỏi password gói, không phải license key. Key người dùng không được đưa vào archive, gửi server hoặc kiểm tra trên thiết bị. Không có game/runtime iOS để kiểm chứng toàn bộ hành vi. Chưa dịch toàn bộ native IPA thành source.

## Build/provenance đã đo

IPA SHA256 bbc19ba8303f4a03e6180edd930ef5d5924ca9855428c8620889d5b6e34a8ff7. Info.plist: com.garena.game.kgvn, shortVersion 1.64.11810130, build 1.64.1.1810130 (khác hậu tố tên file tải xuống).

Dictionary ID 0x0B4355E7: resources.assets/TextAsset bytesDict, path_id209, 112640 byte; SHA256 31b20cd87696711187434c53ba140fc2595083a0714c4037d5021db106aae483.

PixUI arm64 UUID fb144aeb08a53ba29de69184610418a2, slice file offset3981312. Native atom string table: file offset0x76e4df, RVA0x3a24df, index1..225; dispatch RVA0x3f2e98. Lua _luaP_opnames ở UnityFramework RVA213410160. IFix shuffle seed990, 181 opcode, khớp63 mốc.

TDR native evidence (cùng UnityFramework): type dispatcher RVA0x810ac74, jump table RVA0xb881f04, type3 branch RVA0x810b1cc qua converter RVA0x8101bb4 (giới hạn unsigned0xff, store1byte); type7 branch RVA0x810b524 và decode sign extension RVA0x810ebf4; type8 branch RVA0x810b62c; type21 string branch RVA0x810a914. Metadata reference+0xc8, type kind+0x10 của meta header, member capacity+0x40 và memory offset+0x50 đã kiểm tra nhất quán trên mọi trường được xuất. Địa chỉ native là RVA; địa chỉ trong TDR JSON là file offset.
