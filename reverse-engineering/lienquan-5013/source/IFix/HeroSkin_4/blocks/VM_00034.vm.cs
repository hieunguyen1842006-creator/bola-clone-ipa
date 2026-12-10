// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00034(VmState vm) {
  L00000: vm.StackSpace(0x92, 327682);
  L00001: vm.Ldarg(0xA4, 0);
  L00002: vm.CallExtern(0x7A, 65545); // argc=1; method[9] = System.String::IsNullOrEmpty(System.String)
  L00003: vm.Ldc_I4(0x8F, 0);
  L00004: vm.Ceq(0xA6, 0);
  L00005: vm.Stloc(0x24, 4);
  L00006: vm.Ldloc(0x48, 4);
  L00007: vm.Brtrue(0x7F, 4); // branch target PC=11; relative
  L00008: vm.Ldstr(0x27, 4); // string[4] = ""
  L00009: vm.Stloc(0x24, 3);
  L00010: vm.Br(0x5D, 81); // branch target PC=91; relative
  L00011: vm.Ldarg(0xA4, 0);
  L00012: vm.CallExtern(0x7A, 65546); // argc=1; method[10] = System.String::get_Length()
  L00013: vm.Ldc_I4(0x8F, 16);
  L00014: vm.Add(0x50, 0);
  L00015: vm.Newobj(0x49, 65585); // argc=1; method[49] = System.Text.StringBuilder::.ctor(System.Int32)
  L00016: vm.Stloc(0x24, 0);
  L00017: vm.Ldc_I4(0x8F, 0);
  L00018: vm.Stloc(0x24, 1);
  L00019: vm.Br(0x5D, 61); // branch target PC=80; relative
  L00020: vm.Ldarg(0xA4, 0);
  L00021: vm.Ldloc(0x48, 1);
  L00022: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00023: vm.Stloc(0x24, 2);
  L00024: vm.Ldloc(0x48, 2);
  L00025: vm.Ldc_I4(0x8F, 92);
  L00026: vm.Ceq(0xA6, 0);
  L00027: vm.Ldc_I4(0x8F, 0);
  L00028: vm.Ceq(0xA6, 0);
  L00029: vm.Stloc(0x24, 4);
  L00030: vm.Ldloc(0x48, 4);
  L00031: vm.Brtrue(0x7F, 6); // branch target PC=37; relative
  L00032: vm.Ldloc(0x48, 0);
  L00033: vm.Ldstr(0x27, 92); // string[92] = "\\\\"
  L00034: vm.CallExtern(0x7A, 131187); // argc=2; method[115] = System.Text.StringBuilder::Append(System.String)
  L00035: vm.Pop(0x80, 0);
  L00036: vm.Br(0x5D, 40); // branch target PC=76; relative
  L00037: vm.Ldloc(0x48, 2);
  L00038: vm.Ldc_I4(0x8F, 39);
  L00039: vm.Ceq(0xA6, 0);
  L00040: vm.Ldc_I4(0x8F, 0);
  L00041: vm.Ceq(0xA6, 0);
  L00042: vm.Stloc(0x24, 4);
  L00043: vm.Ldloc(0x48, 4);
  L00044: vm.Brtrue(0x7F, 6); // branch target PC=50; relative
  L00045: vm.Ldloc(0x48, 0);
  L00046: vm.Ldstr(0x27, 93); // string[93] = "\\'"
  L00047: vm.CallExtern(0x7A, 131187); // argc=2; method[115] = System.Text.StringBuilder::Append(System.String)
  L00048: vm.Pop(0x80, 0);
  L00049: vm.Br(0x5D, 27); // branch target PC=76; relative
  L00050: vm.Ldloc(0x48, 2);
  L00051: vm.Ldc_I4(0x8F, 10);
  L00052: vm.Ceq(0xA6, 0);
  L00053: vm.Ldc_I4(0x8F, 0);
  L00054: vm.Ceq(0xA6, 0);
  L00055: vm.Stloc(0x24, 4);
  L00056: vm.Ldloc(0x48, 4);
  L00057: vm.Brtrue(0x7F, 6); // branch target PC=63; relative
  L00058: vm.Ldloc(0x48, 0);
  L00059: vm.Ldstr(0x27, 94); // string[94] = "\\n"
  L00060: vm.CallExtern(0x7A, 131187); // argc=2; method[115] = System.Text.StringBuilder::Append(System.String)
  L00061: vm.Pop(0x80, 0);
  L00062: vm.Br(0x5D, 14); // branch target PC=76; relative
  L00063: vm.Ldloc(0x48, 2);
  L00064: vm.Ldc_I4(0x8F, 13);
  L00065: vm.Ceq(0xA6, 0);
  L00066: vm.Ldc_I4(0x8F, 0);
  L00067: vm.Ceq(0xA6, 0);
  L00068: vm.Stloc(0x24, 4);
  L00069: vm.Ldloc(0x48, 4);
  L00070: vm.Brtrue(0x7F, 2); // branch target PC=72; relative
  L00071: vm.Br(0x5D, 5); // branch target PC=76; relative
  L00072: vm.Ldloc(0x48, 0);
  L00073: vm.Ldloc(0x48, 2);
  L00074: vm.CallExtern(0x7A, 131122); // argc=2; method[50] = System.Text.StringBuilder::Append(System.Char)
  L00075: vm.Pop(0x80, 0);
  L00076: vm.Ldloc(0x48, 1);
  L00077: vm.Ldc_I4(0x8F, 1);
  L00078: vm.Add(0x50, 0);
  L00079: vm.Stloc(0x24, 1);
  L00080: vm.Ldloc(0x48, 1);
  L00081: vm.Ldarg(0xA4, 0);
  L00082: vm.CallExtern(0x7A, 65546); // argc=1; method[10] = System.String::get_Length()
  L00083: vm.Clt(0x6D, 0);
  L00084: vm.Stloc(0x24, 4);
  L00085: vm.Ldloc(0x48, 4);
  L00086: vm.Brtrue(0x7F, -66); // branch target PC=20; relative
  L00087: vm.Ldloc(0x48, 0);
  L00088: vm.CallExtern(0x7A, 65587); // argc=1; method[51] = System.Object::ToString()
  L00089: vm.Stloc(0x24, 3);
  L00090: vm.Br(0x5D, 1); // branch target PC=91; relative
  L00091: vm.Ldloc(0x48, 3);
  L00092: vm.Ret(0xAD, 1);
}
