// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: [[0, 14, 1, 143, 143, 148]]
void VM_00005(VmState vm) {
  L00000: vm.StackSpace(0x92, 655366);
  L00001: vm.Ldarg(0xA4, 0);
  L00002: vm.CallExtern(0x7A, 65545); // argc=1; method[9] = System.String::IsNullOrEmpty(System.String)
  L00003: vm.Ldc_I4(0x8F, 0);
  L00004: vm.Ceq(0xA6, 0);
  L00005: vm.Stloc(0x24, 9);
  L00006: vm.Ldloc(0x48, 9);
  L00007: vm.Brtrue(0x7F, 5); // branch target PC=12; relative
  L00008: vm.Ldnull(0x75, 0);
  L00009: vm.Stloc(0x24, 8);
  L00010: vm.Br(0x5D, 138); // branch target PC=148; relative
  L00011: vm.Nop(0x67, 0);
  L00012: vm.Ldstr(0x27, 6); // string[6] = "d52a0cbc6d024697170bafac38ff8ad352b06c798bc7675cabd51b264e87b439a31e5ff7437320ad6a65ade852ffe7be7c"
  L00013: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00014: vm.Stloc(0x24, 0);
  L00015: vm.Ldloc(0x48, 0);
  L00016: vm.CallExtern(0x7A, 65555); // argc=1; method[19] = UnityEngine.PlayerPrefs::HasKey(System.String)
  L00017: vm.Stloc(0x24, 9);
  L00018: vm.Ldloc(0x48, 9);
  L00019: vm.Brtrue(0x7F, 5); // branch target PC=24; relative
  L00020: vm.Ldnull(0x75, 0);
  L00021: vm.Stloc(0x24, 8);
  L00022: vm.Br(0x5D, 126); // branch target PC=148; relative
  L00023: vm.Nop(0x67, 0);
  L00024: vm.Ldloc(0x48, 0);
  L00025: vm.Ldstr(0x27, 4); // string[4] = ""
  L00026: vm.CallExtern(0x7A, 131092); // argc=2; method[20] = UnityEngine.PlayerPrefs::GetString(System.String, System.String)
  L00027: vm.Stloc(0x24, 1);
  L00028: vm.Ldloc(0x48, 1);
  L00029: vm.CallExtern(0x7A, 65545); // argc=1; method[9] = System.String::IsNullOrEmpty(System.String)
  L00030: vm.Brtrue(0x7F, 8); // branch target PC=38; relative
  L00031: vm.Ldloc(0x48, 1);
  L00032: vm.CallExtern(0x7A, 65546); // argc=1; method[10] = System.String::get_Length()
  L00033: vm.Ldc_I4(0x8F, 1);
  L00034: vm.And(0x94, 0);
  L00035: vm.Ldc_I4(0x8F, 0);
  L00036: vm.Ceq(0xA6, 0);
  L00037: vm.Br(0x5D, 2); // branch target PC=39; relative
  L00038: vm.Ldc_I4(0x8F, 0);
  L00039: vm.Stloc(0x24, 9);
  L00040: vm.Ldloc(0x48, 9);
  L00041: vm.Brtrue(0x7F, 5); // branch target PC=46; relative
  L00042: vm.Ldnull(0x75, 0);
  L00043: vm.Stloc(0x24, 8);
  L00044: vm.Br(0x5D, 104); // branch target PC=148; relative
  L00045: vm.Nop(0x67, 0);
  L00046: vm.Ldarg(0xA4, 0);
  L00047: vm.Call(0x2D, 65542); // argc=1; VM_00006
  L00048: vm.Stloc(0x24, 2);
  L00049: vm.Ldloc(0x48, 1);
  L00050: vm.CallExtern(0x7A, 65546); // argc=1; method[10] = System.String::get_Length()
  L00051: vm.Ldc_I4(0x8F, 2);
  L00052: vm.Div(0x54, 0);
  L00053: vm.Stloc(0x24, 3);
  L00054: vm.Ldloc(0x48, 3);
  L00055: vm.Newarr(0x59, 15); // type[15] = System.Byte, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00056: vm.Stloc(0x24, 4);
  L00057: vm.Ldc_I4(0x8F, 0);
  L00058: vm.Stloc(0x24, 5);
  L00059: vm.Br(0x5D, 37); // branch target PC=96; relative
  L00060: vm.Ldloc(0x48, 1);
  L00061: vm.Ldloc(0x48, 5);
  L00062: vm.Ldc_I4(0x8F, 2);
  L00063: vm.Mul(0xB3, 0);
  L00064: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00065: vm.Call(0x2D, 65540); // argc=1; VM_00004
  L00066: vm.Ldc_I4(0x8F, 4);
  L00067: vm.Shl(0x14, 0);
  L00068: vm.Ldloc(0x48, 1);
  L00069: vm.Ldloc(0x48, 5);
  L00070: vm.Ldc_I4(0x8F, 2);
  L00071: vm.Mul(0xB3, 0);
  L00072: vm.Ldc_I4(0x8F, 1);
  L00073: vm.Add(0x50, 0);
  L00074: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00075: vm.Call(0x2D, 65540); // argc=1; VM_00004
  L00076: vm.Or(0x4F, 0);
  L00077: vm.Conv_U1(0x83, 0);
  L00078: vm.Stloc(0x24, 6);
  L00079: vm.Ldloc(0x48, 4);
  L00080: vm.Ldloc(0x48, 5);
  L00081: vm.Ldloc(0x48, 6);
  L00082: vm.Ldloc(0x48, 2);
  L00083: vm.Ldloc(0x48, 5);
  L00084: vm.Ldloc(0x48, 2);
  L00085: vm.Ldlen(0x8B, 0);
  L00086: vm.Conv_I4(0x45, 0);
  L00087: vm.Rem(0xA0, 0);
  L00088: vm.Ldelem_U1(0x7B, 0);
  L00089: vm.Xor(0x5A, 0);
  L00090: vm.Conv_U1(0x83, 0);
  L00091: vm.Stelem_I1(0x71, 0);
  L00092: vm.Ldloc(0x48, 5);
  L00093: vm.Ldc_I4(0x8F, 1);
  L00094: vm.Add(0x50, 0);
  L00095: vm.Stloc(0x24, 5);
  L00096: vm.Ldloc(0x48, 5);
  L00097: vm.Ldloc(0x48, 3);
  L00098: vm.Clt(0x6D, 0);
  L00099: vm.Stloc(0x24, 9);
  L00100: vm.Ldloc(0x48, 9);
  L00101: vm.Brtrue(0x7F, -41); // branch target PC=60; relative
  L00102: vm.CallExtern(0x7A, 12); // argc=0; method[12] = System.Text.Encoding::get_UTF8()
  L00103: vm.Ldloc(0x48, 4);
  L00104: vm.CallExtern(0x7A, 131085); // argc=2; method[13] = System.Text.Encoding::GetString(System.Byte[])
  L00105: vm.CallExtern(0x7A, 65558); // argc=1; method[22] = System.String::Trim()
  L00106: vm.Stloc(0x24, 7);
  L00107: vm.Ldloc(0x48, 2);
  L00108: vm.Ldc_I4(0x8F, 0);
  L00109: vm.Ldloc(0x48, 2);
  L00110: vm.Ldlen(0x8B, 0);
  L00111: vm.Conv_I4(0x45, 0);
  L00112: vm.CallExtern(0x7A, 196622); // argc=3; method[14] = System.Array::Clear(System.Array, System.Int32, System.Int32)
  L00113: vm.Ldloc(0x48, 4);
  L00114: vm.Ldc_I4(0x8F, 0);
  L00115: vm.Ldloc(0x48, 4);
  L00116: vm.Ldlen(0x8B, 0);
  L00117: vm.Conv_I4(0x45, 0);
  L00118: vm.CallExtern(0x7A, 196622); // argc=3; method[14] = System.Array::Clear(System.Array, System.Int32, System.Int32)
  L00119: vm.Ldloc(0x48, 7);
  L00120: vm.CallExtern(0x7A, 65546); // argc=1; method[10] = System.String::get_Length()
  L00121: vm.Ldc_I4(0x8F, 10);
  L00122: vm.Ble(0x11, 9); // branch target PC=131; relative
  L00123: vm.Ldloc(0x48, 7);
  L00124: vm.Ldstr(0x27, 8); // string[8] = "74e3fb1b94"
  L00125: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00126: vm.Ldc_I4(0x8F, 4);
  L00127: vm.CallExtern(0x7A, 196635); // argc=3; method[27] = System.String::StartsWith(System.String, System.StringComparison)
  L00128: vm.Ldc_I4(0x8F, 0);
  L00129: vm.Ceq(0xA6, 0);
  L00130: vm.Br(0x5D, 2); // branch target PC=132; relative
  L00131: vm.Ldc_I4(0x8F, 1);
  L00132: vm.Stloc(0x24, 9);
  L00133: vm.Ldloc(0x48, 9);
  L00134: vm.Brtrue(0x7F, 5); // branch target PC=139; relative
  L00135: vm.Ldloc(0x48, 7);
  L00136: vm.Stloc(0x24, 8);
  L00137: vm.Br(0x5D, 11); // branch target PC=148; relative
  L00138: vm.Nop(0x67, 0);
  L00139: vm.Ldnull(0x75, 0);
  L00140: vm.Stloc(0x24, 8);
  L00141: vm.Br(0x5D, 7); // branch target PC=148; relative
  L00142: vm.Nop(0x67, 0);
  L00143: vm.Pop(0x80, 0);
  L00144: vm.Ldnull(0x75, 0);
  L00145: vm.Stloc(0x24, 8);
  L00146: vm.Br(0x5D, 2); // branch target PC=148; relative
  L00147: vm.Nop(0x67, 0);
  L00148: vm.Ldloc(0x48, 8);
  L00149: vm.Ret(0xAD, 1);
}
