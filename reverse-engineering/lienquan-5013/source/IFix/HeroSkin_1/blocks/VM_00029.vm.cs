// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00029(VmState vm) {
  L00000: vm.StackSpace(0x92, 2490376);
  L00001: vm.Ldc_I4(0x8F, 5968);
  L00002: vm.CallExtern(0x7A, 65540); // argc=1; method[4] = bq.TsHotfixCommonHelper::CheckNeedHot(System.Int32)
  L00003: vm.Brfalse(0x86, 10); // branch target PC=13; relative
  L00004: vm.Ldc_I4(0x8F, 5968);
  L00005: vm.Ldloca(0x0D, 11);
  L00006: vm.Ldloca(0x0D, 12);
  L00007: vm.Ldarg(0xA4, 0);
  L00008: vm.CallExtern(0x7A, 262192); // argc=4; method[48] = bq.TsHotfixCommonHelper::TryExecuteHotUpdateUnsafe(System.Int32, System.Boolean&, System.Object&, System.Object)
  L00009: vm.Brfalse(0x86, 4); // branch target PC=13; relative
  L00010: vm.Ldloc(0x48, 11);
  L00011: vm.Brfalse(0x86, 2); // branch target PC=13; relative
  L00012: vm.Ret(0xAD, 0);
  L00013: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00014: vm.Ldstr(0x27, 99); // string[99] = "[PVELoadingView] OnEnter"
  L00015: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00016: vm.Pop(0x80, 0);
  L00017: vm.Ldstr(0x27, 100); // string[100] = "AOV.Career.CareerSys"
  L00018: vm.Ldstr(0x27, 101); // string[101] = "SetIsClickJumpTo"
  L00019: vm.Ldc_I4(0x8F, 0);
  L00020: vm.CallExtern(0x7A, 197102); // argc=3; method[494] = Assets.LuaAdapter.LuaInteraction::CallStatic(System.String, System.String, T)
  L00021: vm.Ldarg(0xA4, 0);
  L00022: vm.Ldfld(0xA7, 138); // field[138] = mLoadingEffect; declaringType=198
  L00023: vm.Ldnull(0x75, 0);
  L00024: vm.CallExtern(0x7A, 131127); // argc=2; method[55] = UnityEngine.Object::op_Equality(UnityEngine.Object, UnityEngine.Object)
  L00025: vm.Brfalse(0x86, 26); // branch target PC=51; relative
  L00026: vm.Ldarg(0xA4, 0);
  L00027: vm.Ldfld(0xA7, 139); // field[139] = form; declaringType=199
  L00028: vm.CallExtern(0x7A, 65715); // argc=1; method[179] = UnityEngine.Component::get_transform()
  L00029: vm.Ldstr(0x27, 102); // string[102] = "LowerBg/ProgressBar/Fill Area/Fill/Image"
  L00030: vm.CallExtern(0x7A, 131326); // argc=2; method[254] = UnityEngine.Transform::Find(System.String)
  L00031: vm.Stloc(0x24, 13);
  L00032: vm.Ldloc(0x48, 13);
  L00033: vm.Ldnull(0x75, 0);
  L00034: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00035: vm.Brfalse(0x86, 5); // branch target PC=40; relative
  L00036: vm.Ldarg(0xA4, 0);
  L00037: vm.Ldloc(0x48, 13);
  L00038: vm.CallExtern(0x7A, 66031); // argc=1; method[495] = UnityEngine.Component::GetComponent()
  L00039: vm.Stfld(0x4B, 138); // field[138] = mLoadingEffect; declaringType=198
  L00040: vm.Ldarg(0xA4, 0);
  L00041: vm.Ldfld(0xA7, 138); // field[138] = mLoadingEffect; declaringType=198
  L00042: vm.CallExtern(0x7A, 65598); // argc=1; method[62] = UnityEngine.Component::get_gameObject()
  L00043: vm.CallExtern(0x7A, 496); // argc=0; method[496] = Singleton`1[[Assets.Scripts.GameLogic.BattleLogic::get_instance()
  L00044: vm.CallExtern(0x7A, 66033); // argc=1; method[497] = Assets.Scripts.GameLogic.BattleLogic::IsNewbieGuideLevel11()
  L00045: vm.Brfalse(0x86, 4); // branch target PC=49; relative
  L00046: vm.CallExtern(0x7A, 498); // argc=0; method[498] = Singleton`1[[Assets.Scripts.GameLogic.CBattleGuideManager::get_instance()
  L00047: vm.CallExtern(0x7A, 66035); // argc=1; method[499] = Assets.Scripts.GameLogic.CBattleGuideManager::IsCombinedNewbieGuide()
  L00048: vm.Br(0x5D, 2); // branch target PC=50; relative
  L00049: vm.Ldc_I4(0x8F, 0);
  L00050: vm.CallExtern(0x7A, 131133); // argc=2; method[61] = GameObjectExtension::CustomSetActive(UnityEngine.GameObject, System.Boolean)
  L00051: vm.Ldarg(0xA4, 0);
  L00052: vm.Ldfld(0xA7, 140); // field[140] = mFillbar; declaringType=198
  L00053: vm.Ldnull(0x75, 0);
  L00054: vm.CallExtern(0x7A, 131127); // argc=2; method[55] = UnityEngine.Object::op_Equality(UnityEngine.Object, UnityEngine.Object)
  L00055: vm.Brfalse(0x86, 15); // branch target PC=70; relative
  L00056: vm.Ldarg(0xA4, 0);
  L00057: vm.Ldfld(0xA7, 139); // field[139] = form; declaringType=199
  L00058: vm.CallExtern(0x7A, 65715); // argc=1; method[179] = UnityEngine.Component::get_transform()
  L00059: vm.Ldstr(0x27, 103); // string[103] = "LowerBg/ProgressBar/Fill Area/Fill"
  L00060: vm.CallExtern(0x7A, 131326); // argc=2; method[254] = UnityEngine.Transform::Find(System.String)
  L00061: vm.Stloc(0x24, 14);
  L00062: vm.Ldloc(0x48, 14);
  L00063: vm.Ldnull(0x75, 0);
  L00064: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00065: vm.Brfalse(0x86, 5); // branch target PC=70; relative
  L00066: vm.Ldarg(0xA4, 0);
  L00067: vm.Ldloc(0x48, 14);
  L00068: vm.CallExtern(0x7A, 66036); // argc=1; method[500] = UnityEngine.Component::GetComponent()
  L00069: vm.Stfld(0x4B, 140); // field[140] = mFillbar; declaringType=198
  L00070: vm.CallExtern(0x7A, 501); // argc=0; method[501] = Singleton`1[[Assets.Scripts.GameLogic.BattleLogic::GetInstance()
  L00071: vm.CallExtern(0x7A, 66023); // argc=1; method[487] = Assets.Scripts.GameLogic.BattleLogic::GetCurLvelContext()
  L00072: vm.Stloc(0x24, 0);
  L00073: vm.Ldc_I4(0x8F, 0);
  L00074: vm.Stloc(0x24, 1);
  L00075: vm.Ldstr(0x27, 30); // string[30] = ""
  L00076: vm.Stloc(0x24, 2);
  L00077: vm.Ldc_I4(0x8F, 0);
  L00078: vm.Stloc(0x24, 3);
  L00079: vm.Ldloc(0x48, 0);
  L00080: vm.Brfalse(0x86, 88); // branch target PC=168; relative
  L00081: vm.Ldloc(0x48, 0);
  L00082: vm.Ldfld(0xA7, 141); // field[141] = GameType; declaringType=203
  L00083: vm.Ldc_I4(0x8F, 2);
  L00084: vm.Bne_Un(0x2B, 82); // branch target PC=166; relative
  L00085: vm.Ldloc(0x48, 0);
  L00086: vm.Ldfld(0xA7, 142); // field[142] = iLevelID; declaringType=203
  L00087: vm.Ldc_I4(0x8F, 1);
  L00088: vm.Bne_Un(0x2B, 8); // branch target PC=96; relative
  L00089: vm.Ldc_I4(0x8F, 1);
  L00090: vm.Stloc(0x24, 1);
  L00091: vm.CallExtern(0x7A, 502); // argc=0; method[502] = Singleton`1[[CTextManager::GetInstance()
  L00092: vm.Ldstr(0x27, 104); // string[104] = "loadingtips_Tutorial_1"
  L00093: vm.CallExtern(0x7A, 131575); // argc=2; method[503] = CTextManager::GetText(System.String)
  L00094: vm.Stloc(0x24, 2);
  L00095: vm.Br(0x5D, 73); // branch target PC=168; relative
  L00096: vm.Ldloc(0x48, 0);
  L00097: vm.Ldfld(0xA7, 142); // field[142] = iLevelID; declaringType=203
  L00098: vm.Ldc_I4(0x8F, 3);
  L00099: vm.Bne_Un(0x2B, 8); // branch target PC=107; relative
  L00100: vm.Ldc_I4(0x8F, 2);
  L00101: vm.Stloc(0x24, 1);
  L00102: vm.CallExtern(0x7A, 504); // argc=0; method[504] = Singleton`1[[CTextManager::GetInstance()
  L00103: vm.Ldstr(0x27, 105); // string[105] = "loadingtips_Tutorial_2"
  L00104: vm.CallExtern(0x7A, 131575); // argc=2; method[503] = CTextManager::GetText(System.String)
  L00105: vm.Stloc(0x24, 2);
  L00106: vm.Br(0x5D, 62); // branch target PC=168; relative
  L00107: vm.Ldloc(0x48, 0);
  L00108: vm.Ldfld(0xA7, 142); // field[142] = iLevelID; declaringType=203
  L00109: vm.Ldc_I4(0x8F, 8);
  L00110: vm.Beq(0x6E, 5); // branch target PC=115; relative
  L00111: vm.Ldloc(0x48, 0);
  L00112: vm.Ldfld(0xA7, 142); // field[142] = iLevelID; declaringType=203
  L00113: vm.Ldc_I4(0x8F, 2013);
  L00114: vm.Bne_Un(0x2B, 8); // branch target PC=122; relative
  L00115: vm.Ldc_I4(0x8F, 3);
  L00116: vm.Stloc(0x24, 1);
  L00117: vm.CallExtern(0x7A, 505); // argc=0; method[505] = Singleton`1[[CTextManager::GetInstance()
  L00118: vm.Ldstr(0x27, 106); // string[106] = "loadingtips_Tutorial_3"
  L00119: vm.CallExtern(0x7A, 131575); // argc=2; method[503] = CTextManager::GetText(System.String)
  L00120: vm.Stloc(0x24, 2);
  L00121: vm.Br(0x5D, 47); // branch target PC=168; relative
  L00122: vm.Ldloc(0x48, 0);
  L00123: vm.Ldfld(0xA7, 142); // field[142] = iLevelID; declaringType=203
  L00124: vm.Ldc_I4(0x8F, 6);
  L00125: vm.Beq(0x6E, 9); // branch target PC=134; relative
  L00126: vm.Ldloc(0x48, 0);
  L00127: vm.Ldfld(0xA7, 142); // field[142] = iLevelID; declaringType=203
  L00128: vm.Ldc_I4(0x8F, 2011);
  L00129: vm.Beq(0x6E, 5); // branch target PC=134; relative
  L00130: vm.Ldloc(0x48, 0);
  L00131: vm.Ldfld(0xA7, 142); // field[142] = iLevelID; declaringType=203
  L00132: vm.Ldc_I4(0x8F, 2012);
  L00133: vm.Bne_Un(0x2B, 8); // branch target PC=141; relative
  L00134: vm.Ldc_I4(0x8F, 4);
  L00135: vm.Stloc(0x24, 1);
  L00136: vm.CallExtern(0x7A, 506); // argc=0; method[506] = Singleton`1[[CTextManager::GetInstance()
  L00137: vm.Ldstr(0x27, 107); // string[107] = "loadingtips_Tutorial_4"
  L00138: vm.CallExtern(0x7A, 131575); // argc=2; method[503] = CTextManager::GetText(System.String)
  L00139: vm.Stloc(0x24, 2);
  L00140: vm.Br(0x5D, 28); // branch target PC=168; relative
  L00141: vm.Ldloc(0x48, 0);
  L00142: vm.Ldfld(0xA7, 142); // field[142] = iLevelID; declaringType=203
  L00143: vm.Ldc_I4(0x8F, 7);
  L00144: vm.Beq(0x6E, 5); // branch target PC=149; relative
  L00145: vm.Ldloc(0x48, 0);
  L00146: vm.Ldfld(0xA7, 142); // field[142] = iLevelID; declaringType=203
  L00147: vm.Ldc_I4(0x8F, 9);
  L00148: vm.Bne_Un(0x2B, 6); // branch target PC=154; relative
  L00149: vm.Ldc_I4(0x8F, 5);
  L00150: vm.Stloc(0x24, 1);
  L00151: vm.Ldc_I4(0x8F, 1);
  L00152: vm.Stloc(0x24, 3);
  L00153: vm.Br(0x5D, 15); // branch target PC=168; relative
  L00154: vm.Ldloc(0x48, 0);
  L00155: vm.Ldfld(0xA7, 142); // field[142] = iLevelID; declaringType=203
  L00156: vm.Ldc_I4(0x8F, 2010);
  L00157: vm.Bne_Un(0x2B, 6); // branch target PC=163; relative
  L00158: vm.Ldc_I4(0x8F, 6);
  L00159: vm.Stloc(0x24, 1);
  L00160: vm.Ldsfld(0x3C, 143); // field[143] = Empty; declaringType=4
  L00161: vm.Stloc(0x24, 2);
  L00162: vm.Br(0x5D, 6); // branch target PC=168; relative
  L00163: vm.Ldc_I4(0x8F, 1);
  L00164: vm.Stloc(0x24, 1);
  L00165: vm.Br(0x5D, 3); // branch target PC=168; relative
  L00166: vm.Ldc_I4(0x8F, 1);
  L00167: vm.Stloc(0x24, 1);
  L00168: vm.Ldarg(0xA4, 0);
  L00169: vm.Ldfld(0xA7, 139); // field[139] = form; declaringType=199
  L00170: vm.Ldfld(0xA7, 144); // field[144] = m_formWidgets; declaringType=23
  L00171: vm.Ldc_I4(0x8F, 5);
  L00172: vm.Ldelem_Ref(0x81, 0);
  L00173: vm.Stloc(0x24, 4);
  L00174: vm.Ldloc(0x48, 4);
  L00175: vm.Ldc_I4(0x8F, 0);
  L00176: vm.CallExtern(0x7A, 131133); // argc=2; method[61] = GameObjectExtension::CustomSetActive(UnityEngine.GameObject, System.Boolean)
  L00177: vm.Ldarg(0xA4, 0);
  L00178: vm.Ldfld(0xA7, 139); // field[139] = form; declaringType=199
  L00179: vm.Ldfld(0xA7, 144); // field[144] = m_formWidgets; declaringType=23
  L00180: vm.Ldc_I4(0x8F, 1);
  L00181: vm.Ldelem_Ref(0x81, 0);
  L00182: vm.CallExtern(0x7A, 66043); // argc=1; method[507] = UnityEngine.GameObject::GetComponent()
  L00183: vm.Ldarg(0xA4, 0);
  L00184: vm.Ldloc(0x48, 1);
  L00185: vm.CallExtern(0x7A, 131580); // argc=2; method[508] = Assets.Scripts.GameSystem.PVELoadingView::GenerateRandomPveLoadingTips(System.Int32)
  L00186: vm.CallExtern(0x7A, 131296); // argc=2; method[224] = UnityEngine.UI.Text::set_text(System.String)
  L00187: vm.Ldarg(0xA4, 0);
  L00188: vm.Ldc_R4(0x8D, 0); // float = 0.0
  L00189: vm.CallExtern(0x7A, 131581); // argc=2; method[509] = Assets.Scripts.GameSystem.LoadingView::OnSetProgress(System.Single)
  L00190: vm.Ldarg(0xA4, 0);
  L00191: vm.Ldfld(0xA7, 139); // field[139] = form; declaringType=199
  L00192: vm.Ldfld(0xA7, 144); // field[144] = m_formWidgets; declaringType=23
  L00193: vm.Ldc_I4(0x8F, 4);
  L00194: vm.Ldelem_Ref(0x81, 0);
  L00195: vm.Stloc(0x24, 5);
  L00196: vm.Ldnull(0x75, 0);
  L00197: vm.Stloc(0x24, 6);
  L00198: vm.Ldloc(0x48, 1);
  L00199: vm.Ldc_I4(0x8F, 5);
  L00200: vm.Beq(0x6E, 21); // branch target PC=221; relative
  L00201: vm.Ldstr(0x27, 108); // string[108] = "{0}{1}{2}"
  L00202: vm.Ldstr(0x27, 109); // string[109] = "ISPDiff/"
  L00203: vm.Ldstr(0x27, 110); // string[110] = "Dynamic/Loading/LoadingNotice"
  L00204: vm.Ldloc(0x48, 1);
  L00205: vm.Box(0xA1, 7); // type[7] = System.Int32, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00206: vm.CallExtern(0x7A, 262654); // argc=4; method[510] = System.String::Format(System.String, System.Object, System.Object, System.Object)
  L00207: vm.Stloc(0x24, 6);
  L00208: vm.CallExtern(0x7A, 511); // argc=0; method[511] = ResCore.CResourceManager::get_instance()
  L00209: vm.Ldloc(0x48, 6);
  L00210: vm.Ldc_I4(0x8F, 0);
  L00211: vm.Ldc_I4(0x8F, 0);
  L00212: vm.Ldnull(0x75, 0);
  L00213: vm.CallExtern(0x7A, 328192); // argc=5; method[512] = ResCore.CResourceManager::IsResourceFileReady(System.String, ResCore.enPkgType, System.Int32, System.String)
  L00214: vm.Brtrue(0x7F, 12); // branch target PC=226; relative
  L00215: vm.Ldstr(0x27, 111); // string[111] = "{0}{1}"
  L00216: vm.Ldstr(0x27, 112); // string[112] = "UGUI/Form/System/"
  L00217: vm.Ldstr(0x27, 113); // string[113] = "PvE/Adv/HeroTrainingCamp"
  L00218: vm.CallExtern(0x7A, 196634); // argc=3; method[26] = System.String::Format(System.String, System.Object, System.Object)
  L00219: vm.Stloc(0x24, 6);
  L00220: vm.Br(0x5D, 6); // branch target PC=226; relative
  L00221: vm.Ldstr(0x27, 111); // string[111] = "{0}{1}"
  L00222: vm.Ldstr(0x27, 112); // string[112] = "UGUI/Form/System/"
  L00223: vm.Ldstr(0x27, 113); // string[113] = "PvE/Adv/HeroTrainingCamp"
  L00224: vm.CallExtern(0x7A, 196634); // argc=3; method[26] = System.String::Format(System.String, System.Object, System.Object)
  L00225: vm.Stloc(0x24, 6);
  L00226: vm.CallExtern(0x7A, 513); // argc=0; method[513] = Singleton`1[[Assets.Scripts.GameLogic.CBattleGuideManager::get_instance()
  L00227: vm.Ldloc(0x48, 0);
  L00228: vm.Ldfld(0xA7, 142); // field[142] = iLevelID; declaringType=203
  L00229: vm.CallExtern(0x7A, 131586); // argc=2; method[514] = Assets.Scripts.GameLogic.CBattleGuideManager::isTrainCampLevel(System.Int32)
  L00230: vm.Stloc(0x24, 7);
  L00231: vm.CallExtern(0x7A, 515); // argc=0; method[515] = Singleton`1[[Assets.Scripts.GameLogic.BattleLogic::get_instance()
  L00232: vm.CallExtern(0x7A, 66033); // argc=1; method[497] = Assets.Scripts.GameLogic.BattleLogic::IsNewbieGuideLevel11()
  L00233: vm.Brfalse(0x86, 4); // branch target PC=237; relative
  L00234: vm.CallExtern(0x7A, 516); // argc=0; method[516] = Singleton`1[[Assets.Scripts.GameLogic.CBattleGuideManager::get_instance()
  L00235: vm.CallExtern(0x7A, 66035); // argc=1; method[499] = Assets.Scripts.GameLogic.CBattleGuideManager::IsCombinedNewbieGuide()
  L00236: vm.Br(0x5D, 2); // branch target PC=238; relative
  L00237: vm.Ldc_I4(0x8F, 0);
  L00238: vm.Ldloc(0x48, 7);
  L00239: vm.Or(0x4F, 0);
  L00240: vm.Brfalse(0x86, 3); // branch target PC=243; relative
  L00241: vm.Ldstr(0x27, 114); // string[114] = "ISPDiff/Dynamic/Loading/NewbieGuideLevel11"
  L00242: vm.Stloc(0x24, 6);
  L00243: vm.Ldarg(0xA4, 0);
  L00244: vm.Ldfld(0xA7, 139); // field[139] = form; declaringType=199
  L00245: vm.CallExtern(0x7A, 65715); // argc=1; method[179] = UnityEngine.Component::get_transform()
  L00246: vm.Ldstr(0x27, 115); // string[115] = "ImgCDN"
  L00247: vm.CallExtern(0x7A, 131326); // argc=2; method[254] = UnityEngine.Transform::Find(System.String)
  L00248: vm.Stloc(0x24, 8);
  L00249: vm.CallExtern(0x7A, 517); // argc=0; method[517] = Kyrios.KyriosFramework::get_hostLogic()
  L00250: vm.Callvirt(0x8A, 65566); // argc=1; VM_00030
  L00251: vm.Ldfld(0xA7, 146); // field[146] = CaptainId; declaringType=210
  L00252: vm.Stloc(0x24, 9);
  L00253: vm.CallExtern(0x7A, 518); // argc=0; method[518] = Assets.Scripts.Framework.GameDataMgr::get_heroDatabin()
  L00254: vm.Ldloc(0x48, 9);
  L00255: vm.CallExtern(0x7A, 131591); // argc=2; method[519] = NucleusDrive.DataCenter.Table.Generic.KeyValueDataMap`2[[System.UInt32::GetDataByKey(System.UInt32)
  L00256: vm.Stloc(0x24, 10);
  L00257: vm.Ldloc(0x48, 8);
  L00258: vm.Ldnull(0x75, 0);
  L00259: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00260: vm.Brfalse(0x86, 5); // branch target PC=265; relative
  L00261: vm.Ldloc(0x48, 8);
  L00262: vm.CallExtern(0x7A, 65598); // argc=1; method[62] = UnityEngine.Component::get_gameObject()
  L00263: vm.Ldc_I4(0x8F, 0);
  L00264: vm.CallExtern(0x7A, 131133); // argc=2; method[61] = GameObjectExtension::CustomSetActive(UnityEngine.GameObject, System.Boolean)
  L00265: vm.Ldloc(0x48, 10);
  L00266: vm.Brfalse(0x86, 29); // branch target PC=295; relative
  L00267: vm.Ldloc(0x48, 10);
  L00268: vm.Ldfld(0xA7, 147); // field[147] = bIsTrainUse; declaringType=212
  L00269: vm.Brfalse(0x86, 26); // branch target PC=295; relative
  L00270: vm.Ldloc(0x48, 1);
  L00271: vm.Ldc_I4(0x8F, 5);
  L00272: vm.Bne_Un(0x2B, 23); // branch target PC=295; relative
  L00273: vm.Ldloc(0x48, 8);
  L00274: vm.Ldnull(0x75, 0);
  L00275: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00276: vm.Brfalse(0x86, 157); // branch target PC=433; relative
  L00277: vm.Ldloc(0x48, 8);
  L00278: vm.CallExtern(0x7A, 65598); // argc=1; method[62] = UnityEngine.Component::get_gameObject()
  L00279: vm.Ldc_I4(0x8F, 1);
  L00280: vm.CallExtern(0x7A, 131133); // argc=2; method[61] = GameObjectExtension::CustomSetActive(UnityEngine.GameObject, System.Boolean)
  L00281: vm.Ldloc(0x48, 8);
  L00282: vm.CallExtern(0x7A, 66056); // argc=1; method[520] = UnityEngine.Component::GetComponent()
  L00283: vm.Stloc(0x24, 15);
  L00284: vm.Ldloc(0x48, 15);
  L00285: vm.Ldnull(0x75, 0);
  L00286: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00287: vm.Brfalse(0x86, 146); // branch target PC=433; relative
  L00288: vm.CallExtern(0x7A, 521); // argc=0; method[521] = Singleton`1[[Assets.Scripts.GameSystem.CDNSystem::get_instance()
  L00289: vm.Ldloc(0x48, 10);
  L00290: vm.Ldfld(0xA7, 148); // field[148] = szHeroTrainDrawPicName; declaringType=212
  L00291: vm.Ldc_I4(0x8F, 7);
  L00292: vm.Ldloc(0x48, 15);
  L00293: vm.CallExtern(0x7A, 262666); // argc=4; method[522] = Assets.Scripts.GameSystem.CDNSystem::SetImageWithPicture(System.String, Assets.Scripts.GameSystem.EnmCDNType, UnityEngine.UI.Image)
  L00294: vm.Br(0x5D, 139); // branch target PC=433; relative
  L00295: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00296: vm.Ldstr(0x27, 116); // string[116] = "[PVELoadingView][OnEnter] current banner path = {0}"
  L00297: vm.Ldsfld(0x3C, 149); // field[149] = bannerPath; declaringType=198
  L00298: vm.CallExtern(0x7A, 65743); // argc=1; method[207] = bq.impl.param_wrapper::op_Implicit(System.String)
  L00299: vm.CallExtern(0x7A, 196652); // argc=3; method[44] = bq.log::info(System.String, bq.impl.param_wrapper)
  L00300: vm.Pop(0x80, 0);
  L00301: vm.Ldloc(0x48, 0);
  L00302: vm.Brfalse(0x86, 42); // branch target PC=344; relative
  L00303: vm.Ldloc(0x48, 0);
  L00304: vm.Ldfld(0xA7, 142); // field[142] = iLevelID; declaringType=203
  L00305: vm.Ldc_I4(0x8F, 2011);
  L00306: vm.Beq(0x6E, 5); // branch target PC=311; relative
  L00307: vm.Ldloc(0x48, 0);
  L00308: vm.Ldfld(0xA7, 142); // field[142] = iLevelID; declaringType=203
  L00309: vm.Ldc_I4(0x8F, 2012);
  L00310: vm.Bne_Un(0x2B, 34); // branch target PC=344; relative
  L00311: vm.Ldsfld(0x3C, 149); // field[149] = bannerPath; declaringType=198
  L00312: vm.CallExtern(0x7A, 65744); // argc=1; method[208] = System.String::IsNullOrEmpty(System.String)
  L00313: vm.Brtrue(0x7F, 31); // branch target PC=344; relative
  L00314: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00315: vm.Ldstr(0x27, 117); // string[117] = "[PVELoadingView][OnEnter][加载Banner] 训练营凯撒魔龙模式 - 加载itop"
  L00316: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00317: vm.Pop(0x80, 0);
  L00318: vm.Ldloc(0x48, 8);
  L00319: vm.Ldnull(0x75, 0);
  L00320: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00321: vm.Brfalse(0x86, 20); // branch target PC=341; relative
  L00322: vm.Ldloc(0x48, 8);
  L00323: vm.CallExtern(0x7A, 65598); // argc=1; method[62] = UnityEngine.Component::get_gameObject()
  L00324: vm.Ldc_I4(0x8F, 1);
  L00325: vm.CallExtern(0x7A, 131133); // argc=2; method[61] = GameObjectExtension::CustomSetActive(UnityEngine.GameObject, System.Boolean)
  L00326: vm.Ldloc(0x48, 5);
  L00327: vm.Ldnull(0x75, 0);
  L00328: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00329: vm.Brfalse(0x86, 12); // branch target PC=341; relative
  L00330: vm.Ldloc(0x48, 5);
  L00331: vm.CallExtern(0x7A, 66059); // argc=1; method[523] = UnityEngine.GameObject::GetComponent()
  L00332: vm.Ldnull(0x75, 0);
  L00333: vm.CallExtern(0x7A, 131127); // argc=2; method[55] = UnityEngine.Object::op_Equality(UnityEngine.Object, UnityEngine.Object)
  L00334: vm.Brfalse(0x86, 7); // branch target PC=341; relative
  L00335: vm.Ldloc(0x48, 5);
  L00336: vm.CallExtern(0x7A, 66060); // argc=1; method[524] = UnityEngine.GameObject::AddComponent()
  L00337: vm.Pop(0x80, 0);
  L00338: vm.Ldloc(0x48, 5);
  L00339: vm.Ldc_I4(0x8F, 0);
  L00340: vm.CallExtern(0x7A, 131133); // argc=2; method[61] = GameObjectExtension::CustomSetActive(UnityEngine.GameObject, System.Boolean)
  L00341: vm.Ldsfld(0x3C, 149); // field[149] = bannerPath; declaringType=198
  L00342: vm.CallExtern(0x7A, 66061); // argc=1; method[525] = Assets.Scripts.GameSystem.PVELoadingView::LoadDynamicPic(System.String)
  L00343: vm.Br(0x5D, 90); // branch target PC=433; relative
  L00344: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00345: vm.Ldstr(0x27, 118); // string[118] = "[PVELoadingView][OnEnter][加载Banner] 其他模式 - 加载prefab"
  L00346: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00347: vm.Pop(0x80, 0);
  L00348: vm.CallExtern(0x7A, 511); // argc=0; method[511] = ResCore.CResourceManager::get_instance()
  L00349: vm.Ldloc(0x48, 6);
  L00350: vm.Ldtype(0x5E, 56); // type[56] = UnityEngine.GameObject, UnityEngine.CoreModule, Version=0.0.0.0, Culture=neutral, PublicKeyToken=null
  L00351: vm.Nop(0x67, 0);
  L00352: vm.Ldc_I4(0x8F, 4);
  L00353: vm.Ldc_I4(0x8F, 0);
  L00354: vm.Ldc_I4(0x8F, 0);
  L00355: vm.Ldc_I4(0x8F, 1);
  L00356: vm.Ldc_I4(0x8F, 0);
  L00357: vm.CallExtern(0x7A, 524814); // argc=8; method[526] = ResCore.CResourceManager::GetResource(System.String, System.Type, ResCore.enResourceType, System.Boolean, System.Boolean, System.Boolean, System.Boolean)
  L00358: vm.Ldfld(0xA7, 150); // field[150] = m_content; declaringType=216
  L00359: vm.Isinst(0x18, 56); // type[56] = UnityEngine.GameObject, UnityEngine.CoreModule, Version=0.0.0.0, Culture=neutral, PublicKeyToken=null
  L00360: vm.Stloc(0x24, 16);
  L00361: vm.Ldloc(0x48, 16);
  L00362: vm.Ldnull(0x75, 0);
  L00363: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00364: vm.Brfalse(0x86, 53); // branch target PC=417; relative
  L00365: vm.CallExtern(0x7A, 527); // argc=0; method[527] = Singleton`1[[Assets.Scripts.GameLogic.BattleLogic::get_instance()
  L00366: vm.CallExtern(0x7A, 66033); // argc=1; method[497] = Assets.Scripts.GameLogic.BattleLogic::IsNewbieGuideLevel11()
  L00367: vm.Ldc_I4(0x8F, 0);
  L00368: vm.Ceq(0xA6, 0);
  L00369: vm.Ldloc(0x48, 7);
  L00370: vm.And(0x94, 0);
  L00371: vm.Brfalse(0x86, 12); // branch target PC=383; relative
  L00372: vm.Ldloc(0x48, 16);
  L00373: vm.Ldstr(0x27, 119); // string[119] = "txt"
  L00374: vm.CallExtern(0x7A, 131172); // argc=2; method[100] = Utility::FindChild(UnityEngine.GameObject, System.String)
  L00375: vm.Stloc(0x24, 18);
  L00376: vm.Ldloc(0x48, 18);
  L00377: vm.Ldnull(0x75, 0);
  L00378: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00379: vm.Brfalse(0x86, 4); // branch target PC=383; relative
  L00380: vm.Ldloc(0x48, 18);
  L00381: vm.Ldc_I4(0x8F, 0);
  L00382: vm.CallExtern(0x7A, 131133); // argc=2; method[61] = GameObjectExtension::CustomSetActive(UnityEngine.GameObject, System.Boolean)
  L00383: vm.Ldloc(0x48, 16);
  L00384: vm.CallExtern(0x7A, 66064); // argc=1; method[528] = Assets.Scripts.UI.UIUtility::Instantiate(!!0)
  L00385: vm.Dup(0x90, 0);
  L00386: vm.Ldarg(0xA4, 0);
  L00387: vm.Ldfld(0xA7, 139); // field[139] = form; declaringType=199
  L00388: vm.CallExtern(0x7A, 131601); // argc=2; method[529] = Assets.Scripts.GameSystem.CUICommonSystem::InitializeChildTextComponent(UnityEngine.GameObject, Assets.Scripts.UI.OLDSYS_CUIFormScript)
  L00389: vm.Dup(0x90, 0);
  L00390: vm.CallExtern(0x7A, 66066); // argc=1; method[530] = UnityEngine.GameObject::get_transform()
  L00391: vm.Ldloc(0x48, 5);
  L00392: vm.CallExtern(0x7A, 66066); // argc=1; method[530] = UnityEngine.GameObject::get_transform()
  L00393: vm.CallExtern(0x7A, 131603); // argc=2; method[531] = UnityEngine.Transform::SetParent(UnityEngine.Transform)
  L00394: vm.CallExtern(0x7A, 66066); // argc=1; method[530] = UnityEngine.GameObject::get_transform()
  L00395: vm.Isinst(0x18, 200); // type[200] = UnityEngine.RectTransform, UnityEngine.CoreModule, Version=0.0.0.0, Culture=neutral, PublicKeyToken=null
  L00396: vm.Stloc(0x24, 17);
  L00397: vm.Ldloc(0x48, 17);
  L00398: vm.Ldnull(0x75, 0);
  L00399: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00400: vm.Brfalse(0x86, 33); // branch target PC=433; relative
  L00401: vm.Ldloc(0x48, 17);
  L00402: vm.CallExtern(0x7A, 27); // argc=0; method[27] = UnityEngine.Vector2::get_zero()
  L00403: vm.CallExtern(0x7A, 131604); // argc=2; method[532] = UnityEngine.RectTransform::set_anchorMin(UnityEngine.Vector2)
  L00404: vm.Ldloc(0x48, 17);
  L00405: vm.CallExtern(0x7A, 533); // argc=0; method[533] = UnityEngine.Vector2::get_one()
  L00406: vm.CallExtern(0x7A, 131606); // argc=2; method[534] = UnityEngine.RectTransform::set_anchorMax(UnityEngine.Vector2)
  L00407: vm.Ldloc(0x48, 17);
  L00408: vm.CallExtern(0x7A, 535); // argc=0; method[535] = UnityEngine.Vector3::get_one()
  L00409: vm.CallExtern(0x7A, 131608); // argc=2; method[536] = UnityEngine.Transform::set_localScale(UnityEngine.Vector3)
  L00410: vm.Ldloc(0x48, 17);
  L00411: vm.CallExtern(0x7A, 27); // argc=0; method[27] = UnityEngine.Vector2::get_zero()
  L00412: vm.CallExtern(0x7A, 131609); // argc=2; method[537] = UnityEngine.RectTransform::set_offsetMin(UnityEngine.Vector2)
  L00413: vm.Ldloc(0x48, 17);
  L00414: vm.CallExtern(0x7A, 27); // argc=0; method[27] = UnityEngine.Vector2::get_zero()
  L00415: vm.CallExtern(0x7A, 131610); // argc=2; method[538] = UnityEngine.RectTransform::set_offsetMax(UnityEngine.Vector2)
  L00416: vm.Br(0x5D, 17); // branch target PC=433; relative
  L00417: vm.Ldloc(0x48, 5);
  L00418: vm.Ldnull(0x75, 0);
  L00419: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00420: vm.Brfalse(0x86, 13); // branch target PC=433; relative
  L00421: vm.Ldloc(0x48, 5);
  L00422: vm.CallExtern(0x7A, 66075); // argc=1; method[539] = UnityEngine.GameObject::GetComponent()
  L00423: vm.Ldnull(0x75, 0);
  L00424: vm.CallExtern(0x7A, 131127); // argc=2; method[55] = UnityEngine.Object::op_Equality(UnityEngine.Object, UnityEngine.Object)
  L00425: vm.Brfalse(0x86, 8); // branch target PC=433; relative
  L00426: vm.Ldloc(0x48, 5);
  L00427: vm.CallExtern(0x7A, 66076); // argc=1; method[540] = UnityEngine.GameObject::AddComponent()
  L00428: vm.Ldloc(0x48, 5);
  L00429: vm.Ldc_I4(0x8F, 1);
  L00430: vm.CallExtern(0x7A, 131133); // argc=2; method[61] = GameObjectExtension::CustomSetActive(UnityEngine.GameObject, System.Boolean)
  L00431: vm.Ldloc(0x48, 6);
  L00432: vm.CallExtern(0x7A, 131144); // argc=2; method[72] = Assets.Scripts.UI.ImageExtension::SetSprite(UnityEngine.UI.Image, System.String)
  L00433: vm.Ldloc(0x48, 3);
  L00434: vm.Brfalse(0x86, 210); // branch target PC=644; relative
  L00435: vm.Ldloc(0x48, 4);
  L00436: vm.Ldc_I4(0x8F, 1);
  L00437: vm.CallExtern(0x7A, 131133); // argc=2; method[61] = GameObjectExtension::CustomSetActive(UnityEngine.GameObject, System.Boolean)
  L00438: vm.Ldloc(0x48, 4);
  L00439: vm.CallExtern(0x7A, 66066); // argc=1; method[530] = UnityEngine.GameObject::get_transform()
  L00440: vm.Ldstr(0x27, 120); // string[120] = "Condition1"
  L00441: vm.CallExtern(0x7A, 131326); // argc=2; method[254] = UnityEngine.Transform::Find(System.String)
  L00442: vm.Stloc(0x24, 19);
  L00443: vm.Ldloc(0x48, 4);
  L00444: vm.CallExtern(0x7A, 66066); // argc=1; method[530] = UnityEngine.GameObject::get_transform()
  L00445: vm.Ldstr(0x27, 121); // string[121] = "Condition2"
  L00446: vm.CallExtern(0x7A, 131326); // argc=2; method[254] = UnityEngine.Transform::Find(System.String)
  L00447: vm.Stloc(0x24, 20);
  L00448: vm.Ldloc(0x48, 19);
  L00449: vm.Ldnull(0x75, 0);
  L00450: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00451: vm.Brfalse(0x86, 193); // branch target PC=644; relative
  L00452: vm.Ldloc(0x48, 20);
  L00453: vm.Ldnull(0x75, 0);
  L00454: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00455: vm.Brfalse(0x86, 189); // branch target PC=644; relative
  L00456: vm.Ldloc(0x48, 19);
  L00457: vm.CallExtern(0x7A, 65598); // argc=1; method[62] = UnityEngine.Component::get_gameObject()
  L00458: vm.Ldc_I4(0x8F, 0);
  L00459: vm.CallExtern(0x7A, 131133); // argc=2; method[61] = GameObjectExtension::CustomSetActive(UnityEngine.GameObject, System.Boolean)
  L00460: vm.Ldloc(0x48, 20);
  L00461: vm.CallExtern(0x7A, 65598); // argc=1; method[62] = UnityEngine.Component::get_gameObject()
  L00462: vm.Ldc_I4(0x8F, 0);
  L00463: vm.CallExtern(0x7A, 131133); // argc=2; method[61] = GameObjectExtension::CustomSetActive(UnityEngine.GameObject, System.Boolean)
  L00464: vm.Ldc_I4(0x8F, 8);
  L00465: vm.Stloc(0x24, 21);
  L00466: vm.CallExtern(0x7A, 541); // argc=0; method[541] = Assets.Scripts.Framework.GameDataMgr::get_globalInfoDatabin()
  L00467: vm.Ldc_I4(0x8F, 264);
  L00468: vm.CallExtern(0x7A, 131614); // argc=2; method[542] = NucleusDrive.DataCenter.Table.Generic.KeyValueDataMap`2[[System.UInt32::GetDataByKey(System.UInt32)
  L00469: vm.Stloc(0x24, 22);
  L00470: vm.Ldloc(0x48, 22);
  L00471: vm.Brfalse(0x86, 4); // branch target PC=475; relative
  L00472: vm.Ldloc(0x48, 22);
  L00473: vm.Ldfld(0xA7, 151); // field[151] = dwConfValue; declaringType=222
  L00474: vm.Stloc(0x24, 21);
  L00475: vm.CallExtern(0x7A, 543); // argc=0; method[543] = Singleton`1[[Assets.Scripts.GameSystem.CRoleInfoManager::GetInstance()
  L00476: vm.CallExtern(0x7A, 65578); // argc=1; method[42] = Assets.Scripts.GameSystem.CRoleInfoManager::GetMasterRoleInfo()
  L00477: vm.CallExtern(0x7A, 66080); // argc=1; method[544] = Assets.Scripts.GameSystem.CRoleInfo::get_PvpLevel()
  L00478: vm.Stloc(0x24, 23);
  L00479: vm.Ldloc(0x48, 23);
  L00480: vm.Ldloc(0x48, 21);
  L00481: vm.Blt_Un(0x6F, 96); // branch target PC=577; relative
  L00482: vm.Ldarg(0xA4, 0);
  L00483: vm.Ldfld(0xA7, 152); // field[152] = trainingTimes; declaringType=198
  L00484: vm.Ldc_I4(0x8F, 0);
  L00485: vm.Ble(0x11, 92); // branch target PC=577; relative
  L00486: vm.Ldloc(0x48, 20);
  L00487: vm.CallExtern(0x7A, 65598); // argc=1; method[62] = UnityEngine.Component::get_gameObject()
  L00488: vm.Ldc_I4(0x8F, 1);
  L00489: vm.CallExtern(0x7A, 131133); // argc=2; method[61] = GameObjectExtension::CustomSetActive(UnityEngine.GameObject, System.Boolean)
  L00490: vm.Ldloc(0x48, 20);
  L00491: vm.Ldstr(0x27, 122); // string[122] = "TxtTitle"
  L00492: vm.CallExtern(0x7A, 131326); // argc=2; method[254] = UnityEngine.Transform::Find(System.String)
  L00493: vm.Stloc(0x24, 24);
  L00494: vm.Ldloc(0x48, 20);
  L00495: vm.Ldstr(0x27, 123); // string[123] = "TxtDescription"
  L00496: vm.CallExtern(0x7A, 131326); // argc=2; method[254] = UnityEngine.Transform::Find(System.String)
  L00497: vm.Stloc(0x24, 25);
  L00498: vm.Ldloc(0x48, 20);
  L00499: vm.Ldstr(0x27, 124); // string[124] = "MiddleImg"
  L00500: vm.CallExtern(0x7A, 131326); // argc=2; method[254] = UnityEngine.Transform::Find(System.String)
  L00501: vm.Stloc(0x24, 26);
  L00502: vm.Ldsfld(0x3C, 153); // field[153] = trainLoadingCfgDatabin; declaringType=128
  L00503: vm.CallExtern(0x7A, 66081); // argc=1; method[545] = Assets.Scripts.Framework.DatabinTable`2[[ResData.ResTrainLoadingConfig::get_count()
  L00504: vm.Stloc(0x24, 27);
  L00505: vm.Newobj(0x49, 546); // argc=0; method[546] = System.Random::.ctor()
  L00506: vm.Stloc(0x24, 28);
  L00507: vm.Ldloc(0x48, 28);
  L00508: vm.Ldc_I4(0x8F, 1);
  L00509: vm.Ldloc(0x48, 27);
  L00510: vm.CallExtern(0x7A, 197155); // argc=3; method[547] = System.Random::Next(System.Int32, System.Int32)
  L00511: vm.Stloc(0x24, 29);
  L00512: vm.Ldc_I4(0x8F, 0);
  L00513: vm.Stloc(0x24, 30);
  L00514: vm.Br(0x5D, 13); // branch target PC=527; relative
  L00515: vm.Ldloc(0x48, 28);
  L00516: vm.Ldc_I4(0x8F, 1);
  L00517: vm.Ldloc(0x48, 27);
  L00518: vm.CallExtern(0x7A, 197155); // argc=3; method[547] = System.Random::Next(System.Int32, System.Int32)
  L00519: vm.Stloc(0x24, 29);
  L00520: vm.Ldloc(0x48, 30);
  L00521: vm.Ldc_I4(0x8F, 1);
  L00522: vm.Add(0x50, 0);
  L00523: vm.Stloc(0x24, 30);
  L00524: vm.Ldloc(0x48, 30);
  L00525: vm.Ldc_I4(0x8F, 1000);
  L00526: vm.Bgt(0x0B, 8); // branch target PC=534; relative
  L00527: vm.Ldarg(0xA4, 0);
  L00528: vm.Ldfld(0xA7, 154); // field[154] = lastRandomId; declaringType=198
  L00529: vm.Ldloc(0x48, 29);
  L00530: vm.Bne_Un(0x2B, 4); // branch target PC=534; relative
  L00531: vm.Ldloc(0x48, 27);
  L00532: vm.Ldc_I4(0x8F, 1);
  L00533: vm.Bgt(0x0B, -18); // branch target PC=515; relative
  L00534: vm.Ldarg(0xA4, 0);
  L00535: vm.Ldloc(0x48, 29);
  L00536: vm.Stfld(0x4B, 154); // field[154] = lastRandomId; declaringType=198
  L00537: vm.Ldsfld(0x3C, 153); // field[153] = trainLoadingCfgDatabin; declaringType=128
  L00538: vm.Ldloc(0x48, 29);
  L00539: vm.CallExtern(0x7A, 131620); // argc=2; method[548] = Assets.Scripts.Framework.DatabinTable`2[[ResData.ResTrainLoadingConfig::GetDataByIndex(System.Int32)
  L00540: vm.Stloc(0x24, 31);
  L00541: vm.Ldloc(0x48, 24);
  L00542: vm.Ldnull(0x75, 0);
  L00543: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00544: vm.Brfalse(0x86, 100); // branch target PC=644; relative
  L00545: vm.Ldloc(0x48, 25);
  L00546: vm.Ldnull(0x75, 0);
  L00547: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00548: vm.Brfalse(0x86, 96); // branch target PC=644; relative
  L00549: vm.Ldloc(0x48, 26);
  L00550: vm.Ldnull(0x75, 0);
  L00551: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00552: vm.Brfalse(0x86, 92); // branch target PC=644; relative
  L00553: vm.Ldloc(0x48, 24);
  L00554: vm.CallExtern(0x7A, 66085); // argc=1; method[549] = UnityEngine.Component::GetComponent()
  L00555: vm.CallExtern(0x7A, 550); // argc=0; method[550] = Singleton`1[[CTextManager::get_instance()
  L00556: vm.Ldloc(0x48, 31);
  L00557: vm.Ldfld(0xA7, 155); // field[155] = szLoadingTitle; declaringType=225
  L00558: vm.CallExtern(0x7A, 131575); // argc=2; method[503] = CTextManager::GetText(System.String)
  L00559: vm.CallExtern(0x7A, 131296); // argc=2; method[224] = UnityEngine.UI.Text::set_text(System.String)
  L00560: vm.Ldloc(0x48, 25);
  L00561: vm.CallExtern(0x7A, 66087); // argc=1; method[551] = UnityEngine.Component::GetComponent()
  L00562: vm.CallExtern(0x7A, 552); // argc=0; method[552] = Singleton`1[[CTextManager::get_instance()
  L00563: vm.Ldloc(0x48, 31);
  L00564: vm.Ldfld(0xA7, 156); // field[156] = szLoadingDesc; declaringType=225
  L00565: vm.CallExtern(0x7A, 131575); // argc=2; method[503] = CTextManager::GetText(System.String)
  L00566: vm.CallExtern(0x7A, 131296); // argc=2; method[224] = UnityEngine.UI.Text::set_text(System.String)
  L00567: vm.Ldloc(0x48, 26);
  L00568: vm.CallExtern(0x7A, 66089); // argc=1; method[553] = UnityEngine.Component::GetComponent()
  L00569: vm.Ldsfld(0x3C, 157); // field[157] = s_Sprite_System_Newbie_Dir; declaringType=64
  L00570: vm.Ldloc(0x48, 31);
  L00571: vm.Ldfld(0xA7, 158); // field[158] = szLoadingPic; declaringType=225
  L00572: vm.CallExtern(0x7A, 131118); // argc=2; method[46] = System.String::Concat(System.String, System.String)
  L00573: vm.Ldc_I4(0x8F, 1);
  L00574: vm.Ldc_I4(0x8F, 0);
  L00575: vm.CallExtern(0x7A, 262698); // argc=4; method[554] = Assets.Scripts.UI.ImageExtension::SetSprite(UnityEngine.UI.Image, System.String, System.Boolean, System.Boolean)
  L00576: vm.Br(0x5D, 68); // branch target PC=644; relative
  L00577: vm.Ldloc(0x48, 23);
  L00578: vm.Ldloc(0x48, 21);
  L00579: vm.Blt_Un(0x6F, 7); // branch target PC=586; relative
  L00580: vm.Ldarg(0xA4, 0);
  L00581: vm.Ldarg(0xA4, 0);
  L00582: vm.Ldfld(0xA7, 152); // field[152] = trainingTimes; declaringType=198
  L00583: vm.Ldc_I4(0x8F, 1);
  L00584: vm.Add(0x50, 0);
  L00585: vm.Stfld(0x4B, 152); // field[152] = trainingTimes; declaringType=198
  L00586: vm.Ldloc(0x48, 19);
  L00587: vm.CallExtern(0x7A, 65598); // argc=1; method[62] = UnityEngine.Component::get_gameObject()
  L00588: vm.Ldc_I4(0x8F, 1);
  L00589: vm.CallExtern(0x7A, 131133); // argc=2; method[61] = GameObjectExtension::CustomSetActive(UnityEngine.GameObject, System.Boolean)
  L00590: vm.Ldloc(0x48, 10);
  L00591: vm.Ldfld(0xA7, 159); // field[159] = szImagePath; declaringType=212
  L00592: vm.Pop(0x80, 0);
  L00593: vm.Ldloc(0x48, 10);
  L00594: vm.Ldfld(0xA7, 160); // field[160] = szName; declaringType=212
  L00595: vm.Stloc(0x24, 32);
  L00596: vm.Ldloc(0x48, 10);
  L00597: vm.Ldfld(0xA7, 161); // field[161] = szHeroTitle; declaringType=212
  L00598: vm.Stloc(0x24, 33);
  L00599: vm.Ldloc(0x48, 10);
  L00600: vm.Ldfld(0xA7, 162); // field[162] = szHeroWarmTips; declaringType=212
  L00601: vm.Stloc(0x24, 34);
  L00602: vm.Ldloc(0x48, 19);
  L00603: vm.Ldstr(0x27, 125); // string[125] = "TxtContainer/TxtName"
  L00604: vm.CallExtern(0x7A, 131326); // argc=2; method[254] = UnityEngine.Transform::Find(System.String)
  L00605: vm.Stloc(0x24, 35);
  L00606: vm.Ldloc(0x48, 19);
  L00607: vm.Ldstr(0x27, 126); // string[126] = "TxtContainer/TxtTitle"
  L00608: vm.CallExtern(0x7A, 131326); // argc=2; method[254] = UnityEngine.Transform::Find(System.String)
  L00609: vm.Stloc(0x24, 36);
  L00610: vm.Ldloc(0x48, 19);
  L00611: vm.Ldstr(0x27, 123); // string[123] = "TxtDescription"
  L00612: vm.CallExtern(0x7A, 131326); // argc=2; method[254] = UnityEngine.Transform::Find(System.String)
  L00613: vm.Stloc(0x24, 37);
  L00614: vm.Ldloc(0x48, 35);
  L00615: vm.Ldnull(0x75, 0);
  L00616: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00617: vm.Brfalse(0x86, 27); // branch target PC=644; relative
  L00618: vm.Ldloc(0x48, 36);
  L00619: vm.Ldnull(0x75, 0);
  L00620: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00621: vm.Brfalse(0x86, 23); // branch target PC=644; relative
  L00622: vm.Ldloc(0x48, 37);
  L00623: vm.Ldnull(0x75, 0);
  L00624: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00625: vm.Brfalse(0x86, 19); // branch target PC=644; relative
  L00626: vm.Ldloc(0x48, 35);
  L00627: vm.CallExtern(0x7A, 66091); // argc=1; method[555] = UnityEngine.Component::GetComponent()
  L00628: vm.CallExtern(0x7A, 556); // argc=0; method[556] = Singleton`1[[CTextManager::get_instance()
  L00629: vm.Ldloc(0x48, 32);
  L00630: vm.CallExtern(0x7A, 131575); // argc=2; method[503] = CTextManager::GetText(System.String)
  L00631: vm.CallExtern(0x7A, 131296); // argc=2; method[224] = UnityEngine.UI.Text::set_text(System.String)
  L00632: vm.Ldloc(0x48, 36);
  L00633: vm.CallExtern(0x7A, 66093); // argc=1; method[557] = UnityEngine.Component::GetComponent()
  L00634: vm.CallExtern(0x7A, 558); // argc=0; method[558] = Singleton`1[[CTextManager::get_instance()
  L00635: vm.Ldloc(0x48, 33);
  L00636: vm.CallExtern(0x7A, 131575); // argc=2; method[503] = CTextManager::GetText(System.String)
  L00637: vm.CallExtern(0x7A, 131296); // argc=2; method[224] = UnityEngine.UI.Text::set_text(System.String)
  L00638: vm.Ldloc(0x48, 37);
  L00639: vm.CallExtern(0x7A, 66095); // argc=1; method[559] = UnityEngine.Component::GetComponent()
  L00640: vm.CallExtern(0x7A, 560); // argc=0; method[560] = Singleton`1[[CTextManager::get_instance()
  L00641: vm.Ldloc(0x48, 34);
  L00642: vm.CallExtern(0x7A, 131575); // argc=2; method[503] = CTextManager::GetText(System.String)
  L00643: vm.CallExtern(0x7A, 131296); // argc=2; method[224] = UnityEngine.UI.Text::set_text(System.String)
  L00644: vm.Ldarg(0xA4, 0);
  L00645: vm.Ldloc(0x48, 3);
  L00646: vm.Ldloc(0x48, 2);
  L00647: vm.CallExtern(0x7A, 197169); // argc=3; method[561] = Assets.Scripts.GameSystem.PVELoadingView::SetNewbeeTips(System.Boolean, System.String)
  L00648: vm.Ret(0xAD, 0);
}
