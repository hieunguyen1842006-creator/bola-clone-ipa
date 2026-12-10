// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00007(VmState vm) {
  L00000: vm.StackSpace(0x92, 196626);
  L00001: vm.Ldc_I4(0x8F, 26104);
  L00002: vm.CallExtern(0x7A, 65540); // argc=1; method[4] = bq.TsHotfixCommonHelper::CheckNeedHot(System.Int32)
  L00003: vm.Brfalse(0x86, 25); // branch target PC=28; relative
  L00004: vm.Ldc_I4(0x8F, 26104);
  L00005: vm.Ldloca(0x0D, 1);
  L00006: vm.Ldloca(0x0D, 2);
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
  L00025: vm.Ldloc(0x48, 1);
  L00026: vm.Brfalse(0x86, 2); // branch target PC=28; relative
  L00027: vm.Ret(0xAD, 0);
  L00028: vm.Ldarg(0xA4, 0);
  L00029: vm.Ldfld(0xA7, 29); // field[29] = ListHostHeroInfo; declaringType=42
  L00030: vm.Ldnull(0x75, 0);
  L00031: vm.CallExtern(0x7A, 131127); // argc=2; method[55] = UnityEngine.Object::op_Equality(UnityEngine.Object, UnityEngine.Object)
  L00032: vm.Brfalse(0x86, 2); // branch target PC=34; relative
  L00033: vm.Ret(0xAD, 0);
  L00034: vm.Ldarg(0xA4, 1);
  L00035: vm.Brtrue(0x7F, 3); // branch target PC=38; relative
  L00036: vm.Ldstr(0x27, 24); // string[24] = "NoTask"
  L00037: vm.Br(0x5D, 2); // branch target PC=39; relative
  L00038: vm.Ldstr(0x27, 25); // string[25] = "WithTask"
  L00039: vm.Stloc(0x24, 0);
  L00040: vm.Ldloc(0x48, 0);
  L00041: vm.Ldarg(0xA4, 0);
  L00042: vm.Ldfld(0xA7, 30); // field[30] = listRectTransformStatus; declaringType=42
  L00043: vm.CallExtern(0x7A, 65592); // argc=1; method[56] = Assets.Scripts.UI.CUIStatus`1[[Assets.Scripts.UI.CUIRectTransformStatus+StatusData::get_CurrentStatus()
  L00044: vm.Ldfld(0xA7, 31); // field[31] = key; declaringType=45
  L00045: vm.CallExtern(0x7A, 131091); // argc=2; method[19] = System.String::op_Equality(System.String, System.String)
  L00046: vm.Brfalse(0x86, 2); // branch target PC=48; relative
  L00047: vm.Ret(0xAD, 0);
  L00048: vm.Ldarg(0xA4, 0);
  L00049: vm.Ldfld(0xA7, 30); // field[30] = listRectTransformStatus; declaringType=42
  L00050: vm.Ldloc(0x48, 0);
  L00051: vm.Ldc_I4(0x8F, 0);
  L00052: vm.CallExtern(0x7A, 196665); // argc=3; method[57] = Assets.Scripts.UI.CUIStatus`1[[Assets.Scripts.UI.CUIRectTransformStatus+StatusData::SetStatus(System.String, System.Boolean)
  L00053: vm.Ldarg(0xA4, 0);
  L00054: vm.Ldfld(0xA7, 32); // field[32] = HeroListScript; declaringType=42
  L00055: vm.Ldnull(0x75, 0);
  L00056: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00057: vm.Brfalse(0x86, 4); // branch target PC=61; relative
  L00058: vm.Ldarg(0xA4, 0);
  L00059: vm.Ldfld(0xA7, 32); // field[32] = HeroListScript; declaringType=42
  L00060: vm.CallExtern(0x7A, 65594); // argc=1; method[58] = Assets.Scripts.UI.UIList::ResetScrollAreaSize()
  L00061: vm.Ret(0xAD, 0);
}
