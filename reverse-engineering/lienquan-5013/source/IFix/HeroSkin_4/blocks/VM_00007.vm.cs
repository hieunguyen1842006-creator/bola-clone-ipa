// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00007(VmState vm) {
  L00000: vm.StackSpace(0x92, 458758);
  L00001: vm.Ldloca(0x0D, 5);
  L00002: vm.Initobj(0x97, 28); // type[28] = System.Guid, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00003: vm.Ldarg(0xA4, 4);
  L00004: vm.Ldstr(0x27, 4); // string[4] = ""
  L00005: vm.Stind_Ref(0x77, 0);
  L00006: vm.CallExtern(0x7A, 28); // argc=0; method[28] = System.Guid::NewGuid()
  L00007: vm.Stloc(0x24, 5);
  L00008: vm.Ldloca(0x0D, 5);
  L00009: vm.Ldstr(0x27, 9); // string[9] = "N"
  L00010: vm.CallExtern(0x7A, 131101); // argc=2; method[29] = System.Guid::ToString(System.String)
  L00011: vm.Stloc(0x24, 0);
  L00012: vm.Ldarg(0xA4, 0);
  L00013: vm.Ldarg(0xA4, 1);
  L00014: vm.Ldarg(0xA4, 2);
  L00015: vm.Ldloc(0x48, 0);
  L00016: vm.Ldarg(0xA4, 3);
  L00017: vm.Ldloca(0x0D, 1);
  L00018: vm.Call(0x2D, 393224); // argc=6; VM_00008
  L00019: vm.Stloc(0x24, 2);
  L00020: vm.Ldstr(0x27, 32); // string[32] = "51c3c020b8a58526ee8f7970a72b7856ad79ad9c6b88fe977259caf5c35359ba579ad83fbef6d924f3897277bb2a6d57a06cae8b7590ee88744ac7f0ce4642b017d4db3de4722cbc6a74b4ee67ebe6aa44f9157bea6b29099eb24f243acd8259d52a00bd412746922f0d80b1fbb4bcbb20973012865d6679a7d33e224eb18838b30f5ee567732eb86b7b89e952d325d347b16c749b033d60f093177c1097dc51885d06d0273937e2376ef68a4db5b28f218c14128b656179afd2371249ba8c39a40f9bbc5d0e4697170a9fb138dbbbd348ad6c7a9f033874f6a63b7a13a3db51a9"
  L00021: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00022: vm.Ldloc(0x48, 2);
  L00023: vm.Ldc_I4(0x8F, 15000);
  L00024: vm.Ldarg(0xA4, 4);
  L00025: vm.Call(0x2D, 262160); // argc=4; VM_00016
  L00026: vm.Stloc(0x24, 3);
  L00027: vm.Ldloc(0x48, 3);
  L00028: vm.Brfalse(0x86, 7); // branch target PC=35; relative
  L00029: vm.Ldloc(0x48, 3);
  L00030: vm.Ldlen(0x8B, 0);
  L00031: vm.Conv_I4(0x45, 0);
  L00032: vm.Ldc_I4(0x8F, 57);
  L00033: vm.Clt(0x6D, 0);
  L00034: vm.Br(0x5D, 2); // branch target PC=36; relative
  L00035: vm.Ldc_I4(0x8F, 1);
  L00036: vm.Stloc(0x24, 6);
  L00037: vm.Ldloc(0x48, 6);
  L00038: vm.Brtrue(0x7F, 8); // branch target PC=46; relative
  L00039: vm.Ldloc(0x48, 3);
  L00040: vm.Ldloc(0x48, 1);
  L00041: vm.Ldloc(0x48, 0);
  L00042: vm.Ldarg(0xA4, 1);
  L00043: vm.Call(0x2D, 262162); // argc=4; VM_00018
  L00044: vm.Stloc(0x24, 4);
  L00045: vm.Br(0x5D, 4); // branch target PC=49; relative
  L00046: vm.Ldc_I4(0x8F, 0);
  L00047: vm.Stloc(0x24, 4);
  L00048: vm.Br(0x5D, 1); // branch target PC=49; relative
  L00049: vm.Ldloc(0x48, 4);
  L00050: vm.Ret(0xAD, 1);
}
