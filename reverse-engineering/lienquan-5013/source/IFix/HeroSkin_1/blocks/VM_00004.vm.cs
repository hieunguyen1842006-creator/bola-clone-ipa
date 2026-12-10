// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00004(VmState vm) {
  L00000: vm.StackSpace(0x92, 262147);
  L00001: vm.Ldstr(0x27, 13); // string[13] = "LobbyLiveEventVideo.ForcePlayed"
  L00002: vm.Ldc_I4(0x8F, 0);
  L00003: vm.Ldc_I4(0x8F, 0);
  L00004: vm.CallExtern(0x7A, 196628); // argc=3; method[20] = bq.ccs::get_settings_value_bool(System.String, System.Boolean, System.Boolean)
  L00005: vm.Brfalse(0x86, 7); // branch target PC=12; relative
  L00006: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00007: vm.Ldstr(0x27, 14); // string[14] = "[LiveEvent] HasPlayedIntroVideo: force played by cloud ctrl"
  L00008: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00009: vm.Pop(0x80, 0);
  L00010: vm.Ldc_I4(0x8F, 1);
  L00011: vm.Ret(0xAD, 1);
  L00012: vm.CallExtern(0x7A, 41); // argc=0; method[41] = Singleton`1[[Assets.Scripts.GameSystem.CRoleInfoManager::GetInstance()
  L00013: vm.CallExtern(0x7A, 65578); // argc=1; method[42] = Assets.Scripts.GameSystem.CRoleInfoManager::GetMasterRoleInfo()
  L00014: vm.Stloc(0x24, 0);
  L00015: vm.Ldloc(0x48, 0);
  L00016: vm.Brtrue(0x7F, 7); // branch target PC=23; relative
  L00017: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00018: vm.Ldstr(0x27, 15); // string[15] = "[LiveEvent] HasPlayedIntroVideo: roleInfo is null, return false"
  L00019: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00020: vm.Pop(0x80, 0);
  L00021: vm.Ldc_I4(0x8F, 0);
  L00022: vm.Ret(0xAD, 1);
  L00023: vm.Ldstr(0x27, 16); // string[16] = "LiveEventSystem.UseServerPlayedFlag"
  L00024: vm.Ldc_I4(0x8F, 0);
  L00025: vm.Ldc_I4(0x8F, 0);
  L00026: vm.CallExtern(0x7A, 196628); // argc=3; method[20] = bq.ccs::get_settings_value_bool(System.String, System.Boolean, System.Boolean)
  L00027: vm.Brfalse(0x86, 13); // branch target PC=40; relative
  L00028: vm.Ldloc(0x48, 0);
  L00029: vm.Ldc_I4(0x8F, 180);
  L00030: vm.CallExtern(0x7A, 131115); // argc=2; method[43] = Assets.Scripts.GameSystem.CRoleInfo::IsClientBitsSet(System.Int32)
  L00031: vm.Stloc(0x24, 2);
  L00032: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00033: vm.Ldstr(0x27, 17); // string[17] = "[LiveEvent][IFix] HasRealPlayedIntroVideo: server bits played={0}"
  L00034: vm.Ldloc(0x48, 2);
  L00035: vm.CallExtern(0x7A, 65542); // argc=1; method[6] = bq.impl.param_wrapper::op_Implicit(System.Boolean)
  L00036: vm.CallExtern(0x7A, 196652); // argc=3; method[44] = bq.log::info(System.String, bq.impl.param_wrapper)
  L00037: vm.Pop(0x80, 0);
  L00038: vm.Ldloc(0x48, 2);
  L00039: vm.Ret(0xAD, 1);
  L00040: vm.Ldloc(0x48, 0);
  L00041: vm.Callvirt(0x8A, 65541); // argc=1; VM_00005
  L00042: vm.Stloc(0x24, 3);
  L00043: vm.Ldloca(0x0D, 3);
  L00044: vm.CallExtern(0x7A, 65581); // argc=1; method[45] = System.UInt64::ToString()
  L00045: vm.Ldstr(0x27, 18); // string[18] = "_LiveEventVideo_Anniversary10"
  L00046: vm.CallExtern(0x7A, 131118); // argc=2; method[46] = System.String::Concat(System.String, System.String)
  L00047: vm.Ldc_I4(0x8F, 0);
  L00048: vm.CallExtern(0x7A, 131119); // argc=2; method[47] = UnityEngine.PlayerPrefs::GetInt(System.String, System.Int32)
  L00049: vm.Ldc_I4(0x8F, 0);
  L00050: vm.Cgt_Un(0x02, 0);
  L00051: vm.Stloc(0x24, 1);
  L00052: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00053: vm.Ldstr(0x27, 19); // string[19] = "[LiveEvent][IFix] HasRealPlayedIntroVideo: local prefs played={0}"
  L00054: vm.Ldloc(0x48, 1);
  L00055: vm.CallExtern(0x7A, 65542); // argc=1; method[6] = bq.impl.param_wrapper::op_Implicit(System.Boolean)
  L00056: vm.CallExtern(0x7A, 196652); // argc=3; method[44] = bq.log::info(System.String, bq.impl.param_wrapper)
  L00057: vm.Pop(0x80, 0);
  L00058: vm.Ldloc(0x48, 1);
  L00059: vm.Ret(0xAD, 1);
}
