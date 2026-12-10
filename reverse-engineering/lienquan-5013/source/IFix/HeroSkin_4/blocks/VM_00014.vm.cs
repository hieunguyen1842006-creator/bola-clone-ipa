// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00014(VmState vm) {
  L00000: vm.StackSpace(0x92, 393220);
  L00001: vm.Ldc_I4(0x8F, 256);
  L00002: vm.Newarr(0x59, 15); // type[15] = System.Byte, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00003: vm.Stloc(0x24, 0);
  L00004: vm.Ldc_I4(0x8F, 0);
  L00005: vm.Stloc(0x24, 1);
  L00006: vm.Br(0x5D, 47); // branch target PC=53; relative
  L00007: vm.Ldc_I4(0x8F, 252);
  L00008: vm.Ldloc(0x48, 1);
  L00009: vm.Ldc_I4(0x8F, 4);
  L00010: vm.Mul(0xB3, 0);
  L00011: vm.Sub(0x7E, 0);
  L00012: vm.Stloc(0x24, 2);
  L00013: vm.Ldarg(0xA4, 0);
  L00014: vm.Ldloc(0x48, 1);
  L00015: vm.Ldelem_U4(0x9C, 0);
  L00016: vm.Stloc(0x24, 3);
  L00017: vm.Ldloc(0x48, 0);
  L00018: vm.Ldloc(0x48, 2);
  L00019: vm.Ldloc(0x48, 3);
  L00020: vm.Ldc_I4(0x8F, 24);
  L00021: vm.Shr_Un(0x09, 0);
  L00022: vm.Conv_U1(0x83, 0);
  L00023: vm.Stelem_I1(0x71, 0);
  L00024: vm.Ldloc(0x48, 0);
  L00025: vm.Ldloc(0x48, 2);
  L00026: vm.Ldc_I4(0x8F, 1);
  L00027: vm.Add(0x50, 0);
  L00028: vm.Ldloc(0x48, 3);
  L00029: vm.Ldc_I4(0x8F, 16);
  L00030: vm.Shr_Un(0x09, 0);
  L00031: vm.Conv_U1(0x83, 0);
  L00032: vm.Stelem_I1(0x71, 0);
  L00033: vm.Ldloc(0x48, 0);
  L00034: vm.Ldloc(0x48, 2);
  L00035: vm.Ldc_I4(0x8F, 2);
  L00036: vm.Add(0x50, 0);
  L00037: vm.Ldloc(0x48, 3);
  L00038: vm.Ldc_I4(0x8F, 8);
  L00039: vm.Shr_Un(0x09, 0);
  L00040: vm.Conv_U1(0x83, 0);
  L00041: vm.Stelem_I1(0x71, 0);
  L00042: vm.Ldloc(0x48, 0);
  L00043: vm.Ldloc(0x48, 2);
  L00044: vm.Ldc_I4(0x8F, 3);
  L00045: vm.Add(0x50, 0);
  L00046: vm.Ldloc(0x48, 3);
  L00047: vm.Conv_U1(0x83, 0);
  L00048: vm.Stelem_I1(0x71, 0);
  L00049: vm.Ldloc(0x48, 1);
  L00050: vm.Ldc_I4(0x8F, 1);
  L00051: vm.Add(0x50, 0);
  L00052: vm.Stloc(0x24, 1);
  L00053: vm.Ldloc(0x48, 1);
  L00054: vm.Ldc_I4(0x8F, 64);
  L00055: vm.Clt(0x6D, 0);
  L00056: vm.Stloc(0x24, 5);
  L00057: vm.Ldloc(0x48, 5);
  L00058: vm.Brtrue(0x7F, -51); // branch target PC=7; relative
  L00059: vm.Ldloc(0x48, 0);
  L00060: vm.Stloc(0x24, 4);
  L00061: vm.Br(0x5D, 1); // branch target PC=62; relative
  L00062: vm.Ldloc(0x48, 4);
  L00063: vm.Ret(0xAD, 1);
}
