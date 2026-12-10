// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00017(VmState vm) {
  L00000: vm.StackSpace(0x92, 458756);
  L00001: vm.Ldarg(0xA4, 0);
  L00002: vm.CallExtern(0x7A, 65545); // argc=1; method[9] = System.String::IsNullOrEmpty(System.String)
  L00003: vm.Ldc_I4(0x8F, 0);
  L00004: vm.Ceq(0xA6, 0);
  L00005: vm.Stloc(0x24, 6);
  L00006: vm.Ldloc(0x48, 6);
  L00007: vm.Brtrue(0x7F, 4); // branch target PC=11; relative
  L00008: vm.Ldarg(0xA4, 0);
  L00009: vm.Stloc(0x24, 5);
  L00010: vm.Br(0x5D, 106); // branch target PC=116; relative
  L00011: vm.Ldc_I4(0x8F, 0);
  L00012: vm.Stloc(0x24, 0);
  L00013: vm.Ldc_I4(0x8F, 0);
  L00014: vm.Stloc(0x24, 1);
  L00015: vm.Br(0x5D, 18); // branch target PC=33; relative
  L00016: vm.Ldarg(0xA4, 0);
  L00017: vm.Ldloc(0x48, 1);
  L00018: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00019: vm.Ldc_I4(0x8F, 127);
  L00020: vm.Cgt(0x28, 0);
  L00021: vm.Ldc_I4(0x8F, 0);
  L00022: vm.Ceq(0xA6, 0);
  L00023: vm.Stloc(0x24, 6);
  L00024: vm.Ldloc(0x48, 6);
  L00025: vm.Brtrue(0x7F, 4); // branch target PC=29; relative
  L00026: vm.Ldc_I4(0x8F, 1);
  L00027: vm.Stloc(0x24, 0);
  L00028: vm.Br(0x5D, 12); // branch target PC=40; relative
  L00029: vm.Ldloc(0x48, 1);
  L00030: vm.Ldc_I4(0x8F, 1);
  L00031: vm.Add(0x50, 0);
  L00032: vm.Stloc(0x24, 1);
  L00033: vm.Ldloc(0x48, 1);
  L00034: vm.Ldarg(0xA4, 0);
  L00035: vm.CallExtern(0x7A, 65546); // argc=1; method[10] = System.String::get_Length()
  L00036: vm.Clt(0x6D, 0);
  L00037: vm.Stloc(0x24, 6);
  L00038: vm.Ldloc(0x48, 6);
  L00039: vm.Brtrue(0x7F, -23); // branch target PC=16; relative
  L00040: vm.Ldloc(0x48, 0);
  L00041: vm.Stloc(0x24, 6);
  L00042: vm.Ldloc(0x48, 6);
  L00043: vm.Brtrue(0x7F, 4); // branch target PC=47; relative
  L00044: vm.Ldarg(0xA4, 0);
  L00045: vm.Stloc(0x24, 5);
  L00046: vm.Br(0x5D, 70); // branch target PC=116; relative
  L00047: vm.CallExtern(0x7A, 12); // argc=0; method[12] = System.Text.Encoding::get_UTF8()
  L00048: vm.Ldarg(0xA4, 0);
  L00049: vm.CallExtern(0x7A, 131096); // argc=2; method[24] = System.Text.Encoding::GetBytes(System.String)
  L00050: vm.Stloc(0x24, 2);
  L00051: vm.Ldloc(0x48, 2);
  L00052: vm.Ldlen(0x8B, 0);
  L00053: vm.Conv_I4(0x45, 0);
  L00054: vm.Ldc_I4(0x8F, 2);
  L00055: vm.Mul(0xB3, 0);
  L00056: vm.Newobj(0x49, 65585); // argc=1; method[49] = System.Text.StringBuilder::.ctor(System.Int32)
  L00057: vm.Stloc(0x24, 3);
  L00058: vm.Ldc_I4(0x8F, 0);
  L00059: vm.Stloc(0x24, 1);
  L00060: vm.Br(0x5D, 44); // branch target PC=104; relative
  L00061: vm.Ldloc(0x48, 2);
  L00062: vm.Ldloc(0x48, 1);
  L00063: vm.Ldelem_U1(0x7B, 0);
  L00064: vm.Stloc(0x24, 4);
  L00065: vm.Ldloc(0x48, 4);
  L00066: vm.Ldc_I4(0x8F, 128);
  L00067: vm.Clt(0x6D, 0);
  L00068: vm.Ldc_I4(0x8F, 0);
  L00069: vm.Ceq(0xA6, 0);
  L00070: vm.Stloc(0x24, 6);
  L00071: vm.Ldloc(0x48, 6);
  L00072: vm.Brtrue(0x7F, 6); // branch target PC=78; relative
  L00073: vm.Ldloc(0x48, 3);
  L00074: vm.Ldloc(0x48, 4);
  L00075: vm.CallExtern(0x7A, 131122); // argc=2; method[50] = System.Text.StringBuilder::Append(System.Char)
  L00076: vm.Pop(0x80, 0);
  L00077: vm.Br(0x5D, 23); // branch target PC=100; relative
  L00078: vm.Ldloc(0x48, 3);
  L00079: vm.Ldc_I4(0x8F, 37);
  L00080: vm.CallExtern(0x7A, 131122); // argc=2; method[50] = System.Text.StringBuilder::Append(System.Char)
  L00081: vm.Pop(0x80, 0);
  L00082: vm.Ldloc(0x48, 3);
  L00083: vm.Ldstr(0x27, 33); // string[33] = "0123456789ABCDEF"
  L00084: vm.Ldloc(0x48, 4);
  L00085: vm.Ldc_I4(0x8F, 4);
  L00086: vm.Shr(0xA9, 0);
  L00087: vm.Ldc_I4(0x8F, 15);
  L00088: vm.And(0x94, 0);
  L00089: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00090: vm.CallExtern(0x7A, 131122); // argc=2; method[50] = System.Text.StringBuilder::Append(System.Char)
  L00091: vm.Pop(0x80, 0);
  L00092: vm.Ldloc(0x48, 3);
  L00093: vm.Ldstr(0x27, 33); // string[33] = "0123456789ABCDEF"
  L00094: vm.Ldloc(0x48, 4);
  L00095: vm.Ldc_I4(0x8F, 15);
  L00096: vm.And(0x94, 0);
  L00097: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00098: vm.CallExtern(0x7A, 131122); // argc=2; method[50] = System.Text.StringBuilder::Append(System.Char)
  L00099: vm.Pop(0x80, 0);
  L00100: vm.Ldloc(0x48, 1);
  L00101: vm.Ldc_I4(0x8F, 1);
  L00102: vm.Add(0x50, 0);
  L00103: vm.Stloc(0x24, 1);
  L00104: vm.Ldloc(0x48, 1);
  L00105: vm.Ldloc(0x48, 2);
  L00106: vm.Ldlen(0x8B, 0);
  L00107: vm.Conv_I4(0x45, 0);
  L00108: vm.Clt(0x6D, 0);
  L00109: vm.Stloc(0x24, 6);
  L00110: vm.Ldloc(0x48, 6);
  L00111: vm.Brtrue(0x7F, -50); // branch target PC=61; relative
  L00112: vm.Ldloc(0x48, 3);
  L00113: vm.CallExtern(0x7A, 65587); // argc=1; method[51] = System.Object::ToString()
  L00114: vm.Stloc(0x24, 5);
  L00115: vm.Br(0x5D, 1); // branch target PC=116; relative
  L00116: vm.Ldloc(0x48, 5);
  L00117: vm.Ret(0xAD, 1);
}
