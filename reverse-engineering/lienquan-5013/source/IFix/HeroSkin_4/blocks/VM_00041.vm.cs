// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00041(VmState vm) {
  L00000: vm.StackSpace(0x92, 327682);
  L00001: vm.Ldarg(0xA4, 1);
  L00002: vm.Ldind_Ref(0x4D, 0);
  L00003: vm.CallExtern(0x7A, 65545); // argc=1; method[9] = System.String::IsNullOrEmpty(System.String)
  L00004: vm.Ldc_I4(0x8F, 0);
  L00005: vm.Ceq(0xA6, 0);
  L00006: vm.Stloc(0x24, 4);
  L00007: vm.Ldloc(0x48, 4);
  L00008: vm.Brtrue(0x7F, 2); // branch target PC=10; relative
  L00009: vm.Br(0x5D, 91); // branch target PC=100; relative
  L00010: vm.Ldarg(0xA4, 1);
  L00011: vm.Ldind_Ref(0x4D, 0);
  L00012: vm.Call(0x2D, 65574); // argc=1; VM_00038
  L00013: vm.Ldc_I4(0x8F, 0);
  L00014: vm.Ceq(0xA6, 0);
  L00015: vm.Stloc(0x24, 4);
  L00016: vm.Ldloc(0x48, 4);
  L00017: vm.Brtrue(0x7F, 5); // branch target PC=22; relative
  L00018: vm.Ldarg(0xA4, 1);
  L00019: vm.Ldstr(0x27, 4); // string[4] = ""
  L00020: vm.Stind_Ref(0x77, 0);
  L00021: vm.Br(0x5D, 79); // branch target PC=100; relative
  L00022: vm.Ldarg(0xA4, 1);
  L00023: vm.Ldind_Ref(0x4D, 0);
  L00024: vm.Ldc_I4(0x8F, 60);
  L00025: vm.CallExtern(0x7A, 131162); // argc=2; method[90] = System.String::IndexOf(System.Char)
  L00026: vm.Ldc_I4(0x8F, 0);
  L00027: vm.Blt(0x2F, 8); // branch target PC=35; relative
  L00028: vm.Ldarg(0xA4, 1);
  L00029: vm.Ldind_Ref(0x4D, 0);
  L00030: vm.Ldc_I4(0x8F, 62);
  L00031: vm.CallExtern(0x7A, 131162); // argc=2; method[90] = System.String::IndexOf(System.Char)
  L00032: vm.Ldc_I4(0x8F, 0);
  L00033: vm.Clt(0x6D, 0);
  L00034: vm.Br(0x5D, 2); // branch target PC=36; relative
  L00035: vm.Ldc_I4(0x8F, 1);
  L00036: vm.Stloc(0x24, 4);
  L00037: vm.Ldloc(0x48, 4);
  L00038: vm.Brtrue(0x7F, 62); // branch target PC=100; relative
  L00039: vm.Ldarg(0xA4, 1);
  L00040: vm.Ldind_Ref(0x4D, 0);
  L00041: vm.CallExtern(0x7A, 65546); // argc=1; method[10] = System.String::get_Length()
  L00042: vm.Newobj(0x49, 65585); // argc=1; method[49] = System.Text.StringBuilder::.ctor(System.Int32)
  L00043: vm.Stloc(0x24, 0);
  L00044: vm.Ldc_I4(0x8F, 0);
  L00045: vm.Stloc(0x24, 1);
  L00046: vm.Ldc_I4(0x8F, 0);
  L00047: vm.Stloc(0x24, 2);
  L00048: vm.Br(0x5D, 40); // branch target PC=88; relative
  L00049: vm.Ldarg(0xA4, 1);
  L00050: vm.Ldind_Ref(0x4D, 0);
  L00051: vm.Ldloc(0x48, 2);
  L00052: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00053: vm.Stloc(0x24, 3);
  L00054: vm.Ldloc(0x48, 3);
  L00055: vm.Ldc_I4(0x8F, 60);
  L00056: vm.Ceq(0xA6, 0);
  L00057: vm.Ldc_I4(0x8F, 0);
  L00058: vm.Ceq(0xA6, 0);
  L00059: vm.Stloc(0x24, 4);
  L00060: vm.Ldloc(0x48, 4);
  L00061: vm.Brtrue(0x7F, 4); // branch target PC=65; relative
  L00062: vm.Ldc_I4(0x8F, 1);
  L00063: vm.Stloc(0x24, 1);
  L00064: vm.Br(0x5D, 20); // branch target PC=84; relative
  L00065: vm.Ldloc(0x48, 3);
  L00066: vm.Ldc_I4(0x8F, 62);
  L00067: vm.Ceq(0xA6, 0);
  L00068: vm.Ldc_I4(0x8F, 0);
  L00069: vm.Ceq(0xA6, 0);
  L00070: vm.Stloc(0x24, 4);
  L00071: vm.Ldloc(0x48, 4);
  L00072: vm.Brtrue(0x7F, 4); // branch target PC=76; relative
  L00073: vm.Ldc_I4(0x8F, 0);
  L00074: vm.Stloc(0x24, 1);
  L00075: vm.Br(0x5D, 9); // branch target PC=84; relative
  L00076: vm.Ldloc(0x48, 1);
  L00077: vm.Stloc(0x24, 4);
  L00078: vm.Ldloc(0x48, 4);
  L00079: vm.Brtrue(0x7F, 5); // branch target PC=84; relative
  L00080: vm.Ldloc(0x48, 0);
  L00081: vm.Ldloc(0x48, 3);
  L00082: vm.CallExtern(0x7A, 131122); // argc=2; method[50] = System.Text.StringBuilder::Append(System.Char)
  L00083: vm.Pop(0x80, 0);
  L00084: vm.Ldloc(0x48, 2);
  L00085: vm.Ldc_I4(0x8F, 1);
  L00086: vm.Add(0x50, 0);
  L00087: vm.Stloc(0x24, 2);
  L00088: vm.Ldloc(0x48, 2);
  L00089: vm.Ldarg(0xA4, 1);
  L00090: vm.Ldind_Ref(0x4D, 0);
  L00091: vm.CallExtern(0x7A, 65546); // argc=1; method[10] = System.String::get_Length()
  L00092: vm.Clt(0x6D, 0);
  L00093: vm.Stloc(0x24, 4);
  L00094: vm.Ldloc(0x48, 4);
  L00095: vm.Brtrue(0x7F, -46); // branch target PC=49; relative
  L00096: vm.Ldarg(0xA4, 1);
  L00097: vm.Ldloc(0x48, 0);
  L00098: vm.CallExtern(0x7A, 65587); // argc=1; method[51] = System.Object::ToString()
  L00099: vm.Stind_Ref(0x77, 0);
  L00100: vm.Ret(0xAD, 0);
}
