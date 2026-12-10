// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00000(VmState vm) {
  L00000: vm.StackSpace(0x92, 131074);
  L00001: vm.Ldarg(0xA4, 0);
  L00002: vm.CallExtern(0x7A, 65536); // argc=1; method[0] = Assets.Scripts.GameSystem.CUIHeroSelectChatControlWindow::SetShowType()
  L00003: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=3
  L00004: vm.Ldstr(0x27, 0); // string[0] = "--------------------Modify Auto order!"
  L00005: vm.CallExtern(0x7A, 131073); // argc=2; method[1] = bq.log::info(System.String)
  L00006: vm.Pop(0x80, 0);
  L00007: vm.Ldarg(0xA4, 0);
  L00008: vm.CallExtern(0x7A, 65538); // argc=1; method[2] = UnityEngine.Component::get_transform()
  L00009: vm.Ldstr(0x27, 1); // string[1] = "BanpickHeroSelectPanelRoot/SoldierSkinSendPanel/SubContainer"
  L00010: vm.CallExtern(0x7A, 131075); // argc=2; method[3] = UnityEngine.Transform::Find(System.String)
  L00011: vm.Stloc(0x24, 0);
  L00012: vm.Ldloc(0x48, 0);
  L00013: vm.Ldnull(0x75, 0);
  L00014: vm.CallExtern(0x7A, 131076); // argc=2; method[4] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00015: vm.Brfalse(0x86, 5); // branch target PC=20; relative
  L00016: vm.Ldloc(0x48, 0);
  L00017: vm.CallExtern(0x7A, 65541); // argc=1; method[5] = UnityEngine.Component::GetComponent()
  L00018: vm.Ldc_I4(0x8F, 12);
  L00019: vm.Stfld(0x4B, 1); // field[1] = iOrderValue; declaringType=10
  L00020: vm.Ldarg(0xA4, 0);
  L00021: vm.CallExtern(0x7A, 65538); // argc=1; method[2] = UnityEngine.Component::get_transform()
  L00022: vm.Ldstr(0x27, 2); // string[2] = "BanpickHeroSelectPanelRoot/SoldierSkinSendPanel/SubContainer/bg/Image/Bg"
  L00023: vm.CallExtern(0x7A, 131075); // argc=2; method[3] = UnityEngine.Transform::Find(System.String)
  L00024: vm.Stloc(0x24, 1);
  L00025: vm.Ldloc(0x48, 1);
  L00026: vm.Ldnull(0x75, 0);
  L00027: vm.CallExtern(0x7A, 131076); // argc=2; method[4] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00028: vm.Brfalse(0x86, 5); // branch target PC=33; relative
  L00029: vm.Ldloc(0x48, 1);
  L00030: vm.CallExtern(0x7A, 65542); // argc=1; method[6] = UnityEngine.Component::GetComponent()
  L00031: vm.Ldc_I4(0x8F, 13);
  L00032: vm.Stfld(0x4B, 1); // field[1] = iOrderValue; declaringType=10
  L00033: vm.Ret(0xAD, 0);
}
