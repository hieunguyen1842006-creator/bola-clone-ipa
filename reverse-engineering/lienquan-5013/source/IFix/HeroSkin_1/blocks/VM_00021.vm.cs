// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00021(VmState vm) {
  L00000: vm.StackSpace(0x92, 1703954);
  L00001: vm.Ldloca(0x0D, 12);
  L00002: vm.Initobj(0x97, 112); // type[112] = Assets.Scripts.UI.stUIEventParams, Project_d, Version=0.0.0.0, Culture=neutral, PublicKeyToken=null
  L00003: vm.Ldloca(0x0D, 24);
  L00004: vm.Initobj(0x97, 112); // type[112] = Assets.Scripts.UI.stUIEventParams, Project_d, Version=0.0.0.0, Culture=neutral, PublicKeyToken=null
  L00005: vm.Ldc_I4(0x8F, 18119);
  L00006: vm.CallExtern(0x7A, 65540); // argc=1; method[4] = bq.TsHotfixCommonHelper::CheckNeedHot(System.Int32)
  L00007: vm.Brfalse(0x86, 25); // branch target PC=32; relative
  L00008: vm.Ldc_I4(0x8F, 18119);
  L00009: vm.Ldloca(0x0D, 6);
  L00010: vm.Ldloca(0x0D, 7);
  L00011: vm.Ldarg(0xA4, 0);
  L00012: vm.Ldstr(0x27, 72); // string[72] = "io"
  L00013: vm.Ldarga(0x08, 1);
  L00014: vm.Conv_U(0x25, 0);
  L00015: vm.Ldarg(0xA4, 2);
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
  L00027: vm.CallExtern(0x7A, 1179653); // argc=18; method[5] = bq.TsHotfixCommonHelper::TryExecuteHotUpdateUnsafe(System.Int32, System.Boolean&, System.Object&, System.Object, System.String, System.Void*, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object)
  L00028: vm.Brfalse(0x86, 4); // branch target PC=32; relative
  L00029: vm.Ldloc(0x48, 6);
  L00030: vm.Brfalse(0x86, 2); // branch target PC=32; relative
  L00031: vm.Ret(0xAD, 0);
  L00032: vm.CallExtern(0x7A, 211); // argc=0; method[211] = Singleton`1[[Assets.Scripts.GameSystem.CMatchingSystem::GetInstance()
  L00033: vm.Ldfld(0xA7, 87); // field[87] = teamInfo; declaringType=113
  L00034: vm.Stloc(0x24, 0);
  L00035: vm.Ldloc(0x48, 0);
  L00036: vm.Ldarg(0xA4, 2);
  L00037: vm.CallExtern(0x7A, 131284); // argc=2; method[212] = Assets.Scripts.GameSystem.TeamInfo::IsSelfMember(Assets.Scripts.GameSystem.TeamMember)
  L00038: vm.Stloc(0x24, 1);
  L00039: vm.Ldloc(0x48, 0);
  L00040: vm.CallExtern(0x7A, 65749); // argc=1; method[213] = Assets.Scripts.GameSystem.TeamInfo::IsTeamMasterWithSelf()
  L00041: vm.Pop(0x80, 0);
  L00042: vm.Ldloc(0x48, 0);
  L00043: vm.Ldfld(0xA7, 88); // field[88] = bSelfSet; declaringType=155
  L00044: vm.Stloc(0x24, 2);
  L00045: vm.CallExtern(0x7A, 214); // argc=0; method[214] = Assets.Scripts.GameSystem.UISys::get_CFriendController()
  L00046: vm.CallExtern(0x7A, 65751); // argc=1; method[215] = Assets.Scripts.GameSystem.IFriendController::get_model()
  L00047: vm.Ldarg(0xA4, 2);
  L00048: vm.Ldfld(0xA7, 89); // field[89] = uID; declaringType=156
  L00049: vm.Ldfld(0xA7, 90); // field[90] = ullUid; declaringType=159
  L00050: vm.Ldarg(0xA4, 2);
  L00051: vm.Ldfld(0xA7, 89); // field[89] = uID; declaringType=156
  L00052: vm.Ldfld(0xA7, 91); // field[91] = iLogicWorldId; declaringType=159
  L00053: vm.CallExtern(0x7A, 196824); // argc=3; method[216] = Assets.Scripts.GameSystem.IFriendModel::IsFriend(System.UInt64, System.UInt32)
  L00054: vm.Stloc(0x24, 3);
  L00055: vm.Ldloc(0x48, 3);
  L00056: vm.Brtrue(0x7F, 7); // branch target PC=63; relative
  L00057: vm.CallExtern(0x7A, 217); // argc=0; method[217] = Singleton`1[[Assets.Scripts.GameSystem.CInviteSystem::GetInstance()
  L00058: vm.Ldarg(0xA4, 2);
  L00059: vm.Ldfld(0xA7, 89); // field[89] = uID; declaringType=156
  L00060: vm.Ldfld(0xA7, 90); // field[90] = ullUid; declaringType=159
  L00061: vm.CallExtern(0x7A, 131290); // argc=2; method[218] = Assets.Scripts.GameSystem.CInviteSystem::GetInviteGuildMemberName(System.UInt64)
  L00062: vm.Br(0x5D, 9); // branch target PC=71; relative
  L00063: vm.CallExtern(0x7A, 219); // argc=0; method[219] = Singleton`1[[Assets.Scripts.GameSystem.CInviteSystem::GetInstance()
  L00064: vm.Ldarg(0xA4, 2);
  L00065: vm.Ldfld(0xA7, 89); // field[89] = uID; declaringType=156
  L00066: vm.Ldfld(0xA7, 90); // field[90] = ullUid; declaringType=159
  L00067: vm.Ldarg(0xA4, 2);
  L00068: vm.Ldfld(0xA7, 89); // field[89] = uID; declaringType=156
  L00069: vm.Ldfld(0xA7, 91); // field[91] = iLogicWorldId; declaringType=159
  L00070: vm.CallExtern(0x7A, 196828); // argc=3; method[220] = Assets.Scripts.GameSystem.CInviteSystem::GetInviteFriendName(System.UInt64, System.UInt32)
  L00071: vm.Stloc(0x24, 4);
  L00072: vm.Ldarg(0xA4, 2);
  L00073: vm.Ldfld(0xA7, 92); // field[92] = TeamUpPrivateInfo; declaringType=156
  L00074: vm.Brfalse(0x86, 82); // branch target PC=156; relative
  L00075: vm.Ldloc(0x48, 0);
  L00076: vm.Ldfld(0xA7, 93); // field[93] = TeamUpPublicInfo; declaringType=155
  L00077: vm.Brfalse(0x86, 87); // branch target PC=164; relative
  L00078: vm.Ldloc(0x48, 0);
  L00079: vm.CallExtern(0x7A, 65757); // argc=1; method[221] = Assets.Scripts.GameSystem.TeamInfo::GetMasterMemberInfo()
  L00080: vm.Stloc(0x24, 8);
  L00081: vm.Ldloc(0x48, 8);
  L00082: vm.Ldfld(0xA7, 92); // field[92] = TeamUpPrivateInfo; declaringType=156
  L00083: vm.Brfalse(0x86, 7); // branch target PC=90; relative
  L00084: vm.Ldloc(0x48, 8);
  L00085: vm.Ldfld(0xA7, 92); // field[92] = TeamUpPrivateInfo; declaringType=156
  L00086: vm.Ldfld(0xA7, 94); // field[94] = dwPostfixID; declaringType=160
  L00087: vm.Ldc_I4(0x8F, 0);
  L00088: vm.Ceq(0xA6, 0);
  L00089: vm.Br(0x5D, 2); // branch target PC=91; relative
  L00090: vm.Ldc_I4(0x8F, 0);
  L00091: vm.Stloc(0x24, 9);
  L00092: vm.Ldloc(0x48, 4);
  L00093: vm.CallExtern(0x7A, 65744); // argc=1; method[208] = System.String::IsNullOrEmpty(System.String)
  L00094: vm.Brtrue(0x7F, 3); // branch target PC=97; relative
  L00095: vm.Ldloc(0x48, 4);
  L00096: vm.Br(0x5D, 3); // branch target PC=99; relative
  L00097: vm.Ldarg(0xA4, 2);
  L00098: vm.Ldfld(0xA7, 95); // field[95] = MemberName; declaringType=156
  L00099: vm.Stloc(0x24, 4);
  L00100: vm.Ldloc(0x48, 1);
  L00101: vm.Brfalse(0x86, 23); // branch target PC=124; relative
  L00102: vm.Ldloc(0x48, 2);
  L00103: vm.Brtrue(0x7F, 21); // branch target PC=124; relative
  L00104: vm.Ldloc(0x48, 9);
  L00105: vm.Brfalse(0x86, 11); // branch target PC=116; relative
  L00106: vm.Ldloc(0x48, 1);
  L00107: vm.Brfalse(0x86, 9); // branch target PC=116; relative
  L00108: vm.Ldarg(0xA4, 0);
  L00109: vm.Ldloc(0x48, 0);
  L00110: vm.Ldfld(0xA7, 93); // field[93] = TeamUpPublicInfo; declaringType=155
  L00111: vm.Ldfld(0xA7, 96); // field[96] = dwPrefixID; declaringType=161
  L00112: vm.Stfld(0x4B, 97); // field[97] = m_LastdwPrefixID; declaringType=162
  L00113: vm.Ldarg(0xA4, 0);
  L00114: vm.Ldc_I4(0x8F, 0);
  L00115: vm.Stfld(0x4B, 98); // field[98] = m_LastdwPostfixID; declaringType=162
  L00116: vm.Ldarg(0xA4, 0);
  L00117: vm.Ldfld(0xA7, 97); // field[97] = m_LastdwPrefixID; declaringType=162
  L00118: vm.Ldarg(0xA4, 0);
  L00119: vm.Ldfld(0xA7, 98); // field[98] = m_LastdwPostfixID; declaringType=162
  L00120: vm.Ldloc(0x48, 4);
  L00121: vm.CallExtern(0x7A, 196830); // argc=3; method[222] = Assets.Scripts.GameSystem.CTeamUpSystem::GetTeamUpFullNickName(System.UInt32, System.UInt32, System.String)
  L00122: vm.Stloc(0x24, 4);
  L00123: vm.Br(0x5D, 41); // branch target PC=164; relative
  L00124: vm.Ldloc(0x48, 9);
  L00125: vm.Brfalse(0x86, 9); // branch target PC=134; relative
  L00126: vm.Ldloc(0x48, 0);
  L00127: vm.Ldfld(0xA7, 93); // field[93] = TeamUpPublicInfo; declaringType=155
  L00128: vm.Ldfld(0xA7, 96); // field[96] = dwPrefixID; declaringType=161
  L00129: vm.Ldc_I4(0x8F, 0);
  L00130: vm.Ldloc(0x48, 4);
  L00131: vm.CallExtern(0x7A, 196830); // argc=3; method[222] = Assets.Scripts.GameSystem.CTeamUpSystem::GetTeamUpFullNickName(System.UInt32, System.UInt32, System.String)
  L00132: vm.Stloc(0x24, 4);
  L00133: vm.Br(0x5D, 10); // branch target PC=143; relative
  L00134: vm.Ldloc(0x48, 0);
  L00135: vm.Ldfld(0xA7, 93); // field[93] = TeamUpPublicInfo; declaringType=155
  L00136: vm.Ldfld(0xA7, 96); // field[96] = dwPrefixID; declaringType=161
  L00137: vm.Ldarg(0xA4, 2);
  L00138: vm.Ldfld(0xA7, 92); // field[92] = TeamUpPrivateInfo; declaringType=156
  L00139: vm.Ldfld(0xA7, 94); // field[94] = dwPostfixID; declaringType=160
  L00140: vm.Ldloc(0x48, 4);
  L00141: vm.CallExtern(0x7A, 196830); // argc=3; method[222] = Assets.Scripts.GameSystem.CTeamUpSystem::GetTeamUpFullNickName(System.UInt32, System.UInt32, System.String)
  L00142: vm.Stloc(0x24, 4);
  L00143: vm.Ldloc(0x48, 1);
  L00144: vm.Brfalse(0x86, 20); // branch target PC=164; relative
  L00145: vm.Ldarg(0xA4, 0);
  L00146: vm.Ldloc(0x48, 0);
  L00147: vm.Ldfld(0xA7, 93); // field[93] = TeamUpPublicInfo; declaringType=155
  L00148: vm.Ldfld(0xA7, 96); // field[96] = dwPrefixID; declaringType=161
  L00149: vm.Stfld(0x4B, 97); // field[97] = m_LastdwPrefixID; declaringType=162
  L00150: vm.Ldarg(0xA4, 0);
  L00151: vm.Ldarg(0xA4, 2);
  L00152: vm.Ldfld(0xA7, 92); // field[92] = TeamUpPrivateInfo; declaringType=156
  L00153: vm.Ldfld(0xA7, 94); // field[94] = dwPostfixID; declaringType=160
  L00154: vm.Stfld(0x4B, 98); // field[98] = m_LastdwPostfixID; declaringType=162
  L00155: vm.Br(0x5D, 9); // branch target PC=164; relative
  L00156: vm.Ldloc(0x48, 1);
  L00157: vm.Brfalse(0x86, 7); // branch target PC=164; relative
  L00158: vm.Ldarg(0xA4, 0);
  L00159: vm.Ldc_I4(0x8F, 0);
  L00160: vm.Stfld(0x4B, 97); // field[97] = m_LastdwPrefixID; declaringType=162
  L00161: vm.Ldarg(0xA4, 0);
  L00162: vm.Ldc_I4(0x8F, 0);
  L00163: vm.Stfld(0x4B, 98); // field[98] = m_LastdwPostfixID; declaringType=162
  L00164: vm.Ldloc(0x48, 3);
  L00165: vm.Brfalse(0x86, 13); // branch target PC=178; relative
  L00166: vm.Ldloc(0x48, 4);
  L00167: vm.CallExtern(0x7A, 65744); // argc=1; method[208] = System.String::IsNullOrEmpty(System.String)
  L00168: vm.Brtrue(0x7F, 3); // branch target PC=171; relative
  L00169: vm.Ldloc(0x48, 4);
  L00170: vm.Br(0x5D, 3); // branch target PC=173; relative
  L00171: vm.Ldarg(0xA4, 2);
  L00172: vm.Ldfld(0xA7, 95); // field[95] = MemberName; declaringType=156
  L00173: vm.Stloc(0x24, 4);
  L00174: vm.Ldstr(0x27, 73); // string[73] = "<color=#bbc9fe>{0}</color>"
  L00175: vm.Ldloc(0x48, 4);
  L00176: vm.CallExtern(0x7A, 131295); // argc=2; method[223] = System.String::Format(System.String, System.Object)
  L00177: vm.Stloc(0x24, 4);
  L00178: vm.Ldarg(0xA4, 0);
  L00179: vm.Ldfld(0xA7, 99); // field[99] = txtPlayerName; declaringType=162
  L00180: vm.Ldloc(0x48, 4);
  L00181: vm.CallExtern(0x7A, 65744); // argc=1; method[208] = System.String::IsNullOrEmpty(System.String)
  L00182: vm.Brtrue(0x7F, 3); // branch target PC=185; relative
  L00183: vm.Ldloc(0x48, 4);
  L00184: vm.Br(0x5D, 3); // branch target PC=187; relative
  L00185: vm.Ldarg(0xA4, 2);
  L00186: vm.Ldfld(0xA7, 95); // field[95] = MemberName; declaringType=156
  L00187: vm.CallExtern(0x7A, 131296); // argc=2; method[224] = UnityEngine.UI.Text::set_text(System.String)
  L00188: vm.Ldarg(0xA4, 0);
  L00189: vm.Ldarg(0xA4, 2);
  L00190: vm.CallExtern(0x7A, 131297); // argc=2; method[225] = Assets.Scripts.GameSystem.MatchingTeamPlayerView::SetPlayerNameColor(Assets.Scripts.GameSystem.TeamMember)
  L00191: vm.Ldarg(0xA4, 0);
  L00192: vm.Ldfld(0xA7, 100); // field[100] = addFriend; declaringType=162
  L00193: vm.Ldnull(0x75, 0);
  L00194: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00195: vm.Brfalse(0x86, 40); // branch target PC=235; relative
  L00196: vm.Ldloc(0x48, 3);
  L00197: vm.Brtrue(0x7F, 5); // branch target PC=202; relative
  L00198: vm.Ldloc(0x48, 1);
  L00199: vm.Ldc_I4(0x8F, 0);
  L00200: vm.Ceq(0xA6, 0);
  L00201: vm.Br(0x5D, 2); // branch target PC=203; relative
  L00202: vm.Ldc_I4(0x8F, 0);
  L00203: vm.Stloc(0x24, 10);
  L00204: vm.Ldarg(0xA4, 0);
  L00205: vm.Ldfld(0xA7, 100); // field[100] = addFriend; declaringType=162
  L00206: vm.Ldloc(0x48, 10);
  L00207: vm.CallExtern(0x7A, 131133); // argc=2; method[61] = GameObjectExtension::CustomSetActive(UnityEngine.GameObject, System.Boolean)
  L00208: vm.Ldarg(0xA4, 0);
  L00209: vm.Ldfld(0xA7, 100); // field[100] = addFriend; declaringType=162
  L00210: vm.CallExtern(0x7A, 65762); // argc=1; method[226] = UnityEngine.GameObject::GetComponent()
  L00211: vm.Stloc(0x24, 11);
  L00212: vm.Ldnull(0x75, 0);
  L00213: vm.Ldloc(0x48, 11);
  L00214: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00215: vm.Brfalse(0x86, 20); // branch target PC=235; relative
  L00216: vm.Ldloc(0x48, 10);
  L00217: vm.Brfalse(0x86, 18); // branch target PC=235; relative
  L00218: vm.Ldloca(0x0D, 12);
  L00219: vm.Initobj(0x97, 112); // type[112] = Assets.Scripts.UI.stUIEventParams, Project_d, Version=0.0.0.0, Culture=neutral, PublicKeyToken=null
  L00220: vm.Ldloca(0x0D, 12);
  L00221: vm.Ldarg(0xA4, 2);
  L00222: vm.Ldfld(0xA7, 89); // field[89] = uID; declaringType=156
  L00223: vm.Ldfld(0xA7, 90); // field[90] = ullUid; declaringType=159
  L00224: vm.Stfld(0x4B, 101); // field[101] = commonUInt64Param1; declaringType=112
  L00225: vm.Ldloca(0x0D, 12);
  L00226: vm.Ldarg(0xA4, 2);
  L00227: vm.Ldfld(0xA7, 89); // field[89] = uID; declaringType=156
  L00228: vm.Ldfld(0xA7, 91); // field[91] = iLogicWorldId; declaringType=159
  L00229: vm.Stfld(0x4B, 102); // field[102] = commonUInt32Param1; declaringType=112
  L00230: vm.Ldloc(0x48, 11);
  L00231: vm.Ldc_I4(0x8F, 1);
  L00232: vm.Ldc_I4(0x8F, 319);
  L00233: vm.Ldloc(0x48, 12);
  L00234: vm.CallExtern(0x7A, 262371); // argc=4; method[227] = Assets.Scripts.UI.OLDSYS_CUIMiniEventScript::SetUIEvent(Assets.Scripts.UI.OLDSYS_enUIEventType, Assets.Scripts.UI.OLDSYS_enUIEventID, Assets.Scripts.UI.stUIEventParams)
  L00235: vm.Ldarg(0xA4, 0);
  L00236: vm.Ldfld(0xA7, 103); // field[103] = Head; declaringType=162
  L00237: vm.CallExtern(0x7A, 65598); // argc=1; method[62] = UnityEngine.Component::get_gameObject()
  L00238: vm.CallExtern(0x7A, 65764); // argc=1; method[228] = UnityEngine.GameObject::GetComponent()
  L00239: vm.Stloc(0x24, 5);
  L00240: vm.Ldloc(0x48, 1);
  L00241: vm.Brfalse(0x86, 52); // branch target PC=293; relative
  L00242: vm.Call(0x2D, 22); // argc=0; VM_00022
  L00243: vm.Brtrue(0x7F, 230); // branch target PC=473; relative
  L00244: vm.CallExtern(0x7A, 229); // argc=0; method[229] = Singleton`1[[Assets.Scripts.GameSystem.CRoleInfoManager::GetInstance()
  L00245: vm.CallExtern(0x7A, 65578); // argc=1; method[42] = Assets.Scripts.GameSystem.CRoleInfoManager::GetMasterRoleInfo()
  L00246: vm.Stloc(0x24, 13);
  L00247: vm.Ldloc(0x48, 13);
  L00248: vm.Brfalse(0x86, 40); // branch target PC=288; relative
  L00249: vm.Ldnull(0x75, 0);
  L00250: vm.Stloc(0x24, 14);
  L00251: vm.Ldarg(0xA4, 2);
  L00252: vm.Ldfld(0xA7, 92); // field[92] = TeamUpPrivateInfo; declaringType=156
  L00253: vm.Brfalse(0x86, 25); // branch target PC=278; relative
  L00254: vm.Ldarg(0xA4, 2);
  L00255: vm.Ldfld(0xA7, 92); // field[92] = TeamUpPrivateInfo; declaringType=156
  L00256: vm.Ldfld(0xA7, 105); // field[105] = dwHeadID; declaringType=160
  L00257: vm.Ldc_I4(0x8F, 1);
  L00258: vm.CallExtern(0x7A, 131302); // argc=2; method[230] = Assets.Scripts.GameSystem.CTeamUpSystem::GetTeamUpHeadIconPathByID(System.UInt32, System.Boolean)
  L00259: vm.Stloc(0x24, 14);
  L00260: vm.Ldloc(0x48, 14);
  L00261: vm.Brfalse(0x86, 17); // branch target PC=278; relative
  L00262: vm.Ldarg(0xA4, 0);
  L00263: vm.Ldfld(0xA7, 106); // field[106] = m_lastHeadUrl; declaringType=162
  L00264: vm.Brfalse(0x86, 6); // branch target PC=270; relative
  L00265: vm.Ldarg(0xA4, 0);
  L00266: vm.Ldfld(0xA7, 106); // field[106] = m_lastHeadUrl; declaringType=162
  L00267: vm.Ldloc(0x48, 14);
  L00268: vm.CallExtern(0x7A, 131303); // argc=2; method[231] = System.String::Equals(System.String)
  L00269: vm.Brtrue(0x7F, 9); // branch target PC=278; relative
  L00270: vm.Ldarg(0xA4, 0);
  L00271: vm.Ldfld(0xA7, 107); // field[107] = CustomHeadEffect; declaringType=162
  L00272: vm.Ldc_I4(0x8F, 0);
  L00273: vm.CallExtern(0x7A, 131133); // argc=2; method[61] = GameObjectExtension::CustomSetActive(UnityEngine.GameObject, System.Boolean)
  L00274: vm.Ldarg(0xA4, 0);
  L00275: vm.Ldfld(0xA7, 107); // field[107] = CustomHeadEffect; declaringType=162
  L00276: vm.Ldc_I4(0x8F, 1);
  L00277: vm.CallExtern(0x7A, 131133); // argc=2; method[61] = GameObjectExtension::CustomSetActive(UnityEngine.GameObject, System.Boolean)
  L00278: vm.Ldarg(0xA4, 0);
  L00279: vm.Ldloc(0x48, 14);
  L00280: vm.Stfld(0x4B, 106); // field[106] = m_lastHeadUrl; declaringType=162
  L00281: vm.Ldarg(0xA4, 0);
  L00282: vm.Ldfld(0xA7, 103); // field[103] = Head; declaringType=162
  L00283: vm.Ldloc(0x48, 13);
  L00284: vm.Ldarg(0xA4, 0);
  L00285: vm.Ldfld(0xA7, 106); // field[106] = m_lastHeadUrl; declaringType=162
  L00286: vm.CallExtern(0x7A, 196840); // argc=3; method[232] = Assets.Scripts.GameSystem.HeadSetter::SetHead(Assets.Scripts.GameSystem.CRoleInfo, System.String)
  L00287: vm.Br(0x5D, 186); // branch target PC=473; relative
  L00288: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00289: vm.Ldstr(0x27, 74); // string[74] = "Master Role info is NULL!!!"
  L00290: vm.CallExtern(0x7A, 131125); // argc=2; method[53] = bq.log::error(System.String)
  L00291: vm.Pop(0x80, 0);
  L00292: vm.Br(0x5D, 181); // branch target PC=473; relative
  L00293: vm.Ldarg(0xA4, 2);
  L00294: vm.Ldfld(0xA7, 108); // field[108] = HeadIcon; declaringType=156
  L00295: vm.Stloc(0x24, 15);
  L00296: vm.Ldarg(0xA4, 2);
  L00297: vm.Ldfld(0xA7, 109); // field[109] = HeadFrameId; declaringType=156
  L00298: vm.Stloc(0x24, 16);
  L00299: vm.Ldarg(0xA4, 2);
  L00300: vm.Ldfld(0xA7, 110); // field[110] = HeadPendantId; declaringType=156
  L00301: vm.Stloc(0x24, 17);
  L00302: vm.Ldarg(0xA4, 2);
  L00303: vm.Ldfld(0xA7, 111); // field[111] = SwitchHeadPendant; declaringType=156
  L00304: vm.Stloc(0x24, 18);
  L00305: vm.CallExtern(0x7A, 214); // argc=0; method[214] = Assets.Scripts.GameSystem.UISys::get_CFriendController()
  L00306: vm.CallExtern(0x7A, 65751); // argc=1; method[215] = Assets.Scripts.GameSystem.IFriendController::get_model()
  L00307: vm.Ldarg(0xA4, 2);
  L00308: vm.Ldfld(0xA7, 89); // field[89] = uID; declaringType=156
  L00309: vm.Ldfld(0xA7, 90); // field[90] = ullUid; declaringType=159
  L00310: vm.Ldarg(0xA4, 2);
  L00311: vm.Ldfld(0xA7, 89); // field[89] = uID; declaringType=156
  L00312: vm.Ldfld(0xA7, 91); // field[91] = iLogicWorldId; declaringType=159
  L00313: vm.CallExtern(0x7A, 196841); // argc=3; method[233] = Assets.Scripts.GameSystem.IFriendModel::IsGameFriend(System.UInt64, System.UInt32)
  L00314: vm.Stloc(0x24, 19);
  L00315: vm.CallExtern(0x7A, 214); // argc=0; method[214] = Assets.Scripts.GameSystem.UISys::get_CFriendController()
  L00316: vm.CallExtern(0x7A, 65751); // argc=1; method[215] = Assets.Scripts.GameSystem.IFriendController::get_model()
  L00317: vm.Ldarg(0xA4, 2);
  L00318: vm.Ldfld(0xA7, 89); // field[89] = uID; declaringType=156
  L00319: vm.Ldfld(0xA7, 90); // field[90] = ullUid; declaringType=159
  L00320: vm.Ldarg(0xA4, 2);
  L00321: vm.Ldfld(0xA7, 89); // field[89] = uID; declaringType=156
  L00322: vm.Ldfld(0xA7, 91); // field[91] = iLogicWorldId; declaringType=159
  L00323: vm.Ldloc(0x48, 19);
  L00324: vm.Brtrue(0x7F, 3); // branch target PC=327; relative
  L00325: vm.Ldc_I4(0x8F, 6);
  L00326: vm.Br(0x5D, 2); // branch target PC=328; relative
  L00327: vm.Ldc_I4(0x8F, 1);
  L00328: vm.CallExtern(0x7A, 262378); // argc=4; method[234] = Assets.Scripts.GameSystem.IFriendModel::getFriendByUidAndLogicWorldID(System.UInt64, System.UInt32, Assets.Scripts.GameSystem.FriendType)
  L00329: vm.Stloc(0x24, 20);
  L00330: vm.Ldloc(0x48, 20);
  L00331: vm.Brfalse(0x86, 5); // branch target PC=336; relative
  L00332: vm.Ldloc(0x48, 20);
  L00333: vm.Ldflda(0x22, 112); // field[112] = szHeadUrl; declaringType=170
  L00334: vm.CallExtern(0x7A, 65771); // argc=1; method[235] = StringHelper::UTF8BytesToString(System.Byte[]&)
  L00335: vm.Stloc(0x24, 15);
  L00336: vm.Ldarg(0xA4, 2);
  L00337: vm.Ldfld(0xA7, 92); // field[92] = TeamUpPrivateInfo; declaringType=156
  L00338: vm.Brfalse(0x86, 29); // branch target PC=367; relative
  L00339: vm.Ldarg(0xA4, 2);
  L00340: vm.Ldfld(0xA7, 92); // field[92] = TeamUpPrivateInfo; declaringType=156
  L00341: vm.Ldfld(0xA7, 105); // field[105] = dwHeadID; declaringType=160
  L00342: vm.Ldc_I4(0x8F, 1);
  L00343: vm.CallExtern(0x7A, 131302); // argc=2; method[230] = Assets.Scripts.GameSystem.CTeamUpSystem::GetTeamUpHeadIconPathByID(System.UInt32, System.Boolean)
  L00344: vm.Stloc(0x24, 23);
  L00345: vm.Ldloc(0x48, 23);
  L00346: vm.Brfalse(0x86, 3); // branch target PC=349; relative
  L00347: vm.Ldloc(0x48, 23);
  L00348: vm.Stloc(0x24, 15);
  L00349: vm.Ldloc(0x48, 23);
  L00350: vm.Brfalse(0x86, 17); // branch target PC=367; relative
  L00351: vm.Ldarg(0xA4, 0);
  L00352: vm.Ldfld(0xA7, 106); // field[106] = m_lastHeadUrl; declaringType=162
  L00353: vm.Brfalse(0x86, 6); // branch target PC=359; relative
  L00354: vm.Ldarg(0xA4, 0);
  L00355: vm.Ldfld(0xA7, 106); // field[106] = m_lastHeadUrl; declaringType=162
  L00356: vm.Ldloc(0x48, 23);
  L00357: vm.CallExtern(0x7A, 131303); // argc=2; method[231] = System.String::Equals(System.String)
  L00358: vm.Brtrue(0x7F, 9); // branch target PC=367; relative
  L00359: vm.Ldarg(0xA4, 0);
  L00360: vm.Ldfld(0xA7, 107); // field[107] = CustomHeadEffect; declaringType=162
  L00361: vm.Ldc_I4(0x8F, 0);
  L00362: vm.CallExtern(0x7A, 131133); // argc=2; method[61] = GameObjectExtension::CustomSetActive(UnityEngine.GameObject, System.Boolean)
  L00363: vm.Ldarg(0xA4, 0);
  L00364: vm.Ldfld(0xA7, 107); // field[107] = CustomHeadEffect; declaringType=162
  L00365: vm.Ldc_I4(0x8F, 1);
  L00366: vm.CallExtern(0x7A, 131133); // argc=2; method[61] = GameObjectExtension::CustomSetActive(UnityEngine.GameObject, System.Boolean)
  L00367: vm.Ldarg(0xA4, 0);
  L00368: vm.Ldloc(0x48, 15);
  L00369: vm.Stfld(0x4B, 106); // field[106] = m_lastHeadUrl; declaringType=162
  L00370: vm.Ldc_I4(0x8F, 0);
  L00371: vm.Stloc(0x24, 21);
  L00372: vm.CallExtern(0x7A, 214); // argc=0; method[214] = Assets.Scripts.GameSystem.UISys::get_CFriendController()
  L00373: vm.CallExtern(0x7A, 65751); // argc=1; method[215] = Assets.Scripts.GameSystem.IFriendController::get_model()
  L00374: vm.Ldarg(0xA4, 2);
  L00375: vm.Ldfld(0xA7, 89); // field[89] = uID; declaringType=156
  L00376: vm.Ldfld(0xA7, 90); // field[90] = ullUid; declaringType=159
  L00377: vm.Ldarg(0xA4, 2);
  L00378: vm.Ldfld(0xA7, 89); // field[89] = uID; declaringType=156
  L00379: vm.Ldfld(0xA7, 91); // field[91] = iLogicWorldId; declaringType=159
  L00380: vm.CallExtern(0x7A, 196824); // argc=3; method[216] = Assets.Scripts.GameSystem.IFriendModel::IsFriend(System.UInt64, System.UInt32)
  L00381: vm.Brfalse(0x86, 4); // branch target PC=385; relative
  L00382: vm.Ldarg(0xA4, 2);
  L00383: vm.Ldfld(0xA7, 113); // field[113] = GameVipLevel; declaringType=156
  L00384: vm.Stloc(0x24, 21);
  L00385: vm.Ldarg(0xA4, 0);
  L00386: vm.Ldfld(0xA7, 103); // field[103] = Head; declaringType=162
  L00387: vm.Ldarg(0xA4, 0);
  L00388: vm.Ldfld(0xA7, 106); // field[106] = m_lastHeadUrl; declaringType=162
  L00389: vm.Ldloc(0x48, 16);
  L00390: vm.Ldloc(0x48, 17);
  L00391: vm.Ldloc(0x48, 21);
  L00392: vm.Ldloc(0x48, 18);
  L00393: vm.CallExtern(0x7A, 393452); // argc=6; method[236] = Assets.Scripts.GameSystem.HeadSetter::SetHead(System.String, System.UInt32, System.UInt32, System.UInt32, System.Int32)
  L00394: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00395: vm.Ldstr(0x27, 75); // string[75] = "CurrentMatchingMapType：{0}"
  L00396: vm.CallExtern(0x7A, 237); // argc=0; method[237] = Singleton`1[[Assets.Scripts.GameSystem.CMatchingSystem::GetInstance()
  L00397: vm.CallExtern(0x7A, 65774); // argc=1; method[238] = Assets.Scripts.GameSystem.CMatchingSystem::get_CurrentMatchingMapType()
  L00398: vm.CallExtern(0x7A, 65544); // argc=1; method[8] = bq.impl.param_wrapper::op_Implicit(System.Int32)
  L00399: vm.CallExtern(0x7A, 196652); // argc=3; method[44] = bq.log::info(System.String, bq.impl.param_wrapper)
  L00400: vm.Pop(0x80, 0);
  L00401: vm.CallExtern(0x7A, 239); // argc=0; method[239] = Singleton`1[[Assets.Scripts.GameSystem.CMatchingSystem::GetInstance()
  L00402: vm.CallExtern(0x7A, 65774); // argc=1; method[238] = Assets.Scripts.GameSystem.CMatchingSystem::get_CurrentMatchingMapType()
  L00403: vm.Ldc_I4(0x8F, 8);
  L00404: vm.Ceq(0xA6, 0);
  L00405: vm.Stloc(0x24, 22);
  L00406: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00407: vm.Ldstr(0x27, 76); // string[76] = "isPlentyMode = {0}"
  L00408: vm.Ldloc(0x48, 22);
  L00409: vm.CallExtern(0x7A, 65542); // argc=1; method[6] = bq.impl.param_wrapper::op_Implicit(System.Boolean)
  L00410: vm.CallExtern(0x7A, 196652); // argc=3; method[44] = bq.log::info(System.String, bq.impl.param_wrapper)
  L00411: vm.Pop(0x80, 0);
  L00412: vm.Ldloc(0x48, 5);
  L00413: vm.Ldnull(0x75, 0);
  L00414: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00415: vm.Brfalse(0x86, 58); // branch target PC=473; relative
  L00416: vm.Ldloc(0x48, 22);
  L00417: vm.Brtrue(0x7F, 56); // branch target PC=473; relative
  L00418: vm.Ldloc(0x48, 5);
  L00419: vm.Ldc_I4(0x8F, 0);
  L00420: vm.CallExtern(0x7A, 131312); // argc=2; method[240] = UnityEngine.Behaviour::set_enabled(System.Boolean)
  L00421: vm.Ldloc(0x48, 5);
  L00422: vm.Ldc_I4(0x8F, 1);
  L00423: vm.CallExtern(0x7A, 131312); // argc=2; method[240] = UnityEngine.Behaviour::set_enabled(System.Boolean)
  L00424: vm.Ldloca(0x0D, 24);
  L00425: vm.Initobj(0x97, 112); // type[112] = Assets.Scripts.UI.stUIEventParams, Project_d, Version=0.0.0.0, Culture=neutral, PublicKeyToken=null
  L00426: vm.Ldloca(0x0D, 24);
  L00427: vm.Ldarg(0xA4, 2);
  L00428: vm.Ldfld(0xA7, 89); // field[89] = uID; declaringType=156
  L00429: vm.Ldfld(0xA7, 90); // field[90] = ullUid; declaringType=159
  L00430: vm.Stfld(0x4B, 101); // field[101] = commonUInt64Param1; declaringType=112
  L00431: vm.Ldloca(0x0D, 24);
  L00432: vm.Ldarg(0xA4, 2);
  L00433: vm.Ldfld(0xA7, 89); // field[89] = uID; declaringType=156
  L00434: vm.Ldfld(0xA7, 91); // field[91] = iLogicWorldId; declaringType=159
  L00435: vm.Stfld(0x4B, 102); // field[102] = commonUInt32Param1; declaringType=112
  L00436: vm.Ldloc(0x48, 5);
  L00437: vm.Ldc_I4(0x8F, 2);
  L00438: vm.Ldc_I4(0x8F, 33405);
  L00439: vm.Ldloc(0x48, 24);
  L00440: vm.CallExtern(0x7A, 262385); // argc=4; method[241] = Assets.Scripts.UI.OLDSYS_CUIEventScript::SetUIEvent(Assets.Scripts.UI.OLDSYS_enUIEventType, Assets.Scripts.UI.OLDSYS_enUIEventID, Assets.Scripts.UI.stUIEventParams)
  L00441: vm.Ldloc(0x48, 5);
  L00442: vm.Ldc_I4(0x8F, 3);
  L00443: vm.Ldc_I4(0x8F, 33403);
  L00444: vm.CallExtern(0x7A, 196850); // argc=3; method[242] = Assets.Scripts.UI.OLDSYS_CUIEventScript::SetUIEvent(Assets.Scripts.UI.OLDSYS_enUIEventType, Assets.Scripts.UI.OLDSYS_enUIEventID)
  L00445: vm.Ldloc(0x48, 5);
  L00446: vm.Ldc_I4(0x8F, 4);
  L00447: vm.Ldc_I4(0x8F, 33404);
  L00448: vm.CallExtern(0x7A, 196850); // argc=3; method[242] = Assets.Scripts.UI.OLDSYS_CUIEventScript::SetUIEvent(Assets.Scripts.UI.OLDSYS_enUIEventType, Assets.Scripts.UI.OLDSYS_enUIEventID)
  L00449: vm.Ldarg(0xA4, 0);
  L00450: vm.Ldfld(0xA7, 114); // field[114] = btnShow; declaringType=162
  L00451: vm.Ldc_I4(0x8F, 0);
  L00452: vm.CallExtern(0x7A, 131312); // argc=2; method[240] = UnityEngine.Behaviour::set_enabled(System.Boolean)
  L00453: vm.Ldarg(0xA4, 0);
  L00454: vm.Ldfld(0xA7, 114); // field[114] = btnShow; declaringType=162
  L00455: vm.Ldc_I4(0x8F, 1);
  L00456: vm.CallExtern(0x7A, 131312); // argc=2; method[240] = UnityEngine.Behaviour::set_enabled(System.Boolean)
  L00457: vm.Ldarg(0xA4, 0);
  L00458: vm.Ldfld(0xA7, 114); // field[114] = btnShow; declaringType=162
  L00459: vm.Ldc_I4(0x8F, 2);
  L00460: vm.Ldc_I4(0x8F, 33405);
  L00461: vm.Ldloc(0x48, 24);
  L00462: vm.CallExtern(0x7A, 262385); // argc=4; method[241] = Assets.Scripts.UI.OLDSYS_CUIEventScript::SetUIEvent(Assets.Scripts.UI.OLDSYS_enUIEventType, Assets.Scripts.UI.OLDSYS_enUIEventID, Assets.Scripts.UI.stUIEventParams)
  L00463: vm.Ldarg(0xA4, 0);
  L00464: vm.Ldfld(0xA7, 114); // field[114] = btnShow; declaringType=162
  L00465: vm.Ldc_I4(0x8F, 3);
  L00466: vm.Ldc_I4(0x8F, 33403);
  L00467: vm.CallExtern(0x7A, 196850); // argc=3; method[242] = Assets.Scripts.UI.OLDSYS_CUIEventScript::SetUIEvent(Assets.Scripts.UI.OLDSYS_enUIEventType, Assets.Scripts.UI.OLDSYS_enUIEventID)
  L00468: vm.Ldarg(0xA4, 0);
  L00469: vm.Ldfld(0xA7, 114); // field[114] = btnShow; declaringType=162
  L00470: vm.Ldc_I4(0x8F, 4);
  L00471: vm.Ldc_I4(0x8F, 33404);
  L00472: vm.CallExtern(0x7A, 196850); // argc=3; method[242] = Assets.Scripts.UI.OLDSYS_CUIEventScript::SetUIEvent(Assets.Scripts.UI.OLDSYS_enUIEventType, Assets.Scripts.UI.OLDSYS_enUIEventID)
  L00473: vm.Ldloc(0x48, 5);
  L00474: vm.Ldnull(0x75, 0);
  L00475: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00476: vm.Brfalse(0x86, 20); // branch target PC=496; relative
  L00477: vm.Ldloc(0x48, 5);
  L00478: vm.Ldc_I4(0x8F, 468);
  L00479: vm.Stfld(0x4B, 115); // field[115] = m_onClickEventID; declaringType=167
  L00480: vm.Ldloc(0x48, 5);
  L00481: vm.Ldflda(0x22, 116); // field[116] = m_onClickEventParams; declaringType=167
  L00482: vm.Ldarg(0xA4, 2);
  L00483: vm.Ldfld(0xA7, 89); // field[89] = uID; declaringType=156
  L00484: vm.Ldfld(0xA7, 90); // field[90] = ullUid; declaringType=159
  L00485: vm.Stfld(0x4B, 101); // field[101] = commonUInt64Param1; declaringType=112
  L00486: vm.Ldloc(0x48, 5);
  L00487: vm.Ldflda(0x22, 116); // field[116] = m_onClickEventParams; declaringType=167
  L00488: vm.Ldarg(0xA4, 2);
  L00489: vm.Ldfld(0xA7, 89); // field[89] = uID; declaringType=156
  L00490: vm.Ldfld(0xA7, 91); // field[91] = iLogicWorldId; declaringType=159
  L00491: vm.Stfld(0x4B, 117); // field[117] = tag2; declaringType=112
  L00492: vm.Ldloc(0x48, 5);
  L00493: vm.Ldflda(0x22, 116); // field[116] = m_onClickEventParams; declaringType=167
  L00494: vm.Ldarg(0xA4, 1);
  L00495: vm.Stfld(0x4B, 118); // field[118] = tag3; declaringType=112
  L00496: vm.Ldarg(0xA4, 2);
  L00497: vm.Ldfld(0xA7, 119); // field[119] = IntimacyFriendType; declaringType=156
  L00498: vm.Ldc_I4(0x8F, 0);
  L00499: vm.Ble(0x11, 81); // branch target PC=580; relative
  L00500: vm.Ldarg(0xA4, 0);
  L00501: vm.Ldfld(0xA7, 120); // field[120] = imgFriendRelationIcon; declaringType=162
  L00502: vm.CallExtern(0x7A, 65598); // argc=1; method[62] = UnityEngine.Component::get_gameObject()
  L00503: vm.Ldc_I4(0x8F, 1);
  L00504: vm.CallExtern(0x7A, 131133); // argc=2; method[61] = GameObjectExtension::CustomSetActive(UnityEngine.GameObject, System.Boolean)
  L00505: vm.CallExtern(0x7A, 98); // argc=0; method[98] = ResCore.DLC.DLCDownloaderMgrImp::get_instance()
  L00506: vm.Ldsfld(0x3C, 121); // field[121] = FriendRelation; declaringType=152
  L00507: vm.Ldc_I4(0x8F, 0);
  L00508: vm.CallExtern(0x7A, 196707); // argc=3; method[99] = Assets.Scripts.GameSystem.DLCDowloanderMgrExten::IsTypedDLCDownload(ResCore.DLC.DLCDownloaderMgr, System.String, System.Int32)
  L00509: vm.Stloc(0x24, 25);
  L00510: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00511: vm.Ldstr(0x27, 77); // string[77] = "sundy:亲密显示UI变化, ullUid={0}, IntimacyFriendType={1}, IntimacyFriendShowLevel={2},download={3},name={4}"
  L00512: vm.Ldarg(0xA4, 2);
  L00513: vm.Ldfld(0xA7, 89); // field[89] = uID; declaringType=156
  L00514: vm.Ldfld(0xA7, 90); // field[90] = ullUid; declaringType=159
  L00515: vm.CallExtern(0x7A, 65779); // argc=1; method[243] = bq.impl.param_wrapper::op_Implicit(System.UInt64)
  L00516: vm.Ldarg(0xA4, 2);
  L00517: vm.Ldfld(0xA7, 119); // field[119] = IntimacyFriendType; declaringType=156
  L00518: vm.CallExtern(0x7A, 65544); // argc=1; method[8] = bq.impl.param_wrapper::op_Implicit(System.Int32)
  L00519: vm.Ldarg(0xA4, 2);
  L00520: vm.Ldfld(0xA7, 122); // field[122] = IntimacyFriendShowLevel; declaringType=156
  L00521: vm.CallExtern(0x7A, 65780); // argc=1; method[244] = bq.impl.param_wrapper::op_Implicit(System.UInt32)
  L00522: vm.Ldloc(0x48, 25);
  L00523: vm.CallExtern(0x7A, 65542); // argc=1; method[6] = bq.impl.param_wrapper::op_Implicit(System.Boolean)
  L00524: vm.Ldarg(0xA4, 2);
  L00525: vm.Ldfld(0xA7, 95); // field[95] = MemberName; declaringType=156
  L00526: vm.CallExtern(0x7A, 65743); // argc=1; method[207] = bq.impl.param_wrapper::op_Implicit(System.String)
  L00527: vm.CallExtern(0x7A, 458997); // argc=7; method[245] = bq.log::info(System.String, bq.impl.param_wrapper, bq.impl.param_wrapper, bq.impl.param_wrapper, bq.impl.param_wrapper, bq.impl.param_wrapper)
  L00528: vm.Pop(0x80, 0);
  L00529: vm.Ldloc(0x48, 25);
  L00530: vm.Brfalse(0x86, 19); // branch target PC=549; relative
  L00531: vm.Ldarg(0xA4, 0);
  L00532: vm.Ldfld(0xA7, 123); // field[123] = imgFriendRelationLevelBg; declaringType=162
  L00533: vm.Ldc_I4(0x8F, 1);
  L00534: vm.CallExtern(0x7A, 131252); // argc=2; method[180] = ComponentExt::CustomSetActive(UnityEngine.Component, System.Boolean)
  L00535: vm.Ldarg(0xA4, 0);
  L00536: vm.Ldfld(0xA7, 123); // field[123] = imgFriendRelationLevelBg; declaringType=162
  L00537: vm.Ldarg(0xA4, 2);
  L00538: vm.Ldfld(0xA7, 119); // field[119] = IntimacyFriendType; declaringType=156
  L00539: vm.CallExtern(0x7A, 131318); // argc=2; method[246] = Assets.Scripts.GameSystem.CUICommonSystem::SethRelationLevelBg(UnityEngine.UI.Image, System.Int32)
  L00540: vm.Ldarg(0xA4, 0);
  L00541: vm.Ldfld(0xA7, 120); // field[120] = imgFriendRelationIcon; declaringType=162
  L00542: vm.Ldarg(0xA4, 2);
  L00543: vm.Ldfld(0xA7, 119); // field[119] = IntimacyFriendType; declaringType=156
  L00544: vm.Ldarg(0xA4, 2);
  L00545: vm.Ldfld(0xA7, 122); // field[122] = IntimacyFriendShowLevel; declaringType=156
  L00546: vm.Ldc_I4(0x8F, 1);
  L00547: vm.CallExtern(0x7A, 262391); // argc=4; method[247] = Assets.Scripts.GameSystem.CUICommonSystem::SetRelationIconByType(UnityEngine.UI.Image, System.Int32, System.UInt32, System.Boolean)
  L00548: vm.Br(0x5D, 12); // branch target PC=560; relative
  L00549: vm.Ldarg(0xA4, 0);
  L00550: vm.Ldfld(0xA7, 123); // field[123] = imgFriendRelationLevelBg; declaringType=162
  L00551: vm.Ldc_I4(0x8F, 0);
  L00552: vm.CallExtern(0x7A, 131252); // argc=2; method[180] = ComponentExt::CustomSetActive(UnityEngine.Component, System.Boolean)
  L00553: vm.Ldarg(0xA4, 0);
  L00554: vm.Ldfld(0xA7, 120); // field[120] = imgFriendRelationIcon; declaringType=162
  L00555: vm.Ldarg(0xA4, 2);
  L00556: vm.Ldfld(0xA7, 119); // field[119] = IntimacyFriendType; declaringType=156
  L00557: vm.Ldc_I4(0x8F, 1);
  L00558: vm.Ldc_I4(0x8F, 1);
  L00559: vm.CallExtern(0x7A, 262391); // argc=4; method[247] = Assets.Scripts.GameSystem.CUICommonSystem::SetRelationIconByType(UnityEngine.UI.Image, System.Int32, System.UInt32, System.Boolean)
  L00560: vm.Ldarg(0xA4, 2);
  L00561: vm.Ldfld(0xA7, 122); // field[122] = IntimacyFriendShowLevel; declaringType=156
  L00562: vm.Ldc_I4(0x8F, 1);
  L00563: vm.Blt_Un(0x6F, 8); // branch target PC=571; relative
  L00564: vm.Ldarg(0xA4, 0);
  L00565: vm.Ldfld(0xA7, 124); // field[124] = txtFriendRelationLevel; declaringType=162
  L00566: vm.Ldarg(0xA4, 2);
  L00567: vm.Ldflda(0x22, 122); // field[122] = IntimacyFriendShowLevel; declaringType=156
  L00568: vm.CallExtern(0x7A, 65784); // argc=1; method[248] = System.UInt32::ToString()
  L00569: vm.CallExtern(0x7A, 131296); // argc=2; method[224] = UnityEngine.UI.Text::set_text(System.String)
  L00570: vm.Br(0x5D, 15); // branch target PC=585; relative
  L00571: vm.Ldarg(0xA4, 0);
  L00572: vm.Ldfld(0xA7, 124); // field[124] = txtFriendRelationLevel; declaringType=162
  L00573: vm.Ldstr(0x27, 30); // string[30] = ""
  L00574: vm.CallExtern(0x7A, 131296); // argc=2; method[224] = UnityEngine.UI.Text::set_text(System.String)
  L00575: vm.Ldarg(0xA4, 0);
  L00576: vm.Ldfld(0xA7, 123); // field[123] = imgFriendRelationLevelBg; declaringType=162
  L00577: vm.Ldc_I4(0x8F, 0);
  L00578: vm.CallExtern(0x7A, 131252); // argc=2; method[180] = ComponentExt::CustomSetActive(UnityEngine.Component, System.Boolean)
  L00579: vm.Br(0x5D, 6); // branch target PC=585; relative
  L00580: vm.Ldarg(0xA4, 0);
  L00581: vm.Ldfld(0xA7, 120); // field[120] = imgFriendRelationIcon; declaringType=162
  L00582: vm.CallExtern(0x7A, 65598); // argc=1; method[62] = UnityEngine.Component::get_gameObject()
  L00583: vm.Ldc_I4(0x8F, 0);
  L00584: vm.CallExtern(0x7A, 131133); // argc=2; method[61] = GameObjectExtension::CustomSetActive(UnityEngine.GameObject, System.Boolean)
  L00585: vm.Ldarg(0xA4, 0);
  L00586: vm.Ldarga(0x08, 2);
  L00587: vm.CallExtern(0x7A, 131321); // argc=2; method[249] = Assets.Scripts.GameSystem.MatchingTeamPlayerView::ShowMiniRaceCampIncon(Assets.Scripts.GameSystem.TeamMember&)
  L00588: vm.Ret(0xAD, 0);
}
