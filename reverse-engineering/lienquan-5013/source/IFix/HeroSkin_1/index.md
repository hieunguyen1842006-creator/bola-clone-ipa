# HeroSkin_1.bytes

C# giả mã chỉ để đọc; xem `.vm.cs`/`.il.txt` khi cần đối chiếu.
Tên opcode theo tooling Bola; opcode chưa biết được giữ nguyên số.
Source gốc, kiểu trả về external call và cấu trúc control flow chưa khôi phục đầy đủ.

| VM | Hook | Mã đọc |
|---|---|---|
| 0 | com.tencent.pandora.Pandora::GetHOKDeviceDefaultLevel() | [pseudo](blocks/VM_00000.pseudo.cs) / [VM](blocks/VM_00000.vm.cs) |
| 1 | Assets.Scripts.UI.EventPatchManager::ClearAllData(System.Boolean) | [pseudo](blocks/VM_00001.pseudo.cs) / [VM](blocks/VM_00001.vm.cs) |
| 2 | Assets.Scripts.UI.OLDSYS_CUIMultiGestureDriver::OnBeginDrag(UnityEngine.EventSystems.PointerEventData) | [pseudo](blocks/VM_00002.pseudo.cs) / [VM](blocks/VM_00002.vm.cs) |
| 3 | Assets.Scripts.UI.OLDSYS_CUIMultiGestureDriver::OnDrag(UnityEngine.EventSystems.PointerEventData) | [pseudo](blocks/VM_00003.pseudo.cs) / [VM](blocks/VM_00003.vm.cs) |
| 4 | Assets.Scripts.GameSystem.CLiveEventSystem::get_HasRealPlayedIntroVideo() | [pseudo](blocks/VM_00004.pseudo.cs) / [VM](blocks/VM_00004.vm.cs) |
| 5 |  | [pseudo](blocks/VM_00005.pseudo.cs) / [VM](blocks/VM_00005.vm.cs) |
| 6 | Assets.Scripts.GameSystem.CLiveEventSystem::FinishIntroVideo() | [pseudo](blocks/VM_00006.pseudo.cs) / [VM](blocks/VM_00006.vm.cs) |
| 7 | Assets.Scripts.GameSystem.HeroSelectBanPickWindow::ApplyListHostHeroInfoTaskNodeRect(System.Boolean) | [pseudo](blocks/VM_00007.pseudo.cs) / [VM](blocks/VM_00007.vm.cs) |
| 8 | Assets.Scripts.GameSystem.PlayerSelectHeroItemView::RefreshHeroInfo(Assets.Scripts.GameSystem.MemberInfo) | [pseudo](blocks/VM_00008.pseudo.cs) / [VM](blocks/VM_00008.vm.cs) |
| 9 | Assets.Scripts.GameSystem.CLobbySystem::CChatUTEnterLobby() | [pseudo](blocks/VM_00009.pseudo.cs) / [VM](blocks/VM_00009.vm.cs) |
| 10 | Assets.Scripts.GameSystem.CLobbySystem::OnClickLadderBtn(Assets.Scripts.UI.OLDSYS_CUIEvent) | [pseudo](blocks/VM_00010.pseudo.cs) / [VM](blocks/VM_00010.vm.cs) |
| 11 | Assets.Scripts.GameSystem.CLobbySystem::IsReturnBattleLobbyTips() | [pseudo](blocks/VM_00011.pseudo.cs) / [VM](blocks/VM_00011.vm.cs) |
| 12 | Assets.Scripts.GameSystem.CLobbySystem::PlayEnterLobbyAnim() | [pseudo](blocks/VM_00012.pseudo.cs) / [VM](blocks/VM_00012.vm.cs) |
| 13 | Assets.Scripts.GameSystem.CLadderSystem::BeginOpenLadderEntryVisual() | [pseudo](blocks/VM_00013.pseudo.cs) / [VM](blocks/VM_00013.vm.cs) |
| 14 |  | [pseudo](blocks/VM_00014.pseudo.cs) / [VM](blocks/VM_00014.vm.cs) |
| 15 | Assets.Scripts.GameSystem.CMatchingSystem::OnMatching_OpenConfirmBox(Assets.Scripts.UI.OLDSYS_CUIEvent) | [pseudo](blocks/VM_00015.pseudo.cs) / [VM](blocks/VM_00015.vm.cs) |
| 16 |  | [pseudo](blocks/VM_00016.pseudo.cs) / [VM](blocks/VM_00016.vm.cs) |
| 17 |  | [pseudo](blocks/VM_00017.pseudo.cs) / [VM](blocks/VM_00017.vm.cs) |
| 18 |  | [pseudo](blocks/VM_00018.pseudo.cs) / [VM](blocks/VM_00018.vm.cs) |
| 19 |  | [pseudo](blocks/VM_00019.pseudo.cs) / [VM](blocks/VM_00019.vm.cs) |
| 20 |  | [pseudo](blocks/VM_00020.pseudo.cs) / [VM](blocks/VM_00020.vm.cs) |
| 21 | Assets.Scripts.GameSystem.MatchingTeamPlayerView::refreshFriendInfo(System.Int32, Assets.Scripts.GameSystem.TeamMember) | [pseudo](blocks/VM_00021.pseudo.cs) / [VM](blocks/VM_00021.vm.cs) |
| 22 |  | [pseudo](blocks/VM_00022.pseudo.cs) / [VM](blocks/VM_00022.vm.cs) |
| 23 | Assets.Scripts.GameSystem.CInviteSystem::OpenInvitationForm(System.Boolean, System.Int32, System.Boolean) | [pseudo](blocks/VM_00023.pseudo.cs) / [VM](blocks/VM_00023.vm.cs) |
| 24 | Assets.Scripts.GameSystem.PersonalButton::InitVarialeForCommon() | [pseudo](blocks/VM_00024.pseudo.cs) / [VM](blocks/VM_00024.vm.cs) |
| 25 | Assets.Scripts.GameSystem.PersonalButton::InitVariableForTrainingMode() | [pseudo](blocks/VM_00025.pseudo.cs) / [VM](blocks/VM_00025.vm.cs) |
| 26 | Assets.Scripts.GameSystem.PersonalButton::RefreshPersonalButtonForSkillButton(System.Boolean) | [pseudo](blocks/VM_00026.pseudo.cs) / [VM](blocks/VM_00026.vm.cs) |
| 27 |  | [pseudo](blocks/VM_00027.pseudo.cs) / [VM](blocks/VM_00027.vm.cs) |
| 28 | Assets.Scripts.GameSystem.FightForm::CheckSkillButtonHide_SkillRepalace(PoolObjHandle`1[[Kyrios.Actor.ActorLinker) | [pseudo](blocks/VM_00028.pseudo.cs) / [VM](blocks/VM_00028.vm.cs) |
| 29 | Assets.Scripts.GameSystem.PVELoadingView::OnEnter() | [pseudo](blocks/VM_00029.pseudo.cs) / [VM](blocks/VM_00029.vm.cs) |
| 30 |  | [pseudo](blocks/VM_00030.pseudo.cs) / [VM](blocks/VM_00030.vm.cs) |
| 31 | Assets.Scripts.GameSystem.CLogicSendEmailLogic::OnSendEmailConfirm(Assets.Scripts.UI.CUIEvent) | [pseudo](blocks/VM_00031.pseudo.cs) / [VM](blocks/VM_00031.vm.cs) |
| 32 | Assets.Scripts.GameSystem.CLogicWaitEmailLogic::OnEnter() | [pseudo](blocks/VM_00032.pseudo.cs) / [VM](blocks/VM_00032.vm.cs) |
| 33 | Assets.Scripts.GameSystem.CLogicWaitEmailLogic::OnEnterGame(Assets.Scripts.UI.CUIEvent) | [pseudo](blocks/VM_00033.pseudo.cs) / [VM](blocks/VM_00033.vm.cs) |
| 34 | Assets.Scripts.GameSystem.WatchController::LoadMsgNewWay(CSProtocol.CSPkg&, System.IO.BinaryReader, System.IO.FileStream) | [pseudo](blocks/VM_00034.pseudo.cs) / [VM](blocks/VM_00034.vm.cs) |
| 35 | Assets.Scripts.GameSystem.PatSystem::FackSendChat(System.UInt64, System.UInt32, System.UInt64, System.UInt32, System.UInt32) | [pseudo](blocks/VM_00035.pseudo.cs) / [VM](blocks/VM_00035.vm.cs) |
| 36 | Assets.Scripts.GameSystem.VoiceSys::JoinRoom(System.String) | [pseudo](blocks/VM_00036.pseudo.cs) / [VM](blocks/VM_00036.vm.cs) |
| 37 | Assets.Scripts.GameLogic.BattleLogic::OnPrepareFight() | [pseudo](blocks/VM_00037.pseudo.cs) / [VM](blocks/VM_00037.vm.cs) |
| 38 |  | [pseudo](blocks/VM_00038.pseudo.cs) / [VM](blocks/VM_00038.vm.cs) |
| 39 | Assets.Scripts.GameLogic.AnniverseraryTitleMgr::RefreshTimeRange() | [pseudo](blocks/VM_00039.pseudo.cs) / [VM](blocks/VM_00039.vm.cs) |
| 40 | Assets.Scripts.GameLogic.LobbyLogic::CreateLocalPlayer(System.UInt32, System.UInt64, System.Int32) | [pseudo](blocks/VM_00040.pseudo.cs) / [VM](blocks/VM_00040.vm.cs) |
| 41 |  | [pseudo](blocks/VM_00041.pseudo.cs) / [VM](blocks/VM_00041.vm.cs) |
