// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00012(VmState vm) {
  L00000: vm.StackSpace(0x92, 393220);
  L00001: vm.Ldc_I4(0x8F, 256);
  L00002: vm.Newarr(0x59, 15); // type[15] = System.Byte, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00003: vm.Stloc(0x24, 0);
  L00004: vm.Ldc_I4(0x8F, 0);
  L00005: vm.Stloc(0x24, 1);
  L00006: vm.Br(0x5D, 30); // branch target PC=36; relative
  L00007: vm.Ldarg(0xA4, 0);
  L00008: vm.Ldloc(0x48, 1);
  L00009: vm.Ldc_I4(0x8F, 2);
  L00010: vm.Mul(0xB3, 0);
  L00011: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00012: vm.Call(0x2D, 65540); // argc=1; VM_00004
  L00013: vm.Stloc(0x24, 2);
  L00014: vm.Ldarg(0xA4, 0);
  L00015: vm.Ldloc(0x48, 1);
  L00016: vm.Ldc_I4(0x8F, 2);
  L00017: vm.Mul(0xB3, 0);
  L00018: vm.Ldc_I4(0x8F, 1);
  L00019: vm.Add(0x50, 0);
  L00020: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00021: vm.Call(0x2D, 65540); // argc=1; VM_00004
  L00022: vm.Stloc(0x24, 3);
  L00023: vm.Ldloc(0x48, 0);
  L00024: vm.Ldloc(0x48, 1);
  L00025: vm.Ldloc(0x48, 2);
  L00026: vm.Ldc_I4(0x8F, 4);
  L00027: vm.Shl(0x14, 0);
  L00028: vm.Ldloc(0x48, 3);
  L00029: vm.Or(0x4F, 0);
  L00030: vm.Conv_U1(0x83, 0);
  L00031: vm.Stelem_I1(0x71, 0);
  L00032: vm.Ldloc(0x48, 1);
  L00033: vm.Ldc_I4(0x8F, 1);
  L00034: vm.Add(0x50, 0);
  L00035: vm.Stloc(0x24, 1);
  L00036: vm.Ldloc(0x48, 1);
  L00037: vm.Ldc_I4(0x8F, 256);
  L00038: vm.Clt(0x6D, 0);
  L00039: vm.Stloc(0x24, 5);
  L00040: vm.Ldloc(0x48, 5);
  L00041: vm.Brtrue(0x7F, -34); // branch target PC=7; relative
  L00042: vm.Ldloc(0x48, 0);
  L00043: vm.Call(0x2D, 65547); // argc=1; VM_00011
  L00044: vm.Stloc(0x24, 4);
  L00045: vm.Br(0x5D, 1); // branch target PC=46; relative
  L00046: vm.Ldloc(0x48, 4);
  L00047: vm.Ret(0xAD, 1);
}
