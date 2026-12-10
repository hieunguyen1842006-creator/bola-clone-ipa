// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00015(VmState vm) {
  L00000: vm.StackSpace(0x92, 2949137);
  L00001: vm.Ldloca(0x0D, 16);
  L00002: vm.Initobj(0x97, 111); // type[111] = ResData.RES_ENTERTAINMENT_MAP_SUB_TYPE, AovTdr, Version=0.0.0.0, Culture=neutral, PublicKeyToken=null
  L00003: vm.Ldloca(0x0D, 44);
  L00004: vm.Initobj(0x97, 112); // type[112] = Assets.Scripts.UI.stUIEventParams, Project_d, Version=0.0.0.0, Culture=neutral, PublicKeyToken=null
  L00005: vm.Newanon(0x43, 0);
  L00006: vm.Stloc(0x24, 0);
  L00007: vm.Ldloc(0x48, 0);
  L00008: vm.Ldarg(0xA4, 0);
  L00009: vm.Stfld(0x4B, -1);
  L00010: vm.Ldc_I4(0x8F, 17697);
  L00011: vm.CallExtern(0x7A, 65540); // argc=1; method[4] = bq.TsHotfixCommonHelper::CheckNeedHot(System.Int32)
  L00012: vm.Brfalse(0x86, 23); // branch target PC=35; relative
  L00013: vm.Ldc_I4(0x8F, 17697);
  L00014: vm.Ldloca(0x0D, 6);
  L00015: vm.Ldloca(0x0D, 7);
  L00016: vm.Ldarg(0xA4, 0);
  L00017: vm.Ldstr(0x27, 3); // string[3] = "o"
  L00018: vm.Ldarg(0xA4, 1);
  L00019: vm.Ldnull(0x75, 0);
  L00020: vm.Ldnull(0x75, 0);
  L00021: vm.Ldnull(0x75, 0);
  L00022: vm.Ldnull(0x75, 0);
  L00023: vm.Ldnull(0x75, 0);
  L00024: vm.Ldnull(0x75, 0);
  L00025: vm.Ldnull(0x75, 0);
  L00026: vm.Ldnull(0x75, 0);
  L00027: vm.Ldnull(0x75, 0);
  L00028: vm.Ldnull(0x75, 0);
  L00029: vm.Ldnull(0x75, 0);
  L00030: vm.CallExtern(0x7A, 1114126); // argc=17; method[14] = bq.TsHotfixCommonHelper::TryExecuteHotUpdateUnsafe(System.Int32, System.Boolean&, System.Object&, System.Object, System.String, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object)
  L00031: vm.Brfalse(0x86, 4); // branch target PC=35; relative
  L00032: vm.Ldloc(0x48, 6);
  L00033: vm.Brfalse(0x86, 2); // branch target PC=35; relative
  L00034: vm.Ret(0xAD, 0);
  L00035: vm.CallExtern(0x7A, 124); // argc=0; method[124] = Singleton`1[[NewbieWeakGuideControl::GetInstance()
  L00036: vm.Ldfld(0xA7, 60); // field[60] = curWeakMainLineConf; declaringType=102
  L00037: vm.Brfalse(0x86, 10); // branch target PC=47; relative
  L00038: vm.CallExtern(0x7A, 125); // argc=0; method[125] = Singleton`1[[NewbieWeakGuideControl::GetInstance()
  L00039: vm.Ldfld(0xA7, 60); // field[60] = curWeakMainLineConf; declaringType=102
  L00040: vm.Ldfld(0xA7, 61); // field[61] = dwID; declaringType=116
  L00041: vm.Ldc_I4(0x8F, 449);
  L00042: vm.Bne_Un(0x2B, 5); // branch target PC=47; relative
  L00043: vm.CallExtern(0x7A, 126); // argc=0; method[126] = Singleton`1[[NewbieWeakGuideControl::GetInstance()
  L00044: vm.Ldc_I4(0x8F, 449);
  L00045: vm.Ldc_I4(0x8F, 0);
  L00046: vm.CallExtern(0x7A, 196735); // argc=3; method[127] = NewbieWeakGuideControl::Complete(System.UInt32, System.UInt32)
  L00047: vm.CallExtern(0x7A, 128); // argc=0; method[128] = UnityEngine.Time::get_realtimeSinceStartupAsDouble()
  L00048: vm.Stloc(0x24, 1);
  L00049: vm.Ldstr(0x27, 54); // string[54] = "进入匹配倒计时界面"
  L00050: vm.Stloc(0x24, 2);
  L00051: vm.Ldarg(0xA4, 0);
  L00052: vm.Ldfld(0xA7, 62); // field[62] = IsUseGM; declaringType=113
  L00053: vm.Brfalse(0x86, 6); // branch target PC=59; relative
  L00054: vm.Ldarg(0xA4, 0);
  L00055: vm.Ldarg(0xA4, 0);
  L00056: vm.Ldfld(0xA7, 63); // field[63] = GMPlayerCount; declaringType=113
  L00057: vm.Call(0x2D, 131090); // argc=2; VM_00018
  L00058: vm.Br(0x5D, 8); // branch target PC=66; relative
  L00059: vm.Ldarg(0xA4, 0);
  L00060: vm.Ldarg(0xA4, 0);
  L00061: vm.Ldfld(0xA7, 65); // field[65] = mapId; declaringType=113
  L00062: vm.Ldarg(0xA4, 0);
  L00063: vm.Ldfld(0xA7, 66); // field[66] = mapType; declaringType=113
  L00064: vm.CallExtern(0x7A, 131201); // argc=2; method[129] = Assets.Scripts.GameSystem.CLevelCfgLogicManager::GetMapPlayerNum(System.UInt32, CSProtocol.COM_BATTLE_MAP_TYPE)
  L00065: vm.Call(0x2D, 131090); // argc=2; VM_00018
  L00066: vm.CallExtern(0x7A, 130); // argc=0; method[130] = Singleton`1[[Assets.Scripts.UI.OLDSYS_CUIEventManager::get_instance()
  L00067: vm.Ldc_I4(0x8F, 1501);
  L00068: vm.Ldc_I4(0x8F, 0);
  L00069: vm.Ldnull(0x75, 0);
  L00070: vm.CallExtern(0x7A, 262237); // argc=4; method[93] = Assets.Scripts.UI.OLDSYS_CUIEventManager::DispatchUIEvent(Assets.Scripts.UI.OLDSYS_enUIEventID, System.Boolean, Assets.Scripts.UI.OLDSYS_CUIEventManager+ExceptionHandler)
  L00071: vm.Ldarg(0xA4, 0);
  L00072: vm.CallExtern(0x7A, 65667); // argc=1; method[131] = Assets.Scripts.GameSystem.CMatchingSystem::ProcessTeamRoom2MatchEvent()
  L00073: vm.Ldarg(0xA4, 0);
  L00074: vm.Ldc_I4(0x8F, 0);
  L00075: vm.Stfld(0x4B, 67); // field[67] = confirmPlayerNum; declaringType=113
  L00076: vm.CallExtern(0x7A, 132); // argc=0; method[132] = Singleton`1[[Assets.Scripts.GameSystem.CRoomSystem::GetInstance()
  L00077: vm.Ldfld(0xA7, 68); // field[68] = roomInfo; declaringType=121
  L00078: vm.Stloc(0x24, 3);
  L00079: vm.Ldarg(0xA4, 0);
  L00080: vm.Ldc_I4(0x8F, 1);
  L00081: vm.Call(0x2D, 131091); // argc=2; VM_00019
  L00082: vm.Ldarg(0xA4, 0);
  L00083: vm.Ldnull(0x75, 0);
  L00084: vm.Stfld(0x4B, 70); // field[70] = LoadConfirm2v2Func; declaringType=113
  L00085: vm.Ldarg(0xA4, 0);
  L00086: vm.Ldnull(0x75, 0);
  L00087: vm.Stfld(0x4B, 71); // field[71] = MatchingView2v2Ctrl; declaringType=113
  L00088: vm.CallExtern(0x7A, 133); // argc=0; method[133] = Singleton`1[[Assets.Scripts.GameSystem.CMatchingSystem::GetInstance()
  L00089: vm.CallExtern(0x7A, 65670); // argc=1; method[134] = Assets.Scripts.GameSystem.CMatchingSystem::GetTeamWindowView()
  L00090: vm.Stloc(0x24, 4);
  L00091: vm.Ldloc(0x48, 4);
  L00092: vm.Ldnull(0x75, 0);
  L00093: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00094: vm.Brfalse(0x86, 5); // branch target PC=99; relative
  L00095: vm.Ldloc(0x48, 4);
  L00096: vm.CallExtern(0x7A, 65671); // argc=1; method[135] = Assets.Scripts.GameSystem.MatchingTeamWindowViewNew::CloseReturnFlowRewardTips()
  L00097: vm.Ldloc(0x48, 4);
  L00098: vm.CallExtern(0x7A, 65672); // argc=1; method[136] = Assets.Scripts.GameSystem.MatchingTeamWindowViewNew::CloseWanWuBoxRewardTips()
  L00099: vm.Ldloc(0x48, 3);
  L00100: vm.Brfalse(0x86, 524); // branch target PC=624; relative
  L00101: vm.Ldloc(0x48, 3);
  L00102: vm.CallExtern(0x7A, 65673); // argc=1; method[137] = Assets.Scripts.GameSystem.RoomInfo::IsFiveCamp()
  L00103: vm.Ldloc(0x48, 3);
  L00104: vm.CallExtern(0x7A, 65674); // argc=1; method[138] = Assets.Scripts.GameSystem.RoomInfo::IsPlentyMode()
  L00105: vm.Pop(0x80, 0);
  L00106: vm.Ldloc(0x48, 3);
  L00107: vm.CallExtern(0x7A, 65675); // argc=1; method[139] = Assets.Scripts.GameSystem.RoomInfo::IsAutoChessMode()
  L00108: vm.Stloc(0x24, 8);
  L00109: vm.Ldloc(0x48, 3);
  L00110: vm.CallExtern(0x7A, 65676); // argc=1; method[140] = Assets.Scripts.GameSystem.RoomInfo::IsMasterMatchingMode()
  L00111: vm.Stloc(0x24, 9);
  L00112: vm.Ldloc(0x48, 3);
  L00113: vm.CallExtern(0x7A, 65677); // argc=1; method[141] = Assets.Scripts.GameSystem.RoomInfo::IsRaceMode()
  L00114: vm.Stloc(0x24, 10);
  L00115: vm.Ldloc(0x48, 3);
  L00116: vm.CallExtern(0x7A, 65678); // argc=1; method[142] = Assets.Scripts.GameSystem.RoomInfo::IsMiniRaceMode()
  L00117: vm.Stloc(0x24, 11);
  L00118: vm.Ldloc(0x48, 3);
  L00119: vm.CallExtern(0x7A, 65679); // argc=1; method[143] = Assets.Scripts.GameSystem.RoomInfo::Is2v2Mode()
  L00120: vm.Stloc(0x24, 12);
  L00121: vm.Ldloc(0x48, 3);
  L00122: vm.CallExtern(0x7A, 65680); // argc=1; method[144] = Assets.Scripts.GameSystem.RoomInfo::IsGuangAn()
  L00123: vm.Stloc(0x24, 13);
  L00124: vm.Ldloc(0x48, 3);
  L00125: vm.CallExtern(0x7A, 65681); // argc=1; method[145] = Assets.Scripts.GameSystem.RoomInfo::IsBossRush()
  L00126: vm.Stloc(0x24, 14);
  L00127: vm.Ldloc(0x48, 10);
  L00128: vm.Or(0x4F, 0);
  L00129: vm.Brtrue(0x7F, 4); // branch target PC=133; relative
  L00130: vm.Ldloc(0x48, 3);
  L00131: vm.CallExtern(0x7A, 65682); // argc=1; method[146] = Assets.Scripts.GameSystem.RoomInfo::IsTinyArena()
  L00132: vm.Brfalse(0x86, 28); // branch target PC=160; relative
  L00133: vm.Ldarg(0xA4, 0);
  L00134: vm.Ldsfld(0x3C, 72); // field[72] = PATH_MATCHING_CONFIRMBOX_FiveCamp; declaringType=113
  L00135: vm.Ldc_I4(0x8F, 0);
  L00136: vm.CallExtern(0x7A, 196755); // argc=3; method[147] = Assets.Scripts.GameSystem.CMatchingSystem::OpenSubForm(System.String, System.Boolean)
  L00137: vm.Stloc(0x24, 15);
  L00138: vm.CallExtern(0x7A, 148); // argc=0; method[148] = MonoSingleton`1[[Assets.Scripts.Sound.CSoundManager::GetInstance()
  L00139: vm.Ldstr(0x27, 55); // string[55] = "Play_UI_Matching_Scrimmage_Suc"
  L00140: vm.Ldnull(0x75, 0);
  L00141: vm.CallExtern(0x7A, 196757); // argc=3; method[149] = Assets.Scripts.Sound.CSoundManager::PostEvent(System.String, UnityEngine.GameObject)
  L00142: vm.Pop(0x80, 0);
  L00143: vm.CallExtern(0x7A, 150); // argc=0; method[150] = Utility::VibrateHelper()
  L00144: vm.Ldloc(0x48, 15);
  L00145: vm.CallExtern(0x7A, 65687); // argc=1; method[151] = Assets.Scripts.GameSystem.CMatchingView::AddDynamicObjectForFiveCamp(Assets.Scripts.UI.OLDSYS_CUIFormScript)
  L00146: vm.Ldloc(0x48, 15);
  L00147: vm.CallExtern(0x7A, 65598); // argc=1; method[62] = UnityEngine.Component::get_gameObject()
  L00148: vm.Ldarg(0xA4, 0);
  L00149: vm.Call(0x2D, 65556); // argc=1; VM_00020
  L00150: vm.Ldloca(0x0D, 3);
  L00151: vm.Ldloc(0x48, 15);
  L00152: vm.CallExtern(0x7A, 262296); // argc=4; method[152] = Assets.Scripts.GameSystem.CMatchingView::InitConfirmBoxForFiveCamp(UnityEngine.GameObject, System.Int32, Assets.Scripts.GameSystem.RoomInfo&, Assets.Scripts.UI.OLDSYS_CUIFormScript)
  L00153: vm.Ldarg(0xA4, 0);
  L00154: vm.Ldloc(0x48, 15);
  L00155: vm.Ldc_I4(0x8F, 1);
  L00156: vm.Ldc_I4(0x8F, 0);
  L00157: vm.Ldc_I4(0x8F, 0);
  L00158: vm.CallExtern(0x7A, 327801); // argc=5; method[121] = Assets.Scripts.GameSystem.CMatchingSystem::SetMatchingConfirmTitle(Assets.Scripts.UI.OLDSYS_CUIFormScript, System.Boolean, System.Boolean, System.Boolean)
  L00159: vm.Br(0x5D, 463); // branch target PC=622; relative
  L00160: vm.Ldloc(0x48, 8);
  L00161: vm.Brfalse(0x86, 27); // branch target PC=188; relative
  L00162: vm.Ldloc(0x48, 3);
  L00163: vm.Ldfld(0xA7, 45); // field[45] = roomAttrib; declaringType=62
  L00164: vm.Ldfld(0xA7, 73); // field[73] = dwMapId; declaringType=63
  L00165: vm.CallExtern(0x7A, 65689); // argc=1; method[153] = Assets.Scripts.Framework.GameDataMgr::GetEntertainmentSubType(System.Int32)
  L00166: vm.Stloc(0x24, 16);
  L00167: vm.CallExtern(0x7A, 150); // argc=0; method[150] = Utility::VibrateHelper()
  L00168: vm.Ldarg(0xA4, 0);
  L00169: vm.Ldsfld(0x3C, 74); // field[74] = PATH_MATCHING_CONFIRMBOX_AUTOCHESS; declaringType=113
  L00170: vm.Ldc_I4(0x8F, 0);
  L00171: vm.CallExtern(0x7A, 196755); // argc=3; method[147] = Assets.Scripts.GameSystem.CMatchingSystem::OpenSubForm(System.String, System.Boolean)
  L00172: vm.Stloc(0x24, 17);
  L00173: vm.Ldarg(0xA4, 0);
  L00174: vm.Ldloc(0x48, 17);
  L00175: vm.Ldc_I4(0x8F, 0);
  L00176: vm.Ldc_I4(0x8F, 0);
  L00177: vm.Ldc_I4(0x8F, 1);
  L00178: vm.CallExtern(0x7A, 327801); // argc=5; method[121] = Assets.Scripts.GameSystem.CMatchingSystem::SetMatchingConfirmTitle(Assets.Scripts.UI.OLDSYS_CUIFormScript, System.Boolean, System.Boolean, System.Boolean)
  L00179: vm.Ldloc(0x48, 17);
  L00180: vm.Ldarg(0xA4, 0);
  L00181: vm.Call(0x2D, 65556); // argc=1; VM_00020
  L00182: vm.Ldloca(0x0D, 3);
  L00183: vm.Ldloc(0x48, 16);
  L00184: vm.Ldc_I4(0x8F, 10);
  L00185: vm.Ceq(0xA6, 0);
  L00186: vm.CallExtern(0x7A, 262298); // argc=4; method[154] = Assets.Scripts.GameSystem.CMatchingView::InitAutoChessConfirmBox(Assets.Scripts.UI.OLDSYS_CUIFormScript, System.Int32, Assets.Scripts.GameSystem.RoomInfo&, System.Boolean)
  L00187: vm.Br(0x5D, 435); // branch target PC=622; relative
  L00188: vm.Ldloc(0x48, 9);
  L00189: vm.Brfalse(0x86, 8); // branch target PC=197; relative
  L00190: vm.CallExtern(0x7A, 155); // argc=0; method[155] = Assets.LuaAdapter.LuaRoot::get_LuaEnv()
  L00191: vm.CallExtern(0x7A, 65692); // argc=1; method[156] = XLua.LuaEnv::NewTable()
  L00192: vm.Stloc(0x24, 18);
  L00193: vm.Ldstr(0x27, 56); // string[56] = "AOV.MasterMatch.MasterMatchingConfirm"
  L00194: vm.Ldloc(0x48, 18);
  L00195: vm.CallExtern(0x7A, 131229); // argc=2; method[157] = Assets.LuaAdapter.CUILuaView::Open(System.String, XLua.LuaTable)
  L00196: vm.Br(0x5D, 426); // branch target PC=622; relative
  L00197: vm.Ldloc(0x48, 12);
  L00198: vm.Brfalse(0x86, 4); // branch target PC=202; relative
  L00199: vm.Ldarg(0xA4, 0);
  L00200: vm.CallExtern(0x7A, 65694); // argc=1; method[158] = Assets.Scripts.GameSystem.CMatchingSystem::Load2v2ConfirmBoxPanel()
  L00201: vm.Br(0x5D, 421); // branch target PC=622; relative
  L00202: vm.Ldloc(0x48, 13);
  L00203: vm.Brfalse(0x86, 59); // branch target PC=262; relative
  L00204: vm.CallExtern(0x7A, 159); // argc=0; method[159] = Assets.Scripts.GameSystem.CUICommonSystem::GetCurrentDeviceIsLow()
  L00205: vm.Stloc(0x24, 19);
  L00206: vm.CallExtern(0x7A, 150); // argc=0; method[150] = Utility::VibrateHelper()
  L00207: vm.CallExtern(0x7A, 160); // argc=0; method[160] = Singleton`1[[Assets.Scripts.UI.OLDSYS_CUIManager::GetInstance()
  L00208: vm.Ldc_I4(0x8F, 1);
  L00209: vm.CallExtern(0x7A, 131233); // argc=2; method[161] = Assets.Scripts.UI.OLDSYS_CUIManager::CloseAllFormExceptLobbyAndMatchingTeam(System.Boolean)
  L00210: vm.Ldarg(0xA4, 0);
  L00211: vm.Ldsfld(0x3C, 75); // field[75] = PATH_MATCHING_CONFIRMBOX; declaringType=113
  L00212: vm.Ldc_I4(0x8F, 0);
  L00213: vm.CallExtern(0x7A, 196755); // argc=3; method[147] = Assets.Scripts.GameSystem.CMatchingSystem::OpenSubForm(System.String, System.Boolean)
  L00214: vm.Stloc(0x24, 20);
  L00215: vm.Ldloc(0x48, 20);
  L00216: vm.CallExtern(0x7A, 65598); // argc=1; method[62] = UnityEngine.Component::get_gameObject()
  L00217: vm.Ldstr(0x27, 57); // string[57] = "PanelDynamicBG"
  L00218: vm.CallExtern(0x7A, 131172); // argc=2; method[100] = Utility::FindChild(UnityEngine.GameObject, System.String)
  L00219: vm.Stloc(0x24, 21);
  L00220: vm.CallExtern(0x7A, 162); // argc=0; method[162] = Singleton`1[[Assets.Scripts.GameSystem.CUICommonSystem::GetInstance()
  L00221: vm.Ldloc(0x48, 20);
  L00222: vm.Ldloc(0x48, 21);
  L00223: vm.Ldstr(0x27, 58); // string[58] = "MatchingConfirmHolidayGuangAnBG"
  L00224: vm.Ldstr(0x27, 58); // string[58] = "MatchingConfirmHolidayGuangAnBG"
  L00225: vm.Ldc_I4(0x8F, 0);
  L00226: vm.Ldloc(0x48, 19);
  L00227: vm.CallExtern(0x7A, 458915); // argc=7; method[163] = Assets.Scripts.GameSystem.CUICommonSystem::LoadHolidayDynamic(Assets.Scripts.UI.OLDSYS_CUIFormScript, UnityEngine.GameObject, System.String, System.String, System.Boolean, System.Boolean)
  L00228: vm.Pop(0x80, 0);
  L00229: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00230: vm.Ldstr(0x27, 59); // string[59] = "加载光暗对决的特殊资源{0}"
  L00231: vm.CallExtern(0x7A, 164); // argc=0; method[164] = UnityEngine.Time::get_frameCount()
  L00232: vm.CallExtern(0x7A, 65544); // argc=1; method[8] = bq.impl.param_wrapper::op_Implicit(System.Int32)
  L00233: vm.CallExtern(0x7A, 196652); // argc=3; method[44] = bq.log::info(System.String, bq.impl.param_wrapper)
  L00234: vm.Pop(0x80, 0);
  L00235: vm.Ldc_I4(0x8F, 0);
  L00236: vm.CallExtern(0x7A, 65658); // argc=1; method[122] = Assets.Scripts.GameSystem.CMatchingSystem::GetMatchingConfirmBoxHolidayView(System.Boolean)
  L00237: vm.Stloc(0x24, 22);
  L00238: vm.Ldarg(0xA4, 0);
  L00239: vm.Ldloc(0x48, 3);
  L00240: vm.Ldfld(0xA7, 45); // field[45] = roomAttrib; declaringType=62
  L00241: vm.Ldfld(0xA7, 76); // field[76] = bMapType; declaringType=63
  L00242: vm.CallExtern(0x7A, 131237); // argc=2; method[165] = Assets.Scripts.GameSystem.CMatchingSystem::checkTeamLaderGradeMax(System.Int32)
  L00243: vm.Stloc(0x24, 23);
  L00244: vm.Ldarg(0xA4, 0);
  L00245: vm.Ldnull(0x75, 0);
  L00246: vm.Ldc_I4(0x8F, 0);
  L00247: vm.Ldc_I4(0x8F, 0);
  L00248: vm.Ldc_I4(0x8F, 0);
  L00249: vm.CallExtern(0x7A, 327801); // argc=5; method[121] = Assets.Scripts.GameSystem.CMatchingSystem::SetMatchingConfirmTitle(Assets.Scripts.UI.OLDSYS_CUIFormScript, System.Boolean, System.Boolean, System.Boolean)
  L00250: vm.Ldloc(0x48, 22);
  L00251: vm.Ldnull(0x75, 0);
  L00252: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00253: vm.Brfalse(0x86, 369); // branch target PC=622; relative
  L00254: vm.Ldloc(0x48, 22);
  L00255: vm.Ldloc(0x48, 20);
  L00256: vm.Ldarg(0xA4, 0);
  L00257: vm.Call(0x2D, 65556); // argc=1; VM_00020
  L00258: vm.Ldloca(0x0D, 3);
  L00259: vm.Ldloc(0x48, 23);
  L00260: vm.CallExtern(0x7A, 327803); // argc=5; method[123] = Assets.Scripts.GameSystem.MatchingConfirmBoxHolidayView::InitHeroCampListInfo(Assets.Scripts.UI.OLDSYS_CUIFormScript, System.Int32, Assets.Scripts.GameSystem.RoomInfo&, System.Int32)
  L00261: vm.Br(0x5D, 361); // branch target PC=622; relative
  L00262: vm.Ldloc(0x48, 14);
  L00263: vm.Brfalse(0x86, 59); // branch target PC=322; relative
  L00264: vm.CallExtern(0x7A, 159); // argc=0; method[159] = Assets.Scripts.GameSystem.CUICommonSystem::GetCurrentDeviceIsLow()
  L00265: vm.Stloc(0x24, 24);
  L00266: vm.CallExtern(0x7A, 150); // argc=0; method[150] = Utility::VibrateHelper()
  L00267: vm.CallExtern(0x7A, 166); // argc=0; method[166] = Singleton`1[[Assets.Scripts.UI.OLDSYS_CUIManager::GetInstance()
  L00268: vm.Ldc_I4(0x8F, 1);
  L00269: vm.CallExtern(0x7A, 131233); // argc=2; method[161] = Assets.Scripts.UI.OLDSYS_CUIManager::CloseAllFormExceptLobbyAndMatchingTeam(System.Boolean)
  L00270: vm.Ldarg(0xA4, 0);
  L00271: vm.Ldsfld(0x3C, 75); // field[75] = PATH_MATCHING_CONFIRMBOX; declaringType=113
  L00272: vm.Ldc_I4(0x8F, 0);
  L00273: vm.CallExtern(0x7A, 196755); // argc=3; method[147] = Assets.Scripts.GameSystem.CMatchingSystem::OpenSubForm(System.String, System.Boolean)
  L00274: vm.Stloc(0x24, 25);
  L00275: vm.Ldloc(0x48, 25);
  L00276: vm.CallExtern(0x7A, 65598); // argc=1; method[62] = UnityEngine.Component::get_gameObject()
  L00277: vm.Ldstr(0x27, 57); // string[57] = "PanelDynamicBG"
  L00278: vm.CallExtern(0x7A, 131172); // argc=2; method[100] = Utility::FindChild(UnityEngine.GameObject, System.String)
  L00279: vm.Stloc(0x24, 26);
  L00280: vm.CallExtern(0x7A, 167); // argc=0; method[167] = Singleton`1[[Assets.Scripts.GameSystem.CUICommonSystem::GetInstance()
  L00281: vm.Ldloc(0x48, 25);
  L00282: vm.Ldloc(0x48, 26);
  L00283: vm.Ldstr(0x27, 60); // string[60] = "MatchingConfirmHolidayBossRushBG"
  L00284: vm.Ldstr(0x27, 60); // string[60] = "MatchingConfirmHolidayBossRushBG"
  L00285: vm.Ldc_I4(0x8F, 0);
  L00286: vm.Ldloc(0x48, 24);
  L00287: vm.CallExtern(0x7A, 458915); // argc=7; method[163] = Assets.Scripts.GameSystem.CUICommonSystem::LoadHolidayDynamic(Assets.Scripts.UI.OLDSYS_CUIFormScript, UnityEngine.GameObject, System.String, System.String, System.Boolean, System.Boolean)
  L00288: vm.Pop(0x80, 0);
  L00289: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00290: vm.Ldstr(0x27, 61); // string[61] = "加载BossRush的特殊资源{0}"
  L00291: vm.CallExtern(0x7A, 164); // argc=0; method[164] = UnityEngine.Time::get_frameCount()
  L00292: vm.CallExtern(0x7A, 65544); // argc=1; method[8] = bq.impl.param_wrapper::op_Implicit(System.Int32)
  L00293: vm.CallExtern(0x7A, 196652); // argc=3; method[44] = bq.log::info(System.String, bq.impl.param_wrapper)
  L00294: vm.Pop(0x80, 0);
  L00295: vm.Ldc_I4(0x8F, 0);
  L00296: vm.CallExtern(0x7A, 65658); // argc=1; method[122] = Assets.Scripts.GameSystem.CMatchingSystem::GetMatchingConfirmBoxHolidayView(System.Boolean)
  L00297: vm.Stloc(0x24, 27);
  L00298: vm.Ldarg(0xA4, 0);
  L00299: vm.Ldloc(0x48, 3);
  L00300: vm.Ldfld(0xA7, 45); // field[45] = roomAttrib; declaringType=62
  L00301: vm.Ldfld(0xA7, 76); // field[76] = bMapType; declaringType=63
  L00302: vm.CallExtern(0x7A, 131237); // argc=2; method[165] = Assets.Scripts.GameSystem.CMatchingSystem::checkTeamLaderGradeMax(System.Int32)
  L00303: vm.Stloc(0x24, 28);
  L00304: vm.Ldarg(0xA4, 0);
  L00305: vm.Ldnull(0x75, 0);
  L00306: vm.Ldc_I4(0x8F, 0);
  L00307: vm.Ldc_I4(0x8F, 0);
  L00308: vm.Ldc_I4(0x8F, 0);
  L00309: vm.CallExtern(0x7A, 327801); // argc=5; method[121] = Assets.Scripts.GameSystem.CMatchingSystem::SetMatchingConfirmTitle(Assets.Scripts.UI.OLDSYS_CUIFormScript, System.Boolean, System.Boolean, System.Boolean)
  L00310: vm.Ldloc(0x48, 27);
  L00311: vm.Ldnull(0x75, 0);
  L00312: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00313: vm.Brfalse(0x86, 309); // branch target PC=622; relative
  L00314: vm.Ldloc(0x48, 27);
  L00315: vm.Ldloc(0x48, 25);
  L00316: vm.Ldarg(0xA4, 0);
  L00317: vm.Call(0x2D, 65556); // argc=1; VM_00020
  L00318: vm.Ldloca(0x0D, 3);
  L00319: vm.Ldloc(0x48, 28);
  L00320: vm.CallExtern(0x7A, 327803); // argc=5; method[123] = Assets.Scripts.GameSystem.MatchingConfirmBoxHolidayView::InitHeroCampListInfo(Assets.Scripts.UI.OLDSYS_CUIFormScript, System.Int32, Assets.Scripts.GameSystem.RoomInfo&, System.Int32)
  L00321: vm.Br(0x5D, 301); // branch target PC=622; relative
  L00322: vm.Ldarg(0xA4, 0);
  L00323: vm.Ldloc(0x48, 3);
  L00324: vm.Ldfld(0xA7, 45); // field[45] = roomAttrib; declaringType=62
  L00325: vm.Ldfld(0xA7, 76); // field[76] = bMapType; declaringType=63
  L00326: vm.CallExtern(0x7A, 131237); // argc=2; method[165] = Assets.Scripts.GameSystem.CMatchingSystem::checkTeamLaderGradeMax(System.Int32)
  L00327: vm.Stloc(0x24, 29);
  L00328: vm.CallExtern(0x7A, 159); // argc=0; method[159] = Assets.Scripts.GameSystem.CUICommonSystem::GetCurrentDeviceIsLow()
  L00329: vm.Stloc(0x24, 30);
  L00330: vm.CallExtern(0x7A, 168); // argc=0; method[168] = MonoSingleton`1[[NewbieGuideManager::GetInstance()
  L00331: vm.CallExtern(0x7A, 65705); // argc=1; method[169] = NewbieGuideManager::StopCurrentGuide()
  L00332: vm.CallExtern(0x7A, 170); // argc=0; method[170] = MonoSingleton`1[[NewbieGuideManager::GetInstance()
  L00333: vm.Ldc_I4(0x8F, 39);
  L00334: vm.CallExtern(0x7A, 171); // argc=0; method[171] = System.Array::Empty()
  L00335: vm.CallExtern(0x7A, 196780); // argc=3; method[172] = NewbieGuideManager::CheckTriggerTime(NewbieGuideTriggerTimeType, System.UInt32[])
  L00336: vm.Brtrue(0x7F, 10); // branch target PC=346; relative
  L00337: vm.Ldsfld(0x3C, 77); // field[77] = ignoreAnim; declaringType=139
  L00338: vm.Brtrue(0x7F, 8); // branch target PC=346; relative
  L00339: vm.Ldarg(0xA4, 0);
  L00340: vm.Ldfld(0xA7, 78); // field[78] = formMultiMatchingIsShowWhenMatchingSuc; declaringType=113
  L00341: vm.Brfalse(0x86, 5); // branch target PC=346; relative
  L00342: vm.Ldloc(0x48, 11);
  L00343: vm.Ldc_I4(0x8F, 0);
  L00344: vm.Ceq(0xA6, 0);
  L00345: vm.Br(0x5D, 2); // branch target PC=347; relative
  L00346: vm.Ldc_I4(0x8F, 0);
  L00347: vm.CallExtern(0x7A, 173); // argc=0; method[173] = Singleton`1[[Assets.Scripts.GameSystem.CMatchingSystem::GetInstance()
  L00348: vm.CallExtern(0x7A, 65670); // argc=1; method[134] = Assets.Scripts.GameSystem.CMatchingSystem::GetTeamWindowView()
  L00349: vm.Stloc(0x24, 31);
  L00350: vm.Ldloc(0x48, 31);
  L00351: vm.Ldnull(0x75, 0);
  L00352: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00353: vm.Brfalse(0x86, 3); // branch target PC=356; relative
  L00354: vm.Ldloc(0x48, 31);
  L00355: vm.CallExtern(0x7A, 65710); // argc=1; method[174] = Assets.Scripts.GameSystem.MatchingTeamWindowViewNew::HideStarProtect()
  L00356: vm.Brfalse(0x86, 71); // branch target PC=427; relative
  L00357: vm.Ldloc(0x48, 31);
  L00358: vm.Ldnull(0x75, 0);
  L00359: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00360: vm.Brfalse(0x86, 67); // branch target PC=427; relative
  L00361: vm.Ldloc(0x48, 31);
  L00362: vm.Ldfld(0xA7, 79); // field[79] = BGCtrl; declaringType=124
  L00363: vm.CallExtern(0x7A, 65603); // argc=1; method[67] = UnityEngine.Object::op_Implicit(UnityEngine.Object)
  L00364: vm.Brfalse(0x86, 63); // branch target PC=427; relative
  L00365: vm.Ldloc(0x48, 31);
  L00366: vm.Ldfld(0xA7, 79); // field[79] = BGCtrl; declaringType=124
  L00367: vm.Ldfld(0xA7, 80); // field[80] = DynamicNormalBigBgView; declaringType=140
  L00368: vm.CallExtern(0x7A, 65603); // argc=1; method[67] = UnityEngine.Object::op_Implicit(UnityEngine.Object)
  L00369: vm.Brfalse(0x86, 58); // branch target PC=427; relative
  L00370: vm.Ldloc(0x48, 31);
  L00371: vm.Ldfld(0xA7, 79); // field[79] = BGCtrl; declaringType=124
  L00372: vm.Ldfld(0xA7, 80); // field[80] = DynamicNormalBigBgView; declaringType=140
  L00373: vm.CallExtern(0x7A, 65711); // argc=1; method[175] = UnityEngine.Component::GetComponentInChildren()
  L00374: vm.Ldnull(0x75, 0);
  L00375: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00376: vm.Brfalse(0x86, 51); // branch target PC=427; relative
  L00377: vm.CallExtern(0x7A, 176); // argc=0; method[176] = Singleton`1[[Assets.Scripts.UI.OLDSYS_CUIManager::GetInstance()
  L00378: vm.Ldsfld(0x3C, 81); // field[81] = PATH_MATCHING_MULTI; declaringType=113
  L00379: vm.CallExtern(0x7A, 131156); // argc=2; method[84] = Assets.Scripts.UI.OLDSYS_CUIManager::GetForm(System.String)
  L00380: vm.Stloc(0x24, 32);
  L00381: vm.Ldloc(0x48, 31);
  L00382: vm.Ldloc(0x48, 11);
  L00383: vm.CallExtern(0x7A, 131249); // argc=2; method[177] = Assets.Scripts.GameSystem.MatchingTeamWindowViewNew::LoadMatchConfirmRes(System.Boolean)
  L00384: vm.Ldloc(0x48, 31);
  L00385: vm.Ldfld(0xA7, 82); // field[82] = formBlocker; declaringType=124
  L00386: vm.Ldc_I4(0x8F, 1);
  L00387: vm.CallExtern(0x7A, 131133); // argc=2; method[61] = GameObjectExtension::CustomSetActive(UnityEngine.GameObject, System.Boolean)
  L00388: vm.Ldloc(0x48, 31);
  L00389: vm.Ldc_I4(0x8F, 0);
  L00390: vm.CallExtern(0x7A, 131250); // argc=2; method[178] = Assets.Scripts.GameSystem.MatchingTeamWindowViewNew::SetchatListShow(System.Boolean)
  L00391: vm.Ldloc(0x48, 31);
  L00392: vm.Ldfld(0xA7, 83); // field[83] = DynamicVipShareSkinInfoPanel; declaringType=124
  L00393: vm.CallExtern(0x7A, 65715); // argc=1; method[179] = UnityEngine.Component::get_transform()
  L00394: vm.Ldc_I4(0x8F, 0);
  L00395: vm.CallExtern(0x7A, 131252); // argc=2; method[180] = ComponentExt::CustomSetActive(UnityEngine.Component, System.Boolean)
  L00396: vm.Ldloc(0x48, 31);
  L00397: vm.CallExtern(0x7A, 65671); // argc=1; method[135] = Assets.Scripts.GameSystem.MatchingTeamWindowViewNew::CloseReturnFlowRewardTips()
  L00398: vm.Ldloc(0x48, 31);
  L00399: vm.CallExtern(0x7A, 65717); // argc=1; method[181] = Assets.Scripts.GameSystem.MatchingTeamWindowViewNew::CloseFriendApplyInvitePanel()
  L00400: vm.Ldc_I4(0x8F, 0);
  L00401: vm.CallExtern(0x7A, 65658); // argc=1; method[122] = Assets.Scripts.GameSystem.CMatchingSystem::GetMatchingConfirmBoxHolidayView(System.Boolean)
  L00402: vm.Stloc(0x24, 33);
  L00403: vm.Ldarg(0xA4, 0);
  L00404: vm.Ldnull(0x75, 0);
  L00405: vm.Ldc_I4(0x8F, 0);
  L00406: vm.Ldc_I4(0x8F, 0);
  L00407: vm.Ldc_I4(0x8F, 0);
  L00408: vm.CallExtern(0x7A, 327801); // argc=5; method[121] = Assets.Scripts.GameSystem.CMatchingSystem::SetMatchingConfirmTitle(Assets.Scripts.UI.OLDSYS_CUIFormScript, System.Boolean, System.Boolean, System.Boolean)
  L00409: vm.Ldloc(0x48, 33);
  L00410: vm.Ldnull(0x75, 0);
  L00411: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00412: vm.Brfalse(0x86, 8); // branch target PC=420; relative
  L00413: vm.Ldloc(0x48, 33);
  L00414: vm.Ldloc(0x48, 32);
  L00415: vm.Ldarg(0xA4, 0);
  L00416: vm.Call(0x2D, 65556); // argc=1; VM_00020
  L00417: vm.Ldloca(0x0D, 3);
  L00418: vm.Ldloc(0x48, 29);
  L00419: vm.CallExtern(0x7A, 327803); // argc=5; method[123] = Assets.Scripts.GameSystem.MatchingConfirmBoxHolidayView::InitHeroCampListInfo(Assets.Scripts.UI.OLDSYS_CUIFormScript, System.Int32, Assets.Scripts.GameSystem.RoomInfo&, System.Int32)
  L00420: vm.CallExtern(0x7A, 182); // argc=0; method[182] = Singleton`1[[Assets.Scripts.GameSystem.CInviteSystem::get_instance()
  L00421: vm.Ldc_I4(0x8F, 0);
  L00422: vm.CallExtern(0x7A, 131255); // argc=2; method[183] = Assets.Scripts.GameSystem.CInviteSystem::SwitchClickable(System.Boolean)
  L00423: vm.Ldstr(0x27, 62); // string[62] = "MulltiMatching_ComeToMatchingConfirm"
  L00424: vm.Ldnull(0x75, 0);
  L00425: vm.CallExtern(0x7A, 131256); // argc=2; method[184] = CUIAnimSystem::BroadCastAnimEvent(System.String, AnimContext)
  L00426: vm.Br(0x5D, 194); // branch target PC=620; relative
  L00427: vm.Ldloc(0x48, 31);
  L00428: vm.Ldnull(0x75, 0);
  L00429: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00430: vm.Brfalse(0x86, 37); // branch target PC=467; relative
  L00431: vm.Ldloc(0x48, 31);
  L00432: vm.Ldfld(0xA7, 79); // field[79] = BGCtrl; declaringType=124
  L00433: vm.CallExtern(0x7A, 65603); // argc=1; method[67] = UnityEngine.Object::op_Implicit(UnityEngine.Object)
  L00434: vm.Brfalse(0x86, 33); // branch target PC=467; relative
  L00435: vm.Ldloc(0x48, 31);
  L00436: vm.Ldfld(0xA7, 79); // field[79] = BGCtrl; declaringType=124
  L00437: vm.Ldfld(0xA7, 80); // field[80] = DynamicNormalBigBgView; declaringType=140
  L00438: vm.CallExtern(0x7A, 65603); // argc=1; method[67] = UnityEngine.Object::op_Implicit(UnityEngine.Object)
  L00439: vm.Brfalse(0x86, 28); // branch target PC=467; relative
  L00440: vm.Ldloc(0x48, 31);
  L00441: vm.Ldfld(0xA7, 79); // field[79] = BGCtrl; declaringType=124
  L00442: vm.Ldfld(0xA7, 80); // field[80] = DynamicNormalBigBgView; declaringType=140
  L00443: vm.CallExtern(0x7A, 65721); // argc=1; method[185] = UnityEngine.Component::GetComponent()
  L00444: vm.Ldnull(0x75, 0);
  L00445: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00446: vm.Brtrue(0x7F, 8); // branch target PC=454; relative
  L00447: vm.Ldloc(0x48, 31);
  L00448: vm.Ldfld(0xA7, 79); // field[79] = BGCtrl; declaringType=124
  L00449: vm.Ldfld(0xA7, 80); // field[80] = DynamicNormalBigBgView; declaringType=140
  L00450: vm.CallExtern(0x7A, 65722); // argc=1; method[186] = UnityEngine.Component::GetComponentInChildren()
  L00451: vm.Ldnull(0x75, 0);
  L00452: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00453: vm.Brfalse(0x86, 14); // branch target PC=467; relative
  L00454: vm.Ldarg(0xA4, 0);
  L00455: vm.Ldloc(0x48, 31);
  L00456: vm.Ldloc(0x48, 11);
  L00457: vm.Ldloc(0x48, 30);
  L00458: vm.Ldloc(0x48, 3);
  L00459: vm.Ldloc(0x48, 29);
  L00460: vm.CallExtern(0x7A, 393403); // argc=6; method[187] = Assets.Scripts.GameSystem.CMatchingSystem::LoadConfirm(Assets.Scripts.GameSystem.MatchingTeamWindowViewNew, System.Boolean, System.Boolean, Assets.Scripts.GameSystem.RoomInfo, System.Int32)
  L00461: vm.Stloc(0x24, 34);
  L00462: vm.CallExtern(0x7A, 188); // argc=0; method[188] = MonoSingleton`1[[Assets.Scripts.Framework.GameFramework::get_instance()
  L00463: vm.Ldloc(0x48, 34);
  L00464: vm.CallExtern(0x7A, 131181); // argc=2; method[109] = UnityEngine.MonoBehaviour::StartCoroutine(System.Collections.IEnumerator)
  L00465: vm.Pop(0x80, 0);
  L00466: vm.Br(0x5D, 154); // branch target PC=620; relative
  L00467: vm.CallExtern(0x7A, 150); // argc=0; method[150] = Utility::VibrateHelper()
  L00468: vm.CallExtern(0x7A, 189); // argc=0; method[189] = Singleton`1[[Assets.Scripts.UI.OLDSYS_CUIManager::GetInstance()
  L00469: vm.Ldc_I4(0x8F, 1);
  L00470: vm.CallExtern(0x7A, 131233); // argc=2; method[161] = Assets.Scripts.UI.OLDSYS_CUIManager::CloseAllFormExceptLobbyAndMatchingTeam(System.Boolean)
  L00471: vm.Ldarg(0xA4, 0);
  L00472: vm.Ldsfld(0x3C, 75); // field[75] = PATH_MATCHING_CONFIRMBOX; declaringType=113
  L00473: vm.Ldc_I4(0x8F, 0);
  L00474: vm.CallExtern(0x7A, 196755); // argc=3; method[147] = Assets.Scripts.GameSystem.CMatchingSystem::OpenSubForm(System.String, System.Boolean)
  L00475: vm.Stloc(0x24, 35);
  L00476: vm.Ldloc(0x48, 35);
  L00477: vm.CallExtern(0x7A, 65598); // argc=1; method[62] = UnityEngine.Component::get_gameObject()
  L00478: vm.Ldstr(0x27, 57); // string[57] = "PanelDynamicBG"
  L00479: vm.CallExtern(0x7A, 131172); // argc=2; method[100] = Utility::FindChild(UnityEngine.GameObject, System.String)
  L00480: vm.Stloc(0x24, 36);
  L00481: vm.Ldloc(0x48, 11);
  L00482: vm.Brfalse(0x86, 12); // branch target PC=494; relative
  L00483: vm.CallExtern(0x7A, 190); // argc=0; method[190] = Singleton`1[[Assets.Scripts.GameSystem.CUICommonSystem::GetInstance()
  L00484: vm.Ldloc(0x48, 35);
  L00485: vm.Ldloc(0x48, 36);
  L00486: vm.Ldstr(0x27, 63); // string[63] = "MiniRaceMatching/MatchingConfirmHoliday"
  L00487: vm.Ldstr(0x27, 64); // string[64] = "MatchingConfirmHolidayBG"
  L00488: vm.Ldc_I4(0x8F, 0);
  L00489: vm.Ldloc(0x48, 30);
  L00490: vm.CallExtern(0x7A, 458943); // argc=7; method[191] = Assets.Scripts.GameSystem.CUICommonSystem::LoadMiniRaceDynamic(Assets.Scripts.UI.OLDSYS_CUIFormScript, UnityEngine.GameObject, System.String, System.String, System.Boolean, System.Boolean)
  L00491: vm.Ldc_I4(0x8F, 1);
  L00492: vm.CallExtern(0x7A, 65728); // argc=1; method[192] = Assets.Scripts.GameSystem.CMatchingSystem::SwitchMiniRaceBgm(System.Boolean)
  L00493: vm.Br(0x5D, 124); // branch target PC=617; relative
  L00494: vm.Ldloc(0x48, 13);
  L00495: vm.Brfalse(0x86, 17); // branch target PC=512; relative
  L00496: vm.CallExtern(0x7A, 193); // argc=0; method[193] = Singleton`1[[Assets.Scripts.GameSystem.CUICommonSystem::GetInstance()
  L00497: vm.Ldloc(0x48, 35);
  L00498: vm.Ldloc(0x48, 36);
  L00499: vm.Ldstr(0x27, 58); // string[58] = "MatchingConfirmHolidayGuangAnBG"
  L00500: vm.Ldstr(0x27, 58); // string[58] = "MatchingConfirmHolidayGuangAnBG"
  L00501: vm.Ldc_I4(0x8F, 0);
  L00502: vm.Ldloc(0x48, 30);
  L00503: vm.CallExtern(0x7A, 458915); // argc=7; method[163] = Assets.Scripts.GameSystem.CUICommonSystem::LoadHolidayDynamic(Assets.Scripts.UI.OLDSYS_CUIFormScript, UnityEngine.GameObject, System.String, System.String, System.Boolean, System.Boolean)
  L00504: vm.Pop(0x80, 0);
  L00505: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00506: vm.Ldstr(0x27, 59); // string[59] = "加载光暗对决的特殊资源{0}"
  L00507: vm.CallExtern(0x7A, 164); // argc=0; method[164] = UnityEngine.Time::get_frameCount()
  L00508: vm.CallExtern(0x7A, 65544); // argc=1; method[8] = bq.impl.param_wrapper::op_Implicit(System.Int32)
  L00509: vm.CallExtern(0x7A, 196652); // argc=3; method[44] = bq.log::info(System.String, bq.impl.param_wrapper)
  L00510: vm.Pop(0x80, 0);
  L00511: vm.Br(0x5D, 106); // branch target PC=617; relative
  L00512: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00513: vm.Ldstr(0x27, 65); // string[65] = "[CMatchingSystem] 这里开始加载氛围资源"
  L00514: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00515: vm.Pop(0x80, 0);
  L00516: vm.CallExtern(0x7A, 194); // argc=0; method[194] = Singleton`1[[Assets.Scripts.GameSystem.CUICommonSystem::GetInstance()
  L00517: vm.CallExtern(0x7A, 65731); // argc=1; method[195] = Assets.Scripts.GameSystem.CUICommonSystem::GetTinyAppID()
  L00518: vm.Stloc(0x24, 37);
  L00519: vm.CallExtern(0x7A, 196); // argc=0; method[196] = Singleton`1[[Assets.Scripts.GameSystem.CUICommonSystem::GetInstance()
  L00520: vm.CallExtern(0x7A, 65733); // argc=1; method[197] = Assets.Scripts.GameSystem.CUICommonSystem::GetHolidayFallbackID()
  L00521: vm.Stloc(0x24, 38);
  L00522: vm.Ldloc(0x48, 37);
  L00523: vm.Ldc_I4(0x8F, 2000);
  L00524: vm.Ble(0x11, 4); // branch target PC=528; relative
  L00525: vm.Ldloc(0x48, 37);
  L00526: vm.Ldc_I4(0x8F, 100000);
  L00527: vm.Blt(0x2F, 5); // branch target PC=532; relative
  L00528: vm.Ldloc(0x48, 38);
  L00529: vm.Ldc_I4(0x8F, 0);
  L00530: vm.Cgt(0x28, 0);
  L00531: vm.Br(0x5D, 2); // branch target PC=533; relative
  L00532: vm.Ldc_I4(0x8F, 1);
  L00533: vm.Brfalse(0x86, 32); // branch target PC=565; relative
  L00534: vm.Ldloc(0x48, 0);
  L00535: vm.Ldloc(0x48, 35);
  L00536: vm.Stfld(0x4B, -2);
  L00537: vm.Ldloc(0x48, 0);
  L00538: vm.Ldarg(0xA4, 0);
  L00539: vm.Call(0x2D, 65556); // argc=1; VM_00020
  L00540: vm.Stfld(0x4B, -3);
  L00541: vm.Ldloc(0x48, 0);
  L00542: vm.Ldloc(0x48, 3);
  L00543: vm.Stfld(0x4B, -4);
  L00544: vm.Ldloc(0x48, 0);
  L00545: vm.Ldloc(0x48, 29);
  L00546: vm.Stfld(0x4B, -5);
  L00547: vm.Ldloc(0x48, 0);
  L00548: vm.Ldc_I4(0x8F, 17);
  L00549: vm.Newobj(0x49, 131270); // argc=2; method[198] = System.Action::.ctor(System.Object, System.IntPtr)
  L00550: vm.Stloc(0x24, 39);
  L00551: vm.CallExtern(0x7A, 199); // argc=0; method[199] = Singleton`1[[Assets.Scripts.GameSystem.CUICommonSystem::GetInstance()
  L00552: vm.Ldloc(0x48, 35);
  L00553: vm.Ldloc(0x48, 36);
  L00554: vm.Ldstr(0x27, 64); // string[64] = "MatchingConfirmHolidayBG"
  L00555: vm.Ldstr(0x27, 64); // string[64] = "MatchingConfirmHolidayBG"
  L00556: vm.Ldc_I4(0x8F, 0);
  L00557: vm.Ldloc(0x48, 30);
  L00558: vm.Ldloc(0x48, 39);
  L00559: vm.Ldloc(0x48, 39);
  L00560: vm.Ldc_I4(0x8F, 1);
  L00561: vm.Ldloc(0x48, 39);
  L00562: vm.CallExtern(0x7A, 721096); // argc=11; method[200] = Assets.Scripts.GameSystem.CUICommonSystem::TryLoadHolidayTinyResource(Assets.Scripts.UI.OLDSYS_CUIFormScript, UnityEngine.GameObject, System.String, System.String, System.Boolean, System.Boolean, System.Action, System.Action, System.Boolean, System.Action)
  L00563: vm.Pop(0x80, 0);
  L00564: vm.Br(0x5D, 53); // branch target PC=617; relative
  L00565: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00566: vm.Ldstr(0x27, 66); // string[66] = "[CMatchingSystem] 非小应用模式，使用传统加载方式"
  L00567: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00568: vm.Pop(0x80, 0);
  L00569: vm.CallExtern(0x7A, 201); // argc=0; method[201] = Singleton`1[[Assets.Scripts.GameSystem.CUICommonSystem::GetInstance()
  L00570: vm.Ldloc(0x48, 35);
  L00571: vm.Ldloc(0x48, 36);
  L00572: vm.Ldstr(0x27, 64); // string[64] = "MatchingConfirmHolidayBG"
  L00573: vm.Ldstr(0x27, 64); // string[64] = "MatchingConfirmHolidayBG"
  L00574: vm.Ldc_I4(0x8F, 0);
  L00575: vm.Ldloc(0x48, 30);
  L00576: vm.CallExtern(0x7A, 458915); // argc=7; method[163] = Assets.Scripts.GameSystem.CUICommonSystem::LoadHolidayDynamic(Assets.Scripts.UI.OLDSYS_CUIFormScript, UnityEngine.GameObject, System.String, System.String, System.Boolean, System.Boolean)
  L00577: vm.Pop(0x80, 0);
  L00578: vm.Ldarg(0xA4, 0);
  L00579: vm.Ldnull(0x75, 0);
  L00580: vm.Ldc_I4(0x8F, 0);
  L00581: vm.Ldc_I4(0x8F, 0);
  L00582: vm.Ldc_I4(0x8F, 0);
  L00583: vm.CallExtern(0x7A, 327801); // argc=5; method[121] = Assets.Scripts.GameSystem.CMatchingSystem::SetMatchingConfirmTitle(Assets.Scripts.UI.OLDSYS_CUIFormScript, System.Boolean, System.Boolean, System.Boolean)
  L00584: vm.Ldc_I4(0x8F, 0);
  L00585: vm.CallExtern(0x7A, 65658); // argc=1; method[122] = Assets.Scripts.GameSystem.CMatchingSystem::GetMatchingConfirmBoxHolidayView(System.Boolean)
  L00586: vm.Stloc(0x24, 40);
  L00587: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00588: vm.Ldstr(0x27, 67); // string[67] = "[CMatchingSystem] GetMatchingConfirmBoxHolidayView返回: {0}"
  L00589: vm.Ldloc(0x48, 40);
  L00590: vm.Ldnull(0x75, 0);
  L00591: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00592: vm.CallExtern(0x7A, 65542); // argc=1; method[6] = bq.impl.param_wrapper::op_Implicit(System.Boolean)
  L00593: vm.CallExtern(0x7A, 196652); // argc=3; method[44] = bq.log::info(System.String, bq.impl.param_wrapper)
  L00594: vm.Pop(0x80, 0);
  L00595: vm.Ldloc(0x48, 40);
  L00596: vm.Ldnull(0x75, 0);
  L00597: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00598: vm.Brfalse(0x86, 19); // branch target PC=617; relative
  L00599: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00600: vm.Ldstr(0x27, 68); // string[68] = "[CMatchingSystem] 准备调用InitHeroCampListInfo"
  L00601: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00602: vm.Pop(0x80, 0);
  L00603: vm.Ldc_I4(0x8F, 1);
  L00604: vm.Newobj(0x49, 65738); // argc=1; method[202] = System.Diagnostics.StackTrace::.ctor(System.Boolean)
  L00605: vm.Pop(0x80, 0);
  L00606: vm.Ldloc(0x48, 40);
  L00607: vm.Ldloc(0x48, 35);
  L00608: vm.Ldarg(0xA4, 0);
  L00609: vm.Call(0x2D, 65556); // argc=1; VM_00020
  L00610: vm.Ldloca(0x0D, 3);
  L00611: vm.Ldloc(0x48, 29);
  L00612: vm.CallExtern(0x7A, 327803); // argc=5; method[123] = Assets.Scripts.GameSystem.MatchingConfirmBoxHolidayView::InitHeroCampListInfo(Assets.Scripts.UI.OLDSYS_CUIFormScript, System.Int32, Assets.Scripts.GameSystem.RoomInfo&, System.Int32)
  L00613: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00614: vm.Ldstr(0x27, 69); // string[69] = "[CMatchingSystem] InitHeroCampListInfo调用完成"
  L00615: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00616: vm.Pop(0x80, 0);
  L00617: vm.Ldstr(0x27, 70); // string[70] = "MatchingConfirm_Come"
  L00618: vm.Ldnull(0x75, 0);
  L00619: vm.CallExtern(0x7A, 131256); // argc=2; method[184] = CUIAnimSystem::BroadCastAnimEvent(System.String, AnimContext)
  L00620: vm.Ldloc(0x48, 11);
  L00621: vm.CallExtern(0x7A, 65739); // argc=1; method[203] = Assets.Scripts.GameSystem.CMatchingSystem::SwitchHolidayBgm(System.Boolean)
  L00622: vm.Ldarg(0xA4, 0);
  L00623: vm.CallExtern(0x7A, 65740); // argc=1; method[204] = Assets.Scripts.GameSystem.CMatchingSystem::ProcessLingBaoMatchSpecialStatus()
  L00624: vm.CallExtern(0x7A, 128); // argc=0; method[128] = UnityEngine.Time::get_realtimeSinceStartupAsDouble()
  L00625: vm.Ldloc(0x48, 1);
  L00626: vm.Sub(0x7E, 0);
  L00627: vm.Stloc(0x24, 5);
  L00628: vm.CallExtern(0x7A, 205); // argc=0; method[205] = Singleton`1[[ApolloDataReport::get_instance()
  L00629: vm.Ldloc(0x48, 2);
  L00630: vm.Ldloc(0x48, 5);
  L00631: vm.Ldc_R8(0x64, 0); //  inline64=0000000000408f40; value=1000.0
  L00633: vm.Mul(0xB3, 0);
  L00634: vm.Ldc_I4(0x8F, 0);
  L00635: vm.CallExtern(0x7A, 262350); // argc=4; method[206] = ApolloDataReport::CostReportAndProfiler(System.String, System.Double, System.Int32)
  L00636: vm.CallExtern(0x7A, 159); // argc=0; method[159] = Assets.Scripts.GameSystem.CUICommonSystem::GetCurrentDeviceIsLow()
  L00637: vm.CallExtern(0x7A, 98); // argc=0; method[98] = ResCore.DLC.DLCDownloaderMgrImp::get_instance()
  L00638: vm.Ldsfld(0x3C, 84); // field[84] = Holiday; declaringType=152
  L00639: vm.Ldc_I4(0x8F, 0);
  L00640: vm.CallExtern(0x7A, 196707); // argc=3; method[99] = Assets.Scripts.GameSystem.DLCDowloanderMgrExten::IsTypedDLCDownload(ResCore.DLC.DLCDownloaderMgr, System.String, System.Int32)
  L00641: vm.Stloc(0x24, 41);
  L00642: vm.Ldc_I4(0x8F, 0);
  L00643: vm.Ceq(0xA6, 0);
  L00644: vm.Ldloc(0x48, 41);
  L00645: vm.And(0x94, 0);
  L00646: vm.Brfalse(0x86, 31); // branch target PC=677; relative
  L00647: vm.Ldc_I4(0x8F, 0);
  L00648: vm.CallExtern(0x7A, 65658); // argc=1; method[122] = Assets.Scripts.GameSystem.CMatchingSystem::GetMatchingConfirmBoxHolidayView(System.Boolean)
  L00649: vm.Stloc(0x24, 42);
  L00650: vm.Ldnull(0x75, 0);
  L00651: vm.Stloc(0x24, 43);
  L00652: vm.Ldloc(0x48, 42);
  L00653: vm.Ldnull(0x75, 0);
  L00654: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00655: vm.Brfalse(0x86, 10); // branch target PC=665; relative
  L00656: vm.Ldloc(0x48, 42);
  L00657: vm.Ldfld(0xA7, 85); // field[85] = HeroSelectTransition; declaringType=114
  L00658: vm.Stloc(0x24, 43);
  L00659: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00660: vm.Ldstr(0x27, 71); // string[71] = "[HeroSelectTransition] 确认界面获取的 heroSelectTransition = {0}"
  L00661: vm.Ldloc(0x48, 43);
  L00662: vm.CallExtern(0x7A, 65743); // argc=1; method[207] = bq.impl.param_wrapper::op_Implicit(System.String)
  L00663: vm.CallExtern(0x7A, 196652); // argc=3; method[44] = bq.log::info(System.String, bq.impl.param_wrapper)
  L00664: vm.Pop(0x80, 0);
  L00665: vm.Ldloc(0x48, 43);
  L00666: vm.CallExtern(0x7A, 65744); // argc=1; method[208] = System.String::IsNullOrEmpty(System.String)
  L00667: vm.Brtrue(0x7F, 10); // branch target PC=677; relative
  L00668: vm.Ldloca(0x0D, 44);
  L00669: vm.Initobj(0x97, 112); // type[112] = Assets.Scripts.UI.stUIEventParams, Project_d, Version=0.0.0.0, Culture=neutral, PublicKeyToken=null
  L00670: vm.Ldloca(0x0D, 44);
  L00671: vm.Ldloc(0x48, 43);
  L00672: vm.Stfld(0x4B, 86); // field[86] = tagStr; declaringType=112
  L00673: vm.CallExtern(0x7A, 209); // argc=0; method[209] = Singleton`1[[Assets.Scripts.UI.CUIEventManager::GetInstance()
  L00674: vm.Ldc_I4(0x8F, -908513575);
  L00675: vm.Ldloc(0x48, 44);
  L00676: vm.CallExtern(0x7A, 196818); // argc=3; method[210] = Assets.Scripts.UI.CUIEventManager::DispatchUIEvent(Assets.Scripts.UI.enUIEventID, Assets.Scripts.UI.stUIEventParams)
  L00677: vm.Ret(0xAD, 0);
}
