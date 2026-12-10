// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00022(VmState vm) {
  L00000: vm.StackSpace(0x92, 393220);
  L00001: vm.Ldarg(0xA4, 1);
  L00002: vm.Ldind_I4(0x0F, 0);
  L00003: vm.Ldarg(0xA4, 0);
  L00004: vm.CallExtern(0x7A, 65546); // argc=1; method[10] = System.String::get_Length()
  L00005: vm.Bge(0x7D, 8); // branch target PC=13; relative
  L00006: vm.Ldarg(0xA4, 0);
  L00007: vm.Ldarg(0xA4, 1);
  L00008: vm.Ldind_I4(0x0F, 0);
  L00009: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00010: vm.Ldc_I4(0x8F, 34);
  L00011: vm.Ceq(0xA6, 0);
  L00012: vm.Br(0x5D, 2); // branch target PC=14; relative
  L00013: vm.Ldc_I4(0x8F, 0);
  L00014: vm.Stloc(0x24, 4);
  L00015: vm.Ldloc(0x48, 4);
  L00016: vm.Brtrue(0x7F, 4); // branch target PC=20; relative
  L00017: vm.Ldstr(0x27, 4); // string[4] = ""
  L00018: vm.Stloc(0x24, 3);
  L00019: vm.Br(0x5D, 118); // branch target PC=137; relative
  L00020: vm.Ldarg(0xA4, 1);
  L00021: vm.Dup(0x90, 0);
  L00022: vm.Ldind_I4(0x0F, 0);
  L00023: vm.Ldc_I4(0x8F, 1);
  L00024: vm.Add(0x50, 0);
  L00025: vm.Stind_I4(0x9E, 0);
  L00026: vm.Newobj(0x49, 82); // argc=0; method[82] = System.Text.StringBuilder::.ctor()
  L00027: vm.Stloc(0x24, 0);
  L00028: vm.Br(0x5D, 97); // branch target PC=125; relative
  L00029: vm.Ldarg(0xA4, 0);
  L00030: vm.Ldarg(0xA4, 1);
  L00031: vm.Dup(0x90, 0);
  L00032: vm.Ldind_I4(0x0F, 0);
  L00033: vm.Dup(0x90, 0);
  L00034: vm.Stloc(0x24, 5);
  L00035: vm.Ldc_I4(0x8F, 1);
  L00036: vm.Add(0x50, 0);
  L00037: vm.Stind_I4(0x9E, 0);
  L00038: vm.Ldloc(0x48, 5);
  L00039: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00040: vm.Stloc(0x24, 1);
  L00041: vm.Ldloc(0x48, 1);
  L00042: vm.Ldc_I4(0x8F, 34);
  L00043: vm.Ceq(0xA6, 0);
  L00044: vm.Ldc_I4(0x8F, 0);
  L00045: vm.Ceq(0xA6, 0);
  L00046: vm.Stloc(0x24, 4);
  L00047: vm.Ldloc(0x48, 4);
  L00048: vm.Brtrue(0x7F, 2); // branch target PC=50; relative
  L00049: vm.Br(0x5D, 84); // branch target PC=133; relative
  L00050: vm.Ldloc(0x48, 1);
  L00051: vm.Ldc_I4(0x8F, 92);
  L00052: vm.Bne_Un(0x2B, 9); // branch target PC=61; relative
  L00053: vm.Ldarg(0xA4, 1);
  L00054: vm.Ldind_I4(0x0F, 0);
  L00055: vm.Ldarg(0xA4, 0);
  L00056: vm.CallExtern(0x7A, 65546); // argc=1; method[10] = System.String::get_Length()
  L00057: vm.Clt(0x6D, 0);
  L00058: vm.Ldc_I4(0x8F, 0);
  L00059: vm.Ceq(0xA6, 0);
  L00060: vm.Br(0x5D, 2); // branch target PC=62; relative
  L00061: vm.Ldc_I4(0x8F, 1);
  L00062: vm.Stloc(0x24, 4);
  L00063: vm.Ldloc(0x48, 4);
  L00064: vm.Brtrue(0x7F, 57); // branch target PC=121; relative
  L00065: vm.Ldarg(0xA4, 0);
  L00066: vm.Ldarg(0xA4, 1);
  L00067: vm.Dup(0x90, 0);
  L00068: vm.Ldind_I4(0x0F, 0);
  L00069: vm.Dup(0x90, 0);
  L00070: vm.Stloc(0x24, 5);
  L00071: vm.Ldc_I4(0x8F, 1);
  L00072: vm.Add(0x50, 0);
  L00073: vm.Stind_I4(0x9E, 0);
  L00074: vm.Ldloc(0x48, 5);
  L00075: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00076: vm.Stloc(0x24, 2);
  L00077: vm.Ldloc(0x48, 2);
  L00078: vm.Ldc_I4(0x8F, 110);
  L00079: vm.Ceq(0xA6, 0);
  L00080: vm.Ldc_I4(0x8F, 0);
  L00081: vm.Ceq(0xA6, 0);
  L00082: vm.Stloc(0x24, 4);
  L00083: vm.Ldloc(0x48, 4);
  L00084: vm.Brtrue(0x7F, 6); // branch target PC=90; relative
  L00085: vm.Ldloc(0x48, 0);
  L00086: vm.Ldc_I4(0x8F, 10);
  L00087: vm.CallExtern(0x7A, 131122); // argc=2; method[50] = System.Text.StringBuilder::Append(System.Char)
  L00088: vm.Pop(0x80, 0);
  L00089: vm.Br(0x5D, 31); // branch target PC=120; relative
  L00090: vm.Ldloc(0x48, 2);
  L00091: vm.Ldc_I4(0x8F, 114);
  L00092: vm.Ceq(0xA6, 0);
  L00093: vm.Ldc_I4(0x8F, 0);
  L00094: vm.Ceq(0xA6, 0);
  L00095: vm.Stloc(0x24, 4);
  L00096: vm.Ldloc(0x48, 4);
  L00097: vm.Brtrue(0x7F, 6); // branch target PC=103; relative
  L00098: vm.Ldloc(0x48, 0);
  L00099: vm.Ldc_I4(0x8F, 13);
  L00100: vm.CallExtern(0x7A, 131122); // argc=2; method[50] = System.Text.StringBuilder::Append(System.Char)
  L00101: vm.Pop(0x80, 0);
  L00102: vm.Br(0x5D, 18); // branch target PC=120; relative
  L00103: vm.Ldloc(0x48, 2);
  L00104: vm.Ldc_I4(0x8F, 116);
  L00105: vm.Ceq(0xA6, 0);
  L00106: vm.Ldc_I4(0x8F, 0);
  L00107: vm.Ceq(0xA6, 0);
  L00108: vm.Stloc(0x24, 4);
  L00109: vm.Ldloc(0x48, 4);
  L00110: vm.Brtrue(0x7F, 6); // branch target PC=116; relative
  L00111: vm.Ldloc(0x48, 0);
  L00112: vm.Ldc_I4(0x8F, 9);
  L00113: vm.CallExtern(0x7A, 131122); // argc=2; method[50] = System.Text.StringBuilder::Append(System.Char)
  L00114: vm.Pop(0x80, 0);
  L00115: vm.Br(0x5D, 5); // branch target PC=120; relative
  L00116: vm.Ldloc(0x48, 0);
  L00117: vm.Ldloc(0x48, 2);
  L00118: vm.CallExtern(0x7A, 131122); // argc=2; method[50] = System.Text.StringBuilder::Append(System.Char)
  L00119: vm.Pop(0x80, 0);
  L00120: vm.Br(0x5D, 5); // branch target PC=125; relative
  L00121: vm.Ldloc(0x48, 0);
  L00122: vm.Ldloc(0x48, 1);
  L00123: vm.CallExtern(0x7A, 131122); // argc=2; method[50] = System.Text.StringBuilder::Append(System.Char)
  L00124: vm.Pop(0x80, 0);
  L00125: vm.Ldarg(0xA4, 1);
  L00126: vm.Ldind_I4(0x0F, 0);
  L00127: vm.Ldarg(0xA4, 0);
  L00128: vm.CallExtern(0x7A, 65546); // argc=1; method[10] = System.String::get_Length()
  L00129: vm.Clt(0x6D, 0);
  L00130: vm.Stloc(0x24, 4);
  L00131: vm.Ldloc(0x48, 4);
  L00132: vm.Brtrue(0x7F, -103); // branch target PC=29; relative
  L00133: vm.Ldloc(0x48, 0);
  L00134: vm.CallExtern(0x7A, 65587); // argc=1; method[51] = System.Object::ToString()
  L00135: vm.Stloc(0x24, 3);
  L00136: vm.Br(0x5D, 1); // branch target PC=137; relative
  L00137: vm.Ldloc(0x48, 3);
  L00138: vm.Ret(0xAD, 1);
}
