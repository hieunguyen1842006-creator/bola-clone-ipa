// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00035(VmState vm) {
  L00000: vm.StackSpace(0x92, 393223);
  L00001: vm.Ldc_I4(0x8F, 28);
  L00002: vm.Ldarg(0xA4, 5);
  L00003: vm.Ldc_I4(0x8F, 0);
  L00004: vm.Ldc_I4(0x8F, 0);
  L00005: vm.Ldc_I4(0x8F, 0);
  L00006: vm.Ldc_I4(0x8F, 0);
  L00007: vm.Ldc_I4(0x8F, 0);
  L00008: vm.Conv_I8(0x07, 0);
  L00009: vm.CallExtern(0x7A, 459337); // argc=7; method[585] = Assets.Scripts.GameSystem.CUseableManager::CreateUseable(CSProtocol.COM_ITEM_TYPE, System.UInt32, System.Int32, System.Boolean, System.UInt32, System.Int32, System.UInt64)
  L00010: vm.Stloc(0x24, 0);
  L00011: vm.CallExtern(0x7A, 586); // argc=0; method[586] = Singleton`1[[Assets.Scripts.GameSystem.CRoleInfoManager::GetInstance()
  L00012: vm.CallExtern(0x7A, 65578); // argc=1; method[42] = Assets.Scripts.GameSystem.CRoleInfoManager::GetMasterRoleInfo()
  L00013: vm.Brtrue(0x7F, 2); // branch target PC=15; relative
  L00014: vm.Ret(0xAD, 0);
  L00015: vm.Ldc_I4(0x8F, 0);
  L00016: vm.Stloc(0x24, 1);
  L00017: vm.Ldstr(0x27, 30); // string[30] = ""
  L00018: vm.Stloc(0x24, 2);
  L00019: vm.Ldc_I4(0x8F, 0);
  L00020: vm.Stloc(0x24, 4);
  L00021: vm.Br(0x5D, 26); // branch target PC=47; relative
  L00022: vm.Ldarg(0xA4, 0);
  L00023: vm.Ldfld(0xA7, 170); // field[170] = m_viewFlyData; declaringType=248
  L00024: vm.Ldfld(0xA7, 171); // field[171] = m_allPlayerUids; declaringType=249
  L00025: vm.Ldloc(0x48, 4);
  L00026: vm.Ldelem_I8(0x84, 0);
  L00027: vm.Ldarg(0xA4, 3);
  L00028: vm.Bne_Un(0x2B, 15); // branch target PC=43; relative
  L00029: vm.Ldarg(0xA4, 0);
  L00030: vm.Ldfld(0xA7, 170); // field[170] = m_viewFlyData; declaringType=248
  L00031: vm.Ldfld(0xA7, 172); // field[172] = m_allPlayerWorldIds; declaringType=249
  L00032: vm.Ldloc(0x48, 4);
  L00033: vm.Ldelem_U4(0x9C, 0);
  L00034: vm.Ldarg(0xA4, 4);
  L00035: vm.Bne_Un(0x2B, 8); // branch target PC=43; relative
  L00036: vm.Ldarg(0xA4, 0);
  L00037: vm.Ldfld(0xA7, 170); // field[170] = m_viewFlyData; declaringType=248
  L00038: vm.Ldfld(0xA7, 173); // field[173] = m_allPlayerNickName; declaringType=249
  L00039: vm.Ldloc(0x48, 4);
  L00040: vm.Ldelem_Ref(0x81, 0);
  L00041: vm.Stloc(0x24, 2);
  L00042: vm.Br(0x5D, 12); // branch target PC=54; relative
  L00043: vm.Ldloc(0x48, 4);
  L00044: vm.Ldc_I4(0x8F, 1);
  L00045: vm.Add(0x50, 0);
  L00046: vm.Stloc(0x24, 4);
  L00047: vm.Ldloc(0x48, 4);
  L00048: vm.Ldarg(0xA4, 0);
  L00049: vm.Ldfld(0xA7, 170); // field[170] = m_viewFlyData; declaringType=248
  L00050: vm.Ldfld(0xA7, 171); // field[171] = m_allPlayerUids; declaringType=249
  L00051: vm.Ldlen(0x8B, 0);
  L00052: vm.Conv_I4(0x45, 0);
  L00053: vm.Blt(0x2F, -31); // branch target PC=22; relative
  L00054: vm.Ldarg(0xA4, 0);
  L00055: vm.Ldfld(0xA7, 170); // field[170] = m_viewFlyData; declaringType=248
  L00056: vm.Ldfld(0xA7, 174); // field[174] = m_targetPlayerUids; declaringType=249
  L00057: vm.Brfalse(0x86, 38); // branch target PC=95; relative
  L00058: vm.Ldc_I4(0x8F, 0);
  L00059: vm.Stloc(0x24, 5);
  L00060: vm.Br(0x5D, 28); // branch target PC=88; relative
  L00061: vm.Ldarg(0xA4, 0);
  L00062: vm.Ldfld(0xA7, 170); // field[170] = m_viewFlyData; declaringType=248
  L00063: vm.Ldfld(0xA7, 174); // field[174] = m_targetPlayerUids; declaringType=249
  L00064: vm.Ldloc(0x48, 5);
  L00065: vm.Ldelem_I8(0x84, 0);
  L00066: vm.Ldarg(0xA4, 3);
  L00067: vm.Bne_Un(0x2B, 17); // branch target PC=84; relative
  L00068: vm.Ldarg(0xA4, 0);
  L00069: vm.Ldfld(0xA7, 170); // field[170] = m_viewFlyData; declaringType=248
  L00070: vm.Ldfld(0xA7, 175); // field[175] = m_targetlPlayerWorldIds; declaringType=249
  L00071: vm.Ldloc(0x48, 5);
  L00072: vm.Ldelem_U4(0x9C, 0);
  L00073: vm.Ldarg(0xA4, 4);
  L00074: vm.Bne_Un(0x2B, 10); // branch target PC=84; relative
  L00075: vm.Ldarg(0xA4, 0);
  L00076: vm.Ldfld(0xA7, 170); // field[170] = m_viewFlyData; declaringType=248
  L00077: vm.Ldfld(0xA7, 176); // field[176] = m_targetPlayerNickName; declaringType=249
  L00078: vm.Ldloc(0x48, 5);
  L00079: vm.Ldelem_Ref(0x81, 0);
  L00080: vm.Stloc(0x24, 2);
  L00081: vm.Ldc_I4(0x8F, 1);
  L00082: vm.Stloc(0x24, 1);
  L00083: vm.Br(0x5D, 12); // branch target PC=95; relative
  L00084: vm.Ldloc(0x48, 5);
  L00085: vm.Ldc_I4(0x8F, 1);
  L00086: vm.Add(0x50, 0);
  L00087: vm.Stloc(0x24, 5);
  L00088: vm.Ldloc(0x48, 5);
  L00089: vm.Ldarg(0xA4, 0);
  L00090: vm.Ldfld(0xA7, 170); // field[170] = m_viewFlyData; declaringType=248
  L00091: vm.Ldfld(0xA7, 174); // field[174] = m_targetPlayerUids; declaringType=249
  L00092: vm.Ldlen(0x8B, 0);
  L00093: vm.Conv_I4(0x45, 0);
  L00094: vm.Blt(0x2F, -33); // branch target PC=61; relative
  L00095: vm.Ldloc(0x48, 2);
  L00096: vm.Ldstr(0x27, 30); // string[30] = ""
  L00097: vm.CallExtern(0x7A, 131091); // argc=2; method[19] = System.String::op_Equality(System.String, System.String)
  L00098: vm.Brfalse(0x86, 6); // branch target PC=104; relative
  L00099: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00100: vm.Ldstr(0x27, 131); // string[131] = "找不到目标玩家"
  L00101: vm.CallExtern(0x7A, 131125); // argc=2; method[53] = bq.log::error(System.String)
  L00102: vm.Pop(0x80, 0);
  L00103: vm.Ret(0xAD, 0);
  L00104: vm.CallExtern(0x7A, 587); // argc=0; method[587] = Singleton`1[[CTextManager::GetInstance()
  L00105: vm.Ldstr(0x27, 132); // string[132] = "Pat_Chat_Effect_Dec"
  L00106: vm.CallExtern(0x7A, 131575); // argc=2; method[503] = CTextManager::GetText(System.String)
  L00107: vm.Ldloc(0x48, 2);
  L00108: vm.Ldloc(0x48, 0);
  L00109: vm.Ldfld(0xA7, 177); // field[177] = m_name; declaringType=245
  L00110: vm.CallExtern(0x7A, 196634); // argc=3; method[26] = System.String::Format(System.String, System.Object, System.Object)
  L00111: vm.Stloc(0x24, 3);
  L00112: vm.CallExtern(0x7A, 588); // argc=0; method[588] = Singleton`1[[Assets.Scripts.GameSystem.CRoomSystem::get_instance()
  L00113: vm.CallExtern(0x7A, 66125); // argc=1; method[589] = Assets.Scripts.GameSystem.CRoomSystem::get_IsInRoom()
  L00114: vm.Brfalse(0x86, 5); // branch target PC=119; relative
  L00115: vm.CallExtern(0x7A, 78); // argc=0; method[78] = Assets.Scripts.GameSystem.UISys::get_CChatSystem()
  L00116: vm.Ldloc(0x48, 3);
  L00117: vm.CallExtern(0x7A, 131662); // argc=2; method[590] = Assets.Scripts.GameSystem.IChatController::CChatNetUT_Send_Room_Chat(System.String)
  L00118: vm.Ret(0xAD, 0);
  L00119: vm.CallExtern(0x7A, 591); // argc=0; method[591] = Singleton`1[[Assets.Scripts.GameSystem.CMatchingSystem::get_instance()
  L00120: vm.CallExtern(0x7A, 66128); // argc=1; method[592] = Assets.Scripts.GameSystem.CMatchingSystem::get_IsInMatchingTeam()
  L00121: vm.Brfalse(0x86, 6); // branch target PC=127; relative
  L00122: vm.CallExtern(0x7A, 78); // argc=0; method[78] = Assets.Scripts.GameSystem.UISys::get_CChatSystem()
  L00123: vm.Ldloc(0x48, 3);
  L00124: vm.Ldc_I4(0x8F, 1);
  L00125: vm.CallExtern(0x7A, 197201); // argc=3; method[593] = Assets.Scripts.GameSystem.IChatController::CChatNetUT_Send_Team_Chat(System.String, CSProtocol.COM_BATTLE_CHAT_TYPE)
  L00126: vm.Ret(0xAD, 0);
  L00127: vm.Ldloc(0x48, 1);
  L00128: vm.Brfalse(0x86, 8); // branch target PC=136; relative
  L00129: vm.CallExtern(0x7A, 594); // argc=0; method[594] = Singleton`1[[CTextManager::GetInstance()
  L00130: vm.Ldstr(0x27, 133); // string[133] = "Pat_Chat_Opp_Dec_team1"
  L00131: vm.CallExtern(0x7A, 131575); // argc=2; method[503] = CTextManager::GetText(System.String)
  L00132: vm.Ldloc(0x48, 0);
  L00133: vm.Ldfld(0xA7, 177); // field[177] = m_name; declaringType=245
  L00134: vm.CallExtern(0x7A, 131295); // argc=2; method[223] = System.String::Format(System.String, System.Object)
  L00135: vm.Stloc(0x24, 3);
  L00136: vm.CallExtern(0x7A, 78); // argc=0; method[78] = Assets.Scripts.GameSystem.UISys::get_CChatSystem()
  L00137: vm.Ldloc(0x48, 3);
  L00138: vm.CallExtern(0x7A, 131667); // argc=2; method[595] = Assets.Scripts.GameSystem.IChatController::CChatUT_Send_SelectHero_Chat(System.String)
  L00139: vm.Ret(0xAD, 0);
}
