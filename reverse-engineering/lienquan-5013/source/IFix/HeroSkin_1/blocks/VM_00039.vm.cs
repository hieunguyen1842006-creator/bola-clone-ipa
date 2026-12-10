// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00039(VmState vm) {
  L00000: vm.StackSpace(0x92, 327684);
  L00001: vm.Ldc_I4(0x8F, 24498);
  L00002: vm.CallExtern(0x7A, 65540); // argc=1; method[4] = bq.TsHotfixCommonHelper::CheckNeedHot(System.Int32)
  L00003: vm.Brfalse(0x86, 10); // branch target PC=13; relative
  L00004: vm.Ldc_I4(0x8F, 24498);
  L00005: vm.Ldloca(0x0D, 3);
  L00006: vm.Ldloca(0x0D, 4);
  L00007: vm.Ldarg(0xA4, 0);
  L00008: vm.CallExtern(0x7A, 262192); // argc=4; method[48] = bq.TsHotfixCommonHelper::TryExecuteHotUpdateUnsafe(System.Int32, System.Boolean&, System.Object&, System.Object)
  L00009: vm.Brfalse(0x86, 4); // branch target PC=13; relative
  L00010: vm.Ldloc(0x48, 3);
  L00011: vm.Brfalse(0x86, 2); // branch target PC=13; relative
  L00012: vm.Ret(0xAD, 0);
  L00013: vm.CallExtern(0x7A, 621); // argc=0; method[621] = Assets.Scripts.GameSystem.CRoleInfo::GetCurrentUTCTime()
  L00014: vm.Conv_I8(0x07, 0);
  L00015: vm.Stloc(0x24, 0);
  L00016: vm.Ldarg(0xA4, 0);
  L00017: vm.Ldfld(0xA7, 184); // field[184] = m_ullStartTime; declaringType=274
  L00018: vm.CallExtern(0x7A, 66158); // argc=1; method[622] = Utility::DatetimeToTimestamp(System.UInt64)
  L00019: vm.Conv_U8(0x78, 0);
  L00020: vm.Stloc(0x24, 1);
  L00021: vm.Ldarg(0xA4, 0);
  L00022: vm.Ldfld(0xA7, 185); // field[185] = m_ullEndTime; declaringType=274
  L00023: vm.CallExtern(0x7A, 66158); // argc=1; method[622] = Utility::DatetimeToTimestamp(System.UInt64)
  L00024: vm.Conv_U8(0x78, 0);
  L00025: vm.Stloc(0x24, 2);
  L00026: vm.Ldarg(0xA4, 0);
  L00027: vm.Ldloc(0x48, 1);
  L00028: vm.Brfalse(0x86, 4); // branch target PC=32; relative
  L00029: vm.Ldloc(0x48, 1);
  L00030: vm.Ldloc(0x48, 0);
  L00031: vm.Bge_Un(0x21, 9); // branch target PC=40; relative
  L00032: vm.Ldloc(0x48, 2);
  L00033: vm.Brfalse(0x86, 5); // branch target PC=38; relative
  L00034: vm.Ldloc(0x48, 0);
  L00035: vm.Ldloc(0x48, 2);
  L00036: vm.Clt_Un(0x74, 0);
  L00037: vm.Br(0x5D, 4); // branch target PC=41; relative
  L00038: vm.Ldc_I4(0x8F, 1);
  L00039: vm.Br(0x5D, 2); // branch target PC=41; relative
  L00040: vm.Ldc_I4(0x8F, 0);
  L00041: vm.Stfld(0x4B, 186); // field[186] = m_bInTimeRange; declaringType=274
  L00042: vm.Ret(0xAD, 0);
}
