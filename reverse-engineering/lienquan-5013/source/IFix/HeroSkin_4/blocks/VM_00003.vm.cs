// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00003(VmState vm) {
  L00000: vm.StackSpace(0x92, 589830);
  L00001: vm.Ldarg(0xA4, 0);
  L00002: vm.CallExtern(0x7A, 65545); // argc=1; method[9] = System.String::IsNullOrEmpty(System.String)
  L00003: vm.Brtrue(0x7F, 8); // branch target PC=11; relative
  L00004: vm.Ldarg(0xA4, 0);
  L00005: vm.CallExtern(0x7A, 65546); // argc=1; method[10] = System.String::get_Length()
  L00006: vm.Ldc_I4(0x8F, 1);
  L00007: vm.And(0x94, 0);
  L00008: vm.Ldc_I4(0x8F, 0);
  L00009: vm.Ceq(0xA6, 0);
  L00010: vm.Br(0x5D, 2); // branch target PC=12; relative
  L00011: vm.Ldc_I4(0x8F, 0);
  L00012: vm.Stloc(0x24, 8);
  L00013: vm.Ldloc(0x48, 8);
  L00014: vm.Brtrue(0x7F, 4); // branch target PC=18; relative
  L00015: vm.Ldstr(0x27, 4); // string[4] = ""
  L00016: vm.Stloc(0x24, 7);
  L00017: vm.Br(0x5D, 113); // branch target PC=130; relative
  L00018: vm.Ldstr(0x27, 5); // string[5] = "39b7b450cb9faa0987e11d05d45f0a3fcc1580ff07e98de41b3fa396a22730d5"
  L00019: vm.CallExtern(0x7A, 65546); // argc=1; method[10] = System.String::get_Length()
  L00020: vm.Ldc_I4(0x8F, 2);
  L00021: vm.Div(0x54, 0);
  L00022: vm.Stloc(0x24, 0);
  L00023: vm.Ldloc(0x48, 0);
  L00024: vm.Newarr(0x59, 15); // type[15] = System.Byte, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00025: vm.Stloc(0x24, 1);
  L00026: vm.Ldc_I4(0x8F, 0);
  L00027: vm.Stloc(0x24, 2);
  L00028: vm.Br(0x5D, 26); // branch target PC=54; relative
  L00029: vm.Ldloc(0x48, 1);
  L00030: vm.Ldloc(0x48, 2);
  L00031: vm.Ldstr(0x27, 5); // string[5] = "39b7b450cb9faa0987e11d05d45f0a3fcc1580ff07e98de41b3fa396a22730d5"
  L00032: vm.Ldloc(0x48, 2);
  L00033: vm.Ldc_I4(0x8F, 2);
  L00034: vm.Mul(0xB3, 0);
  L00035: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00036: vm.Call(0x2D, 65540); // argc=1; VM_00004
  L00037: vm.Ldc_I4(0x8F, 4);
  L00038: vm.Shl(0x14, 0);
  L00039: vm.Ldstr(0x27, 5); // string[5] = "39b7b450cb9faa0987e11d05d45f0a3fcc1580ff07e98de41b3fa396a22730d5"
  L00040: vm.Ldloc(0x48, 2);
  L00041: vm.Ldc_I4(0x8F, 2);
  L00042: vm.Mul(0xB3, 0);
  L00043: vm.Ldc_I4(0x8F, 1);
  L00044: vm.Add(0x50, 0);
  L00045: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00046: vm.Call(0x2D, 65540); // argc=1; VM_00004
  L00047: vm.Or(0x4F, 0);
  L00048: vm.Conv_U1(0x83, 0);
  L00049: vm.Stelem_I1(0x71, 0);
  L00050: vm.Ldloc(0x48, 2);
  L00051: vm.Ldc_I4(0x8F, 1);
  L00052: vm.Add(0x50, 0);
  L00053: vm.Stloc(0x24, 2);
  L00054: vm.Ldloc(0x48, 2);
  L00055: vm.Ldloc(0x48, 0);
  L00056: vm.Clt(0x6D, 0);
  L00057: vm.Stloc(0x24, 8);
  L00058: vm.Ldloc(0x48, 8);
  L00059: vm.Brtrue(0x7F, -30); // branch target PC=29; relative
  L00060: vm.Ldarg(0xA4, 0);
  L00061: vm.CallExtern(0x7A, 65546); // argc=1; method[10] = System.String::get_Length()
  L00062: vm.Ldc_I4(0x8F, 2);
  L00063: vm.Div(0x54, 0);
  L00064: vm.Stloc(0x24, 3);
  L00065: vm.Ldloc(0x48, 3);
  L00066: vm.Newarr(0x59, 15); // type[15] = System.Byte, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00067: vm.Stloc(0x24, 4);
  L00068: vm.Ldc_I4(0x8F, 0);
  L00069: vm.Stloc(0x24, 2);
  L00070: vm.Br(0x5D, 35); // branch target PC=105; relative
  L00071: vm.Ldarg(0xA4, 0);
  L00072: vm.Ldloc(0x48, 2);
  L00073: vm.Ldc_I4(0x8F, 2);
  L00074: vm.Mul(0xB3, 0);
  L00075: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00076: vm.Call(0x2D, 65540); // argc=1; VM_00004
  L00077: vm.Ldc_I4(0x8F, 4);
  L00078: vm.Shl(0x14, 0);
  L00079: vm.Ldarg(0xA4, 0);
  L00080: vm.Ldloc(0x48, 2);
  L00081: vm.Ldc_I4(0x8F, 2);
  L00082: vm.Mul(0xB3, 0);
  L00083: vm.Ldc_I4(0x8F, 1);
  L00084: vm.Add(0x50, 0);
  L00085: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00086: vm.Call(0x2D, 65540); // argc=1; VM_00004
  L00087: vm.Or(0x4F, 0);
  L00088: vm.Conv_U1(0x83, 0);
  L00089: vm.Stloc(0x24, 5);
  L00090: vm.Ldloc(0x48, 4);
  L00091: vm.Ldloc(0x48, 2);
  L00092: vm.Ldloc(0x48, 5);
  L00093: vm.Ldloc(0x48, 1);
  L00094: vm.Ldloc(0x48, 2);
  L00095: vm.Ldloc(0x48, 0);
  L00096: vm.Rem(0xA0, 0);
  L00097: vm.Ldelem_U1(0x7B, 0);
  L00098: vm.Xor(0x5A, 0);
  L00099: vm.Conv_U1(0x83, 0);
  L00100: vm.Stelem_I1(0x71, 0);
  L00101: vm.Ldloc(0x48, 2);
  L00102: vm.Ldc_I4(0x8F, 1);
  L00103: vm.Add(0x50, 0);
  L00104: vm.Stloc(0x24, 2);
  L00105: vm.Ldloc(0x48, 2);
  L00106: vm.Ldloc(0x48, 3);
  L00107: vm.Clt(0x6D, 0);
  L00108: vm.Stloc(0x24, 8);
  L00109: vm.Ldloc(0x48, 8);
  L00110: vm.Brtrue(0x7F, -39); // branch target PC=71; relative
  L00111: vm.CallExtern(0x7A, 12); // argc=0; method[12] = System.Text.Encoding::get_UTF8()
  L00112: vm.Ldloc(0x48, 4);
  L00113: vm.CallExtern(0x7A, 131085); // argc=2; method[13] = System.Text.Encoding::GetString(System.Byte[])
  L00114: vm.Stloc(0x24, 6);
  L00115: vm.Ldloc(0x48, 4);
  L00116: vm.Ldc_I4(0x8F, 0);
  L00117: vm.Ldloc(0x48, 4);
  L00118: vm.Ldlen(0x8B, 0);
  L00119: vm.Conv_I4(0x45, 0);
  L00120: vm.CallExtern(0x7A, 196622); // argc=3; method[14] = System.Array::Clear(System.Array, System.Int32, System.Int32)
  L00121: vm.Ldloc(0x48, 1);
  L00122: vm.Ldc_I4(0x8F, 0);
  L00123: vm.Ldloc(0x48, 1);
  L00124: vm.Ldlen(0x8B, 0);
  L00125: vm.Conv_I4(0x45, 0);
  L00126: vm.CallExtern(0x7A, 196622); // argc=3; method[14] = System.Array::Clear(System.Array, System.Int32, System.Int32)
  L00127: vm.Ldloc(0x48, 6);
  L00128: vm.Stloc(0x24, 7);
  L00129: vm.Br(0x5D, 1); // branch target PC=130; relative
  L00130: vm.Ldloc(0x48, 7);
  L00131: vm.Ret(0xAD, 1);
}
