// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00003(VmState vm) {
  L00000: vm.StackSpace(0x92, 131089);
  L00001: vm.Ldc_I4(0x8F, 25909);
  L00002: vm.CallExtern(0x7A, 65540); // argc=1; method[4] = bq.TsHotfixCommonHelper::CheckNeedHot(System.Int32)
  L00003: vm.Brfalse(0x86, 23); // branch target PC=26; relative
  L00004: vm.Ldc_I4(0x8F, 25909);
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
  L00062: vm.CallExtern(0x7A, 131103); // argc=2; method[31] = Assets.LuaAdapter.LuaInteraction::CallStatic(System.String, System.String)
  L00063: vm.Brtrue(0x7F, 2); // branch target PC=65; relative
  L00064: vm.Ret(0xAD, 0);
  L00065: vm.Ldarg(0xA4, 0);
  L00066: vm.Ldfld(0xA7, 7); // field[7] = m_driverEnabled; declaringType=28
  L00067: vm.Brfalse(0x86, 4); // branch target PC=71; relative
  L00068: vm.Ldarg(0xA4, 0);
  L00069: vm.Ldfld(0xA7, 9); // field[9] = m_deviceLevelAllowed; declaringType=28
  L00070: vm.Brtrue(0x7F, 6); // branch target PC=76; relative
  L00071: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00072: vm.Ldstr(0x27, 10); // string[10] = "[OLDSYS_MultiGesture] OnDrag SKIP: driverEnabled=false"
  L00073: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00074: vm.Pop(0x80, 0);
  L00075: vm.Ret(0xAD, 0);
  L00076: vm.Ldarg(0xA4, 0);
  L00077: vm.Ldarg(0xA4, 1);
  L00078: vm.CallExtern(0x7A, 131104); // argc=2; method[32] = Assets.Scripts.UI.OLDSYS_CUIMultiGestureDriver::IsActivePointer(UnityEngine.EventSystems.PointerEventData)
  L00079: vm.Brtrue(0x7F, 2); // branch target PC=81; relative
  L00080: vm.Ret(0xAD, 0);
  L00081: vm.Ldarg(0xA4, 0);
  L00082: vm.Ldfld(0xA7, 17); // field[17] = m_isDirectionLocked; declaringType=28
  L00083: vm.Brtrue(0x7F, 80); // branch target PC=163; relative
  L00084: vm.Ldarg(0xA4, 0);
  L00085: vm.Ldarg(0xA4, 0);
  L00086: vm.Ldfld(0xA7, 16); // field[16] = m_pendingDelta; declaringType=28
  L00087: vm.Ldarg(0xA4, 1);
  L00088: vm.CallExtern(0x7A, 65569); // argc=1; method[33] = UnityEngine.EventSystems.PointerEventData::get_delta()
  L00089: vm.CallExtern(0x7A, 131106); // argc=2; method[34] = UnityEngine.Vector2::op_Addition(UnityEngine.Vector2, UnityEngine.Vector2)
  L00090: vm.Stfld(0x4B, 16); // field[16] = m_pendingDelta; declaringType=28
  L00091: vm.Ldarg(0xA4, 1);
  L00092: vm.CallExtern(0x7A, 65559); // argc=1; method[23] = UnityEngine.EventSystems.PointerEventData::get_position()
  L00093: vm.Ldarg(0xA4, 0);
  L00094: vm.Ldfld(0xA7, 15); // field[15] = m_startPosition; declaringType=28
  L00095: vm.CallExtern(0x7A, 131107); // argc=2; method[35] = UnityEngine.Vector2::Distance(UnityEngine.Vector2, UnityEngine.Vector2)
  L00096: vm.Ldarg(0xA4, 0);
  L00097: vm.Ldfld(0xA7, 25); // field[25] = m_directionLockThreshold; declaringType=28
  L00098: vm.Blt_Un(0x6F, 87); // branch target PC=185; relative
  L00099: vm.Ldarg(0xA4, 0);
  L00100: vm.Ldc_I4(0x8F, 1);
  L00101: vm.Stfld(0x4B, 23); // field[23] = m_hasMeaningfulDrag; declaringType=28
  L00102: vm.Ldarg(0xA4, 0);
  L00103: vm.Ldarg(0xA4, 0);
  L00104: vm.Ldfld(0xA7, 16); // field[16] = m_pendingDelta; declaringType=28
  L00105: vm.CallExtern(0x7A, 131108); // argc=2; method[36] = Assets.Scripts.UI.OLDSYS_CUIMultiGestureDriver::TryLockDirection(UnityEngine.Vector2)
  L00106: vm.Brfalse(0x86, 28); // branch target PC=134; relative
  L00107: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00108: vm.Ldstr(0x27, 11); // string[11] = "[OLDSYS_MultiGesture] Direction LOCKED, dir={0}, targets={1}"
  L00109: vm.Ldarg(0xA4, 0);
  L00110: vm.Ldfld(0xA7, 18); // field[18] = m_lockedSlot; declaringType=28
  L00111: vm.Ldfld(0xA7, 11); // field[11] = direction; declaringType=30
  L00112: vm.Box(0xA1, 31); // type[31] = Assets.Scripts.UI.MultiGestureDirection, Project_d, Version=0.0.0.0, Culture=neutral, PublicKeyToken=null
  L00113: vm.Ldarg(0xA4, 0);
  L00114: vm.Ldfld(0xA7, 18); // field[18] = m_lockedSlot; declaringType=28
  L00115: vm.Ldfld(0xA7, 14); // field[14] = progressTargets; declaringType=30
  L00116: vm.Dup(0x90, 0);
  L00117: vm.Brtrue(0x7F, 4); // branch target PC=121; relative
  L00118: vm.Pop(0x80, 0);
  L00119: vm.Ldc_I4(0x8F, 0);
  L00120: vm.Br(0x5D, 3); // branch target PC=123; relative
  L00121: vm.Ldlen(0x8B, 0);
  L00122: vm.Conv_I4(0x45, 0);
  L00123: vm.Box(0xA1, 7); // type[7] = System.Int32, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00124: vm.CallExtern(0x7A, 196634); // argc=3; method[26] = System.String::Format(System.String, System.Object, System.Object)
  L00125: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00126: vm.Pop(0x80, 0);
  L00127: vm.Ldarg(0xA4, 0);
  L00128: vm.Ldarg(0xA4, 0);
  L00129: vm.Ldfld(0xA7, 16); // field[16] = m_pendingDelta; declaringType=28
  L00130: vm.Ldarg(0xA4, 1);
  L00131: vm.CallExtern(0x7A, 65559); // argc=1; method[23] = UnityEngine.EventSystems.PointerEventData::get_position()
  L00132: vm.CallExtern(0x7A, 196645); // argc=3; method[37] = Assets.Scripts.UI.OLDSYS_CUIMultiGestureDriver::ForwardDragDelta(UnityEngine.Vector2, UnityEngine.Vector2)
  L00133: vm.Ret(0xAD, 0);
  L00134: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00135: vm.Ldstr(0x27, 12); // string[12] = "[OLDSYS_MultiGesture] Direction lock FAILED, delta={0}, bubbleToScroll={1}"
  L00136: vm.Ldarg(0xA4, 0);
  L00137: vm.Ldfld(0xA7, 16); // field[16] = m_pendingDelta; declaringType=28
  L00138: vm.Box(0xA1, 27); // type[27] = UnityEngine.Vector2, UnityEngine.CoreModule, Version=0.0.0.0, Culture=neutral, PublicKeyToken=null
  L00139: vm.Ldarg(0xA4, 0);
  L00140: vm.Ldfld(0xA7, 26); // field[26] = m_parentScrollRect; declaringType=28
  L00141: vm.Ldnull(0x75, 0);
  L00142: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00143: vm.Box(0xA1, 2); // type[2] = System.Boolean, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00144: vm.CallExtern(0x7A, 196634); // argc=3; method[26] = System.String::Format(System.String, System.Object, System.Object)
  L00145: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00146: vm.Pop(0x80, 0);
  L00147: vm.Ldarg(0xA4, 0);
  L00148: vm.Ldfld(0xA7, 26); // field[26] = m_parentScrollRect; declaringType=28
  L00149: vm.Ldnull(0x75, 0);
  L00150: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00151: vm.Brfalse(0x86, 8); // branch target PC=159; relative
  L00152: vm.Ldarg(0xA4, 0);
  L00153: vm.Ldc_I4(0x8F, 1);
  L00154: vm.Stfld(0x4B, 22); // field[22] = m_bubbledToScrollRect; declaringType=28
  L00155: vm.Ldarg(0xA4, 0);
  L00156: vm.Ldfld(0xA7, 26); // field[26] = m_parentScrollRect; declaringType=28
  L00157: vm.Ldarg(0xA4, 1);
  L00158: vm.CallExtern(0x7A, 131110); // argc=2; method[38] = UnityEngine.UI.ScrollRect::OnBeginDrag(UnityEngine.EventSystems.PointerEventData)
  L00159: vm.Ldarg(0xA4, 0);
  L00160: vm.Ldc_I4(0x8F, 1);
  L00161: vm.Stfld(0x4B, 17); // field[17] = m_isDirectionLocked; declaringType=28
  L00162: vm.Ret(0xAD, 0);
  L00163: vm.Ldarg(0xA4, 0);
  L00164: vm.Ldfld(0xA7, 19); // field[19] = m_v2FanoutActive; declaringType=28
  L00165: vm.Brfalse(0x86, 8); // branch target PC=173; relative
  L00166: vm.Ldarg(0xA4, 0);
  L00167: vm.Ldarg(0xA4, 1);
  L00168: vm.CallExtern(0x7A, 65569); // argc=1; method[33] = UnityEngine.EventSystems.PointerEventData::get_delta()
  L00169: vm.Ldarg(0xA4, 1);
  L00170: vm.CallExtern(0x7A, 65559); // argc=1; method[23] = UnityEngine.EventSystems.PointerEventData::get_position()
  L00171: vm.CallExtern(0x7A, 196645); // argc=3; method[37] = Assets.Scripts.UI.OLDSYS_CUIMultiGestureDriver::ForwardDragDelta(UnityEngine.Vector2, UnityEngine.Vector2)
  L00172: vm.Ret(0xAD, 0);
  L00173: vm.Ldarg(0xA4, 0);
  L00174: vm.Ldfld(0xA7, 22); // field[22] = m_bubbledToScrollRect; declaringType=28
  L00175: vm.Brfalse(0x86, 10); // branch target PC=185; relative
  L00176: vm.Ldarg(0xA4, 0);
  L00177: vm.Ldfld(0xA7, 26); // field[26] = m_parentScrollRect; declaringType=28
  L00178: vm.Ldnull(0x75, 0);
  L00179: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00180: vm.Brfalse(0x86, 5); // branch target PC=185; relative
  L00181: vm.Ldarg(0xA4, 0);
  L00182: vm.Ldfld(0xA7, 26); // field[26] = m_parentScrollRect; declaringType=28
  L00183: vm.Ldarg(0xA4, 1);
  L00184: vm.CallExtern(0x7A, 131111); // argc=2; method[39] = UnityEngine.UI.ScrollRect::OnDrag(UnityEngine.EventSystems.PointerEventData)
  L00185: vm.Ret(0xAD, 0);
}
