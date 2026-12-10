// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00023(VmState vm) {
  L00000: vm.StackSpace(0x92, 327700);
  L00001: vm.Ldc_I4(0x8F, 18402);
  L00002: vm.CallExtern(0x7A, 65540); // argc=1; method[4] = bq.TsHotfixCommonHelper::CheckNeedHot(System.Int32)
  L00003: vm.Brfalse(0x86, 29); // branch target PC=32; relative
  L00004: vm.Ldc_I4(0x8F, 18402);
  L00005: vm.Ldloca(0x0D, 2);
  L00006: vm.Ldloca(0x0D, 3);
  L00007: vm.Ldarg(0xA4, 0);
  L00008: vm.Ldstr(0x27, 78); // string[78] = "bib"
  L00009: vm.Ldarga(0x08, 1);
  L00010: vm.Conv_U(0x25, 0);
  L00011: vm.Ldarga(0x08, 2);
  L00012: vm.Conv_U(0x25, 0);
  L00013: vm.Ldarga(0x08, 3);
  L00014: vm.Conv_U(0x25, 0);
  L00015: vm.Ldnull(0x75, 0);
  L00016: vm.Ldnull(0x75, 0);
  L00017: vm.Ldnull(0x75, 0);
  L00018: vm.Ldnull(0x75, 0);
  L00019: vm.Ldnull(0x75, 0);
  L00020: vm.Ldnull(0x75, 0);
  L00021: vm.Ldnull(0x75, 0);
  L00022: vm.Ldnull(0x75, 0);
  L00023: vm.Ldnull(0x75, 0);
  L00024: vm.Ldnull(0x75, 0);
  L00025: vm.Ldnull(0x75, 0);
  L00026: vm.Ldnull(0x75, 0);
  L00027: vm.CallExtern(0x7A, 1310970); // argc=20; method[250] = bq.TsHotfixCommonHelper::TryExecuteHotUpdateUnsafe(System.Int32, System.Boolean&, System.Object&, System.Object, System.String, System.Void*, System.Void*, System.Void*, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object)
  L00028: vm.Brfalse(0x86, 4); // branch target PC=32; relative
  L00029: vm.Ldloc(0x48, 2);
  L00030: vm.Brfalse(0x86, 2); // branch target PC=32; relative
  L00031: vm.Ret(0xAD, 0);
  L00032: vm.CallExtern(0x7A, 251); // argc=0; method[251] = Singleton`1[[Assets.Scripts.UI.OLDSYS_CUIManager::GetInstance()
  L00033: vm.Ldsfld(0x3C, 125); // field[125] = PATH_INVITATION_MSG_FORM; declaringType=144
  L00034: vm.CallExtern(0x7A, 131156); // argc=2; method[84] = Assets.Scripts.UI.OLDSYS_CUIManager::GetForm(System.String)
  L00035: vm.Stloc(0x24, 0);
  L00036: vm.Ldloc(0x48, 0);
  L00037: vm.Ldnull(0x75, 0);
  L00038: vm.CallExtern(0x7A, 131127); // argc=2; method[55] = UnityEngine.Object::op_Equality(UnityEngine.Object, UnityEngine.Object)
  L00039: vm.Brfalse(0x86, 36); // branch target PC=75; relative
  L00040: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00041: vm.Ldstr(0x27, 79); // string[79] = "没有get到邀请界面form，需要open"
  L00042: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00043: vm.Pop(0x80, 0);
  L00044: vm.CallExtern(0x7A, 252); // argc=0; method[252] = Singleton`1[[Assets.Scripts.UI.OLDSYS_CUIManager::GetInstance()
  L00045: vm.Ldsfld(0x3C, 125); // field[125] = PATH_INVITATION_MSG_FORM; declaringType=144
  L00046: vm.Ldc_I4(0x8F, 0);
  L00047: vm.Ldc_I4(0x8F, 1);
  L00048: vm.Ldc_I4(0x8F, 0);
  L00049: vm.Ldnull(0x75, 0);
  L00050: vm.Ldc_I4(0x8F, 0);
  L00051: vm.Ldnull(0x75, 0);
  L00052: vm.Ldc_I4(0x8F, 0);
  L00053: vm.Ldnull(0x75, 0);
  L00054: vm.Ldc_I4(0x8F, 0);
  L00055: vm.CallExtern(0x7A, 721149); // argc=11; method[253] = Assets.Scripts.UI.OLDSYS_CUIManager::OpenForm(System.String, System.Boolean, System.Boolean, System.Boolean, Assets.Scripts.UI.FormParamBase, System.Boolean, System.String, System.Boolean, UnityEngine.GameObject, System.Int32)
  L00056: vm.Stloc(0x24, 0);
  L00057: vm.Ldloc(0x48, 0);
  L00058: vm.Ldnull(0x75, 0);
  L00059: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00060: vm.Brfalse(0x86, 19); // branch target PC=79; relative
  L00061: vm.Ldloc(0x48, 0);
  L00062: vm.CallExtern(0x7A, 65715); // argc=1; method[179] = UnityEngine.Component::get_transform()
  L00063: vm.Ldstr(0x27, 80); // string[80] = "Panel/Right_TaskPanel"
  L00064: vm.CallExtern(0x7A, 131326); // argc=2; method[254] = UnityEngine.Transform::Find(System.String)
  L00065: vm.Stloc(0x24, 4);
  L00066: vm.Ldloc(0x48, 4);
  L00067: vm.Ldnull(0x75, 0);
  L00068: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00069: vm.Brfalse(0x86, 10); // branch target PC=79; relative
  L00070: vm.Ldloc(0x48, 4);
  L00071: vm.CallExtern(0x7A, 65598); // argc=1; method[62] = UnityEngine.Component::get_gameObject()
  L00072: vm.Ldc_I4(0x8F, 0);
  L00073: vm.CallExtern(0x7A, 131133); // argc=2; method[61] = GameObjectExtension::CustomSetActive(UnityEngine.GameObject, System.Boolean)
  L00074: vm.Br(0x5D, 5); // branch target PC=79; relative
  L00075: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00076: vm.Ldstr(0x27, 81); // string[81] = "已经get到了邀请界面form，无需open"
  L00077: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00078: vm.Pop(0x80, 0);
  L00079: vm.Newobj(0x49, 255); // argc=0; method[255] = System.Collections.Generic.Dictionary`2[[System.String::.ctor()
  L00080: vm.Dup(0x90, 0);
  L00081: vm.Ldstr(0x27, 82); // string[82] = "type"
  L00082: vm.Ldstr(0x27, 83); // string[83] = "OpenInvitationForm"
  L00083: vm.CallExtern(0x7A, 196864); // argc=3; method[256] = System.Collections.Generic.Dictionary`2[[System.String::set_Item(System.String, System.Object)
  L00084: vm.CallExtern(0x7A, 65793); // argc=1; method[257] = NGame.MiniJSON.Json::Serialize(System.Object)
  L00085: vm.Stloc(0x24, 1);
  L00086: vm.CallExtern(0x7A, 258); // argc=0; method[258] = com.tencent.pandora.Pandora::get_Instance()
  L00087: vm.Ldloc(0x48, 1);
  L00088: vm.CallExtern(0x7A, 131331); // argc=2; method[259] = com.tencent.pandora.Pandora::DoJson(System.String)
  L00089: vm.Ldarg(0xA4, 0);
  L00090: vm.Ldarg(0xA4, 1);
  L00091: vm.Ldarg(0xA4, 2);
  L00092: vm.Ldarg(0xA4, 3);
  L00093: vm.CallExtern(0x7A, 262404); // argc=4; method[260] = Assets.Scripts.GameSystem.CInviteSystem::RefreshInvitationForm(System.Boolean, System.Int32, System.Boolean)
  L00094: vm.Ret(0xAD, 0);
}
