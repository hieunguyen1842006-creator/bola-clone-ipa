// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: [[2, -1, 6, 17, 17, 26]]
void VM_00015(VmState vm) {
  L00000: vm.StackSpace(0x92, 262147);
  L00001: vm.CallExtern(0x7A, 12); // argc=0; method[12] = System.Text.Encoding::get_UTF8()
  L00002: vm.Ldarg(0xA4, 0);
  L00003: vm.CallExtern(0x7A, 131096); // argc=2; method[24] = System.Text.Encoding::GetBytes(System.String)
  L00004: vm.Newobj(0x49, 65583); // argc=1; method[47] = System.Security.Cryptography.HMACSHA256::.ctor(System.Byte[])
  L00005: vm.Stloc(0x24, 0);
  L00006: vm.Ldloc(0x48, 0);
  L00007: vm.CallExtern(0x7A, 12); // argc=0; method[12] = System.Text.Encoding::get_UTF8()
  L00008: vm.Ldarg(0xA4, 1);
  L00009: vm.CallExtern(0x7A, 131096); // argc=2; method[24] = System.Text.Encoding::GetBytes(System.String)
  L00010: vm.CallExtern(0x7A, 131097); // argc=2; method[25] = System.Security.Cryptography.HashAlgorithm::ComputeHash(System.Byte[])
  L00011: vm.Stloc(0x24, 1);
  L00012: vm.Ldloc(0x48, 1);
  L00013: vm.Call(0x2D, 65545); // argc=1; VM_00009
  L00014: vm.Stloc(0x24, 2);
  L00015: vm.Leave(0x99, 26); // branch target PC=26; Leave is absolute
  L00016: vm.Br(0x5D, 1); // branch target PC=17; relative
  L00017: vm.Ldloc(0x48, 0);
  L00018: vm.Ldnull(0x75, 0);
  L00019: vm.Ceq(0xA6, 0);
  L00020: vm.Stloc(0x24, 3);
  L00021: vm.Ldloc(0x48, 3);
  L00022: vm.Brtrue(0x7F, 3); // branch target PC=25; relative
  L00023: vm.Ldloc(0x48, 0);
  L00024: vm.CallExtern(0x7A, 65562); // argc=1; method[26] = System.IDisposable::Dispose()
  L00025: vm.Endfinally(0xB1, -1);
  L00026: vm.Ldloc(0x48, 2);
  L00027: vm.Ret(0xAD, 1);
}
