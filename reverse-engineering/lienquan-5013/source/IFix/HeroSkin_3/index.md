# HeroSkin_3.bytes

C# giả mã chỉ để đọc; xem `.vm.cs`/`.il.txt` khi cần đối chiếu.
Tên opcode theo tooling Bola; opcode chưa biết được giữ nguyên số.
Source gốc, kiểu trả về external call và cấu trúc control flow chưa khôi phục đầy đủ.

| VM | Hook | Mã đọc |
|---|---|---|
| 0 | ResCore.DLC.DLCDownloaderMgrImp::IsDLCItemDownloadedWithoutSideEffect(ResCore.DLC.DLCItem) | [pseudo](blocks/VM_00000.pseudo.cs) / [VM](blocks/VM_00000.vm.cs) |
