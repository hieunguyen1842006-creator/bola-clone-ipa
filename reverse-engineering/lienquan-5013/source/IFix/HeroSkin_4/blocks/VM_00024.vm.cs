// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00024(VmState vm) {
  L00000: vm.StackSpace(0x92, 8);
  L00001: vm.Ldstr(0x27, 47); // string[47] = "d53518bc51364697170ba8a938dbbbd35b816c5883c7616c83d42c0f498db53e990e58ca7b732ea96d57912b"
  L00002: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00003: vm.Ldarg(0xA4, 0);
  L00004: vm.CallExtern(0x7A, 131095); // argc=2; method[23] = System.String::Concat(System.String, System.String)
  L00005: vm.CallExtern(0x7A, 65621); // argc=1; method[85] = UnityEngine.PlayerPrefs::DeleteKey(System.String)
  L00006: vm.Ldstr(0x27, 48); // string[48] = "d53518bc51364697170ba8a938dbbbd35b816c5883c7616c83d42c0f498db53e990e5fe37f751e896d518f2b"
  L00007: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00008: vm.Ldarg(0xA4, 0);
  L00009: vm.CallExtern(0x7A, 131095); // argc=2; method[23] = System.String::Concat(System.String, System.String)
  L00010: vm.CallExtern(0x7A, 65621); // argc=1; method[85] = UnityEngine.PlayerPrefs::DeleteKey(System.String)
  L00011: vm.Ret(0xAD, 0);
}
