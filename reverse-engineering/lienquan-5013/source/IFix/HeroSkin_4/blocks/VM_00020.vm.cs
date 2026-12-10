// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: [[2, -1, 3, 11, 11, 20]]
void VM_00020(VmState vm) {
  L00000: vm.StackSpace(0x92, 196611);
  L00001: vm.Newobj(0x49, 21); // argc=0; method[21] = System.Security.Cryptography.SHA256Managed::.ctor()
  L00002: vm.Stloc(0x24, 0);
  L00003: vm.Ldloc(0x48, 0);
  L00004: vm.CallExtern(0x7A, 12); // argc=0; method[12] = System.Text.Encoding::get_UTF8()
  L00005: vm.Ldarg(0xA4, 0);
  L00006: vm.CallExtern(0x7A, 131096); // argc=2; method[24] = System.Text.Encoding::GetBytes(System.String)
  L00007: vm.CallExtern(0x7A, 131097); // argc=2; method[25] = System.Security.Cryptography.HashAlgorithm::ComputeHash(System.Byte[])
  L00008: vm.Stloc(0x24, 1);
  L00009: vm.Leave(0x99, 20); // branch target PC=20; Leave is absolute
  L00010: vm.Br(0x5D, 1); // branch target PC=11; relative
  L00011: vm.Ldloc(0x48, 0);
  L00012: vm.Ldnull(0x75, 0);
  L00013: vm.Ceq(0xA6, 0);
  L00014: vm.Stloc(0x24, 2);
  L00015: vm.Ldloc(0x48, 2);
  L00016: vm.Brtrue(0x7F, 3); // branch target PC=19; relative
  L00017: vm.Ldloc(0x48, 0);
  L00018: vm.CallExtern(0x7A, 65562); // argc=1; method[26] = System.IDisposable::Dispose()
  L00019: vm.Endfinally(0xB1, -1);
  L00020: vm.Ldloc(0x48, 1);
  L00021: vm.Ret(0xAD, 1);
}
