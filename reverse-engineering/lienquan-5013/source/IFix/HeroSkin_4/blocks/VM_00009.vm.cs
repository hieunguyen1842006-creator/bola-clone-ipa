// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00009(VmState vm) {
  L00000: vm.StackSpace(0x92, 65539);
  L00001: vm.Ldarg(0xA4, 0);
  L00002: vm.CallExtern(0x7A, 65567); // argc=1; method[31] = System.BitConverter::ToString(System.Byte[])
  L00003: vm.Ldstr(0x27, 10); // string[10] = "-"
  L00004: vm.Ldstr(0x27, 4); // string[4] = ""
  L00005: vm.CallExtern(0x7A, 196640); // argc=3; method[32] = System.String::Replace(System.String, System.String)
  L00006: vm.CallExtern(0x7A, 65569); // argc=1; method[33] = System.String::ToLowerInvariant()
  L00007: vm.Stloc(0x24, 0);
  L00008: vm.Br(0x5D, 1); // branch target PC=9; relative
  L00009: vm.Ldloc(0x48, 0);
  L00010: vm.Ret(0xAD, 1);
}
