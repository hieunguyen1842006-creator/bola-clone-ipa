// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00028(VmState vm) {
  L00000: vm.StackSpace(0x92, 262148);
  L00001: vm.CallExtern(0x7A, 486); // argc=0; method[486] = Singleton`1[[Assets.Scripts.GameLogic.BattleLogic::GetInstance()
  L00002: vm.Dup(0x90, 0);
  L00003: vm.Brtrue(0x7F, 4); // branch target PC=7; relative
  L00004: vm.Pop(0x80, 0);
  L00005: vm.Ldnull(0x75, 0);
  L00006: vm.Br(0x5D, 2); // branch target PC=8; relative
  L00007: vm.CallExtern(0x7A, 66023); // argc=1; method[487] = Assets.Scripts.GameLogic.BattleLogic::GetCurLvelContext()
  L00008: vm.Stloc(0x24, 0);
  L00009: vm.Ldloc(0x48, 0);
  L00010: vm.Brfalse(0x86, 5); // branch target PC=15; relative
  L00011: vm.Ldloc(0x48, 0);
  L00012: vm.Ldfld(0xA7, 135); // field[135] = SeasonSurfingSwitch; declaringType=193
  L00013: vm.Ldc_I4(0x8F, 1);
  L00014: vm.Beq(0x6E, 2); // branch target PC=16; relative
  L00015: vm.Ret(0xAD, 0);
  L00016: vm.Ldarga(0x08, 1);
  L00017: vm.CallExtern(0x7A, 66024); // argc=1; method[488] = PoolObjHandle`1[[Kyrios.Actor.ActorLinker::get_HasValue()
  L00018: vm.Brfalse(0x86, 5); // branch target PC=23; relative
  L00019: vm.Ldarga(0x08, 1);
  L00020: vm.CallExtern(0x7A, 66025); // argc=1; method[489] = PoolObjHandle`1[[Kyrios.Actor.ActorLinker::get_handle()
  L00021: vm.Ldfld(0xA7, 136); // field[136] = SkillControl; declaringType=195
  L00022: vm.Brtrue(0x7F, 2); // branch target PC=24; relative
  L00023: vm.Ret(0xAD, 0);
  L00024: vm.Ldarga(0x08, 1);
  L00025: vm.CallExtern(0x7A, 66026); // argc=1; method[490] = PoolObjHandle`1[[Kyrios.Actor.ActorLinker::get_handle()
  L00026: vm.Ldfld(0xA7, 136); // field[136] = SkillControl; declaringType=195
  L00027: vm.Ldc_I4(0x8F, 12);
  L00028: vm.CallExtern(0x7A, 131563); // argc=2; method[491] = Assets.Scripts.GameLogic.SkillComponent::GetSkillSlot(SkillSlotType)
  L00029: vm.Stloc(0x24, 1);
  L00030: vm.Ldloc(0x48, 1);
  L00031: vm.Brtrue(0x7F, 2); // branch target PC=33; relative
  L00032: vm.Ret(0xAD, 0);
  L00033: vm.Ldarg(0xA4, 0);
  L00034: vm.Call(0x2D, 65563); // argc=1; VM_00027
  L00035: vm.Brtrue(0x7F, 3); // branch target PC=38; relative
  L00036: vm.Ldnull(0x75, 0);
  L00037: vm.Br(0x5D, 5); // branch target PC=42; relative
  L00038: vm.Ldarg(0xA4, 0);
  L00039: vm.Call(0x2D, 65563); // argc=1; VM_00027
  L00040: vm.Ldc_I4(0x8F, 12);
  L00041: vm.CallExtern(0x7A, 131553); // argc=2; method[481] = Assets.Scripts.GameSystem.CSkillButtonManager::GetButton(SkillSlotType)
  L00042: vm.Stloc(0x24, 2);
  L00043: vm.Ldloc(0x48, 2);
  L00044: vm.Brfalse(0x86, 4); // branch target PC=48; relative
  L00045: vm.Ldloc(0x48, 2);
  L00046: vm.Ldfld(0xA7, 137); // field[137] = bDeactiveFlag; declaringType=186
  L00047: vm.Br(0x5D, 2); // branch target PC=49; relative
  L00048: vm.Ldc_I4(0x8F, 0);
  L00049: vm.Stloc(0x24, 3);
  L00050: vm.Ldloc(0x48, 1);
  L00051: vm.CallExtern(0x7A, 66028); // argc=1; method[492] = Assets.Scripts.GameLogic.SkillSlot::get_IsHide()
  L00052: vm.Brtrue(0x7F, 4); // branch target PC=56; relative
  L00053: vm.Ldloc(0x48, 3);
  L00054: vm.Brtrue(0x7F, 2); // branch target PC=56; relative
  L00055: vm.Ret(0xAD, 0);
  L00056: vm.Ldarg(0xA4, 0);
  L00057: vm.Ldc_I4(0x8F, 12);
  L00058: vm.Ldc_I4(0x8F, 0);
  L00059: vm.Ldc_I4(0x8F, 0);
  L00060: vm.CallExtern(0x7A, 262637); // argc=4; method[493] = Assets.Scripts.GameSystem.FightForm::OnSkillSlotStatusChange(System.Int32, System.Boolean, System.Boolean)
  L00061: vm.Ret(0xAD, 0);
}
