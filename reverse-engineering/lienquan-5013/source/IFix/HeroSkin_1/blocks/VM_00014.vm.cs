// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00014(VmState vm) {
  L00000: vm.StackSpace(0x92, 8);
  L00001: vm.Ldarg(0xA4, 0);
  L00002: vm.Ldfld(0xA7, 59); // field[59] = <IsRunning>k__BackingField; declaringType=100
  L00003: vm.Ret(0xAD, 1);
}
