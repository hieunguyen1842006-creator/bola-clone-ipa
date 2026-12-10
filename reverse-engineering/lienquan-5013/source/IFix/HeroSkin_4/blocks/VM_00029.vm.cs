// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00029(VmState vm) {
  L00000: vm.StackSpace(0x92, 262146);
  L00001: vm.Ldarg(0xA4, 0);
  L00002: vm.Ldnull(0x75, 0);
  L00003: vm.Stind_Ref(0x77, 0);
  L00004: vm.CallExtern(0x7A, 105); // argc=0; method[105] = UnityEngine.Application::get_temporaryCachePath()
  L00005: vm.Call(0x2D, 65566); // argc=1; VM_00030
  L00006: vm.Stloc(0x24, 0);
  L00007: vm.Ldloc(0x48, 0);
  L00008: vm.Ldnull(0x75, 0);
  L00009: vm.Ceq(0xA6, 0);
  L00010: vm.Ldc_I4(0x8F, 0);
  L00011: vm.Ceq(0xA6, 0);
  L00012: vm.Stloc(0x24, 3);
  L00013: vm.Ldloc(0x48, 3);
  L00014: vm.Brtrue(0x7F, 4); // branch target PC=18; relative
  L00015: vm.CallExtern(0x7A, 108); // argc=0; method[108] = UnityEngine.Application::get_persistentDataPath()
  L00016: vm.Call(0x2D, 65566); // argc=1; VM_00030
  L00017: vm.Stloc(0x24, 0);
  L00018: vm.Ldloc(0x48, 0);
  L00019: vm.Ldnull(0x75, 0);
  L00020: vm.Ceq(0xA6, 0);
  L00021: vm.Ldc_I4(0x8F, 0);
  L00022: vm.Ceq(0xA6, 0);
  L00023: vm.Stloc(0x24, 3);
  L00024: vm.Ldloc(0x48, 3);
  L00025: vm.Brtrue(0x7F, 4); // branch target PC=29; relative
  L00026: vm.Ldnull(0x75, 0);
  L00027: vm.Stloc(0x24, 2);
  L00028: vm.Br(0x5D, 36); // branch target PC=64; relative
  L00029: vm.Ldloc(0x48, 0);
  L00030: vm.CallExtern(0x7A, 65645); // argc=1; method[109] = System.IO.File::ReadAllText(System.String)
  L00031: vm.Stloc(0x24, 1);
  L00032: vm.Ldloc(0x48, 1);
  L00033: vm.Ldnull(0x75, 0);
  L00034: vm.Ceq(0xA6, 0);
  L00035: vm.Ldc_I4(0x8F, 0);
  L00036: vm.Ceq(0xA6, 0);
  L00037: vm.Stloc(0x24, 3);
  L00038: vm.Ldloc(0x48, 3);
  L00039: vm.Brtrue(0x7F, 4); // branch target PC=43; relative
  L00040: vm.Ldnull(0x75, 0);
  L00041: vm.Stloc(0x24, 2);
  L00042: vm.Br(0x5D, 22); // branch target PC=64; relative
  L00043: vm.Ldloc(0x48, 1);
  L00044: vm.CallExtern(0x7A, 65558); // argc=1; method[22] = System.String::Trim()
  L00045: vm.Stloc(0x24, 1);
  L00046: vm.Ldloc(0x48, 1);
  L00047: vm.CallExtern(0x7A, 65546); // argc=1; method[10] = System.String::get_Length()
  L00048: vm.Ldc_I4(0x8F, 0);
  L00049: vm.Cgt(0x28, 0);
  L00050: vm.Ldc_I4(0x8F, 0);
  L00051: vm.Ceq(0xA6, 0);
  L00052: vm.Stloc(0x24, 3);
  L00053: vm.Ldloc(0x48, 3);
  L00054: vm.Brtrue(0x7F, 7); // branch target PC=61; relative
  L00055: vm.Ldarg(0xA4, 0);
  L00056: vm.Ldloc(0x48, 0);
  L00057: vm.Stind_Ref(0x77, 0);
  L00058: vm.Ldloc(0x48, 1);
  L00059: vm.Stloc(0x24, 2);
  L00060: vm.Br(0x5D, 4); // branch target PC=64; relative
  L00061: vm.Ldnull(0x75, 0);
  L00062: vm.Stloc(0x24, 2);
  L00063: vm.Br(0x5D, 1); // branch target PC=64; relative
  L00064: vm.Ldloc(0x48, 2);
  L00065: vm.Ret(0xAD, 1);
}
