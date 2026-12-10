// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00037(VmState vm) {
  L00000: vm.StackSpace(0x92, 458757);
  L00001: vm.Ldloca(0x0D, 2);
  L00002: vm.Initobj(0x97, 253); // type[253] = CSProtocol.COM_GAME_TYPE, AovTdr, Version=0.0.0.0, Culture=neutral, PublicKeyToken=null
  L00003: vm.Ldloca(0x0D, 4);
  L00004: vm.Initobj(0x97, 254); // type[254] = SGameRenderQuality, Project.Plugins_d, Version=1.0.0.0, Culture=neutral, PublicKeyToken=null
  L00005: vm.Ldloca(0x0D, 5);
  L00006: vm.Initobj(0x97, 255); // type[255] = Assets.Scripts.Framework.EFPSMode, Project_d, Version=0.0.0.0, Culture=neutral, PublicKeyToken=null
  L00007: vm.CallExtern(0x7A, 598); // argc=0; method[598] = Kyrios.KyriosFramework::get_VActionMgr()
  L00008: vm.Brfalse(0x86, 3); // branch target PC=11; relative
  L00009: vm.CallExtern(0x7A, 598); // argc=0; method[598] = Kyrios.KyriosFramework::get_VActionMgr()
  L00010: vm.CallExtern(0x7A, 66135); // argc=1; method[599] = Kyrios.VAGE.VAgeWrapManger::OnPostBeginPlay()
  L00011: vm.CallExtern(0x7A, 600); // argc=0; method[600] = Singleton`1[[Assets.Scripts.GameLogic.LobbyLogic::get_instance()
  L00012: vm.Ldfld(0xA7, 178); // field[178] = inMultiGame; declaringType=257
  L00013: vm.Brtrue(0x7F, 4); // branch target PC=17; relative
  L00014: vm.CallExtern(0x7A, 601); // argc=0; method[601] = Singleton`1[[PhoneNotify.PhoneNotifySystem::GetInstance()
  L00015: vm.Ldstr(0x27, 135); // string[135] = "L3"
  L00016: vm.CallExtern(0x7A, 131674); // argc=2; method[602] = PhoneNotify.PhoneNotifySystem::LoadPage(System.String)
  L00017: vm.CallExtern(0x7A, 603); // argc=0; method[603] = Kyrios.KyriosFramework::get_unityAdapter()
  L00018: vm.Brfalse(0x86, 4); // branch target PC=22; relative
  L00019: vm.CallExtern(0x7A, 603); // argc=0; method[603] = Kyrios.KyriosFramework::get_unityAdapter()
  L00020: vm.Ldc_I4(0x8F, 0);
  L00021: vm.Stfld(0x4B, 179); // field[179] = PauseHanleCmds; declaringType=262
  L00022: vm.Ldarg(0xA4, 0);
  L00023: vm.CallExtern(0x7A, 66140); // argc=1; method[604] = Assets.Scripts.GameLogic.BattleLogic::UpdateSettingAndOpenBattleForm_Noraml()
  L00024: vm.Ldarg(0xA4, 0);
  L00025: vm.CallExtern(0x7A, 66023); // argc=1; method[487] = Assets.Scripts.GameLogic.BattleLogic::GetCurLvelContext()
  L00026: vm.Stloc(0x24, 0);
  L00027: vm.Ldloc(0x48, 0);
  L00028: vm.Brfalse(0x86, 12); // branch target PC=40; relative
  L00029: vm.Ldloc(0x48, 0);
  L00030: vm.Ldfld(0xA7, 180); // field[180] = bShowTrainingHelper; declaringType=193
  L00031: vm.Brfalse(0x86, 9); // branch target PC=40; relative
  L00032: vm.Ldloc(0x48, 0);
  L00033: vm.CallExtern(0x7A, 66141); // argc=1; method[605] = NucleusDrive.Share.SimpleLevelContext::IsAutoChessMode()
  L00034: vm.Brtrue(0x7F, 6); // branch target PC=40; relative
  L00035: vm.CallExtern(0x7A, 606); // argc=0; method[606] = Singleton`1[[Assets.Scripts.UI.OLDSYS_CUIEventManager::GetInstance()
  L00036: vm.Ldc_I4(0x8F, 1190);
  L00037: vm.Ldc_I4(0x8F, 0);
  L00038: vm.Ldnull(0x75, 0);
  L00039: vm.CallExtern(0x7A, 262237); // argc=4; method[93] = Assets.Scripts.UI.OLDSYS_CUIEventManager::DispatchUIEvent(Assets.Scripts.UI.OLDSYS_enUIEventID, System.Boolean, Assets.Scripts.UI.OLDSYS_CUIEventManager+ExceptionHandler)
  L00040: vm.CallExtern(0x7A, 607); // argc=0; method[607] = MonoSingleton`1[[CameraSystem::GetInstance()
  L00041: vm.CallExtern(0x7A, 66144); // argc=1; method[608] = CameraSystem::PrepareFight()
  L00042: vm.Ldarg(0xA4, 0);
  L00043: vm.Ldc_I4(0x8F, 0);
  L00044: vm.Ldnull(0x75, 0);
  L00045: vm.CallExtern(0x7A, 197217); // argc=3; method[609] = Assets.Scripts.GameLogic.BattleLogic::SetCameraShakeState(System.Boolean, Kyrios.VAGE.CameraShakeDuration)
  L00046: vm.Ldstr(0x27, 136); // string[136] = "Design"
  L00047: vm.CallExtern(0x7A, 66146); // argc=1; method[610] = UnityEngine.GameObject::Find(System.String)
  L00048: vm.Stloc(0x24, 1);
  L00049: vm.Ldloc(0x48, 1);
  L00050: vm.CallExtern(0x7A, 65603); // argc=1; method[67] = UnityEngine.Object::op_Implicit(UnityEngine.Object)
  L00051: vm.Brfalse(0x86, 5); // branch target PC=56; relative
  L00052: vm.Ldarg(0xA4, 0);
  L00053: vm.Ldloc(0x48, 1);
  L00054: vm.CallExtern(0x7A, 66147); // argc=1; method[611] = UnityEngine.GameObject::GetComponent()
  L00055: vm.Call(0x2D, 131110); // argc=2; VM_00038
  L00056: vm.Ldc_I4(0x8F, 1);
  L00057: vm.Stloc(0x24, 2);
  L00058: vm.Ldarg(0xA4, 0);
  L00059: vm.Ldfld(0xA7, 182); // field[182] = gameContext; declaringType=191
  L00060: vm.Brfalse(0x86, 10); // branch target PC=70; relative
  L00061: vm.Ldarg(0xA4, 0);
  L00062: vm.Ldfld(0xA7, 182); // field[182] = gameContext; declaringType=191
  L00063: vm.CallExtern(0x7A, 66148); // argc=1; method[612] = Assets.Scripts.GameLogic.GameContextBase::get_levelContext()
  L00064: vm.Brfalse(0x86, 6); // branch target PC=70; relative
  L00065: vm.Ldarg(0xA4, 0);
  L00066: vm.Ldfld(0xA7, 182); // field[182] = gameContext; declaringType=191
  L00067: vm.CallExtern(0x7A, 66148); // argc=1; method[612] = Assets.Scripts.GameLogic.GameContextBase::get_levelContext()
  L00068: vm.Ldfld(0xA7, 141); // field[141] = GameType; declaringType=203
  L00069: vm.Stloc(0x24, 2);
  L00070: vm.Ldloca(0x0D, 2);
  L00071: vm.Nop(0x67, 0);
  L00072: vm.Constrained(0x16, 253); // type[253] = CSProtocol.COM_GAME_TYPE, AovTdr, Version=0.0.0.0, Culture=neutral, PublicKeyToken=null
  L00073: vm.CallExtern(0x7A, 66149); // argc=1; method[613] = System.Object::ToString()
  L00074: vm.Ldstr(0x27, 137); // string[137] = "-"
  L00075: vm.CallExtern(0x7A, 131118); // argc=2; method[46] = System.String::Concat(System.String, System.String)
  L00076: vm.Stloc(0x24, 3);
  L00077: vm.Ldloc(0x48, 3);
  L00078: vm.CallExtern(0x7A, 614); // argc=0; method[614] = Assets.Scripts.Framework.GameSettings::get_RenderQualityForUser()
  L00079: vm.Stloc(0x24, 4);
  L00080: vm.Ldloca(0x0D, 4);
  L00081: vm.Nop(0x67, 0);
  L00082: vm.Constrained(0x16, 254); // type[254] = SGameRenderQuality, Project.Plugins_d, Version=1.0.0.0, Culture=neutral, PublicKeyToken=null
  L00083: vm.CallExtern(0x7A, 66149); // argc=1; method[613] = System.Object::ToString()
  L00084: vm.CallExtern(0x7A, 131118); // argc=2; method[46] = System.String::Concat(System.String, System.String)
  L00085: vm.Stloc(0x24, 3);
  L00086: vm.Ldloc(0x48, 3);
  L00087: vm.Ldstr(0x27, 137); // string[137] = "-"
  L00088: vm.CallExtern(0x7A, 131118); // argc=2; method[46] = System.String::Concat(System.String, System.String)
  L00089: vm.Stloc(0x24, 3);
  L00090: vm.Ldloc(0x48, 3);
  L00091: vm.CallExtern(0x7A, 615); // argc=0; method[615] = Singleton`1[[Assets.Scripts.GameLogic.BattleLogic::GetInstance()
  L00092: vm.CallExtern(0x7A, 66152); // argc=1; method[616] = Assets.Scripts.GameLogic.BattleLogic::GetLevelTypeDescription()
  L00093: vm.CallExtern(0x7A, 131118); // argc=2; method[46] = System.String::Concat(System.String, System.String)
  L00094: vm.Stloc(0x24, 3);
  L00095: vm.Ldloc(0x48, 3);
  L00096: vm.Ldstr(0x27, 137); // string[137] = "-"
  L00097: vm.CallExtern(0x7A, 131118); // argc=2; method[46] = System.String::Concat(System.String, System.String)
  L00098: vm.Stloc(0x24, 3);
  L00099: vm.Ldsfld(0x3C, 183); // field[183] = FPSMode; declaringType=268
  L00100: vm.CallExtern(0x7A, 66153); // argc=1; method[617] = Assets.Scripts.Framework.ConfigEnum`1[[Assets.Scripts.Framework.EFPSMode::op_Implicit(Assets.Scripts.Framework.ConfigEnum`1[[Assets.Scripts.Framework.EFPSMode)
  L00101: vm.Stloc(0x24, 5);
  L00102: vm.Ldloc(0x48, 5);
  L00103: vm.Ldc_I4(0x8F, 1);
  L00104: vm.Sub(0x7E, 0);
  L00105: vm.Switch(0x95, 5); //  targets=[142, 134, 126, 118, 110], fallthrough=109
  L00109: vm.Br(0x5D, 41); // branch target PC=150; relative
  L00110: vm.Ldloc(0x48, 3);
  L00111: vm.Ldc_I4(0x8F, 144);
  L00112: vm.Stloc(0x24, 6);
  L00113: vm.Ldloca(0x0D, 6);
  L00114: vm.CallExtern(0x7A, 65539); // argc=1; method[3] = System.Int32::ToString()
  L00115: vm.CallExtern(0x7A, 131118); // argc=2; method[46] = System.String::Concat(System.String, System.String)
  L00116: vm.Stloc(0x24, 3);
  L00117: vm.Br(0x5D, 40); // branch target PC=157; relative
  L00118: vm.Ldloc(0x48, 3);
  L00119: vm.Ldc_I4(0x8F, 120);
  L00120: vm.Stloc(0x24, 6);
  L00121: vm.Ldloca(0x0D, 6);
  L00122: vm.CallExtern(0x7A, 65539); // argc=1; method[3] = System.Int32::ToString()
  L00123: vm.CallExtern(0x7A, 131118); // argc=2; method[46] = System.String::Concat(System.String, System.String)
  L00124: vm.Stloc(0x24, 3);
  L00125: vm.Br(0x5D, 32); // branch target PC=157; relative
  L00126: vm.Ldloc(0x48, 3);
  L00127: vm.Ldc_I4(0x8F, 90);
  L00128: vm.Stloc(0x24, 6);
  L00129: vm.Ldloca(0x0D, 6);
  L00130: vm.CallExtern(0x7A, 65539); // argc=1; method[3] = System.Int32::ToString()
  L00131: vm.CallExtern(0x7A, 131118); // argc=2; method[46] = System.String::Concat(System.String, System.String)
  L00132: vm.Stloc(0x24, 3);
  L00133: vm.Br(0x5D, 24); // branch target PC=157; relative
  L00134: vm.Ldloc(0x48, 3);
  L00135: vm.Ldc_I4(0x8F, 60);
  L00136: vm.Stloc(0x24, 6);
  L00137: vm.Ldloca(0x0D, 6);
  L00138: vm.CallExtern(0x7A, 65539); // argc=1; method[3] = System.Int32::ToString()
  L00139: vm.CallExtern(0x7A, 131118); // argc=2; method[46] = System.String::Concat(System.String, System.String)
  L00140: vm.Stloc(0x24, 3);
  L00141: vm.Br(0x5D, 16); // branch target PC=157; relative
  L00142: vm.Ldloc(0x48, 3);
  L00143: vm.Ldc_I4(0x8F, 45);
  L00144: vm.Stloc(0x24, 6);
  L00145: vm.Ldloca(0x0D, 6);
  L00146: vm.CallExtern(0x7A, 65539); // argc=1; method[3] = System.Int32::ToString()
  L00147: vm.CallExtern(0x7A, 131118); // argc=2; method[46] = System.String::Concat(System.String, System.String)
  L00148: vm.Stloc(0x24, 3);
  L00149: vm.Br(0x5D, 8); // branch target PC=157; relative
  L00150: vm.Ldloc(0x48, 3);
  L00151: vm.Ldc_I4(0x8F, 30);
  L00152: vm.Stloc(0x24, 6);
  L00153: vm.Ldloca(0x0D, 6);
  L00154: vm.CallExtern(0x7A, 65539); // argc=1; method[3] = System.Int32::ToString()
  L00155: vm.CallExtern(0x7A, 131118); // argc=2; method[46] = System.String::Concat(System.String, System.String)
  L00156: vm.Stloc(0x24, 3);
  L00157: vm.CallExtern(0x7A, 618); // argc=0; method[618] = ApolloHelper::GetInstance()
  L00158: vm.Ldloc(0x48, 3);
  L00159: vm.CallExtern(0x7A, 131691); // argc=2; method[619] = IApolloHelper::PrepareGsdk(System.String)
  L00160: vm.CallExtern(0x7A, 618); // argc=0; method[618] = ApolloHelper::GetInstance()
  L00161: vm.Ldstr(0x27, 138); // string[138] = "PrepareFight"
  L00162: vm.Ldnull(0x75, 0);
  L00163: vm.Ldc_I4(0x8F, 1);
  L00164: vm.Ldc_I4(0x8F, 1);
  L00165: vm.CallExtern(0x7A, 328300); // argc=5; method[620] = IApolloHelper::ApolloRepoertEvent(System.String, System.Collections.Generic.List`1[[System.Collections.Generic.KeyValuePair`2[[System.String, System.Boolean, System.Boolean)
  L00166: vm.Ldc_I4(0x8F, 1);
  L00167: vm.Ret(0xAD, 1);
}
