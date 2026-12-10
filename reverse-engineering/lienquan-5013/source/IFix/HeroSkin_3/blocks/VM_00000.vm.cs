// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00000(VmState vm) {
  L00000: vm.StackSpace(0x92, 131075);
  L00001: vm.Ldc_I4(0x8F, 0);
  L00002: vm.Conv_I8(0x07, 0);
  L00003: vm.Stloc(0x24, 0);
  L00004: vm.Ldarg(0xA4, 1);
  L00005: vm.Ldfld(0xA7, 0); // field[0] = ResPath; declaringType=1
  L00006: vm.CallExtern(0x7A, 65536); // argc=1; method[0] = System.Object::GetHashCode()
  L00007: vm.Stloc(0x24, 1);
  L00008: vm.Ldarg(0xA4, 0);
  L00009: vm.Ldfld(0xA7, 1); // field[1] = _DLCdownloadSession; declaringType=4
  L00010: vm.Brtrue(0x7F, 3); // branch target PC=13; relative
  L00011: vm.Ldc_I4(0x8F, 0);
  L00012: vm.Ret(0xAD, 1);
  L00013: vm.Ldarg(0xA4, 0);
  L00014: vm.Ldfld(0xA7, 2); // field[2] = _downloadedFiles; declaringType=4
  L00015: vm.Ldloc(0x48, 1);
  L00016: vm.Ldloca(0x0D, 0);
  L00017: vm.CallExtern(0x7A, 196609); // argc=3; method[1] = System.Collections.Generic.Dictionary`2[[System.Int32::TryGetValue(System.Int32, System.UInt64&)
  L00018: vm.Brfalse(0x86, 8); // branch target PC=26; relative
  L00019: vm.Ldarg(0xA4, 0);
  L00020: vm.Ldarg(0xA4, 1);
  L00021: vm.Ldloc(0x48, 0);
  L00022: vm.CallExtern(0x7A, 196610); // argc=3; method[2] = ResCore.DLC.DLCDownloaderMgrImp::IsDLCItemNeedDownload(ResCore.DLC.DLCItem, System.UInt64)
  L00023: vm.Ldc_I4(0x8F, 0);
  L00024: vm.Ceq(0xA6, 0);
  L00025: vm.Ret(0xAD, 1);
  L00026: vm.Ldarg(0xA4, 0);
  L00027: vm.Ldfld(0xA7, 3); // field[3] = optimizeRecordResCrc; declaringType=4
  L00028: vm.Brtrue(0x7F, 9); // branch target PC=37; relative
  L00029: vm.Ldarg(0xA4, 0);
  L00030: vm.Ldfld(0xA7, 4); // field[4] = _delayCRCCheckPath; declaringType=4
  L00031: vm.Ldarg(0xA4, 1);
  L00032: vm.Ldfld(0xA7, 0); // field[0] = ResPath; declaringType=1
  L00033: vm.CallExtern(0x7A, 131075); // argc=2; method[3] = System.Collections.Generic.HashSet`1[[System.String::Contains(System.String)
  L00034: vm.Brfalse(0x86, 3); // branch target PC=37; relative
  L00035: vm.Ldc_I4(0x8F, 1);
  L00036: vm.Ret(0xAD, 1);
  L00037: vm.Ldarg(0xA4, 0);
  L00038: vm.Ldfld(0xA7, 1); // field[1] = _DLCdownloadSession; declaringType=4
  L00039: vm.Ldarg(0xA4, 1);
  L00040: vm.Ldfld(0xA7, 0); // field[0] = ResPath; declaringType=1
  L00041: vm.CallExtern(0x7A, 131076); // argc=2; method[4] = ResCore.DLC.DLCFileDownloadSession::IsFileExistInServer(System.String)
  L00042: vm.Ldc_I4(0x8F, 0);
  L00043: vm.Ceq(0xA6, 0);
  L00044: vm.Ret(0xAD, 1);
}
