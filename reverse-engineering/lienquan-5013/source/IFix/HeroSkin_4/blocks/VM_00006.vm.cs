// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: [[2, -1, 3, 19, 19, 28]]
void VM_00006(VmState vm) {
  L00000: vm.StackSpace(0x92, 196612);
  L00001: vm.Newobj(0x49, 21); // argc=0; method[21] = System.Security.Cryptography.SHA256Managed::.ctor()
  L00002: vm.Stloc(0x24, 0);
  L00003: vm.Ldloc(0x48, 0);
  L00004: vm.CallExtern(0x7A, 12); // argc=0; method[12] = System.Text.Encoding::get_UTF8()
  L00005: vm.Ldarg(0xA4, 0);
  L00006: vm.Dup(0x90, 0);
  L00007: vm.Brtrue(0x7F, 3); // branch target PC=10; relative
  L00008: vm.Pop(0x80, 0);
  L00009: vm.Ldstr(0x27, 4); // string[4] = ""
  L00010: vm.CallExtern(0x7A, 65558); // argc=1; method[22] = System.String::Trim()
  L00011: vm.Ldstr(0x27, 7); // string[7] = "45fce60f87adf55dc8aa4237e46d3c"
  L00012: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00013: vm.CallExtern(0x7A, 131095); // argc=2; method[23] = System.String::Concat(System.String, System.String)
  L00014: vm.CallExtern(0x7A, 131096); // argc=2; method[24] = System.Text.Encoding::GetBytes(System.String)
  L00015: vm.CallExtern(0x7A, 131097); // argc=2; method[25] = System.Security.Cryptography.HashAlgorithm::ComputeHash(System.Byte[])
  L00016: vm.Stloc(0x24, 1);
  L00017: vm.Leave(0x99, 28); // branch target PC=28; Leave is absolute
  L00018: vm.Br(0x5D, 1); // branch target PC=19; relative
  L00019: vm.Ldloc(0x48, 0);
  L00020: vm.Ldnull(0x75, 0);
  L00021: vm.Ceq(0xA6, 0);
  L00022: vm.Stloc(0x24, 2);
  L00023: vm.Ldloc(0x48, 2);
  L00024: vm.Brtrue(0x7F, 3); // branch target PC=27; relative
  L00025: vm.Ldloc(0x48, 0);
  L00026: vm.CallExtern(0x7A, 65562); // argc=1; method[26] = System.IDisposable::Dispose()
  L00027: vm.Endfinally(0xB1, -1);
  L00028: vm.Ldloc(0x48, 1);
  L00029: vm.Ret(0xAD, 1);
}
