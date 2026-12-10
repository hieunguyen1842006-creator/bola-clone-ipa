// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00001(VmState vm) {
  L00000: vm.StackSpace(0x92, 131090);
  L00001: vm.Ldc_I4(0x8F, 23426);
  L00002: vm.CallExtern(0x7A, 65540); // argc=1; method[4] = bq.TsHotfixCommonHelper::CheckNeedHot(System.Int32)
  L00003: vm.Brfalse(0x86, 25); // branch target PC=28; relative
  L00004: vm.Ldc_I4(0x8F, 23426);
  L00005: vm.Ldloca(0x0D, 0);
  L00006: vm.Ldloca(0x0D, 1);
  L00007: vm.Ldarg(0xA4, 0);
  L00008: vm.Ldstr(0x27, 1); // string[1] = "b"
  L00009: vm.Ldarga(0x08, 1);
  L00010: vm.Conv_U(0x25, 0);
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
  L00021: vm.Ldnull(0x75, 0);
  L00022: vm.Ldnull(0x75, 0);
  L00023: vm.CallExtern(0x7A, 1179653); // argc=18; method[5] = bq.TsHotfixCommonHelper::TryExecuteHotUpdateUnsafe(System.Int32, System.Boolean&, System.Object&, System.Object, System.String, System.Void*, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object)
  L00024: vm.Brfalse(0x86, 4); // branch target PC=28; relative
  L00025: vm.Ldloc(0x48, 0);
  L00026: vm.Brfalse(0x86, 2); // branch target PC=28; relative
  L00027: vm.Ret(0xAD, 0);
  L00028: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00029: vm.Ldstr(0x27, 2); // string[2] = "[PaiLianTrace] ClearAllData isLogout={0} BattleListCount(before)={1}"
  L00030: vm.Ldarg(0xA4, 1);
  L00031: vm.CallExtern(0x7A, 65542); // argc=1; method[6] = bq.impl.param_wrapper::op_Implicit(System.Boolean)
  L00032: vm.Ldarg(0xA4, 0);
  L00033: vm.Ldfld(0xA7, 1); // field[1] = m_BattleToLobbyTipMessageBoxEventList; declaringType=15
  L00034: vm.CallExtern(0x7A, 65543); // argc=1; method[7] = ListViewBase::get_Count()
  L00035: vm.CallExtern(0x7A, 65544); // argc=1; method[8] = bq.impl.param_wrapper::op_Implicit(System.Int32)
  L00036: vm.CallExtern(0x7A, 262153); // argc=4; method[9] = bq.log::info(System.String, bq.impl.param_wrapper, bq.impl.param_wrapper)
  L00037: vm.Pop(0x80, 0);
  L00038: vm.Ldarg(0xA4, 1);
  L00039: vm.Brfalse(0x86, 7); // branch target PC=46; relative
  L00040: vm.Ldarg(0xA4, 0);
  L00041: vm.Ldc_I4(0x8F, 0);
  L00042: vm.Stfld(0x4B, 2); // field[2] = HasRsp; declaringType=15
  L00043: vm.Ldarg(0xA4, 0);
  L00044: vm.Ldfld(0xA7, 3); // field[3] = m_PriorityConfigItemMap; declaringType=15
  L00045: vm.CallExtern(0x7A, 65546); // argc=1; method[10] = DictionaryView`2[[System.String::Clear()
  L00046: vm.CallExtern(0x7A, 11); // argc=0; method[11] = Singleton`1[[Assets.Scripts.GameSystem.CLobbySystem::get_instance()
  L00047: vm.CallExtern(0x7A, 65548); // argc=1; method[12] = Assets.Scripts.GameSystem.CLobbySystem::ResetOpenTipsData()
  L00048: vm.Ldarg(0xA4, 0);
  L00049: vm.CallExtern(0x7A, 65549); // argc=1; method[13] = Assets.Scripts.UI.EventPatchManager::ResetState()
  L00050: vm.Ret(0xAD, 0);
}
