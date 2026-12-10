// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: [[0, 14, 1, 84, 84, 87]]
void VM_00023(VmState vm) {
  L00000: vm.StackSpace(0x92, 327686);
  L00001: vm.Ldarg(0xA4, 0);
  L00002: vm.CallExtern(0x7A, 65545); // argc=1; method[9] = System.String::IsNullOrEmpty(System.String)
  L00003: vm.Brtrue(0x7F, 6); // branch target PC=9; relative
  L00004: vm.Ldarg(0xA4, 1);
  L00005: vm.CallExtern(0x7A, 65545); // argc=1; method[9] = System.String::IsNullOrEmpty(System.String)
  L00006: vm.Ldc_I4(0x8F, 0);
  L00007: vm.Ceq(0xA6, 0);
  L00008: vm.Br(0x5D, 2); // branch target PC=10; relative
  L00009: vm.Ldc_I4(0x8F, 0);
  L00010: vm.Stloc(0x24, 4);
  L00011: vm.Ldloc(0x48, 4);
  L00012: vm.Brtrue(0x7F, 3); // branch target PC=15; relative
  L00013: vm.Br(0x5D, 74); // branch target PC=87; relative
  L00014: vm.Nop(0x67, 0);
  L00015: vm.Ldarg(0xA4, 1);
  L00016: vm.Call(0x2D, 65542); // argc=1; VM_00006
  L00017: vm.Stloc(0x24, 0);
  L00018: vm.CallExtern(0x7A, 12); // argc=0; method[12] = System.Text.Encoding::get_UTF8()
  L00019: vm.Ldarg(0xA4, 0);
  L00020: vm.CallExtern(0x7A, 65558); // argc=1; method[22] = System.String::Trim()
  L00021: vm.CallExtern(0x7A, 131096); // argc=2; method[24] = System.Text.Encoding::GetBytes(System.String)
  L00022: vm.Stloc(0x24, 1);
  L00023: vm.Ldloc(0x48, 1);
  L00024: vm.Ldlen(0x8B, 0);
  L00025: vm.Conv_I4(0x45, 0);
  L00026: vm.Newarr(0x59, 15); // type[15] = System.Byte, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00027: vm.Stloc(0x24, 2);
  L00028: vm.Ldc_I4(0x8F, 0);
  L00029: vm.Stloc(0x24, 3);
  L00030: vm.Br(0x5D, 20); // branch target PC=50; relative
  L00031: vm.Ldloc(0x48, 2);
  L00032: vm.Ldloc(0x48, 3);
  L00033: vm.Ldloc(0x48, 1);
  L00034: vm.Ldloc(0x48, 3);
  L00035: vm.Ldelem_U1(0x7B, 0);
  L00036: vm.Ldloc(0x48, 0);
  L00037: vm.Ldloc(0x48, 3);
  L00038: vm.Ldloc(0x48, 0);
  L00039: vm.Ldlen(0x8B, 0);
  L00040: vm.Conv_I4(0x45, 0);
  L00041: vm.Rem(0xA0, 0);
  L00042: vm.Ldelem_U1(0x7B, 0);
  L00043: vm.Xor(0x5A, 0);
  L00044: vm.Conv_U1(0x83, 0);
  L00045: vm.Stelem_I1(0x71, 0);
  L00046: vm.Ldloc(0x48, 3);
  L00047: vm.Ldc_I4(0x8F, 1);
  L00048: vm.Add(0x50, 0);
  L00049: vm.Stloc(0x24, 3);
  L00050: vm.Ldloc(0x48, 3);
  L00051: vm.Ldloc(0x48, 1);
  L00052: vm.Ldlen(0x8B, 0);
  L00053: vm.Conv_I4(0x45, 0);
  L00054: vm.Clt(0x6D, 0);
  L00055: vm.Stloc(0x24, 4);
  L00056: vm.Ldloc(0x48, 4);
  L00057: vm.Brtrue(0x7F, -26); // branch target PC=31; relative
  L00058: vm.Ldstr(0x27, 6); // string[6] = "d52a0cbc6d024697170bafac38ff8ad352b06c798bc7675cabd51b264e87b439a31e5ff7437320ad6a65ade852ffe7be7c"
  L00059: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00060: vm.Ldloc(0x48, 2);
  L00061: vm.Call(0x2D, 65545); // argc=1; VM_00009
  L00062: vm.CallExtern(0x7A, 131155); // argc=2; method[83] = UnityEngine.PlayerPrefs::SetString(System.String, System.String)
  L00063: vm.CallExtern(0x7A, 84); // argc=0; method[84] = UnityEngine.PlayerPrefs::Save()
  L00064: vm.Ldloc(0x48, 0);
  L00065: vm.Ldc_I4(0x8F, 0);
  L00066: vm.Ldloc(0x48, 0);
  L00067: vm.Ldlen(0x8B, 0);
  L00068: vm.Conv_I4(0x45, 0);
  L00069: vm.CallExtern(0x7A, 196622); // argc=3; method[14] = System.Array::Clear(System.Array, System.Int32, System.Int32)
  L00070: vm.Ldloc(0x48, 1);
  L00071: vm.Ldc_I4(0x8F, 0);
  L00072: vm.Ldloc(0x48, 1);
  L00073: vm.Ldlen(0x8B, 0);
  L00074: vm.Conv_I4(0x45, 0);
  L00075: vm.CallExtern(0x7A, 196622); // argc=3; method[14] = System.Array::Clear(System.Array, System.Int32, System.Int32)
  L00076: vm.Ldloc(0x48, 2);
  L00077: vm.Ldc_I4(0x8F, 0);
  L00078: vm.Ldloc(0x48, 2);
  L00079: vm.Ldlen(0x8B, 0);
  L00080: vm.Conv_I4(0x45, 0);
  L00081: vm.CallExtern(0x7A, 196622); // argc=3; method[14] = System.Array::Clear(System.Array, System.Int32, System.Int32)
  L00082: vm.Br(0x5D, 5); // branch target PC=87; relative
  L00083: vm.Nop(0x67, 0);
  L00084: vm.Pop(0x80, 0);
  L00085: vm.Br(0x5D, 2); // branch target PC=87; relative
  L00086: vm.Nop(0x67, 0);
  L00087: vm.Ret(0xAD, 0);
}
