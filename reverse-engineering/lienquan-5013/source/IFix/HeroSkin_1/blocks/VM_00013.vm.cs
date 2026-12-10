// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00013(VmState vm) {
  L00000: vm.StackSpace(0x92, 393221);
  L00001: vm.Ldc_I4(0x8F, 26260);
  L00002: vm.CallExtern(0x7A, 65540); // argc=1; method[4] = bq.TsHotfixCommonHelper::CheckNeedHot(System.Int32)
  L00003: vm.Brfalse(0x86, 10); // branch target PC=13; relative
  L00004: vm.Ldc_I4(0x8F, 26260);
  L00005: vm.Ldloca(0x0D, 0);
  L00006: vm.Ldloca(0x0D, 1);
  L00007: vm.Ldarg(0xA4, 0);
  L00008: vm.CallExtern(0x7A, 262192); // argc=4; method[48] = bq.TsHotfixCommonHelper::TryExecuteHotUpdateUnsafe(System.Int32, System.Boolean&, System.Object&, System.Object)
  L00009: vm.Brfalse(0x86, 4); // branch target PC=13; relative
  L00010: vm.Ldloc(0x48, 0);
  L00011: vm.Brfalse(0x86, 2); // branch target PC=13; relative
  L00012: vm.Ret(0xAD, 0);
  L00013: vm.Ldarg(0xA4, 0);
  L00014: vm.CallExtern(0x7A, 65646); // argc=1; method[110] = Assets.Scripts.GameSystem.CLadderSystem::GetLadderEntryForm()
  L00015: vm.Ldnull(0x75, 0);
  L00016: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00017: vm.Brfalse(0x86, 2); // branch target PC=19; relative
  L00018: vm.Ret(0xAD, 0);
  L00019: vm.Ldarg(0xA4, 0);
  L00020: vm.Ldfld(0xA7, 58); // field[58] = m_ladderEntryFadeHandle; declaringType=99
  L00021: vm.Brfalse(0x86, 6); // branch target PC=27; relative
  L00022: vm.Ldarg(0xA4, 0);
  L00023: vm.Ldfld(0xA7, 58); // field[58] = m_ladderEntryFadeHandle; declaringType=99
  L00024: vm.Callvirt(0x8A, 65550); // argc=1; VM_00014
  L00025: vm.Brfalse(0x86, 2); // branch target PC=27; relative
  L00026: vm.Ret(0xAD, 0);
  L00027: vm.Ldstr(0x27, 31); // string[31] = "lobby.rank_entry.interaction_guard"
  L00028: vm.Ldc_I4(0x8F, 0);
  L00029: vm.Ldc_I4(0x8F, 0);
  L00030: vm.CallExtern(0x7A, 196628); // argc=3; method[20] = bq.ccs::get_settings_value_bool(System.String, System.Boolean, System.Boolean)
  L00031: vm.Brfalse(0x86, 55); // branch target PC=86; relative
  L00032: vm.Ldc_I4(0x8F, 2);
  L00033: vm.Newarr(0x59, 4); // type[4] = System.String, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00034: vm.Dup(0x90, 0);
  L00035: vm.Ldc_I4(0x8F, 0);
  L00036: vm.Ldstr(0x27, 33); // string[33] = "ch_lobby_menu"
  L00037: vm.Stelem_Ref(0xAF, 0);
  L00038: vm.Dup(0x90, 0);
  L00039: vm.Ldc_I4(0x8F, 1);
  L00040: vm.Ldstr(0x27, 34); // string[34] = "ch_lobby_friend_rank_expand"
  L00041: vm.Stelem_Ref(0xAF, 0);
  L00042: vm.Stloc(0x24, 2);
  L00043: vm.Ldc_I4(0x8F, 0);
  L00044: vm.Stloc(0x24, 3);
  L00045: vm.Br(0x5D, 36); // branch target PC=81; relative
  L00046: vm.Ldloc(0x48, 2);
  L00047: vm.Ldloc(0x48, 3);
  L00048: vm.Ldelem_Ref(0x81, 0);
  L00049: vm.Stloc(0x24, 4);
  L00050: vm.Ldloc(0x48, 4);
  L00051: vm.Ldloca(0x0D, 5);
  L00052: vm.CallExtern(0x7A, 131157); // argc=2; method[85] = Assets.Scripts.UI.TimelineControlArbitrator::IsTargetOccupied(System.String, Assets.Scripts.UI.TimelineControlLease&)
  L00053: vm.Brfalse(0x86, 13); // branch target PC=66; relative
  L00054: vm.Ldloc(0x48, 5);
  L00055: vm.Ldfld(0xA7, 54); // field[54] = source; declaringType=79
  L00056: vm.Brfalse(0x86, 5); // branch target PC=61; relative
  L00057: vm.Ldloc(0x48, 5);
  L00058: vm.Ldfld(0xA7, 54); // field[54] = source; declaringType=79
  L00059: vm.Ldc_I4(0x8F, 1);
  L00060: vm.Bne_Un(0x2B, 6); // branch target PC=66; relative
  L00061: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00062: vm.Ldstr(0x27, 51); // string[51] = "[LobbyRankInteractionGuard] stage=reply blocked=lease"
  L00063: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00064: vm.Pop(0x80, 0);
  L00065: vm.Ret(0xAD, 0);
  L00066: vm.Ldloc(0x48, 4);
  L00067: vm.CallExtern(0x7A, 65622); // argc=1; method[86] = Assets.Scripts.UI.CUITimelineChannelBase::IsChannelRegistered(System.String)
  L00068: vm.Brfalse(0x86, 9); // branch target PC=77; relative
  L00069: vm.Ldloc(0x48, 4);
  L00070: vm.CallExtern(0x7A, 65623); // argc=1; method[87] = Assets.Scripts.UI.CUITimelineChannelBase::IsChannelPlayingSegment(System.String)
  L00071: vm.Brfalse(0x86, 6); // branch target PC=77; relative
  L00072: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00073: vm.Ldstr(0x27, 52); // string[52] = "[LobbyRankInteractionGuard] stage=reply blocked=playing"
  L00074: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00075: vm.Pop(0x80, 0);
  L00076: vm.Ret(0xAD, 0);
  L00077: vm.Ldloc(0x48, 3);
  L00078: vm.Ldc_I4(0x8F, 1);
  L00079: vm.Add(0x50, 0);
  L00080: vm.Stloc(0x24, 3);
  L00081: vm.Ldloc(0x48, 3);
  L00082: vm.Ldloc(0x48, 2);
  L00083: vm.Ldlen(0x8B, 0);
  L00084: vm.Conv_I4(0x45, 0);
  L00085: vm.Blt(0x2F, -39); // branch target PC=46; relative
  L00086: vm.Ldc_I4(0x8F, 98279);
  L00087: vm.CallExtern(0x7A, 65647); // argc=1; method[111] = Assets.Scripts.GameSystem.CLadderSystem::NotifyLobbyBackdropState(Assets.Scripts.UI.enUIEventID)
  L00088: vm.CallExtern(0x7A, 112); // argc=0; method[112] = Singleton`1[[NewbieWeakGuideControl::GetInstance()
  L00089: vm.CallExtern(0x7A, 65649); // argc=1; method[113] = NewbieWeakGuideControl::IsLobbyGuide()
  L00090: vm.Brfalse(0x86, 3); // branch target PC=93; relative
  L00091: vm.CallExtern(0x7A, 114); // argc=0; method[114] = Singleton`1[[NewbieWeakGuideControl::GetInstance()
  L00092: vm.CallExtern(0x7A, 65651); // argc=1; method[115] = NewbieWeakGuideControl::Stop()
  L00093: vm.Ldarg(0xA4, 0);
  L00094: vm.CallExtern(0x7A, 116); // argc=0; method[116] = Assets.Scripts.GameSystem.CLadderSystem::GetLobbyFadeOutForms()
  L00095: vm.Ldc_I4(0x8F, 1);
  L00096: vm.Ldarg(0xA4, 0);
  L00097: vm.Ldftn(0x06, 117);
  L00098: vm.Newobj(0x49, 131190); // argc=2; method[118] = System.Action`1[[Assets.Scripts.UI.FormFadeBatchResult::.ctor(System.Object, System.IntPtr)
  L00099: vm.Ldc_R4(0x8D, 1077936128); // float = 3.0
  L00100: vm.CallExtern(0x7A, 262263); // argc=4; method[119] = Assets.Scripts.UI.FormFadeBatch::Play(System.Collections.Generic.IList`1[[Assets.Scripts.UI.OLDSYS_CUIFormScript, Assets.Scripts.UI.FormFadeDirection, System.Action`1[[Assets.Scripts.UI.FormFadeBatchResult, System.Single)
  L00101: vm.Stfld(0x4B, 58); // field[58] = m_ladderEntryFadeHandle; declaringType=99
  L00102: vm.Ret(0xAD, 0);
}
