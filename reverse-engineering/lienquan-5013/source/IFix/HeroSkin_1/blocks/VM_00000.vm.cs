// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00000(VmState vm) {
  L00000: vm.StackSpace(0x92, 65538);
  L00001: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00002: vm.Ldstr(0x27, 0); // string[0] = "GetHOKDeviceDefaultLevel Fix"
  L00003: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00004: vm.Pop(0x80, 0);
  L00005: vm.CallExtern(0x7A, 1); // argc=0; method[1] = MonoSingleton`1[[Assets.Scripts.GameSystem.PandoraSys::get_instance()
  L00006: vm.CallExtern(0x7A, 65538); // argc=1; method[2] = Assets.Scripts.GameSystem.PandoraSys::GetPandoraDeviceLevel()
  L00007: vm.Stloc(0x24, 0);
  L00008: vm.Ldloca(0x0D, 0);
  L00009: vm.CallExtern(0x7A, 65539); // argc=1; method[3] = System.Int32::ToString()
  L00010: vm.Ret(0xAD, 1);
}
