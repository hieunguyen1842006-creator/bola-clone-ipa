// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00012(VmState vm) {
  L00000: vm.StackSpace(0x92, 196617);
  L00001: vm.Ldc_I4(0x8F, 26050);
  L00002: vm.CallExtern(0x7A, 65540); // argc=1; method[4] = bq.TsHotfixCommonHelper::CheckNeedHot(System.Int32)
  L00003: vm.Brfalse(0x86, 10); // branch target PC=13; relative
  L00004: vm.Ldc_I4(0x8F, 26050);
  L00005: vm.Ldloca(0x0D, 1);
  L00006: vm.Ldloca(0x0D, 2);
  L00007: vm.Ldarg(0xA4, 0);
  L00008: vm.CallExtern(0x7A, 262192); // argc=4; method[48] = bq.TsHotfixCommonHelper::TryExecuteHotUpdateUnsafe(System.Int32, System.Boolean&, System.Object&, System.Object)
  L00009: vm.Brfalse(0x86, 4); // branch target PC=13; relative
  L00010: vm.Ldloc(0x48, 1);
  L00011: vm.Brfalse(0x86, 2); // branch target PC=13; relative
  L00012: vm.Ret(0xAD, 0);
  L00013: vm.Ldarg(0xA4, 0);
  L00014: vm.Ldfld(0xA7, 55); // field[55] = m_LobbyForm; declaringType=19
  L00015: vm.Ldnull(0x75, 0);
  L00016: vm.CallExtern(0x7A, 131127); // argc=2; method[55] = UnityEngine.Object::op_Equality(UnityEngine.Object, UnityEngine.Object)
  L00017: vm.Brtrue(0x7F, 7); // branch target PC=24; relative
  L00018: vm.Ldarg(0xA4, 0);
  L00019: vm.Ldfld(0xA7, 55); // field[55] = m_LobbyForm; declaringType=19
  L00020: vm.CallExtern(0x7A, 65598); // argc=1; method[62] = UnityEngine.Component::get_gameObject()
  L00021: vm.Ldnull(0x75, 0);
  L00022: vm.CallExtern(0x7A, 131127); // argc=2; method[55] = UnityEngine.Object::op_Equality(UnityEngine.Object, UnityEngine.Object)
  L00023: vm.Brfalse(0x86, 9); // branch target PC=32; relative
  L00024: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00025: vm.Ldstr(0x27, 47); // string[47] = "[ghostban LobbySystem] PlayEnterLobbyAnim m_LobbyForm == null, return"
  L00026: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00027: vm.Pop(0x80, 0);
  L00028: vm.Ldarg(0xA4, 0);
  L00029: vm.Ldc_I4(0x8F, 1);
  L00030: vm.Stfld(0x4B, 56); // field[56] = bAlradyPlay; declaringType=19
  L00031: vm.Ret(0xAD, 0);
  L00032: vm.Ldarg(0xA4, 0);
  L00033: vm.Ldfld(0xA7, 55); // field[55] = m_LobbyForm; declaringType=19
  L00034: vm.CallExtern(0x7A, 65598); // argc=1; method[62] = UnityEngine.Component::get_gameObject()
  L00035: vm.Ldstr(0x27, 48); // string[48] = "RefreshUI"
  L00036: vm.CallExtern(0x7A, 131172); // argc=2; method[100] = Utility::FindChild(UnityEngine.GameObject, System.String)
  L00037: vm.Stloc(0x24, 0);
  L00038: vm.Ldloc(0x48, 0);
  L00039: vm.Ldnull(0x75, 0);
  L00040: vm.CallExtern(0x7A, 131127); // argc=2; method[55] = UnityEngine.Object::op_Equality(UnityEngine.Object, UnityEngine.Object)
  L00041: vm.Brfalse(0x86, 5); // branch target PC=46; relative
  L00042: vm.Ldarg(0xA4, 0);
  L00043: vm.Ldc_I4(0x8F, 1);
  L00044: vm.Stfld(0x4B, 56); // field[56] = bAlradyPlay; declaringType=19
  L00045: vm.Ret(0xAD, 0);
  L00046: vm.Ldarg(0xA4, 0);
  L00047: vm.CallExtern(0x7A, 65637); // argc=1; method[101] = Assets.Scripts.GameSystem.CLobbySystem::IsPlayEnterLobbyAnim()
  L00048: vm.Ldarg(0xA4, 0);
  L00049: vm.CallExtern(0x7A, 65638); // argc=1; method[102] = Assets.Scripts.GameSystem.CLobbySystem::SetUI50LobbyAnimGuideLable()
  L00050: vm.Brtrue(0x7F, 16); // branch target PC=66; relative
  L00051: vm.Ldloc(0x48, 0);
  L00052: vm.Ldnull(0x75, 0);
  L00053: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00054: vm.Brfalse(0x86, 4); // branch target PC=58; relative
  L00055: vm.Ldloc(0x48, 0);
  L00056: vm.Ldc_I4(0x8F, 0);
  L00057: vm.CallExtern(0x7A, 131133); // argc=2; method[61] = GameObjectExtension::CustomSetActive(UnityEngine.GameObject, System.Boolean)
  L00058: vm.Ldarg(0xA4, 0);
  L00059: vm.Ldc_I4(0x8F, 1);
  L00060: vm.Stfld(0x4B, 56); // field[56] = bAlradyPlay; declaringType=19
  L00061: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00062: vm.Ldstr(0x27, 49); // string[49] = "[ghostban LobbySystem] PlayEnterLobbyAnim PlayEnterLobbyAnim() Go == false"
  L00063: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00064: vm.Pop(0x80, 0);
  L00065: vm.Ret(0xAD, 0);
  L00066: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00067: vm.Ldstr(0x27, 50); // string[50] = "[ghostban LobbySystem] PlayEnterLobbyAnim PlayEnterLobbyAnim() Success"
  L00068: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00069: vm.Pop(0x80, 0);
  L00070: vm.Ldloc(0x48, 0);
  L00071: vm.Ldnull(0x75, 0);
  L00072: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00073: vm.Brfalse(0x86, 4); // branch target PC=77; relative
  L00074: vm.Ldloc(0x48, 0);
  L00075: vm.Ldc_I4(0x8F, 1);
  L00076: vm.CallExtern(0x7A, 131133); // argc=2; method[61] = GameObjectExtension::CustomSetActive(UnityEngine.GameObject, System.Boolean)
  L00077: vm.CallExtern(0x7A, 103); // argc=0; method[103] = Singleton`1[[Assets.Scripts.GameLogic.TLogReport.TLogReportMgr::get_instance()
  L00078: vm.Ldc_I4(0x8F, 5250);
  L00079: vm.Ldc_I4(0x8F, 0);
  L00080: vm.Ldc_I4(0x8F, 0);
  L00081: vm.Ldc_I4(0x8F, 0);
  L00082: vm.Ldstr(0x27, 30); // string[30] = ""
  L00083: vm.Ldstr(0x27, 30); // string[30] = ""
  L00084: vm.Ldstr(0x27, 30); // string[30] = ""
  L00085: vm.Ldstr(0x27, 30); // string[30] = ""
  L00086: vm.CallExtern(0x7A, 589906); // argc=9; method[82] = Assets.Scripts.GameLogic.TLogReport.TLogReportMgr::ReportCustomEvent(Assets.Scripts.GameLogic.TLogReport.TLogReportMgr+TLOG_CLIENT_CUSTOM_EVENT_ID, System.UInt32, System.UInt32, System.UInt32, System.String, System.String, System.String, System.String)
  L00087: vm.Ldarg(0xA4, 0);
  L00088: vm.Ldc_I4(0x8F, 1);
  L00089: vm.CallExtern(0x7A, 131176); // argc=2; method[104] = Assets.Scripts.GameSystem.CLobbySystem::SetEnterLobbyAnimState(System.Boolean)
  L00090: vm.CallExtern(0x7A, 105); // argc=0; method[105] = Singleton`1[[Assets.Scripts.GameSystem.CLobbySystem::GetInstance()
  L00091: vm.Ldfld(0xA7, 57); // field[57] = EnterLobbyAnimCoroutine; declaringType=19
  L00092: vm.Brtrue(0x7F, 8); // branch target PC=100; relative
  L00093: vm.CallExtern(0x7A, 106); // argc=0; method[106] = Singleton`1[[Assets.Scripts.GameSystem.CLobbySystem::GetInstance()
  L00094: vm.CallExtern(0x7A, 107); // argc=0; method[107] = MonoSingleton`1[[Assets.Scripts.Framework.GameFramework::get_instance()
  L00095: vm.Ldarg(0xA4, 0);
  L00096: vm.Ldc_R4(0x8D, 1086324736); // float = 6.0
  L00097: vm.CallExtern(0x7A, 131180); // argc=2; method[108] = Assets.Scripts.GameSystem.CLobbySystem::EnterLobbyAnimFinish(System.Single)
  L00098: vm.CallExtern(0x7A, 131181); // argc=2; method[109] = UnityEngine.MonoBehaviour::StartCoroutine(System.Collections.IEnumerator)
  L00099: vm.Stfld(0x4B, 57); // field[57] = EnterLobbyAnimCoroutine; declaringType=19
  L00100: vm.Ret(0xAD, 0);
}
