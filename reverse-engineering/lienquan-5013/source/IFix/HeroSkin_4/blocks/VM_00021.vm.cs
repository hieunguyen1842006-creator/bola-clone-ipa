// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: [[0, 14, 9, 133, 133, 136]]
void VM_00021(VmState vm) {
  L00000: vm.StackSpace(0x92, 524292);
  L00001: vm.Ldarg(0xA4, 0);
  L00002: vm.CallExtern(0x7A, 65545); // argc=1; method[9] = System.String::IsNullOrEmpty(System.String)
  L00003: vm.Ldc_I4(0x8F, 0);
  L00004: vm.Ceq(0xA6, 0);
  L00005: vm.Stloc(0x24, 7);
  L00006: vm.Ldloc(0x48, 7);
  L00007: vm.Brtrue(0x7F, 2); // branch target PC=9; relative
  L00008: vm.Br(0x5D, 128); // branch target PC=136; relative
  L00009: vm.Ldstr(0x27, 40); // string[40] = "\""
  L00010: vm.Ldstr(0x27, 41); // string[41] = "d5330cbc4e074697170bafac39d9aad24da5"
  L00011: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00012: vm.Ldstr(0x27, 42); // string[42] = "\":"
  L00013: vm.CallExtern(0x7A, 196653); // argc=3; method[45] = System.String::Concat(System.String, System.String, System.String)
  L00014: vm.Stloc(0x24, 0);
  L00015: vm.Ldarg(0xA4, 0);
  L00016: vm.Ldloc(0x48, 0);
  L00017: vm.Ldc_I4(0x8F, 4);
  L00018: vm.CallExtern(0x7A, 196688); // argc=3; method[80] = System.String::IndexOf(System.String, System.StringComparison)
  L00019: vm.Stloc(0x24, 1);
  L00020: vm.Ldloc(0x48, 1);
  L00021: vm.Ldc_I4(0x8F, 0);
  L00022: vm.Clt(0x6D, 0);
  L00023: vm.Stloc(0x24, 7);
  L00024: vm.Ldloc(0x48, 7);
  L00025: vm.Brtrue(0x7F, 39); // branch target PC=64; relative
  L00026: vm.Ldarg(0xA4, 0);
  L00027: vm.Ldc_I4(0x8F, 34);
  L00028: vm.Ldloc(0x48, 1);
  L00029: vm.Ldloc(0x48, 0);
  L00030: vm.CallExtern(0x7A, 65546); // argc=1; method[10] = System.String::get_Length()
  L00031: vm.Add(0x50, 0);
  L00032: vm.CallExtern(0x7A, 196689); // argc=3; method[81] = System.String::IndexOf(System.Char, System.Int32)
  L00033: vm.Stloc(0x24, 2);
  L00034: vm.Ldloc(0x48, 2);
  L00035: vm.Ldc_I4(0x8F, 0);
  L00036: vm.Clt(0x6D, 0);
  L00037: vm.Stloc(0x24, 7);
  L00038: vm.Ldloc(0x48, 7);
  L00039: vm.Brtrue(0x7F, 25); // branch target PC=64; relative
  L00040: vm.Ldloc(0x48, 2);
  L00041: vm.Stloc(0x24, 3);
  L00042: vm.Ldarg(0xA4, 0);
  L00043: vm.Ldloca(0x0D, 3);
  L00044: vm.Call(0x2D, 131094); // argc=2; VM_00022
  L00045: vm.Stloc(0x24, 4);
  L00046: vm.Ldloc(0x48, 4);
  L00047: vm.CallExtern(0x7A, 65545); // argc=1; method[9] = System.String::IsNullOrEmpty(System.String)
  L00048: vm.Brtrue(0x7F, 9); // branch target PC=57; relative
  L00049: vm.Ldloc(0x48, 4);
  L00050: vm.Ldstr(0x27, 8); // string[8] = "74e3fb1b94"
  L00051: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00052: vm.Ldc_I4(0x8F, 4);
  L00053: vm.CallExtern(0x7A, 196635); // argc=3; method[27] = System.String::StartsWith(System.String, System.StringComparison)
  L00054: vm.Ldc_I4(0x8F, 0);
  L00055: vm.Ceq(0xA6, 0);
  L00056: vm.Br(0x5D, 2); // branch target PC=58; relative
  L00057: vm.Ldc_I4(0x8F, 1);
  L00058: vm.Stloc(0x24, 7);
  L00059: vm.Ldloc(0x48, 7);
  L00060: vm.Brtrue(0x7F, 4); // branch target PC=64; relative
  L00061: vm.Ldloc(0x48, 4);
  L00062: vm.Ldarg(0xA4, 1);
  L00063: vm.Call(0x2D, 131095); // argc=2; VM_00023
  L00064: vm.Ldarg(0xA4, 0);
  L00065: vm.Ldstr(0x27, 43); // string[43] = "\"렌더링파이프라인.전장유닛외형.활성화\":0"
  L00066: vm.Ldc_I4(0x8F, 4);
  L00067: vm.CallExtern(0x7A, 196688); // argc=3; method[80] = System.String::IndexOf(System.String, System.StringComparison)
  L00068: vm.Ldc_I4(0x8F, 0);
  L00069: vm.Clt(0x6D, 0);
  L00070: vm.Stloc(0x24, 7);
  L00071: vm.Ldloc(0x48, 7);
  L00072: vm.Brtrue(0x7F, 4); // branch target PC=76; relative
  L00073: vm.Ldstr(0x27, 44); // string[44] = "d21738bb460b41ae060c918938c2bed258916b62bb05105c35d303124eb99539a5175fdb507333b16a79882b39c78ed352b96c5f8605174df18f31"
  L00074: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00075: vm.CallExtern(0x7A, 65621); // argc=1; method[85] = UnityEngine.PlayerPrefs::DeleteKey(System.String)
  L00076: vm.Ldarg(0xA4, 0);
  L00077: vm.Ldstr(0x27, 45); // string[45] = "\"카메라투영행렬.시야거리배율.활성화\":0"
  L00078: vm.Ldc_I4(0x8F, 4);
  L00079: vm.CallExtern(0x7A, 196688); // argc=3; method[80] = System.String::IndexOf(System.String, System.StringComparison)
  L00080: vm.Ldc_I4(0x8F, 0);
  L00081: vm.Clt(0x6D, 0);
  L00082: vm.Stloc(0x24, 7);
  L00083: vm.Ldloc(0x48, 7);
  L00084: vm.Brtrue(0x7F, 4); // branch target PC=88; relative
  L00085: vm.Ldstr(0x27, 46); // string[46] = "d50e00bb620b41943b0c95a938c78bd25a9c6b5fabc7616f87d3362a4896803e9f1b5fe07b7336a1a90bae8138d792"
  L00086: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00087: vm.Call(0x2D, 65560); // argc=1; VM_00024
  L00088: vm.Ldarg(0xA4, 0);
  L00089: vm.Ldstr(0x27, 49); // string[49] = "\"구성매개변수매핑\":"
  L00090: vm.Ldc_I4(0x8F, 4);
  L00091: vm.CallExtern(0x7A, 196688); // argc=3; method[80] = System.String::IndexOf(System.String, System.StringComparison)
  L00092: vm.Stloc(0x24, 5);
  L00093: vm.Ldloc(0x48, 5);
  L00094: vm.Ldc_I4(0x8F, 0);
  L00095: vm.Clt(0x6D, 0);
  L00096: vm.Ldc_I4(0x8F, 0);
  L00097: vm.Ceq(0xA6, 0);
  L00098: vm.Stloc(0x24, 7);
  L00099: vm.Ldloc(0x48, 7);
  L00100: vm.Brtrue(0x7F, 6); // branch target PC=106; relative
  L00101: vm.Ldarg(0xA4, 0);
  L00102: vm.Ldstr(0x27, 50); // string[50] = "\"_prefs\":"
  L00103: vm.Ldc_I4(0x8F, 4);
  L00104: vm.CallExtern(0x7A, 196688); // argc=3; method[80] = System.String::IndexOf(System.String, System.StringComparison)
  L00105: vm.Stloc(0x24, 5);
  L00106: vm.Ldloc(0x48, 5);
  L00107: vm.Ldc_I4(0x8F, 0);
  L00108: vm.Clt(0x6D, 0);
  L00109: vm.Stloc(0x24, 7);
  L00110: vm.Ldloc(0x48, 7);
  L00111: vm.Brtrue(0x7F, 19); // branch target PC=130; relative
  L00112: vm.Ldarg(0xA4, 0);
  L00113: vm.Ldc_I4(0x8F, 123);
  L00114: vm.Ldloc(0x48, 5);
  L00115: vm.Ldc_I4(0x8F, 3);
  L00116: vm.Add(0x50, 0);
  L00117: vm.CallExtern(0x7A, 196689); // argc=3; method[81] = System.String::IndexOf(System.Char, System.Int32)
  L00118: vm.Stloc(0x24, 6);
  L00119: vm.Ldloc(0x48, 6);
  L00120: vm.Ldc_I4(0x8F, 0);
  L00121: vm.Clt(0x6D, 0);
  L00122: vm.Stloc(0x24, 7);
  L00123: vm.Ldloc(0x48, 7);
  L00124: vm.Brtrue(0x7F, 6); // branch target PC=130; relative
  L00125: vm.Ldarg(0xA4, 0);
  L00126: vm.Ldloc(0x48, 6);
  L00127: vm.Ldc_I4(0x8F, 1);
  L00128: vm.Add(0x50, 0);
  L00129: vm.Call(0x2D, 131097); // argc=2; VM_00025
  L00130: vm.CallExtern(0x7A, 84); // argc=0; method[84] = UnityEngine.PlayerPrefs::Save()
  L00131: vm.Br(0x5D, 5); // branch target PC=136; relative
  L00132: vm.Nop(0x67, 0);
  L00133: vm.Pop(0x80, 0);
  L00134: vm.Br(0x5D, 2); // branch target PC=136; relative
  L00135: vm.Nop(0x67, 0);
  L00136: vm.Ret(0xAD, 0);
}
