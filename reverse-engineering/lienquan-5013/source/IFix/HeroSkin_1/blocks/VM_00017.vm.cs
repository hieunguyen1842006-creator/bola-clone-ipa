// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00017(VmState vm) {
  L00000: vm.StackSpace(0x92, 65541);
  L00001: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00002: vm.Ldstr(0x27, 53); // string[53] = "[CMatchingSystem] MatchingConfirmHolidayBG 资源加载 完成/失败 通用回调"
  L00003: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00004: vm.Pop(0x80, 0);
  L00005: vm.Ldarg(0xA4, 0);
  L00006: vm.Ldfld(0xA7, -1);
  L00007: vm.Ldnull(0x75, 0);
  L00008: vm.Ldc_I4(0x8F, 0);
  L00009: vm.Ldc_I4(0x8F, 0);
  L00010: vm.Ldc_I4(0x8F, 0);
  L00011: vm.CallExtern(0x7A, 327801); // argc=5; method[121] = Assets.Scripts.GameSystem.CMatchingSystem::SetMatchingConfirmTitle(Assets.Scripts.UI.OLDSYS_CUIFormScript, System.Boolean, System.Boolean, System.Boolean)
  L00012: vm.Ldc_I4(0x8F, 0);
  L00013: vm.CallExtern(0x7A, 65658); // argc=1; method[122] = Assets.Scripts.GameSystem.CMatchingSystem::GetMatchingConfirmBoxHolidayView(System.Boolean)
  L00014: vm.Stloc(0x24, 0);
  L00015: vm.Ldloc(0x48, 0);
  L00016: vm.Ldnull(0x75, 0);
  L00017: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00018: vm.Brfalse(0x86, 11); // branch target PC=29; relative
  L00019: vm.Ldloc(0x48, 0);
  L00020: vm.Ldarg(0xA4, 0);
  L00021: vm.Ldfld(0xA7, -2);
  L00022: vm.Ldarg(0xA4, 0);
  L00023: vm.Ldfld(0xA7, -3);
  L00024: vm.Ldarg(0xA4, 0);
  L00025: vm.Ldflda(0x22, -4);
  L00026: vm.Ldarg(0xA4, 0);
  L00027: vm.Ldfld(0xA7, -5);
  L00028: vm.CallExtern(0x7A, 327803); // argc=5; method[123] = Assets.Scripts.GameSystem.MatchingConfirmBoxHolidayView::InitHeroCampListInfo(Assets.Scripts.UI.OLDSYS_CUIFormScript, System.Int32, Assets.Scripts.GameSystem.RoomInfo&, System.Int32)
  L00029: vm.Ret(0xAD, 0);
}
