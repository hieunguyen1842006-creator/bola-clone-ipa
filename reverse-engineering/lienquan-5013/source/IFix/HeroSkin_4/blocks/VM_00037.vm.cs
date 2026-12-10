// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00037(VmState vm) {
  L00000: vm.StackSpace(0x92, 131074);
  L00001: vm.Ldloca(0x0D, 0);
  L00002: vm.Initobj(0x97, 77); // type[77] = Assets.Scripts.GameSystem.CChatController+enCheckChatResult, AovUISys, Version=0.0.0.0, Culture=neutral, PublicKeyToken=null
  L00003: vm.Ldarg(0xA4, 2);
  L00004: vm.Call(0x2D, 65574); // argc=1; VM_00038
  L00005: vm.Ldc_I4(0x8F, 0);
  L00006: vm.Ceq(0xA6, 0);
  L00007: vm.Stloc(0x24, 1);
  L00008: vm.Ldloc(0x48, 1);
  L00009: vm.Brtrue(0x7F, 4); // branch target PC=13; relative
  L00010: vm.Ldc_I4(0x8F, 5);
  L00011: vm.Stloc(0x24, 0);
  L00012: vm.Br(0x5D, 14); // branch target PC=26; relative
  L00013: vm.Ldarg(0xA4, 2);
  L00014: vm.CallExtern(0x7A, 65545); // argc=1; method[9] = System.String::IsNullOrEmpty(System.String)
  L00015: vm.Ldc_I4(0x8F, 0);
  L00016: vm.Ceq(0xA6, 0);
  L00017: vm.Stloc(0x24, 1);
  L00018: vm.Ldloc(0x48, 1);
  L00019: vm.Brtrue(0x7F, 4); // branch target PC=23; relative
  L00020: vm.Ldc_I4(0x8F, 5);
  L00021: vm.Stloc(0x24, 0);
  L00022: vm.Br(0x5D, 4); // branch target PC=26; relative
  L00023: vm.Ldc_I4(0x8F, 0);
  L00024: vm.Stloc(0x24, 0);
  L00025: vm.Br(0x5D, 1); // branch target PC=26; relative
  L00026: vm.Ldloc(0x48, 0);
  L00027: vm.Ret(0xAD, 1);
}
