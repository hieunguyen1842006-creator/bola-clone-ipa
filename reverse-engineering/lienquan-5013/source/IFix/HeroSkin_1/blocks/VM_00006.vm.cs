// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00006(VmState vm) {
  L00000: vm.StackSpace(0x92, 262148);
  L00001: vm.Ldc_I4(0x8F, 25224);
  L00002: vm.CallExtern(0x7A, 65540); // argc=1; method[4] = bq.TsHotfixCommonHelper::CheckNeedHot(System.Int32)
  L00003: vm.Brfalse(0x86, 10); // branch target PC=13; relative
  L00004: vm.Ldc_I4(0x8F, 25224);
  L00005: vm.Ldloca(0x0D, 1);
  L00006: vm.Ldloca(0x0D, 2);
  L00007: vm.Ldarg(0xA4, 0);
  L00008: vm.CallExtern(0x7A, 262192); // argc=4; method[48] = bq.TsHotfixCommonHelper::TryExecuteHotUpdateUnsafe(System.Int32, System.Boolean&, System.Object&, System.Object)
  L00009: vm.Brfalse(0x86, 4); // branch target PC=13; relative
  L00010: vm.Ldloc(0x48, 1);
  L00011: vm.Brfalse(0x86, 2); // branch target PC=13; relative
  L00012: vm.Ret(0xAD, 0);
  L00013: vm.CallExtern(0x7A, 49); // argc=0; method[49] = Singleton`1[[Assets.Scripts.GameSystem.CRoleInfoManager::GetInstance()
  L00014: vm.CallExtern(0x7A, 65578); // argc=1; method[42] = Assets.Scripts.GameSystem.CRoleInfoManager::GetMasterRoleInfo()
  L00015: vm.Stloc(0x24, 0);
  L00016: vm.Ldloc(0x48, 0);
  L00017: vm.Brfalse(0x86, 31); // branch target PC=48; relative
  L00018: vm.Ldstr(0x27, 16); // string[16] = "LiveEventSystem.UseServerPlayedFlag"
  L00019: vm.Ldc_I4(0x8F, 0);
  L00020: vm.Ldc_I4(0x8F, 0);
  L00021: vm.CallExtern(0x7A, 196628); // argc=3; method[20] = bq.ccs::get_settings_value_bool(System.String, System.Boolean, System.Boolean)
  L00022: vm.Brfalse(0x86, 11); // branch target PC=33; relative
  L00023: vm.Ldloc(0x48, 0);
  L00024: vm.Ldc_I4(0x8F, 180);
  L00025: vm.Ldc_I4(0x8F, 1);
  L00026: vm.Ldc_I4(0x8F, 1);
  L00027: vm.CallExtern(0x7A, 262194); // argc=4; method[50] = Assets.Scripts.GameSystem.CRoleInfo::SetClientBits(System.Int32, System.Boolean, System.Boolean)
  L00028: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00029: vm.Ldstr(0x27, 20); // string[20] = "[LiveEvent][IFix] FinishIntroVideo: persisted played flag to server bits"
  L00030: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00031: vm.Pop(0x80, 0);
  L00032: vm.Br(0x5D, 20); // branch target PC=52; relative
  L00033: vm.Ldloc(0x48, 0);
  L00034: vm.Callvirt(0x8A, 65541); // argc=1; VM_00005
  L00035: vm.Stloc(0x24, 3);
  L00036: vm.Ldloca(0x0D, 3);
  L00037: vm.CallExtern(0x7A, 65581); // argc=1; method[45] = System.UInt64::ToString()
  L00038: vm.Ldstr(0x27, 18); // string[18] = "_LiveEventVideo_Anniversary10"
  L00039: vm.CallExtern(0x7A, 131118); // argc=2; method[46] = System.String::Concat(System.String, System.String)
  L00040: vm.Ldc_I4(0x8F, 1);
  L00041: vm.CallExtern(0x7A, 131123); // argc=2; method[51] = UnityEngine.PlayerPrefs::SetInt(System.String, System.Int32)
  L00042: vm.CallExtern(0x7A, 52); // argc=0; method[52] = UnityEngine.PlayerPrefs::Save()
  L00043: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00044: vm.Ldstr(0x27, 21); // string[21] = "[LiveEvent][IFix] FinishIntroVideo: persisted played flag to local prefs"
  L00045: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00046: vm.Pop(0x80, 0);
  L00047: vm.Br(0x5D, 5); // branch target PC=52; relative
  L00048: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00049: vm.Ldstr(0x27, 22); // string[22] = "[LiveEvent] FinishIntroVideo: roleInfo is null, played flag NOT persisted"
  L00050: vm.CallExtern(0x7A, 131125); // argc=2; method[53] = bq.log::error(System.String)
  L00051: vm.Pop(0x80, 0);
  L00052: vm.Ldsfld(0x3C, 28); // field[28] = LOBBY_INTRO_VIDEO_FINISHED; declaringType=40
  L00053: vm.CallExtern(0x7A, 65590); // argc=1; method[54] = FEvent::BroadCastEvent()
  L00054: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00055: vm.Ldstr(0x27, 23); // string[23] = "[LiveEvent][IFix] FinishIntroVideo done, HasRealPlayedIntroVideo = {0}"
  L00056: vm.Ldarg(0xA4, 0);
  L00057: vm.Call(0x2D, 65540); // argc=1; VM_00004
  L00058: vm.CallExtern(0x7A, 65542); // argc=1; method[6] = bq.impl.param_wrapper::op_Implicit(System.Boolean)
  L00059: vm.CallExtern(0x7A, 196652); // argc=3; method[44] = bq.log::info(System.String, bq.impl.param_wrapper)
  L00060: vm.Pop(0x80, 0);
  L00061: vm.Ret(0xAD, 0);
}
