// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Assets.Scripts.UI.OLDSYS_CUIMultiGestureDriver::OnDrag(UnityEngine.EventSystems.PointerEventData)
// ──────────────────────────────────────────────────────────
// block 3 · 186 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_2 = bq.TsHotfixCommonHelper.CheckNeedHot(25909); // external return type unresolved
    if (!call_2) goto L26;
    var call_21 = bq.TsHotfixCommonHelper.TryExecuteHotUpdateUnsafe(25909, &v0, &v1, a0, "o", a1, null, null, null, null, null, null, null, null, null, null, null); // external return type unresolved
    if (!call_21) goto L26;
    if (!v0) goto L26;
return;
L26:
    var call_29 = UnityEngine.Object.op_Inequality(a0.m_belongedFormScript, null); // external return type unresolved
    if (!call_29) goto L44;
    var call_33 = Assets.Scripts.UI.UIForm.IsHided(a0.m_belongedFormScript); // external return type unresolved
    if (call_33) goto L43;
    var call_37 = Assets.Scripts.UI.UIForm.IsInFadeIn(a0.m_belongedFormScript); // external return type unresolved
    if (call_37) goto L43;
    var call_41 = Assets.Scripts.UI.UIForm.IsInFadeOut(a0.m_belongedFormScript); // external return type unresolved
    if (!call_41) goto L44;
L43:
return;
L44:
    var call_47 = UnityEngine.Object.op_Inequality(a0.m_belongedFormScript, null); // external return type unresolved
    if (!call_47) goto L65;
    var call_53 = System.String.op_Equality(a0.m_belongedFormScript.m_formPath, FRIENDRANK_FORM_PATH/*static*/); // external return type unresolved
    if (!call_53) goto L65;
    var call_58 = bq.ccs.get_settings_value_bool("lobby.friend_rank.gesture_lua_guard", 1, 0); // external return type unresolved
    if (!call_58) goto L65;
    var call_62 = Assets.LuaAdapter.LuaInteraction.CallStatic("AOV.Lobby.LobbyFriendRankWnd", "CanProcessLobbyGesture"); // external return type unresolved
    if (call_62) goto L65;
return;
L65:
    if (!a0.m_driverEnabled) goto L71;
    if (a0.m_deviceLevelAllowed) goto L76;
L71:
    var call_73 = bq.log.info(SGameLog/*static*/, "[OLDSYS_MultiGesture] OnDrag SKIP: driverEnabled=false"); // external return type unresolved
    /*pop*/ call_73;
return;
L76:
    var call_78 = Assets.Scripts.UI.OLDSYS_CUIMultiGestureDriver.IsActivePointer(a0, a1); // external return type unresolved
    if (call_78) goto L81;
return;
L81:
    if (a0.m_isDirectionLocked) goto L163;
    var call_88 = UnityEngine.EventSystems.PointerEventData.get_delta(a1); // external return type unresolved
    var call_89 = UnityEngine.Vector2.op_Addition(a0.m_pendingDelta, call_88); // external return type unresolved
    a0.m_pendingDelta = call_89;
    var call_92 = UnityEngine.EventSystems.PointerEventData.get_position(a1); // external return type unresolved
    var call_95 = UnityEngine.Vector2.Distance(call_92, a0.m_startPosition); // external return type unresolved
    if (call_95 <u a0.m_directionLockThreshold) goto L185;
    a0.m_hasMeaningfulDrag = 1;
    var call_105 = Assets.Scripts.UI.OLDSYS_CUIMultiGestureDriver.TryLockDirection(a0, a0.m_pendingDelta); // external return type unresolved
    if (!call_105) goto L134;
    if (a0.m_lockedSlot.progressTargets) goto L121;
    /*pop*/ a0.m_lockedSlot.progressTargets;
    goto L123;   // 123
L121:
L123:
    var call_124 = System.String.Format("[OLDSYS_MultiGesture] Direction LOCKED, dir={0}, targets={1}", (object)a0.m_lockedSlot.direction, (object)((I4)0.Length)); // external return type unresolved
    var call_125 = bq.log.info(SGameLog/*static*/, call_124); // external return type unresolved
    /*pop*/ call_125;
    var call_131 = UnityEngine.EventSystems.PointerEventData.get_position(a1); // external return type unresolved
    var call_132 = Assets.Scripts.UI.OLDSYS_CUIMultiGestureDriver.ForwardDragDelta(a0, a0.m_pendingDelta, call_131); // external return type unresolved
return;
L134:
    var call_142 = UnityEngine.Object.op_Inequality(a0.m_parentScrollRect, null); // external return type unresolved
    var call_144 = System.String.Format("[OLDSYS_MultiGesture] Direction lock FAILED, delta={0}, bubbleToScroll={1}", (object)a0.m_pendingDelta, (object)call_142); // external return type unresolved
    var call_145 = bq.log.info(SGameLog/*static*/, call_144); // external return type unresolved
    /*pop*/ call_145;
    var call_150 = UnityEngine.Object.op_Inequality(a0.m_parentScrollRect, null); // external return type unresolved
    if (!call_150) goto L159;
    a0.m_bubbledToScrollRect = 1;
    var call_158 = UnityEngine.UI.ScrollRect.OnBeginDrag(a0.m_parentScrollRect, a1); // external return type unresolved
L159:
    a0.m_isDirectionLocked = 1;
return;
L163:
    if (!a0.m_v2FanoutActive) goto L173;
    var call_168 = UnityEngine.EventSystems.PointerEventData.get_delta(a1); // external return type unresolved
    var call_170 = UnityEngine.EventSystems.PointerEventData.get_position(a1); // external return type unresolved
    var call_171 = Assets.Scripts.UI.OLDSYS_CUIMultiGestureDriver.ForwardDragDelta(a0, call_168, call_170); // external return type unresolved
return;
L173:
    if (!a0.m_bubbledToScrollRect) goto L185;
    var call_179 = UnityEngine.Object.op_Inequality(a0.m_parentScrollRect, null); // external return type unresolved
    if (!call_179) goto L185;
    var call_184 = UnityEngine.UI.ScrollRect.OnDrag(a0.m_parentScrollRect, a1); // external return type unresolved
L185:
return;
