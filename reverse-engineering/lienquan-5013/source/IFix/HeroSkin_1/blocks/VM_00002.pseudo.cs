// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Assets.Scripts.UI.OLDSYS_CUIMultiGestureDriver::OnBeginDrag(UnityEngine.EventSystems.PointerEventData)
// ──────────────────────────────────────────────────────────
// block 2 · 231 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_2 = bq.TsHotfixCommonHelper.CheckNeedHot(25908); // external return type unresolved
    if (!call_2) goto L26;
    var call_21 = bq.TsHotfixCommonHelper.TryExecuteHotUpdateUnsafe(25908, &v0, &v1, a0, "o", a1, null, null, null, null, null, null, null, null, null, null, null); // external return type unresolved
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
    var call_72 = UnityEngine.EventSystems.PointerEventData.get_pointerId(a1); // external return type unresolved
    new System.Object[4][0] = (object)call_72;
    var call_78 = UnityEngine.EventSystems.PointerEventData.get_position(a1); // external return type unresolved
    new System.Object[4][1] = (object)call_78;
    new System.Object[4][2] = (object)a0.m_driverEnabled;
    if (a0.m_gestureSlots) goto L96;
    /*pop*/ a0.m_gestureSlots;
    goto L98;   // 98
L96:
L98:
    new System.Object[4][3] = (object)((I4)0.Length);
    var call_100 = System.String.Format("[OLDSYS_MultiGesture] OnBeginDrag pointerId={0}, pos={1}, driverEnabled={2}, slotsCount={3}", new System.Object[4]); // external return type unresolved
    var call_101 = bq.log.info(SGameLog/*static*/, call_100); // external return type unresolved
    /*pop*/ call_101;
    if (!a0.m_driverEnabled) goto L109;
    if (a0.m_deviceLevelAllowed) goto L110;
L109:
return;
L110:
    var call_111 = Assets.Scripts.UI.OLDSYS_CUIMultiGestureDriver.get_HasActivePointer(a0); // external return type unresolved
    if (!call_111) goto L125;
    var call_116 = UnityEngine.EventSystems.PointerEventData.get_pointerId(a1); // external return type unresolved
    var call_121 = System.String.Format("[OLDSYS_MultiGesture] OnBeginDrag IGNORE: pointerId={0}, activePointerId={1}", (object)call_116, (object)a0.m_activePointerId); // external return type unresolved
    var call_122 = bq.log.info(SGameLog/*static*/, call_121); // external return type unresolved
    /*pop*/ call_122;
return;
L125:
    var call_127 = UnityEngine.EventSystems.PointerEventData.get_pointerId(a1); // external return type unresolved
    a0.m_activePointerId = call_127;
    if (!a0.m_gestureSlots) goto L195;
    v2 = 0;
    goto L189;   // 189
L135:
    v3 = a0.m_gestureSlots[v2];
    if (!v3) goto L185;
    new System.Object[5][0] = (object)v2;
    new System.Object[5][1] = (object)v3.direction;
    new System.Object[5][2] = (object)v3.enabled;
    new System.Object[5][3] = (object)v3.triggered;
    if (v3.progressTargets) goto L178;
    /*pop*/ v3.progressTargets;
    goto L180;   // 180
L178:
L180:
    new System.Object[5][4] = (object)((I4)0.Length);
    var call_182 = System.String.Format("  [BeginDrag] slot[{0}] dir={1}, enabled={2}, triggered={3}, targets={4}", new System.Object[5]); // external return type unresolved
    var call_183 = bq.log.info(SGameLog/*static*/, call_182); // external return type unresolved
    /*pop*/ call_183;
L185:
    v2 = (v2 + 1);
L189:
    if (v2 < ((I4)a0.m_gestureSlots.Length)) goto L135;
L195:
    var call_197 = UnityEngine.EventSystems.PointerEventData.get_position(a1); // external return type unresolved
    a0.m_startPosition = call_197;
    var call_200 = UnityEngine.Vector2.get_zero(); // external return type unresolved
    a0.m_pendingDelta = call_200;
    a0.m_isDirectionLocked = 0;
    a0.m_lockedSlot = null;
    var call_209 = Assets.Scripts.UI.OLDSYS_CUIMultiGestureDriver.CancelV2Settle(a0); // external return type unresolved
    var call_211 = Assets.Scripts.UI.OLDSYS_CUIMultiGestureDriver.ReleaseV2Lease(a0); // external return type unresolved
    a0.m_v2FanoutActive = 0;
    a0.m_v2DragThresholdMet = 0;
    a0.m_v2Velocity = 0f;
    a0.m_bubbledToScrollRect = 0;
    a0.m_hasMeaningfulDrag = 0;
    a0.m_dragLogCount = 0;
return;
