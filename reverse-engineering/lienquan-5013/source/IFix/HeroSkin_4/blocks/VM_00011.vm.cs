// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00011(VmState vm) {
  L00000: vm.StackSpace(0x92, 327686);
  L00001: vm.Ldc_I4(0x8F, 64);
  L00002: vm.Newarr(0x59, 33); // type[33] = System.UInt32, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00003: vm.Stloc(0x24, 0);
  L00004: vm.Ldc_I4(0x8F, 0);
  L00005: vm.Stloc(0x24, 1);
  L00006: vm.Br(0x5D, 41); // branch target PC=47; relative
  L00007: vm.Ldc_I4(0x8F, 252);
  L00008: vm.Ldloc(0x48, 1);
  L00009: vm.Ldc_I4(0x8F, 4);
  L00010: vm.Mul(0xB3, 0);
  L00011: vm.Sub(0x7E, 0);
  L00012: vm.Stloc(0x24, 2);
  L00013: vm.Ldloc(0x48, 0);
  L00014: vm.Ldloc(0x48, 1);
  L00015: vm.Ldarg(0xA4, 0);
  L00016: vm.Ldloc(0x48, 2);
  L00017: vm.Ldelem_U1(0x7B, 0);
  L00018: vm.Ldc_I4(0x8F, 24);
  L00019: vm.Shl(0x14, 0);
  L00020: vm.Ldarg(0xA4, 0);
  L00021: vm.Ldloc(0x48, 2);
  L00022: vm.Ldc_I4(0x8F, 1);
  L00023: vm.Add(0x50, 0);
  L00024: vm.Ldelem_U1(0x7B, 0);
  L00025: vm.Ldc_I4(0x8F, 16);
  L00026: vm.Shl(0x14, 0);
  L00027: vm.Or(0x4F, 0);
  L00028: vm.Ldarg(0xA4, 0);
  L00029: vm.Ldloc(0x48, 2);
  L00030: vm.Ldc_I4(0x8F, 2);
  L00031: vm.Add(0x50, 0);
  L00032: vm.Ldelem_U1(0x7B, 0);
  L00033: vm.Ldc_I4(0x8F, 8);
  L00034: vm.Shl(0x14, 0);
  L00035: vm.Or(0x4F, 0);
  L00036: vm.Ldarg(0xA4, 0);
  L00037: vm.Ldloc(0x48, 2);
  L00038: vm.Ldc_I4(0x8F, 3);
  L00039: vm.Add(0x50, 0);
  L00040: vm.Ldelem_U1(0x7B, 0);
  L00041: vm.Or(0x4F, 0);
  L00042: vm.Stelem_I4(0x19, 0);
  L00043: vm.Ldloc(0x48, 1);
  L00044: vm.Ldc_I4(0x8F, 1);
  L00045: vm.Add(0x50, 0);
  L00046: vm.Stloc(0x24, 1);
  L00047: vm.Ldloc(0x48, 1);
  L00048: vm.Ldc_I4(0x8F, 64);
  L00049: vm.Clt(0x6D, 0);
  L00050: vm.Stloc(0x24, 4);
  L00051: vm.Ldloc(0x48, 4);
  L00052: vm.Brtrue(0x7F, -45); // branch target PC=7; relative
  L00053: vm.Ldloc(0x48, 0);
  L00054: vm.Stloc(0x24, 3);
  L00055: vm.Br(0x5D, 1); // branch target PC=56; relative
  L00056: vm.Ldloc(0x48, 3);
  L00057: vm.Ret(0xAD, 1);
}
