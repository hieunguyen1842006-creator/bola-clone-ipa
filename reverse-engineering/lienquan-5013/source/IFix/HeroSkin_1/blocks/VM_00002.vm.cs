// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00002(VmState vm) {
  L00000: vm.StackSpace(0x92, 262161);
  L00001: vm.Ldc_I4(0x8F, 25908);
  L00002: vm.CallExtern(0x7A, 65540); // argc=1; method[4] = bq.TsHotfixCommonHelper::CheckNeedHot(System.Int32)
  L00003: vm.Brfalse(0x86, 23); // branch target PC=26; relative
  L00004: vm.Ldc_I4(0x8F, 25908);
  L00005: vm.Ldloca(0x0D, 0);
  L00006: vm.Ldloca(0x0D, 1);
  L00007: vm.Ldarg(0xA4, 0);
  L00008: vm.Ldstr(0x27, 3); // string[3] = "o"
  L00009: vm.Ldarg(0xA4, 1);
  L00010: vm.Ldnull(0x75, 0);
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
  L00021: vm.CallExtern(0x7A, 1114126); // argc=17; method[14] = bq.TsHotfixCommonHelper::TryExecuteHotUpdateUnsafe(System.Int32, System.Boolean&, System.Object&, System.Object, System.String, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object)
  L00022: vm.Brfalse(0x86, 4); // branch target PC=26; relative
  L00023: vm.Ldloc(0x48, 0);
  L00024: vm.Brfalse(0x86, 2); // branch target PC=26; relative
  L00025: vm.Ret(0xAD, 0);
  L00026: vm.Ldarg(0xA4, 0);
  L00027: vm.Ldfld(0xA7, 4); // field[4] = m_belongedFormScript; declaringType=21
  L00028: vm.Ldnull(0x75, 0);
  L00029: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00030: vm.Brfalse(0x86, 14); // branch target PC=44; relative
  L00031: vm.Ldarg(0xA4, 0);
  L00032: vm.Ldfld(0xA7, 4); // field[4] = m_belongedFormScript; declaringType=21
  L00033: vm.CallExtern(0x7A, 65552); // argc=1; method[16] = Assets.Scripts.UI.UIForm::IsHided()
  L00034: vm.Brtrue(0x7F, 9); // branch target PC=43; relative
  L00035: vm.Ldarg(0xA4, 0);
  L00036: vm.Ldfld(0xA7, 4); // field[4] = m_belongedFormScript; declaringType=21
  L00037: vm.CallExtern(0x7A, 65553); // argc=1; method[17] = Assets.Scripts.UI.UIForm::IsInFadeIn()
  L00038: vm.Brtrue(0x7F, 5); // branch target PC=43; relative
  L00039: vm.Ldarg(0xA4, 0);
  L00040: vm.Ldfld(0xA7, 4); // field[4] = m_belongedFormScript; declaringType=21
  L00041: vm.CallExtern(0x7A, 65554); // argc=1; method[18] = Assets.Scripts.UI.UIForm::IsInFadeOut()
  L00042: vm.Brfalse(0x86, 2); // branch target PC=44; relative
  L00043: vm.Ret(0xAD, 0);
  L00044: vm.Ldarg(0xA4, 0);
  L00045: vm.Ldfld(0xA7, 4); // field[4] = m_belongedFormScript; declaringType=21
  L00046: vm.Ldnull(0x75, 0);
  L00047: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00048: vm.Brfalse(0x86, 17); // branch target PC=65; relative
  L00049: vm.Ldarg(0xA4, 0);
  L00050: vm.Ldfld(0xA7, 4); // field[4] = m_belongedFormScript; declaringType=21
  L00051: vm.Ldfld(0xA7, 5); // field[5] = m_formPath; declaringType=23
  L00052: vm.Ldsfld(0x3C, 6); // field[6] = FRIENDRANK_FORM_PATH; declaringType=19
  L00053: vm.CallExtern(0x7A, 131091); // argc=2; method[19] = System.String::op_Equality(System.String, System.String)
  L00054: vm.Brfalse(0x86, 11); // branch target PC=65; relative
  L00055: vm.Ldstr(0x27, 4); // string[4] = "lobby.friend_rank.gesture_lua_guard"
  L00056: vm.Ldc_I4(0x8F, 1);
  L00057: vm.Ldc_I4(0x8F, 0);
  L00058: vm.CallExtern(0x7A, 196628); // argc=3; method[20] = bq.ccs::get_settings_value_bool(System.String, System.Boolean, System.Boolean)
  L00059: vm.Brfalse(0x86, 6); // branch target PC=65; relative
  L00060: vm.Ldstr(0x27, 5); // string[5] = "AOV.Lobby.LobbyFriendRankWnd"
  L00061: vm.Ldstr(0x27, 6); // string[6] = "CanProcessLobbyGesture"
  L00062: vm.CallExtern(0x7A, 131093); // argc=2; method[21] = Assets.LuaAdapter.LuaInteraction::CallStatic(System.String, System.String)
  L00063: vm.Brtrue(0x7F, 2); // branch target PC=65; relative
  L00064: vm.Ret(0xAD, 0);
  L00065: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00066: vm.Ldstr(0x27, 7); // string[7] = "[OLDSYS_MultiGesture] OnBeginDrag pointerId={0}, pos={1}, driverEnabled={2}, slotsCount={3}"
  L00067: vm.Ldc_I4(0x8F, 4);
  L00068: vm.Newarr(0x59, 12); // type[12] = System.Object, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00069: vm.Dup(0x90, 0);
  L00070: vm.Ldc_I4(0x8F, 0);
  L00071: vm.Ldarg(0xA4, 1);
  L00072: vm.CallExtern(0x7A, 65558); // argc=1; method[22] = UnityEngine.EventSystems.PointerEventData::get_pointerId()
  L00073: vm.Box(0xA1, 7); // type[7] = System.Int32, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00074: vm.Stelem_Ref(0xAF, 0);
  L00075: vm.Dup(0x90, 0);
  L00076: vm.Ldc_I4(0x8F, 1);
  L00077: vm.Ldarg(0xA4, 1);
  L00078: vm.CallExtern(0x7A, 65559); // argc=1; method[23] = UnityEngine.EventSystems.PointerEventData::get_position()
  L00079: vm.Box(0xA1, 27); // type[27] = UnityEngine.Vector2, UnityEngine.CoreModule, Version=0.0.0.0, Culture=neutral, PublicKeyToken=null
  L00080: vm.Stelem_Ref(0xAF, 0);
  L00081: vm.Dup(0x90, 0);
  L00082: vm.Ldc_I4(0x8F, 2);
  L00083: vm.Ldarg(0xA4, 0);
  L00084: vm.Ldfld(0xA7, 7); // field[7] = m_driverEnabled; declaringType=28
  L00085: vm.Box(0xA1, 2); // type[2] = System.Boolean, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00086: vm.Stelem_Ref(0xAF, 0);
  L00087: vm.Dup(0x90, 0);
  L00088: vm.Ldc_I4(0x8F, 3);
  L00089: vm.Ldarg(0xA4, 0);
  L00090: vm.Ldfld(0xA7, 8); // field[8] = m_gestureSlots; declaringType=28
  L00091: vm.Dup(0x90, 0);
  L00092: vm.Brtrue(0x7F, 4); // branch target PC=96; relative
  L00093: vm.Pop(0x80, 0);
  L00094: vm.Ldc_I4(0x8F, 0);
  L00095: vm.Br(0x5D, 3); // branch target PC=98; relative
  L00096: vm.Ldlen(0x8B, 0);
  L00097: vm.Conv_I4(0x45, 0);
  L00098: vm.Box(0xA1, 7); // type[7] = System.Int32, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00099: vm.Stelem_Ref(0xAF, 0);
  L00100: vm.CallExtern(0x7A, 131096); // argc=2; method[24] = System.String::Format(System.String, System.Object[])
  L00101: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00102: vm.Pop(0x80, 0);
  L00103: vm.Ldarg(0xA4, 0);
  L00104: vm.Ldfld(0xA7, 7); // field[7] = m_driverEnabled; declaringType=28
  L00105: vm.Brfalse(0x86, 4); // branch target PC=109; relative
  L00106: vm.Ldarg(0xA4, 0);
  L00107: vm.Ldfld(0xA7, 9); // field[9] = m_deviceLevelAllowed; declaringType=28
  L00108: vm.Brtrue(0x7F, 2); // branch target PC=110; relative
  L00109: vm.Ret(0xAD, 0);
  L00110: vm.Ldarg(0xA4, 0);
  L00111: vm.CallExtern(0x7A, 65561); // argc=1; method[25] = Assets.Scripts.UI.OLDSYS_CUIMultiGestureDriver::get_HasActivePointer()
  L00112: vm.Brfalse(0x86, 13); // branch target PC=125; relative
  L00113: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00114: vm.Ldstr(0x27, 8); // string[8] = "[OLDSYS_MultiGesture] OnBeginDrag IGNORE: pointerId={0}, activePointerId={1}"
  L00115: vm.Ldarg(0xA4, 1);
  L00116: vm.CallExtern(0x7A, 65558); // argc=1; method[22] = UnityEngine.EventSystems.PointerEventData::get_pointerId()
  L00117: vm.Box(0xA1, 7); // type[7] = System.Int32, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00118: vm.Ldarg(0xA4, 0);
  L00119: vm.Ldfld(0xA7, 10); // field[10] = m_activePointerId; declaringType=28
  L00120: vm.Box(0xA1, 7); // type[7] = System.Int32, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00121: vm.CallExtern(0x7A, 196634); // argc=3; method[26] = System.String::Format(System.String, System.Object, System.Object)
  L00122: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00123: vm.Pop(0x80, 0);
  L00124: vm.Ret(0xAD, 0);
  L00125: vm.Ldarg(0xA4, 0);
  L00126: vm.Ldarg(0xA4, 1);
  L00127: vm.CallExtern(0x7A, 65558); // argc=1; method[22] = UnityEngine.EventSystems.PointerEventData::get_pointerId()
  L00128: vm.Stfld(0x4B, 10); // field[10] = m_activePointerId; declaringType=28
  L00129: vm.Ldarg(0xA4, 0);
  L00130: vm.Ldfld(0xA7, 8); // field[8] = m_gestureSlots; declaringType=28
  L00131: vm.Brfalse(0x86, 64); // branch target PC=195; relative
  L00132: vm.Ldc_I4(0x8F, 0);
  L00133: vm.Stloc(0x24, 2);
  L00134: vm.Br(0x5D, 55); // branch target PC=189; relative
  L00135: vm.Ldarg(0xA4, 0);
  L00136: vm.Ldfld(0xA7, 8); // field[8] = m_gestureSlots; declaringType=28
  L00137: vm.Ldloc(0x48, 2);
  L00138: vm.Ldelem_Ref(0x81, 0);
  L00139: vm.Stloc(0x24, 3);
  L00140: vm.Ldloc(0x48, 3);
  L00141: vm.Brfalse(0x86, 44); // branch target PC=185; relative
  L00142: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00143: vm.Ldstr(0x27, 9); // string[9] = "  [BeginDrag] slot[{0}] dir={1}, enabled={2}, triggered={3}, targets={4}"
  L00144: vm.Ldc_I4(0x8F, 5);
  L00145: vm.Newarr(0x59, 12); // type[12] = System.Object, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00146: vm.Dup(0x90, 0);
  L00147: vm.Ldc_I4(0x8F, 0);
  L00148: vm.Ldloc(0x48, 2);
  L00149: vm.Box(0xA1, 7); // type[7] = System.Int32, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00150: vm.Stelem_Ref(0xAF, 0);
  L00151: vm.Dup(0x90, 0);
  L00152: vm.Ldc_I4(0x8F, 1);
  L00153: vm.Ldloc(0x48, 3);
  L00154: vm.Ldfld(0xA7, 11); // field[11] = direction; declaringType=30
  L00155: vm.Box(0xA1, 31); // type[31] = Assets.Scripts.UI.MultiGestureDirection, Project_d, Version=0.0.0.0, Culture=neutral, PublicKeyToken=null
  L00156: vm.Stelem_Ref(0xAF, 0);
  L00157: vm.Dup(0x90, 0);
  L00158: vm.Ldc_I4(0x8F, 2);
  L00159: vm.Ldloc(0x48, 3);
  L00160: vm.Ldfld(0xA7, 12); // field[12] = enabled; declaringType=30
  L00161: vm.Box(0xA1, 2); // type[2] = System.Boolean, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00162: vm.Stelem_Ref(0xAF, 0);
  L00163: vm.Dup(0x90, 0);
  L00164: vm.Ldc_I4(0x8F, 3);
  L00165: vm.Ldloc(0x48, 3);
  L00166: vm.Ldfld(0xA7, 13); // field[13] = triggered; declaringType=30
  L00167: vm.Box(0xA1, 2); // type[2] = System.Boolean, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00168: vm.Stelem_Ref(0xAF, 0);
  L00169: vm.Dup(0x90, 0);
  L00170: vm.Ldc_I4(0x8F, 4);
  L00171: vm.Ldloc(0x48, 3);
  L00172: vm.Ldfld(0xA7, 14); // field[14] = progressTargets; declaringType=30
  L00173: vm.Dup(0x90, 0);
  L00174: vm.Brtrue(0x7F, 4); // branch target PC=178; relative
  L00175: vm.Pop(0x80, 0);
  L00176: vm.Ldc_I4(0x8F, 0);
  L00177: vm.Br(0x5D, 3); // branch target PC=180; relative
  L00178: vm.Ldlen(0x8B, 0);
  L00179: vm.Conv_I4(0x45, 0);
  L00180: vm.Box(0xA1, 7); // type[7] = System.Int32, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00181: vm.Stelem_Ref(0xAF, 0);
  L00182: vm.CallExtern(0x7A, 131096); // argc=2; method[24] = System.String::Format(System.String, System.Object[])
  L00183: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00184: vm.Pop(0x80, 0);
  L00185: vm.Ldloc(0x48, 2);
  L00186: vm.Ldc_I4(0x8F, 1);
  L00187: vm.Add(0x50, 0);
  L00188: vm.Stloc(0x24, 2);
  L00189: vm.Ldloc(0x48, 2);
  L00190: vm.Ldarg(0xA4, 0);
  L00191: vm.Ldfld(0xA7, 8); // field[8] = m_gestureSlots; declaringType=28
  L00192: vm.Ldlen(0x8B, 0);
  L00193: vm.Conv_I4(0x45, 0);
  L00194: vm.Blt(0x2F, -59); // branch target PC=135; relative
  L00195: vm.Ldarg(0xA4, 0);
  L00196: vm.Ldarg(0xA4, 1);
  L00197: vm.CallExtern(0x7A, 65559); // argc=1; method[23] = UnityEngine.EventSystems.PointerEventData::get_position()
  L00198: vm.Stfld(0x4B, 15); // field[15] = m_startPosition; declaringType=28
  L00199: vm.Ldarg(0xA4, 0);
  L00200: vm.CallExtern(0x7A, 27); // argc=0; method[27] = UnityEngine.Vector2::get_zero()
  L00201: vm.Stfld(0x4B, 16); // field[16] = m_pendingDelta; declaringType=28
  L00202: vm.Ldarg(0xA4, 0);
  L00203: vm.Ldc_I4(0x8F, 0);
  L00204: vm.Stfld(0x4B, 17); // field[17] = m_isDirectionLocked; declaringType=28
  L00205: vm.Ldarg(0xA4, 0);
  L00206: vm.Ldnull(0x75, 0);
  L00207: vm.Stfld(0x4B, 18); // field[18] = m_lockedSlot; declaringType=28
  L00208: vm.Ldarg(0xA4, 0);
  L00209: vm.CallExtern(0x7A, 65564); // argc=1; method[28] = Assets.Scripts.UI.OLDSYS_CUIMultiGestureDriver::CancelV2Settle()
  L00210: vm.Ldarg(0xA4, 0);
  L00211: vm.CallExtern(0x7A, 65565); // argc=1; method[29] = Assets.Scripts.UI.OLDSYS_CUIMultiGestureDriver::ReleaseV2Lease()
  L00212: vm.Ldarg(0xA4, 0);
  L00213: vm.Ldc_I4(0x8F, 0);
  L00214: vm.Stfld(0x4B, 19); // field[19] = m_v2FanoutActive; declaringType=28
  L00215: vm.Ldarg(0xA4, 0);
  L00216: vm.Ldc_I4(0x8F, 0);
  L00217: vm.Stfld(0x4B, 20); // field[20] = m_v2DragThresholdMet; declaringType=28
  L00218: vm.Ldarg(0xA4, 0);
  L00219: vm.Ldc_R4(0x8D, 0); // float = 0.0
  L00220: vm.Stfld(0x4B, 21); // field[21] = m_v2Velocity; declaringType=28
  L00221: vm.Ldarg(0xA4, 0);
  L00222: vm.Ldc_I4(0x8F, 0);
  L00223: vm.Stfld(0x4B, 22); // field[22] = m_bubbledToScrollRect; declaringType=28
  L00224: vm.Ldarg(0xA4, 0);
  L00225: vm.Ldc_I4(0x8F, 0);
  L00226: vm.Stfld(0x4B, 23); // field[23] = m_hasMeaningfulDrag; declaringType=28
  L00227: vm.Ldarg(0xA4, 0);
  L00228: vm.Ldc_I4(0x8F, 0);
  L00229: vm.Stfld(0x4B, 24); // field[24] = m_dragLogCount; declaringType=28
  L00230: vm.Ret(0xAD, 0);
}
