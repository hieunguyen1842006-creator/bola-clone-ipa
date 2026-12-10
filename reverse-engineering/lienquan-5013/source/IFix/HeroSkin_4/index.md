# HeroSkin_4.bytes

C# giả mã chỉ để đọc; xem `.vm.cs`/`.il.txt` khi cần đối chiếu.
Tên opcode theo tooling Bola; opcode chưa biết được giữ nguyên số.
Source gốc, kiểu trả về external call và cấu trúc control flow chưa khôi phục đầy đủ.

| VM | Hook | Mã đọc |
|---|---|---|
| 0 | Assets.Scripts.GameSystem.CUIHeroSelectChatControlWindow::OnViewInited() | [pseudo](blocks/VM_00000.pseudo.cs) / [VM](blocks/VM_00000.vm.cs) |
| 1 | Assets.Scripts.GameSystem.CChatController::CChatUT_EnterLobby() | [pseudo](blocks/VM_00001.pseudo.cs) / [VM](blocks/VM_00001.vm.cs) |
| 2 |  | [pseudo](blocks/VM_00002.pseudo.cs) / [VM](blocks/VM_00002.vm.cs) |
| 3 |  | [pseudo](blocks/VM_00003.pseudo.cs) / [VM](blocks/VM_00003.vm.cs) |
| 4 |  | [pseudo](blocks/VM_00004.pseudo.cs) / [VM](blocks/VM_00004.vm.cs) |
| 5 |  | [pseudo](blocks/VM_00005.pseudo.cs) / [VM](blocks/VM_00005.vm.cs) |
| 6 |  | [pseudo](blocks/VM_00006.pseudo.cs) / [VM](blocks/VM_00006.vm.cs) |
| 7 |  | [pseudo](blocks/VM_00007.pseudo.cs) / [VM](blocks/VM_00007.vm.cs) |
| 8 |  | [pseudo](blocks/VM_00008.pseudo.cs) / [VM](blocks/VM_00008.vm.cs) |
| 9 |  | [pseudo](blocks/VM_00009.pseudo.cs) / [VM](blocks/VM_00009.vm.cs) |
| 10 |  | [pseudo](blocks/VM_00010.pseudo.cs) / [VM](blocks/VM_00010.vm.cs) |
| 11 |  | [pseudo](blocks/VM_00011.pseudo.cs) / [VM](blocks/VM_00011.vm.cs) |
| 12 |  | [pseudo](blocks/VM_00012.pseudo.cs) / [VM](blocks/VM_00012.vm.cs) |
| 13 |  | [pseudo](blocks/VM_00013.pseudo.cs) / [VM](blocks/VM_00013.vm.cs) |
| 14 |  | [pseudo](blocks/VM_00014.pseudo.cs) / [VM](blocks/VM_00014.vm.cs) |
| 15 |  | [pseudo](blocks/VM_00015.pseudo.cs) / [VM](blocks/VM_00015.vm.cs) |
| 16 |  | [pseudo](blocks/VM_00016.pseudo.cs) / [VM](blocks/VM_00016.vm.cs) |
| 17 |  | [pseudo](blocks/VM_00017.pseudo.cs) / [VM](blocks/VM_00017.vm.cs) |
| 18 |  | [pseudo](blocks/VM_00018.pseudo.cs) / [VM](blocks/VM_00018.vm.cs) |
| 19 |  | [pseudo](blocks/VM_00019.pseudo.cs) / [VM](blocks/VM_00019.vm.cs) |
| 20 |  | [pseudo](blocks/VM_00020.pseudo.cs) / [VM](blocks/VM_00020.vm.cs) |
| 21 |  | [pseudo](blocks/VM_00021.pseudo.cs) / [VM](blocks/VM_00021.vm.cs) |
| 22 |  | [pseudo](blocks/VM_00022.pseudo.cs) / [VM](blocks/VM_00022.vm.cs) |
| 23 |  | [pseudo](blocks/VM_00023.pseudo.cs) / [VM](blocks/VM_00023.vm.cs) |
| 24 |  | [pseudo](blocks/VM_00024.pseudo.cs) / [VM](blocks/VM_00024.vm.cs) |
| 25 |  | [pseudo](blocks/VM_00025.pseudo.cs) / [VM](blocks/VM_00025.vm.cs) |
| 26 |  | [pseudo](blocks/VM_00026.pseudo.cs) / [VM](blocks/VM_00026.vm.cs) |
| 27 |  | [pseudo](blocks/VM_00027.pseudo.cs) / [VM](blocks/VM_00027.vm.cs) |
| 28 |  | [pseudo](blocks/VM_00028.pseudo.cs) / [VM](blocks/VM_00028.vm.cs) |
| 29 |  | [pseudo](blocks/VM_00029.pseudo.cs) / [VM](blocks/VM_00029.vm.cs) |
| 30 |  | [pseudo](blocks/VM_00030.pseudo.cs) / [VM](blocks/VM_00030.vm.cs) |
| 31 |  | [pseudo](blocks/VM_00031.pseudo.cs) / [VM](blocks/VM_00031.vm.cs) |
| 32 |  | [pseudo](blocks/VM_00032.pseudo.cs) / [VM](blocks/VM_00032.vm.cs) |
| 33 |  | [pseudo](blocks/VM_00033.pseudo.cs) / [VM](blocks/VM_00033.vm.cs) |
| 34 |  | [pseudo](blocks/VM_00034.pseudo.cs) / [VM](blocks/VM_00034.vm.cs) |
| 35 |  | [pseudo](blocks/VM_00035.pseudo.cs) / [VM](blocks/VM_00035.vm.cs) |
| 36 |  | [pseudo](blocks/VM_00036.pseudo.cs) / [VM](blocks/VM_00036.vm.cs) |
| 37 | Assets.Scripts.GameSystem.CChatController::CheckSend(Assets.Scripts.GameSystem.EChatChannel, System.String, System.Boolean) | [pseudo](blocks/VM_00037.pseudo.cs) / [VM](blocks/VM_00037.vm.cs) |
| 38 |  | [pseudo](blocks/VM_00038.pseudo.cs) / [VM](blocks/VM_00038.vm.cs) |
| 39 |  | [pseudo](blocks/VM_00039.pseudo.cs) / [VM](blocks/VM_00039.vm.cs) |
| 40 |  | [pseudo](blocks/VM_00040.pseudo.cs) / [VM](blocks/VM_00040.vm.cs) |
| 41 | Assets.Scripts.GameSystem.CChatController::RemoveRichText(System.String&) | [pseudo](blocks/VM_00041.pseudo.cs) / [VM](blocks/VM_00041.vm.cs) |
| 42 | Assets.Scripts.GameSystem.CChatController::CChatNetUT_Send_Lobby_Chat(System.String) | [pseudo](blocks/VM_00042.pseudo.cs) / [VM](blocks/VM_00042.vm.cs) |
| 43 | Assets.Scripts.GameSystem.CChatController::CChatNetUT_Send_Room_Chat(System.String) | [pseudo](blocks/VM_00043.pseudo.cs) / [VM](blocks/VM_00043.vm.cs) |
| 44 | Assets.Scripts.GameSystem.CChatController::CChatNetUT_Send_Guild_Chat(System.String) | [pseudo](blocks/VM_00044.pseudo.cs) / [VM](blocks/VM_00044.vm.cs) |
| 45 | Assets.Scripts.GameSystem.CChatController::CChatNetUT_Send_Private_Chat(System.UInt64, System.UInt32, System.String) | [pseudo](blocks/VM_00045.pseudo.cs) / [VM](blocks/VM_00045.vm.cs) |
