// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00045(VmState vm) {
  L00000: vm.StackSpace(0x92, 65539);
  L00001: vm.Ldarg(0xA4, 3);
  L00002: vm.Call(0x2D, 65574); // argc=1; VM_00038
  L00003: vm.Ldc_I4(0x8F, 0);
  L00004: vm.Ceq(0xA6, 0);
  L00005: vm.Stloc(0x24, 0);
  L00006: vm.Ldloc(0x48, 0);
  L00007: vm.Brtrue(0x7F, 2); // branch target PC=9; relative
  L00008: vm.Br(0x5D, 5); // branch target PC=13; relative
  L00009: vm.Ldarg(0xA4, 1);
  L00010: vm.Ldarg(0xA4, 2);
  L00011: vm.Ldarg(0xA4, 3);
  L00012: vm.CallExtern(0x7A, 196728); // argc=3; method[120] = Assets.Scripts.GameSystem.CChatNetUT::Send_Private_Chat(System.UInt64, System.UInt32, System.String)
  L00013: vm.Ret(0xAD, 0);
}
