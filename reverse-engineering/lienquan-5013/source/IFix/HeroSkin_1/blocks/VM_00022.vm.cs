// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00022(VmState vm) {
  L00000: vm.StackSpace(0x92, 8);
  L00001: vm.Ldsfld(0x3C, 104); // field[104] = <bFriendBlocked>k__BackingField; declaringType=168
  L00002: vm.Ret(0xAD, 1);
}
