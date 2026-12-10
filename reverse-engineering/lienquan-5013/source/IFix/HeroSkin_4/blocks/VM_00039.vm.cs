// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00039(VmState vm) {
  L00000: vm.StackSpace(0x92, 196611);
  L00001: vm.Ldarg(0xA4, 1);
  L00002: vm.Ldc_I4(0x8F, 0);
  L00003: vm.Stind_I1(0x2C, 0);
  L00004: vm.Ldarg(0xA4, 0);
  L00005: vm.CallExtern(0x7A, 65545); // argc=1; method[9] = System.String::IsNullOrEmpty(System.String)
  L00006: vm.Ldc_I4(0x8F, 0);
  L00007: vm.Ceq(0xA6, 0);
  L00008: vm.Stloc(0x24, 2);
  L00009: vm.Ldloc(0x48, 2);
  L00010: vm.Brtrue(0x7F, 4); // branch target PC=14; relative
  L00011: vm.Ldnull(0x75, 0);
  L00012: vm.Stloc(0x24, 1);
  L00013: vm.Br(0x5D, 91); // branch target PC=104; relative
  L00014: vm.Ldarg(0xA4, 0);
  L00015: vm.CallExtern(0x7A, 65558); // argc=1; method[22] = System.String::Trim()
  L00016: vm.Stloc(0x24, 0);
  L00017: vm.Ldloc(0x48, 0);
  L00018: vm.CallExtern(0x7A, 65546); // argc=1; method[10] = System.String::get_Length()
  L00019: vm.Ldc_I4(0x8F, 0);
  L00020: vm.Ceq(0xA6, 0);
  L00021: vm.Ldc_I4(0x8F, 0);
  L00022: vm.Ceq(0xA6, 0);
  L00023: vm.Stloc(0x24, 2);
  L00024: vm.Ldloc(0x48, 2);
  L00025: vm.Brtrue(0x7F, 4); // branch target PC=29; relative
  L00026: vm.Ldnull(0x75, 0);
  L00027: vm.Stloc(0x24, 1);
  L00028: vm.Br(0x5D, 76); // branch target PC=104; relative
  L00029: vm.Ldloc(0x48, 0);
  L00030: vm.Ldstr(0x27, 82); // string[82] = "/key "
  L00031: vm.Ldc_I4(0x8F, 5);
  L00032: vm.CallExtern(0x7A, 196635); // argc=3; method[27] = System.String::StartsWith(System.String, System.StringComparison)
  L00033: vm.Brtrue(0x7F, 8); // branch target PC=41; relative
  L00034: vm.Ldloc(0x48, 0);
  L00035: vm.Ldstr(0x27, 83); // string[83] = "!key "
  L00036: vm.Ldc_I4(0x8F, 5);
  L00037: vm.CallExtern(0x7A, 196635); // argc=3; method[27] = System.String::StartsWith(System.String, System.StringComparison)
  L00038: vm.Ldc_I4(0x8F, 0);
  L00039: vm.Ceq(0xA6, 0);
  L00040: vm.Br(0x5D, 2); // branch target PC=42; relative
  L00041: vm.Ldc_I4(0x8F, 0);
  L00042: vm.Stloc(0x24, 2);
  L00043: vm.Ldloc(0x48, 2);
  L00044: vm.Brtrue(0x7F, 10); // branch target PC=54; relative
  L00045: vm.Ldarg(0xA4, 1);
  L00046: vm.Ldc_I4(0x8F, 1);
  L00047: vm.Stind_I1(0x2C, 0);
  L00048: vm.Ldloc(0x48, 0);
  L00049: vm.Ldc_I4(0x8F, 5);
  L00050: vm.CallExtern(0x7A, 131184); // argc=2; method[112] = System.String::Substring(System.Int32)
  L00051: vm.CallExtern(0x7A, 65558); // argc=1; method[22] = System.String::Trim()
  L00052: vm.Stloc(0x24, 1);
  L00053: vm.Br(0x5D, 51); // branch target PC=104; relative
  L00054: vm.Ldloc(0x48, 0);
  L00055: vm.Ldstr(0x27, 136); // string[136] = "/key"
  L00056: vm.Ldc_I4(0x8F, 5);
  L00057: vm.CallExtern(0x7A, 196724); // argc=3; method[116] = System.String::Equals(System.String, System.String, System.StringComparison)
  L00058: vm.Brtrue(0x7F, 23); // branch target PC=81; relative
  L00059: vm.Ldloc(0x48, 0);
  L00060: vm.Ldstr(0x27, 137); // string[137] = "!key"
  L00061: vm.Ldc_I4(0x8F, 5);
  L00062: vm.CallExtern(0x7A, 196724); // argc=3; method[116] = System.String::Equals(System.String, System.String, System.StringComparison)
  L00063: vm.Brtrue(0x7F, 18); // branch target PC=81; relative
  L00064: vm.Ldloc(0x48, 0);
  L00065: vm.Ldstr(0x27, 138); // string[138] = "/status"
  L00066: vm.Ldc_I4(0x8F, 5);
  L00067: vm.CallExtern(0x7A, 196724); // argc=3; method[116] = System.String::Equals(System.String, System.String, System.StringComparison)
  L00068: vm.Brtrue(0x7F, 13); // branch target PC=81; relative
  L00069: vm.Ldloc(0x48, 0);
  L00070: vm.Ldstr(0x27, 139); // string[139] = "!status"
  L00071: vm.Ldc_I4(0x8F, 5);
  L00072: vm.CallExtern(0x7A, 196724); // argc=3; method[116] = System.String::Equals(System.String, System.String, System.StringComparison)
  L00073: vm.Brtrue(0x7F, 8); // branch target PC=81; relative
  L00074: vm.Ldloc(0x48, 0);
  L00075: vm.Ldstr(0x27, 140); // string[140] = "/checkkey"
  L00076: vm.Ldc_I4(0x8F, 5);
  L00077: vm.CallExtern(0x7A, 196724); // argc=3; method[116] = System.String::Equals(System.String, System.String, System.StringComparison)
  L00078: vm.Ldc_I4(0x8F, 0);
  L00079: vm.Ceq(0xA6, 0);
  L00080: vm.Br(0x5D, 2); // branch target PC=82; relative
  L00081: vm.Ldc_I4(0x8F, 0);
  L00082: vm.Stloc(0x24, 2);
  L00083: vm.Ldloc(0x48, 2);
  L00084: vm.Brtrue(0x7F, 7); // branch target PC=91; relative
  L00085: vm.Ldarg(0xA4, 1);
  L00086: vm.Ldc_I4(0x8F, 1);
  L00087: vm.Stind_I1(0x2C, 0);
  L00088: vm.Ldstr(0x27, 4); // string[4] = ""
  L00089: vm.Stloc(0x24, 1);
  L00090: vm.Br(0x5D, 14); // branch target PC=104; relative
  L00091: vm.Ldloc(0x48, 0);
  L00092: vm.Call(0x2D, 65568); // argc=1; VM_00032
  L00093: vm.Ldc_I4(0x8F, 0);
  L00094: vm.Ceq(0xA6, 0);
  L00095: vm.Stloc(0x24, 2);
  L00096: vm.Ldloc(0x48, 2);
  L00097: vm.Brtrue(0x7F, 4); // branch target PC=101; relative
  L00098: vm.Ldloc(0x48, 0);
  L00099: vm.Stloc(0x24, 1);
  L00100: vm.Br(0x5D, 4); // branch target PC=104; relative
  L00101: vm.Ldnull(0x75, 0);
  L00102: vm.Stloc(0x24, 1);
  L00103: vm.Br(0x5D, 1); // branch target PC=104; relative
  L00104: vm.Ldloc(0x48, 1);
  L00105: vm.Ret(0xAD, 1);
}
