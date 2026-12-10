// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00032(VmState vm) {
  L00000: vm.StackSpace(0x92, 524291);
  L00001: vm.Ldarg(0xA4, 0);
  L00002: vm.CallExtern(0x7A, 65545); // argc=1; method[9] = System.String::IsNullOrEmpty(System.String)
  L00003: vm.Ldc_I4(0x8F, 0);
  L00004: vm.Ceq(0xA6, 0);
  L00005: vm.Stloc(0x24, 7);
  L00006: vm.Ldloc(0x48, 7);
  L00007: vm.Brtrue(0x7F, 4); // branch target PC=11; relative
  L00008: vm.Ldc_I4(0x8F, 0);
  L00009: vm.Stloc(0x24, 6);
  L00010: vm.Br(0x5D, 124); // branch target PC=134; relative
  L00011: vm.Ldarg(0xA4, 0);
  L00012: vm.CallExtern(0x7A, 65546); // argc=1; method[10] = System.String::get_Length()
  L00013: vm.Stloc(0x24, 0);
  L00014: vm.Ldloc(0x48, 0);
  L00015: vm.Ldc_I4(0x8F, 10);
  L00016: vm.Blt(0x2F, 7); // branch target PC=23; relative
  L00017: vm.Ldloc(0x48, 0);
  L00018: vm.Ldc_I4(0x8F, 56);
  L00019: vm.Cgt(0x28, 0);
  L00020: vm.Ldc_I4(0x8F, 0);
  L00021: vm.Ceq(0xA6, 0);
  L00022: vm.Br(0x5D, 2); // branch target PC=24; relative
  L00023: vm.Ldc_I4(0x8F, 0);
  L00024: vm.Stloc(0x24, 7);
  L00025: vm.Ldloc(0x48, 7);
  L00026: vm.Brtrue(0x7F, 4); // branch target PC=30; relative
  L00027: vm.Ldc_I4(0x8F, 0);
  L00028: vm.Stloc(0x24, 6);
  L00029: vm.Br(0x5D, 105); // branch target PC=134; relative
  L00030: vm.Ldc_I4(0x8F, 0);
  L00031: vm.Stloc(0x24, 1);
  L00032: vm.Ldc_I4(0x8F, 0);
  L00033: vm.Stloc(0x24, 2);
  L00034: vm.Br(0x5D, 51); // branch target PC=85; relative
  L00035: vm.Ldarg(0xA4, 0);
  L00036: vm.Ldloc(0x48, 2);
  L00037: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00038: vm.Stloc(0x24, 3);
  L00039: vm.Ldloc(0x48, 3);
  L00040: vm.Ldc_I4(0x8F, 45);
  L00041: vm.Ceq(0xA6, 0);
  L00042: vm.Ldc_I4(0x8F, 0);
  L00043: vm.Ceq(0xA6, 0);
  L00044: vm.Stloc(0x24, 7);
  L00045: vm.Ldloc(0x48, 7);
  L00046: vm.Brtrue(0x7F, 4); // branch target PC=50; relative
  L00047: vm.Ldc_I4(0x8F, 1);
  L00048: vm.Stloc(0x24, 1);
  L00049: vm.Br(0x5D, 32); // branch target PC=81; relative
  L00050: vm.Ldloc(0x48, 3);
  L00051: vm.Ldc_I4(0x8F, 48);
  L00052: vm.Blt(0x2F, 4); // branch target PC=56; relative
  L00053: vm.Ldloc(0x48, 3);
  L00054: vm.Ldc_I4(0x8F, 57);
  L00055: vm.Ble(0x11, 17); // branch target PC=72; relative
  L00056: vm.Ldloc(0x48, 3);
  L00057: vm.Ldc_I4(0x8F, 65);
  L00058: vm.Blt(0x2F, 4); // branch target PC=62; relative
  L00059: vm.Ldloc(0x48, 3);
  L00060: vm.Ldc_I4(0x8F, 90);
  L00061: vm.Ble(0x11, 11); // branch target PC=72; relative
  L00062: vm.Ldloc(0x48, 3);
  L00063: vm.Ldc_I4(0x8F, 97);
  L00064: vm.Blt(0x2F, 4); // branch target PC=68; relative
  L00065: vm.Ldloc(0x48, 3);
  L00066: vm.Ldc_I4(0x8F, 122);
  L00067: vm.Ble(0x11, 5); // branch target PC=72; relative
  L00068: vm.Ldloc(0x48, 3);
  L00069: vm.Ldc_I4(0x8F, 95);
  L00070: vm.Ceq(0xA6, 0);
  L00071: vm.Br(0x5D, 2); // branch target PC=73; relative
  L00072: vm.Ldc_I4(0x8F, 1);
  L00073: vm.Stloc(0x24, 4);
  L00074: vm.Ldloc(0x48, 4);
  L00075: vm.Stloc(0x24, 7);
  L00076: vm.Ldloc(0x48, 7);
  L00077: vm.Brtrue(0x7F, 4); // branch target PC=81; relative
  L00078: vm.Ldc_I4(0x8F, 0);
  L00079: vm.Stloc(0x24, 6);
  L00080: vm.Br(0x5D, 54); // branch target PC=134; relative
  L00081: vm.Ldloc(0x48, 2);
  L00082: vm.Ldc_I4(0x8F, 1);
  L00083: vm.Add(0x50, 0);
  L00084: vm.Stloc(0x24, 2);
  L00085: vm.Ldloc(0x48, 2);
  L00086: vm.Ldloc(0x48, 0);
  L00087: vm.Clt(0x6D, 0);
  L00088: vm.Stloc(0x24, 7);
  L00089: vm.Ldloc(0x48, 7);
  L00090: vm.Brtrue(0x7F, -55); // branch target PC=35; relative
  L00091: vm.Ldloc(0x48, 1);
  L00092: vm.Stloc(0x24, 7);
  L00093: vm.Ldloc(0x48, 7);
  L00094: vm.Brtrue(0x7F, 4); // branch target PC=98; relative
  L00095: vm.Ldc_I4(0x8F, 0);
  L00096: vm.Stloc(0x24, 6);
  L00097: vm.Br(0x5D, 37); // branch target PC=134; relative
  L00098: vm.Ldarg(0xA4, 0);
  L00099: vm.CallExtern(0x7A, 65649); // argc=1; method[113] = System.String::ToUpperInvariant()
  L00100: vm.Stloc(0x24, 5);
  L00101: vm.Ldloc(0x48, 5);
  L00102: vm.Ldstr(0x27, 84); // string[84] = "AOV-"
  L00103: vm.Ldc_I4(0x8F, 4);
  L00104: vm.CallExtern(0x7A, 196635); // argc=3; method[27] = System.String::StartsWith(System.String, System.StringComparison)
  L00105: vm.Brtrue(0x7F, 26); // branch target PC=131; relative
  L00106: vm.Ldloc(0x48, 5);
  L00107: vm.Ldstr(0x27, 85); // string[85] = "ACT-"
  L00108: vm.Ldc_I4(0x8F, 4);
  L00109: vm.CallExtern(0x7A, 196635); // argc=3; method[27] = System.String::StartsWith(System.String, System.StringComparison)
  L00110: vm.Brtrue(0x7F, 21); // branch target PC=131; relative
  L00111: vm.Ldloc(0x48, 5);
  L00112: vm.Ldstr(0x27, 86); // string[86] = "KEY-"
  L00113: vm.Ldc_I4(0x8F, 4);
  L00114: vm.CallExtern(0x7A, 196635); // argc=3; method[27] = System.String::StartsWith(System.String, System.StringComparison)
  L00115: vm.Brtrue(0x7F, 16); // branch target PC=131; relative
  L00116: vm.Ldloc(0x48, 5);
  L00117: vm.Ldstr(0x27, 87); // string[87] = "VIP-"
  L00118: vm.Ldc_I4(0x8F, 4);
  L00119: vm.CallExtern(0x7A, 196635); // argc=3; method[27] = System.String::StartsWith(System.String, System.StringComparison)
  L00120: vm.Brtrue(0x7F, 11); // branch target PC=131; relative
  L00121: vm.Ldloc(0x48, 5);
  L00122: vm.Ldstr(0x27, 88); // string[88] = "TEST-"
  L00123: vm.Ldc_I4(0x8F, 4);
  L00124: vm.CallExtern(0x7A, 196635); // argc=3; method[27] = System.String::StartsWith(System.String, System.StringComparison)
  L00125: vm.Brtrue(0x7F, 6); // branch target PC=131; relative
  L00126: vm.Ldloc(0x48, 5);
  L00127: vm.Ldstr(0x27, 89); // string[89] = "LMHT-"
  L00128: vm.Ldc_I4(0x8F, 4);
  L00129: vm.CallExtern(0x7A, 196635); // argc=3; method[27] = System.String::StartsWith(System.String, System.StringComparison)
  L00130: vm.Br(0x5D, 2); // branch target PC=132; relative
  L00131: vm.Ldc_I4(0x8F, 1);
  L00132: vm.Stloc(0x24, 6);
  L00133: vm.Br(0x5D, 1); // branch target PC=134; relative
  L00134: vm.Ldloc(0x48, 6);
  L00135: vm.Ret(0xAD, 1);
}
