// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: [[0, 14, 1, 53, 53, 58]]
void VM_00031(VmState vm) {
  L00000: vm.StackSpace(0x92, 262147);
  L00001: vm.CallExtern(0x7A, 111); // argc=0; method[111] = Assets.Scripts.UI.ClipboardManager::GetTextFromClipboard()
  L00002: vm.Stloc(0x24, 0);
  L00003: vm.Ldloc(0x48, 0);
  L00004: vm.CallExtern(0x7A, 65545); // argc=1; method[9] = System.String::IsNullOrEmpty(System.String)
  L00005: vm.Ldc_I4(0x8F, 0);
  L00006: vm.Ceq(0xA6, 0);
  L00007: vm.Stloc(0x24, 3);
  L00008: vm.Ldloc(0x48, 3);
  L00009: vm.Brtrue(0x7F, 5); // branch target PC=14; relative
  L00010: vm.Ldnull(0x75, 0);
  L00011: vm.Stloc(0x24, 2);
  L00012: vm.Br(0x5D, 46); // branch target PC=58; relative
  L00013: vm.Nop(0x67, 0);
  L00014: vm.Ldloc(0x48, 0);
  L00015: vm.CallExtern(0x7A, 65558); // argc=1; method[22] = System.String::Trim()
  L00016: vm.Stloc(0x24, 1);
  L00017: vm.Ldloc(0x48, 1);
  L00018: vm.Ldstr(0x27, 82); // string[82] = "/key "
  L00019: vm.Ldc_I4(0x8F, 5);
  L00020: vm.CallExtern(0x7A, 196635); // argc=3; method[27] = System.String::StartsWith(System.String, System.StringComparison)
  L00021: vm.Brtrue(0x7F, 8); // branch target PC=29; relative
  L00022: vm.Ldloc(0x48, 1);
  L00023: vm.Ldstr(0x27, 83); // string[83] = "!key "
  L00024: vm.Ldc_I4(0x8F, 5);
  L00025: vm.CallExtern(0x7A, 196635); // argc=3; method[27] = System.String::StartsWith(System.String, System.StringComparison)
  L00026: vm.Ldc_I4(0x8F, 0);
  L00027: vm.Ceq(0xA6, 0);
  L00028: vm.Br(0x5D, 2); // branch target PC=30; relative
  L00029: vm.Ldc_I4(0x8F, 0);
  L00030: vm.Stloc(0x24, 3);
  L00031: vm.Ldloc(0x48, 3);
  L00032: vm.Brtrue(0x7F, 6); // branch target PC=38; relative
  L00033: vm.Ldloc(0x48, 1);
  L00034: vm.Ldc_I4(0x8F, 5);
  L00035: vm.CallExtern(0x7A, 131184); // argc=2; method[112] = System.String::Substring(System.Int32)
  L00036: vm.CallExtern(0x7A, 65558); // argc=1; method[22] = System.String::Trim()
  L00037: vm.Stloc(0x24, 1);
  L00038: vm.Ldloc(0x48, 1);
  L00039: vm.Call(0x2D, 65568); // argc=1; VM_00032
  L00040: vm.Ldc_I4(0x8F, 0);
  L00041: vm.Ceq(0xA6, 0);
  L00042: vm.Stloc(0x24, 3);
  L00043: vm.Ldloc(0x48, 3);
  L00044: vm.Brtrue(0x7F, 5); // branch target PC=49; relative
  L00045: vm.Ldloc(0x48, 1);
  L00046: vm.Stloc(0x24, 2);
  L00047: vm.Br(0x5D, 11); // branch target PC=58; relative
  L00048: vm.Nop(0x67, 0);
  L00049: vm.Ldnull(0x75, 0);
  L00050: vm.Stloc(0x24, 2);
  L00051: vm.Br(0x5D, 7); // branch target PC=58; relative
  L00052: vm.Nop(0x67, 0);
  L00053: vm.Pop(0x80, 0);
  L00054: vm.Ldnull(0x75, 0);
  L00055: vm.Stloc(0x24, 2);
  L00056: vm.Br(0x5D, 2); // branch target PC=58; relative
  L00057: vm.Nop(0x67, 0);
  L00058: vm.Ldloc(0x48, 2);
  L00059: vm.Ret(0xAD, 1);
}
