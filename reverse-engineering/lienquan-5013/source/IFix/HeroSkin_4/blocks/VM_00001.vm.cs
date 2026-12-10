// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00001(VmState vm) {
  L00000: vm.StackSpace(0x92, 8);
  L00001: vm.CallExtern(0x7A, 8); // argc=0; method[8] = Assets.Scripts.GameSystem.CChatUT::EnterLobby()
  L00002: vm.Call(0x2D, 2); // argc=0; VM_00002
  L00003: vm.Ret(0xAD, 0);
}
