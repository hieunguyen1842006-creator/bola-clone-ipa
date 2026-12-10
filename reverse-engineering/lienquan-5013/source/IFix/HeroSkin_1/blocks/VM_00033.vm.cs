// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00033(VmState vm) {
  L00000: vm.StackSpace(0x92, 131089);
  L00001: vm.Ldc_I4(0x8F, 24855);
  L00002: vm.CallExtern(0x7A, 65540); // argc=1; method[4] = bq.TsHotfixCommonHelper::CheckNeedHot(System.Int32)
  L00003: vm.Brfalse(0x86, 23); // branch target PC=26; relative
  L00004: vm.Ldc_I4(0x8F, 24855);
  L00005: vm.Ldloca(0x0D, 0);
  L00006: vm.Ldloca(0x0D, 1);
  L00007: vm.Ldarg(0xA4, 0);
  L00008: vm.Ldstr(0x27, 3); // string[3] = "o"
  L00009: vm.Ldarg(0xA4, 1);
  L00010: vm.Ldnull(0x75, 0);
  L00011: vm.Ldnull(0x75, 0);
  L00012: vm.Ldnull(0x75, 0);
  L00013: vm.Ldnull(0x75, 0);
  L00014: vm.Ldnull(0x75, 0);
  L00015: vm.Ldnull(0x75, 0);
  L00016: vm.Ldnull(0x75, 0);
  L00017: vm.Ldnull(0x75, 0);
  L00018: vm.Ldnull(0x75, 0);
  L00019: vm.Ldnull(0x75, 0);
  L00020: vm.Ldnull(0x75, 0);
  L00021: vm.CallExtern(0x7A, 1114126); // argc=17; method[14] = bq.TsHotfixCommonHelper::TryExecuteHotUpdateUnsafe(System.Int32, System.Boolean&, System.Object&, System.Object, System.String, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object)
  L00022: vm.Brfalse(0x86, 4); // branch target PC=26; relative
  L00023: vm.Ldloc(0x48, 0);
  L00024: vm.Brfalse(0x86, 2); // branch target PC=26; relative
  L00025: vm.Ret(0xAD, 0);
  L00026: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00027: vm.Ldstr(0x27, 127); // string[127] = "[WaitEmailLogic] [Compliance] EnterGame scene:{0}"
  L00028: vm.Ldarg(0xA4, 0);
  L00029: vm.Ldfld(0xA7, 166); // field[166] = m_complianceScene; declaringType=229
  L00030: vm.CallExtern(0x7A, 65544); // argc=1; method[8] = bq.impl.param_wrapper::op_Implicit(System.Int32)
  L00031: vm.CallExtern(0x7A, 196652); // argc=3; method[44] = bq.log::info(System.String, bq.impl.param_wrapper)
  L00032: vm.Pop(0x80, 0);
  L00033: vm.Ret(0xAD, 0);
}
