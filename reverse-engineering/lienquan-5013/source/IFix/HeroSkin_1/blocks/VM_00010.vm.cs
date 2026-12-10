// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00010(VmState vm) {
  L00000: vm.StackSpace(0x92, 589841);
  L00001: vm.Ldc_I4(0x8F, 15317);
  L00002: vm.CallExtern(0x7A, 65540); // argc=1; method[4] = bq.TsHotfixCommonHelper::CheckNeedHot(System.Int32)
  L00003: vm.Brfalse(0x86, 23); // branch target PC=26; relative
  L00004: vm.Ldc_I4(0x8F, 15317);
  L00005: vm.Ldloca(0x0D, 0);
  L00006: vm.Ldloca(0x0D, 1);
  L00007: vm.Ldarg(0xA4, 0);
  L00008: vm.Ldstr(0x27, 3); // string[3] = "o"
  L00009: vm.Ldarg(0xA4, 1);
  L00010: vm.Ldnull(0x75, 0);
  L00011: vm.Ldnull(0x75, 0);
  L00012: vm.Ldnull(0x75, 0);
  L00013: vm.Ldnull(0x75, 0);
  L00014: vm.Ldnull(0x75, 0);
  L00015: vm.Ldnull(0x75, 0);
  L00016: vm.Ldnull(0x75, 0);
  L00017: vm.Ldnull(0x75, 0);
  L00018: vm.Ldnull(0x75, 0);
  L00019: vm.Ldnull(0x75, 0);
  L00020: vm.Ldnull(0x75, 0);
  L00021: vm.CallExtern(0x7A, 1114126); // argc=17; method[14] = bq.TsHotfixCommonHelper::TryExecuteHotUpdateUnsafe(System.Int32, System.Boolean&, System.Object&, System.Object, System.String, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object)
  L00022: vm.Brfalse(0x86, 4); // branch target PC=26; relative
  L00023: vm.Ldloc(0x48, 0);
  L00024: vm.Brfalse(0x86, 2); // branch target PC=26; relative
  L00025: vm.Ret(0xAD, 0);
  L00026: vm.Ldstr(0x27, 31); // string[31] = "lobby.rank_entry.interaction_guard"
  L00027: vm.Ldc_I4(0x8F, 0);
  L00028: vm.Ldc_I4(0x8F, 0);
  L00029: vm.CallExtern(0x7A, 196628); // argc=3; method[20] = bq.ccs::get_settings_value_bool(System.String, System.Boolean, System.Boolean)
  L00030: vm.Brfalse(0x86, 102); // branch target PC=132; relative
  L00031: vm.CallExtern(0x7A, 83); // argc=0; method[83] = Singleton`1[[Assets.Scripts.UI.OLDSYS_CUIManager::GetInstance()
  L00032: vm.Dup(0x90, 0);
  L00033: vm.Ldsfld(0x3C, 52); // field[52] = LOBBY_FORM_PATH; declaringType=19
  L00034: vm.CallExtern(0x7A, 131156); // argc=2; method[84] = Assets.Scripts.UI.OLDSYS_CUIManager::GetForm(System.String)
  L00035: vm.Stloc(0x24, 2);
  L00036: vm.Dup(0x90, 0);
  L00037: vm.Ldsfld(0x3C, 53); // field[53] = SYSENTRY_FORM_PATH; declaringType=19
  L00038: vm.CallExtern(0x7A, 131156); // argc=2; method[84] = Assets.Scripts.UI.OLDSYS_CUIManager::GetForm(System.String)
  L00039: vm.Stloc(0x24, 3);
  L00040: vm.Ldsfld(0x3C, 6); // field[6] = FRIENDRANK_FORM_PATH; declaringType=19
  L00041: vm.CallExtern(0x7A, 131156); // argc=2; method[84] = Assets.Scripts.UI.OLDSYS_CUIManager::GetForm(System.String)
  L00042: vm.Stloc(0x24, 4);
  L00043: vm.Ldloc(0x48, 2);
  L00044: vm.Ldnull(0x75, 0);
  L00045: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00046: vm.Brfalse(0x86, 7); // branch target PC=53; relative
  L00047: vm.Ldloc(0x48, 2);
  L00048: vm.CallExtern(0x7A, 65553); // argc=1; method[17] = Assets.Scripts.UI.UIForm::IsInFadeIn()
  L00049: vm.Brtrue(0x7F, 24); // branch target PC=73; relative
  L00050: vm.Ldloc(0x48, 2);
  L00051: vm.CallExtern(0x7A, 65554); // argc=1; method[18] = Assets.Scripts.UI.UIForm::IsInFadeOut()
  L00052: vm.Brtrue(0x7F, 21); // branch target PC=73; relative
  L00053: vm.Ldloc(0x48, 3);
  L00054: vm.Ldnull(0x75, 0);
  L00055: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00056: vm.Brfalse(0x86, 7); // branch target PC=63; relative
  L00057: vm.Ldloc(0x48, 3);
  L00058: vm.CallExtern(0x7A, 65553); // argc=1; method[17] = Assets.Scripts.UI.UIForm::IsInFadeIn()
  L00059: vm.Brtrue(0x7F, 14); // branch target PC=73; relative
  L00060: vm.Ldloc(0x48, 3);
  L00061: vm.CallExtern(0x7A, 65554); // argc=1; method[18] = Assets.Scripts.UI.UIForm::IsInFadeOut()
  L00062: vm.Brtrue(0x7F, 11); // branch target PC=73; relative
  L00063: vm.Ldloc(0x48, 4);
  L00064: vm.Ldnull(0x75, 0);
  L00065: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00066: vm.Brfalse(0x86, 12); // branch target PC=78; relative
  L00067: vm.Ldloc(0x48, 4);
  L00068: vm.CallExtern(0x7A, 65553); // argc=1; method[17] = Assets.Scripts.UI.UIForm::IsInFadeIn()
  L00069: vm.Brtrue(0x7F, 4); // branch target PC=73; relative
  L00070: vm.Ldloc(0x48, 4);
  L00071: vm.CallExtern(0x7A, 65554); // argc=1; method[18] = Assets.Scripts.UI.UIForm::IsInFadeOut()
  L00072: vm.Brfalse(0x86, 6); // branch target PC=78; relative
  L00073: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00074: vm.Ldstr(0x27, 32); // string[32] = "[LobbyRankInteractionGuard] stage=click blocked=fade"
  L00075: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00076: vm.Pop(0x80, 0);
  L00077: vm.Ret(0xAD, 0);
  L00078: vm.Ldc_I4(0x8F, 2);
  L00079: vm.Newarr(0x59, 4); // type[4] = System.String, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00080: vm.Dup(0x90, 0);
  L00081: vm.Ldc_I4(0x8F, 0);
  L00082: vm.Ldstr(0x27, 33); // string[33] = "ch_lobby_menu"
  L00083: vm.Stelem_Ref(0xAF, 0);
  L00084: vm.Dup(0x90, 0);
  L00085: vm.Ldc_I4(0x8F, 1);
  L00086: vm.Ldstr(0x27, 34); // string[34] = "ch_lobby_friend_rank_expand"
  L00087: vm.Stelem_Ref(0xAF, 0);
  L00088: vm.Stloc(0x24, 5);
  L00089: vm.Ldc_I4(0x8F, 0);
  L00090: vm.Stloc(0x24, 6);
  L00091: vm.Br(0x5D, 36); // branch target PC=127; relative
  L00092: vm.Ldloc(0x48, 5);
  L00093: vm.Ldloc(0x48, 6);
  L00094: vm.Ldelem_Ref(0x81, 0);
  L00095: vm.Stloc(0x24, 7);
  L00096: vm.Ldloc(0x48, 7);
  L00097: vm.Ldloca(0x0D, 8);
  L00098: vm.CallExtern(0x7A, 131157); // argc=2; method[85] = Assets.Scripts.UI.TimelineControlArbitrator::IsTargetOccupied(System.String, Assets.Scripts.UI.TimelineControlLease&)
  L00099: vm.Brfalse(0x86, 13); // branch target PC=112; relative
  L00100: vm.Ldloc(0x48, 8);
  L00101: vm.Ldfld(0xA7, 54); // field[54] = source; declaringType=79
  L00102: vm.Brfalse(0x86, 5); // branch target PC=107; relative
  L00103: vm.Ldloc(0x48, 8);
  L00104: vm.Ldfld(0xA7, 54); // field[54] = source; declaringType=79
  L00105: vm.Ldc_I4(0x8F, 1);
  L00106: vm.Bne_Un(0x2B, 6); // branch target PC=112; relative
  L00107: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00108: vm.Ldstr(0x27, 35); // string[35] = "[LobbyRankInteractionGuard] stage=click blocked=lease"
  L00109: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00110: vm.Pop(0x80, 0);
  L00111: vm.Ret(0xAD, 0);
  L00112: vm.Ldloc(0x48, 7);
  L00113: vm.CallExtern(0x7A, 65622); // argc=1; method[86] = Assets.Scripts.UI.CUITimelineChannelBase::IsChannelRegistered(System.String)
  L00114: vm.Brfalse(0x86, 9); // branch target PC=123; relative
  L00115: vm.Ldloc(0x48, 7);
  L00116: vm.CallExtern(0x7A, 65623); // argc=1; method[87] = Assets.Scripts.UI.CUITimelineChannelBase::IsChannelPlayingSegment(System.String)
  L00117: vm.Brfalse(0x86, 6); // branch target PC=123; relative
  L00118: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00119: vm.Ldstr(0x27, 36); // string[36] = "[LobbyRankInteractionGuard] stage=click blocked=playing"
  L00120: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00121: vm.Pop(0x80, 0);
  L00122: vm.Ret(0xAD, 0);
  L00123: vm.Ldloc(0x48, 6);
  L00124: vm.Ldc_I4(0x8F, 1);
  L00125: vm.Add(0x50, 0);
  L00126: vm.Stloc(0x24, 6);
  L00127: vm.Ldloc(0x48, 6);
  L00128: vm.Ldloc(0x48, 5);
  L00129: vm.Ldlen(0x8B, 0);
  L00130: vm.Conv_I4(0x45, 0);
  L00131: vm.Blt(0x2F, -39); // branch target PC=92; relative
  L00132: vm.Ldstr(0x27, 37); // string[37] = "AOV.VersionUpdate.VersionUpdateBannerSys"
  L00133: vm.Ldstr(0x27, 38); // string[38] = "NeedShowVersionUpdate"
  L00134: vm.Ldc_I4(0x8F, 0);
  L00135: vm.CallExtern(0x7A, 196696); // argc=3; method[88] = Assets.LuaAdapter.LuaInteraction::CallStatic(System.String, System.String, T)
  L00136: vm.Brfalse(0x86, 6); // branch target PC=142; relative
  L00137: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00138: vm.Ldstr(0x27, 39); // string[39] = "Client version too old!"
  L00139: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00140: vm.Pop(0x80, 0);
  L00141: vm.Ret(0xAD, 0);
  L00142: vm.Ldc_I4(0x8F, 1);
  L00143: vm.CallExtern(0x7A, 65625); // argc=1; method[89] = Assets.Scripts.GameSystem.CUICommonSystem::IsOldClientVersion(System.Boolean)
  L00144: vm.Brfalse(0x86, 6); // branch target PC=150; relative
  L00145: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00146: vm.Ldstr(0x27, 39); // string[39] = "Client version too old!"
  L00147: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00148: vm.Pop(0x80, 0);
  L00149: vm.Ret(0xAD, 0);
  L00150: vm.CallExtern(0x7A, 90); // argc=0; method[90] = Singleton`1[[Assets.Scripts.GameLogic.TLogReport.TLogReportMgr::GetInstance()
  L00151: vm.Ldc_I4(0x8F, 127);
  L00152: vm.Ldc_I4(0x8F, 0);
  L00153: vm.CallExtern(0x7A, 196699); // argc=3; method[91] = Assets.Scripts.GameLogic.TLogReport.TLogReportMgr::ReportClickPanelTLog(CSProtocol.CS_PANEL_ID, System.Boolean)
  L00154: vm.CallExtern(0x7A, 92); // argc=0; method[92] = Singleton`1[[Assets.Scripts.UI.OLDSYS_CUIEventManager::GetInstance()
  L00155: vm.Ldc_I4(0x8F, 437);
  L00156: vm.Ldc_I4(0x8F, 0);
  L00157: vm.Ldnull(0x75, 0);
  L00158: vm.CallExtern(0x7A, 262237); // argc=4; method[93] = Assets.Scripts.UI.OLDSYS_CUIEventManager::DispatchUIEvent(Assets.Scripts.UI.OLDSYS_enUIEventID, System.Boolean, Assets.Scripts.UI.OLDSYS_CUIEventManager+ExceptionHandler)
  L00159: vm.Ret(0xAD, 0);
}
