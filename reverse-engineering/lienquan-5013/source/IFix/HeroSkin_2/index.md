# HeroSkin_2.bytes

C# giả mã chỉ để đọc; xem `.vm.cs`/`.il.txt` khi cần đối chiếu.
Tên opcode theo tooling Bola; opcode chưa biết được giữ nguyên số.
Source gốc, kiểu trả về external call và cấu trúc control flow chưa khôi phục đầy đủ.

| VM | Hook | Mã đọc |
|---|---|---|
| 0 | Text2::SetRectTransform() | [pseudo](blocks/VM_00000.pseudo.cs) / [VM](blocks/VM_00000.vm.cs) |
| 1 | NucleusDrive.Logic.LGameReplayModule::LoadMsg(CSProtocol.CSPkg&) | [pseudo](blocks/VM_00001.pseudo.cs) / [VM](blocks/VM_00001.vm.cs) |
| 2 |  | [pseudo](blocks/VM_00002.pseudo.cs) / [VM](blocks/VM_00002.vm.cs) |
| 3 | NucleusDrive.Logic.LGameReplayModule::CacheRecord(CSProtocol.CSPkg) | [pseudo](blocks/VM_00003.pseudo.cs) / [VM](blocks/VM_00003.vm.cs) |
| 4 | NucleusDrive.Logic.LAGE.MoveBulletDurationContext::Resume(NucleusDrive.Logic.LAGE.Action, PoolObjHandle`1[[NucleusDrive.Logic.LActorRoot) | [pseudo](blocks/VM_00004.pseudo.cs) / [VM](blocks/VM_00004.vm.cs) |
| 5 |  | [pseudo](blocks/VM_00005.pseudo.cs) / [VM](blocks/VM_00005.vm.cs) |
