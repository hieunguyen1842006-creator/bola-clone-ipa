// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00030(VmState vm) {
  L00000: vm.StackSpace(0x92, 458757);
  L00001: vm.Ldarg(0xA4, 0);
  L00002: vm.CallExtern(0x7A, 65545); // argc=1; method[9] = System.String::IsNullOrEmpty(System.String)
  L00003: vm.Ldc_I4(0x8F, 0);
  L00004: vm.Ceq(0xA6, 0);
  L00005: vm.Stloc(0x24, 6);
  L00006: vm.Ldloc(0x48, 6);
  L00007: vm.Brtrue(0x7F, 4); // branch target PC=11; relative
  L00008: vm.Ldnull(0x75, 0);
  L00009: vm.Stloc(0x24, 5);
  L00010: vm.Br(0x5D, 75); // branch target PC=85; relative
  L00011: vm.Ldstr(0x27, 77); // string[77] = "52d2cd7ebfe7de"
  L00012: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00013: vm.Stloc(0x24, 0);
  L00014: vm.Ldarg(0xA4, 0);
  L00015: vm.Ldstr(0x27, 78); // string[78] = "6bd2c73fbeedc96cf4ce"
  L00016: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00017: vm.Ldstr(0x27, 27); // string[27] = "1.64.1"
  L00018: vm.Ldstr(0x27, 79); // string[79] = "16e3dc31a5f0d926"
  L00019: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00020: vm.Ldloc(0x48, 0);
  L00021: vm.CallExtern(0x7A, 262244); // argc=4; method[100] = System.String::Concat(System.String, System.String, System.String, System.String)
  L00022: vm.CallExtern(0x7A, 131178); // argc=2; method[106] = System.IO.Path::Combine(System.String, System.String)
  L00023: vm.Stloc(0x24, 1);
  L00024: vm.Ldloc(0x48, 1);
  L00025: vm.CallExtern(0x7A, 65643); // argc=1; method[107] = System.IO.File::Exists(System.String)
  L00026: vm.Ldc_I4(0x8F, 0);
  L00027: vm.Ceq(0xA6, 0);
  L00028: vm.Stloc(0x24, 6);
  L00029: vm.Ldloc(0x48, 6);
  L00030: vm.Brtrue(0x7F, 4); // branch target PC=34; relative
  L00031: vm.Ldloc(0x48, 1);
  L00032: vm.Stloc(0x24, 5);
  L00033: vm.Br(0x5D, 52); // branch target PC=85; relative
  L00034: vm.Ldarg(0xA4, 0);
  L00035: vm.Ldstr(0x27, 80); // string[80] = "6bd2c73fbeedc96cf4ce496db531654ce3"
  L00036: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00037: vm.Ldloc(0x48, 0);
  L00038: vm.CallExtern(0x7A, 131095); // argc=2; method[23] = System.String::Concat(System.String, System.String)
  L00039: vm.CallExtern(0x7A, 131178); // argc=2; method[106] = System.IO.Path::Combine(System.String, System.String)
  L00040: vm.Stloc(0x24, 2);
  L00041: vm.Ldloc(0x48, 2);
  L00042: vm.CallExtern(0x7A, 65643); // argc=1; method[107] = System.IO.File::Exists(System.String)
  L00043: vm.Ldc_I4(0x8F, 0);
  L00044: vm.Ceq(0xA6, 0);
  L00045: vm.Stloc(0x24, 6);
  L00046: vm.Ldloc(0x48, 6);
  L00047: vm.Brtrue(0x7F, 4); // branch target PC=51; relative
  L00048: vm.Ldloc(0x48, 2);
  L00049: vm.Stloc(0x24, 5);
  L00050: vm.Br(0x5D, 35); // branch target PC=85; relative
  L00051: vm.Ldarg(0xA4, 0);
  L00052: vm.Ldstr(0x27, 81); // string[81] = "6ddfd53ea4ec85"
  L00053: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00054: vm.Ldloc(0x48, 0);
  L00055: vm.CallExtern(0x7A, 131095); // argc=2; method[23] = System.String::Concat(System.String, System.String)
  L00056: vm.CallExtern(0x7A, 131178); // argc=2; method[106] = System.IO.Path::Combine(System.String, System.String)
  L00057: vm.Stloc(0x24, 3);
  L00058: vm.Ldloc(0x48, 3);
  L00059: vm.CallExtern(0x7A, 65643); // argc=1; method[107] = System.IO.File::Exists(System.String)
  L00060: vm.Ldc_I4(0x8F, 0);
  L00061: vm.Ceq(0xA6, 0);
  L00062: vm.Stloc(0x24, 6);
  L00063: vm.Ldloc(0x48, 6);
  L00064: vm.Brtrue(0x7F, 4); // branch target PC=68; relative
  L00065: vm.Ldloc(0x48, 3);
  L00066: vm.Stloc(0x24, 5);
  L00067: vm.Br(0x5D, 18); // branch target PC=85; relative
  L00068: vm.Ldarg(0xA4, 0);
  L00069: vm.Ldloc(0x48, 0);
  L00070: vm.CallExtern(0x7A, 131178); // argc=2; method[106] = System.IO.Path::Combine(System.String, System.String)
  L00071: vm.Stloc(0x24, 4);
  L00072: vm.Ldloc(0x48, 4);
  L00073: vm.CallExtern(0x7A, 65643); // argc=1; method[107] = System.IO.File::Exists(System.String)
  L00074: vm.Ldc_I4(0x8F, 0);
  L00075: vm.Ceq(0xA6, 0);
  L00076: vm.Stloc(0x24, 6);
  L00077: vm.Ldloc(0x48, 6);
  L00078: vm.Brtrue(0x7F, 4); // branch target PC=82; relative
  L00079: vm.Ldloc(0x48, 4);
  L00080: vm.Stloc(0x24, 5);
  L00081: vm.Br(0x5D, 4); // branch target PC=85; relative
  L00082: vm.Ldnull(0x75, 0);
  L00083: vm.Stloc(0x24, 5);
  L00084: vm.Br(0x5D, 1); // branch target PC=85; relative
  L00085: vm.Ldloc(0x48, 5);
  L00086: vm.Ret(0xAD, 1);
}
