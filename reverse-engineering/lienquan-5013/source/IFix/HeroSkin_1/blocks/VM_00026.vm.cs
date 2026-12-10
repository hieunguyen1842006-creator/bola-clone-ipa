// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00026(VmState vm) {
  L00000: vm.StackSpace(0x92, 1048580);
  L00001: vm.Ldarg(0xA4, 0);
  L00002: vm.Ldfld(0xA7, 133); // field[133] = m_refFightForm; declaringType=179
  L00003: vm.CallExtern(0x7A, 66016); // argc=1; method[480] = Assets.Scripts.GameSystem.FightForm::GetSkillBtnFormScript()
  L00004: vm.Stloc(0x24, 0);
  L00005: vm.Ldnull(0x75, 0);
  L00006: vm.Ldloc(0x48, 0);
  L00007: vm.CallExtern(0x7A, 131127); // argc=2; method[55] = UnityEngine.Object::op_Equality(UnityEngine.Object, UnityEngine.Object)
  L00008: vm.Brfalse(0x86, 6); // branch target PC=14; relative
  L00009: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00010: vm.Ldstr(0x27, 98); // string[98] = "PresonalButton::RefreshPersonalButtonForSkillButton:: Failed, _formSkillBtnScript is null"
  L00011: vm.CallExtern(0x7A, 131125); // argc=2; method[53] = bq.log::error(System.String)
  L00012: vm.Pop(0x80, 0);
  L00013: vm.Ret(0xAD, 0);
  L00014: vm.Ldarg(0xA4, 0);
  L00015: vm.Ldfld(0xA7, 133); // field[133] = m_refFightForm; declaringType=179
  L00016: vm.Callvirt(0x8A, 65563); // argc=1; VM_00027
  L00017: vm.Dup(0x90, 0);
  L00018: vm.Ldc_I4(0x8F, 0);
  L00019: vm.CallExtern(0x7A, 131553); // argc=2; method[481] = Assets.Scripts.GameSystem.CSkillButtonManager::GetButton(SkillSlotType)
  L00020: vm.Stloc(0x24, 1);
  L00021: vm.Ldarg(0xA4, 0);
  L00022: vm.Ldloc(0x48, 1);
  L00023: vm.Ldarg(0xA4, 1);
  L00024: vm.CallExtern(0x7A, 197090); // argc=3; method[482] = Assets.Scripts.GameSystem.PersonalButton::RefreshPersonalButtonForSkillButton(Assets.Scripts.GameSystem.SkillButton, System.Boolean)
  L00025: vm.Ldarg(0xA4, 1);
  L00026: vm.Brfalse(0x86, 4); // branch target PC=30; relative
  L00027: vm.Ldloc(0x48, 1);
  L00028: vm.Ldc_I4(0x8F, 1);
  L00029: vm.CallExtern(0x7A, 131555); // argc=2; method[483] = Assets.Scripts.GameSystem.SkillButton::PreloadPersonalButton(System.Boolean)
  L00030: vm.Dup(0x90, 0);
  L00031: vm.Ldloc(0x48, 0);
  L00032: vm.Ldc_I4(0x8F, 8);
  L00033: vm.CallExtern(0x7A, 197092); // argc=3; method[484] = Assets.Scripts.GameSystem.CSkillButtonManager::GetAttackButton(Assets.Scripts.UI.OLDSYS_CUIFormScript, Assets.Scripts.GameSystem.enSkillButtonFormWidget)
  L00034: vm.Stloc(0x24, 2);
  L00035: vm.Ldarg(0xA4, 0);
  L00036: vm.Ldloc(0x48, 2);
  L00037: vm.Ldarg(0xA4, 1);
  L00038: vm.CallExtern(0x7A, 197093); // argc=3; method[485] = Assets.Scripts.GameSystem.PersonalButton::RefreshPersonalButtonForSkillButton(Assets.Scripts.GameSystem.AttackButton, System.Boolean)
  L00039: vm.Dup(0x90, 0);
  L00040: vm.Ldloc(0x48, 0);
  L00041: vm.Ldc_I4(0x8F, 15);
  L00042: vm.CallExtern(0x7A, 197092); // argc=3; method[484] = Assets.Scripts.GameSystem.CSkillButtonManager::GetAttackButton(Assets.Scripts.UI.OLDSYS_CUIFormScript, Assets.Scripts.GameSystem.enSkillButtonFormWidget)
  L00043: vm.Stloc(0x24, 3);
  L00044: vm.Ldarg(0xA4, 0);
  L00045: vm.Ldloc(0x48, 3);
  L00046: vm.Ldarg(0xA4, 1);
  L00047: vm.CallExtern(0x7A, 197093); // argc=3; method[485] = Assets.Scripts.GameSystem.PersonalButton::RefreshPersonalButtonForSkillButton(Assets.Scripts.GameSystem.AttackButton, System.Boolean)
  L00048: vm.Dup(0x90, 0);
  L00049: vm.Ldloc(0x48, 0);
  L00050: vm.Ldc_I4(0x8F, 16);
  L00051: vm.CallExtern(0x7A, 197092); // argc=3; method[484] = Assets.Scripts.GameSystem.CSkillButtonManager::GetAttackButton(Assets.Scripts.UI.OLDSYS_CUIFormScript, Assets.Scripts.GameSystem.enSkillButtonFormWidget)
  L00052: vm.Stloc(0x24, 4);
  L00053: vm.Ldarg(0xA4, 0);
  L00054: vm.Ldloc(0x48, 4);
  L00055: vm.Ldarg(0xA4, 1);
  L00056: vm.CallExtern(0x7A, 197093); // argc=3; method[485] = Assets.Scripts.GameSystem.PersonalButton::RefreshPersonalButtonForSkillButton(Assets.Scripts.GameSystem.AttackButton, System.Boolean)
  L00057: vm.Dup(0x90, 0);
  L00058: vm.Ldloc(0x48, 0);
  L00059: vm.Ldc_I4(0x8F, 18);
  L00060: vm.CallExtern(0x7A, 197092); // argc=3; method[484] = Assets.Scripts.GameSystem.CSkillButtonManager::GetAttackButton(Assets.Scripts.UI.OLDSYS_CUIFormScript, Assets.Scripts.GameSystem.enSkillButtonFormWidget)
  L00061: vm.Stloc(0x24, 5);
  L00062: vm.Ldarg(0xA4, 0);
  L00063: vm.Ldloc(0x48, 5);
  L00064: vm.Ldarg(0xA4, 1);
  L00065: vm.CallExtern(0x7A, 197093); // argc=3; method[485] = Assets.Scripts.GameSystem.PersonalButton::RefreshPersonalButtonForSkillButton(Assets.Scripts.GameSystem.AttackButton, System.Boolean)
  L00066: vm.Dup(0x90, 0);
  L00067: vm.Ldc_I4(0x8F, 1);
  L00068: vm.CallExtern(0x7A, 131553); // argc=2; method[481] = Assets.Scripts.GameSystem.CSkillButtonManager::GetButton(SkillSlotType)
  L00069: vm.Stloc(0x24, 6);
  L00070: vm.Ldarg(0xA4, 0);
  L00071: vm.Ldloc(0x48, 6);
  L00072: vm.Ldarg(0xA4, 1);
  L00073: vm.CallExtern(0x7A, 197090); // argc=3; method[482] = Assets.Scripts.GameSystem.PersonalButton::RefreshPersonalButtonForSkillButton(Assets.Scripts.GameSystem.SkillButton, System.Boolean)
  L00074: vm.Dup(0x90, 0);
  L00075: vm.Ldc_I4(0x8F, 2);
  L00076: vm.CallExtern(0x7A, 131553); // argc=2; method[481] = Assets.Scripts.GameSystem.CSkillButtonManager::GetButton(SkillSlotType)
  L00077: vm.Stloc(0x24, 7);
  L00078: vm.Ldarg(0xA4, 0);
  L00079: vm.Ldloc(0x48, 7);
  L00080: vm.Ldarg(0xA4, 1);
  L00081: vm.CallExtern(0x7A, 197090); // argc=3; method[482] = Assets.Scripts.GameSystem.PersonalButton::RefreshPersonalButtonForSkillButton(Assets.Scripts.GameSystem.SkillButton, System.Boolean)
  L00082: vm.Dup(0x90, 0);
  L00083: vm.Ldc_I4(0x8F, 3);
  L00084: vm.CallExtern(0x7A, 131553); // argc=2; method[481] = Assets.Scripts.GameSystem.CSkillButtonManager::GetButton(SkillSlotType)
  L00085: vm.Stloc(0x24, 8);
  L00086: vm.Ldarg(0xA4, 0);
  L00087: vm.Ldloc(0x48, 8);
  L00088: vm.Ldarg(0xA4, 1);
  L00089: vm.CallExtern(0x7A, 197090); // argc=3; method[482] = Assets.Scripts.GameSystem.PersonalButton::RefreshPersonalButtonForSkillButton(Assets.Scripts.GameSystem.SkillButton, System.Boolean)
  L00090: vm.Dup(0x90, 0);
  L00091: vm.Ldc_I4(0x8F, 13);
  L00092: vm.CallExtern(0x7A, 131553); // argc=2; method[481] = Assets.Scripts.GameSystem.CSkillButtonManager::GetButton(SkillSlotType)
  L00093: vm.Stloc(0x24, 9);
  L00094: vm.Ldarg(0xA4, 0);
  L00095: vm.Ldloc(0x48, 9);
  L00096: vm.Ldarg(0xA4, 1);
  L00097: vm.CallExtern(0x7A, 197090); // argc=3; method[482] = Assets.Scripts.GameSystem.PersonalButton::RefreshPersonalButtonForSkillButton(Assets.Scripts.GameSystem.SkillButton, System.Boolean)
  L00098: vm.Dup(0x90, 0);
  L00099: vm.Ldc_I4(0x8F, 4);
  L00100: vm.CallExtern(0x7A, 131553); // argc=2; method[481] = Assets.Scripts.GameSystem.CSkillButtonManager::GetButton(SkillSlotType)
  L00101: vm.Stloc(0x24, 10);
  L00102: vm.Ldarg(0xA4, 0);
  L00103: vm.Ldloc(0x48, 10);
  L00104: vm.Ldarg(0xA4, 1);
  L00105: vm.CallExtern(0x7A, 197090); // argc=3; method[482] = Assets.Scripts.GameSystem.PersonalButton::RefreshPersonalButtonForSkillButton(Assets.Scripts.GameSystem.SkillButton, System.Boolean)
  L00106: vm.Dup(0x90, 0);
  L00107: vm.Ldc_I4(0x8F, 5);
  L00108: vm.CallExtern(0x7A, 131553); // argc=2; method[481] = Assets.Scripts.GameSystem.CSkillButtonManager::GetButton(SkillSlotType)
  L00109: vm.Stloc(0x24, 11);
  L00110: vm.Ldarg(0xA4, 0);
  L00111: vm.Ldloc(0x48, 11);
  L00112: vm.Ldarg(0xA4, 1);
  L00113: vm.CallExtern(0x7A, 197090); // argc=3; method[482] = Assets.Scripts.GameSystem.PersonalButton::RefreshPersonalButtonForSkillButton(Assets.Scripts.GameSystem.SkillButton, System.Boolean)
  L00114: vm.Dup(0x90, 0);
  L00115: vm.Ldc_I4(0x8F, 6);
  L00116: vm.CallExtern(0x7A, 131553); // argc=2; method[481] = Assets.Scripts.GameSystem.CSkillButtonManager::GetButton(SkillSlotType)
  L00117: vm.Stloc(0x24, 12);
  L00118: vm.Ldarg(0xA4, 0);
  L00119: vm.Ldloc(0x48, 12);
  L00120: vm.Ldarg(0xA4, 1);
  L00121: vm.CallExtern(0x7A, 197090); // argc=3; method[482] = Assets.Scripts.GameSystem.PersonalButton::RefreshPersonalButtonForSkillButton(Assets.Scripts.GameSystem.SkillButton, System.Boolean)
  L00122: vm.Dup(0x90, 0);
  L00123: vm.Ldc_I4(0x8F, 9);
  L00124: vm.CallExtern(0x7A, 131553); // argc=2; method[481] = Assets.Scripts.GameSystem.CSkillButtonManager::GetButton(SkillSlotType)
  L00125: vm.Stloc(0x24, 13);
  L00126: vm.Ldarg(0xA4, 0);
  L00127: vm.Ldloc(0x48, 13);
  L00128: vm.Ldarg(0xA4, 1);
  L00129: vm.CallExtern(0x7A, 197090); // argc=3; method[482] = Assets.Scripts.GameSystem.PersonalButton::RefreshPersonalButtonForSkillButton(Assets.Scripts.GameSystem.SkillButton, System.Boolean)
  L00130: vm.Dup(0x90, 0);
  L00131: vm.Ldc_I4(0x8F, 11);
  L00132: vm.CallExtern(0x7A, 131553); // argc=2; method[481] = Assets.Scripts.GameSystem.CSkillButtonManager::GetButton(SkillSlotType)
  L00133: vm.Stloc(0x24, 14);
  L00134: vm.Ldarg(0xA4, 0);
  L00135: vm.Ldloc(0x48, 14);
  L00136: vm.Ldarg(0xA4, 1);
  L00137: vm.CallExtern(0x7A, 197090); // argc=3; method[482] = Assets.Scripts.GameSystem.PersonalButton::RefreshPersonalButtonForSkillButton(Assets.Scripts.GameSystem.SkillButton, System.Boolean)
  L00138: vm.Ldc_I4(0x8F, 15);
  L00139: vm.CallExtern(0x7A, 131553); // argc=2; method[481] = Assets.Scripts.GameSystem.CSkillButtonManager::GetButton(SkillSlotType)
  L00140: vm.Stloc(0x24, 15);
  L00141: vm.Ldarg(0xA4, 0);
  L00142: vm.Ldloc(0x48, 15);
  L00143: vm.Ldarg(0xA4, 1);
  L00144: vm.CallExtern(0x7A, 197090); // argc=3; method[482] = Assets.Scripts.GameSystem.PersonalButton::RefreshPersonalButtonForSkillButton(Assets.Scripts.GameSystem.SkillButton, System.Boolean)
  L00145: vm.Ret(0xAD, 0);
}
