// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00004(VmState vm) {
  L00000: vm.StackSpace(0x92, 131074);
  L00001: vm.Ldarg(0xA4, 0);
  L00002: vm.Ldc_I4(0x8F, 48);
  L00003: vm.Blt(0x2F, 5); // branch target PC=8; relative
  L00004: vm.Ldarg(0xA4, 0);
  L00005: vm.Ldc_I4(0x8F, 57);
  L00006: vm.Cgt(0x28, 0);
  L00007: vm.Br(0x5D, 2); // branch target PC=9; relative
  L00008: vm.Ldc_I4(0x8F, 1);
  L00009: vm.Stloc(0x24, 1);
  L00010: vm.Ldloc(0x48, 1);
  L00011: vm.Brtrue(0x7F, 6); // branch target PC=17; relative
  L00012: vm.Ldarg(0xA4, 0);
  L00013: vm.Ldc_I4(0x8F, 48);
  L00014: vm.Sub(0x7E, 0);
  L00015: vm.Stloc(0x24, 0);
  L00016: vm.Br(0x5D, 26); // branch target PC=42; relative
  L00017: vm.Ldarg(0xA4, 0);
  L00018: vm.Ldc_I4(0x8F, 97);
  L00019: vm.Blt(0x2F, 5); // branch target PC=24; relative
  L00020: vm.Ldarg(0xA4, 0);
  L00021: vm.Ldc_I4(0x8F, 102);
  L00022: vm.Cgt(0x28, 0);
  L00023: vm.Br(0x5D, 2); // branch target PC=25; relative
  L00024: vm.Ldc_I4(0x8F, 1);
  L00025: vm.Stloc(0x24, 1);
  L00026: vm.Ldloc(0x48, 1);
  L00027: vm.Brtrue(0x7F, 8); // branch target PC=35; relative
  L00028: vm.Ldarg(0xA4, 0);
  L00029: vm.Ldc_I4(0x8F, 97);
  L00030: vm.Sub(0x7E, 0);
  L00031: vm.Ldc_I4(0x8F, 10);
  L00032: vm.Add(0x50, 0);
  L00033: vm.Stloc(0x24, 0);
  L00034: vm.Br(0x5D, 8); // branch target PC=42; relative
  L00035: vm.Ldarg(0xA4, 0);
  L00036: vm.Ldc_I4(0x8F, 65);
  L00037: vm.Sub(0x7E, 0);
  L00038: vm.Ldc_I4(0x8F, 10);
  L00039: vm.Add(0x50, 0);
  L00040: vm.Stloc(0x24, 0);
  L00041: vm.Br(0x5D, 1); // branch target PC=42; relative
  L00042: vm.Ldloc(0x48, 0);
  L00043: vm.Ret(0xAD, 1);
}
