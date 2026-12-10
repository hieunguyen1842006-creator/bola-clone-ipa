// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00027(VmState vm) {
  L00000: vm.StackSpace(0x92, 65538);
  L00001: vm.Ldstr(0x27, 47); // string[47] = "d53518bc51364697170ba8a938dbbbd35b816c5883c7616c83d42c0f498db53e990e58ca7b732ea96d57912b"
  L00002: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00003: vm.Ldarg(0xA4, 0);
  L00004: vm.CallExtern(0x7A, 131095); // argc=2; method[23] = System.String::Concat(System.String, System.String)
  L00005: vm.Ldc_I4(0x8F, 0);
  L00006: vm.CallExtern(0x7A, 131160); // argc=2; method[88] = UnityEngine.PlayerPrefs::GetInt(System.String, System.Int32)
  L00007: vm.Brfalse(0x86, 12); // branch target PC=19; relative
  L00008: vm.Ldarg(0xA4, 0);
  L00009: vm.CallExtern(0x7A, 65555); // argc=1; method[19] = UnityEngine.PlayerPrefs::HasKey(System.String)
  L00010: vm.Brtrue(0x7F, 7); // branch target PC=17; relative
  L00011: vm.Ldstr(0x27, 48); // string[48] = "d53518bc51364697170ba8a938dbbbd35b816c5883c7616c83d42c0f498db53e990e5fe37f751e896d518f2b"
  L00012: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00013: vm.Ldarg(0xA4, 0);
  L00014: vm.CallExtern(0x7A, 131095); // argc=2; method[23] = System.String::Concat(System.String, System.String)
  L00015: vm.CallExtern(0x7A, 65555); // argc=1; method[19] = UnityEngine.PlayerPrefs::HasKey(System.String)
  L00016: vm.Br(0x5D, 2); // branch target PC=18; relative
  L00017: vm.Ldc_I4(0x8F, 1);
  L00018: vm.Br(0x5D, 2); // branch target PC=20; relative
  L00019: vm.Ldc_I4(0x8F, 0);
  L00020: vm.Stloc(0x24, 0);
  L00021: vm.Br(0x5D, 1); // branch target PC=22; relative
  L00022: vm.Ldloc(0x48, 0);
  L00023: vm.Ret(0xAD, 1);
}
