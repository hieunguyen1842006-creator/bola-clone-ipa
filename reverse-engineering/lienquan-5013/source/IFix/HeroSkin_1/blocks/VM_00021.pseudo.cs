// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Assets.Scripts.GameSystem.MatchingTeamPlayerView::refreshFriendInfo(System.Int32, Assets.Scripts.GameSystem.TeamMember)
// ──────────────────────────────────────────────────────────
// block 21 · 589 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    &&v12 ▸ default(Assets.Scripts.UI.stUIEventParams);
    &&v24 ▸ default(Assets.Scripts.UI.stUIEventParams);
    var call_6 = bq.TsHotfixCommonHelper.CheckNeedHot(18119); // external return type unresolved
    if (!call_6) goto L32;
    var call_27 = bq.TsHotfixCommonHelper.TryExecuteHotUpdateUnsafe(18119, &v6, &v7, a0, "io", ((U)&a1), a2, null, null, null, null, null, null, null, null, null, null, null); // external return type unresolved
    if (!call_27) goto L32;
    if (!v6) goto L32;
return;
L32:
    var call_32 = Singleton`1[[Assets.Scripts.GameSystem.CMatchingSystem.GetInstance(); // external return type unresolved
    v0 = call_32.teamInfo;
    var call_37 = Assets.Scripts.GameSystem.TeamInfo.IsSelfMember(v0, a2); // external return type unresolved
    v1 = call_37;
    var call_40 = Assets.Scripts.GameSystem.TeamInfo.IsTeamMasterWithSelf(v0); // external return type unresolved
    /*pop*/ call_40;
    v2 = v0.bSelfSet;
    var call_45 = Assets.Scripts.GameSystem.UISys.get_CFriendController(); // external return type unresolved
    var call_46 = Assets.Scripts.GameSystem.IFriendController.get_model(call_45); // external return type unresolved
    var call_53 = Assets.Scripts.GameSystem.IFriendModel.IsFriend(call_46, a2.uID.ullUid, a2.uID.iLogicWorldId); // external return type unresolved
    v3 = call_53;
    if (v3) goto L63;
    var call_57 = Singleton`1[[Assets.Scripts.GameSystem.CInviteSystem.GetInstance(); // external return type unresolved
    var call_61 = Assets.Scripts.GameSystem.CInviteSystem.GetInviteGuildMemberName(call_57, a2.uID.ullUid); // external return type unresolved
    goto L71;   // 71
L63:
    var call_63 = Singleton`1[[Assets.Scripts.GameSystem.CInviteSystem.GetInstance(); // external return type unresolved
    var call_70 = Assets.Scripts.GameSystem.CInviteSystem.GetInviteFriendName(call_63, a2.uID.ullUid, a2.uID.iLogicWorldId); // external return type unresolved
L71:
    v4 = call_70;
    if (!a2.TeamUpPrivateInfo) goto L156;
    if (!v0.TeamUpPublicInfo) goto L164;
    var call_79 = Assets.Scripts.GameSystem.TeamInfo.GetMasterMemberInfo(v0); // external return type unresolved
    v8 = call_79;
    if (!v8.TeamUpPrivateInfo) goto L90;
    goto L91;   // 91
L90:
L91:
    v9 = 0;
    var call_93 = System.String.IsNullOrEmpty(v4); // external return type unresolved
    if (call_93) goto L97;
    goto L99;   // 99
L97:
L99:
    v4 = a2.MemberName;
    if (!v1) goto L124;
    if (v2) goto L124;
    if (!v9) goto L116;
    if (!v1) goto L116;
    a0.m_LastdwPrefixID = v0.TeamUpPublicInfo.dwPrefixID;
    a0.m_LastdwPostfixID = 0;
L116:
    var call_121 = Assets.Scripts.GameSystem.CTeamUpSystem.GetTeamUpFullNickName(a0.m_LastdwPrefixID, a0.m_LastdwPostfixID, v4); // external return type unresolved
    v4 = call_121;
    goto L164;   // 164
L124:
    if (!v9) goto L134;
    var call_131 = Assets.Scripts.GameSystem.CTeamUpSystem.GetTeamUpFullNickName(v0.TeamUpPublicInfo.dwPrefixID, 0, v4); // external return type unresolved
    v4 = call_131;
    goto L143;   // 143
L134:
    var call_141 = Assets.Scripts.GameSystem.CTeamUpSystem.GetTeamUpFullNickName(v0.TeamUpPublicInfo.dwPrefixID, a2.TeamUpPrivateInfo.dwPostfixID, v4); // external return type unresolved
    v4 = call_141;
L143:
    if (!v1) goto L164;
    a0.m_LastdwPrefixID = v0.TeamUpPublicInfo.dwPrefixID;
    a0.m_LastdwPostfixID = a2.TeamUpPrivateInfo.dwPostfixID;
    goto L164;   // 164
L156:
    if (!v1) goto L164;
    a0.m_LastdwPrefixID = 0;
    a0.m_LastdwPostfixID = 0;
L164:
    if (!v3) goto L178;
    var call_167 = System.String.IsNullOrEmpty(v4); // external return type unresolved
    if (call_167) goto L171;
    goto L173;   // 173
L171:
L173:
    v4 = a2.MemberName;
    var call_176 = System.String.Format("<color=#bbc9fe>{0}</color>", v4); // external return type unresolved
    v4 = call_176;
L178:
    var call_181 = System.String.IsNullOrEmpty(v4); // external return type unresolved
    if (call_181) goto L185;
    goto L187;   // 187
L185:
L187:
    var call_187 = UnityEngine.UI.Text.set_text(v4, a2.MemberName); // external return type unresolved
    var call_190 = Assets.Scripts.GameSystem.MatchingTeamPlayerView.SetPlayerNameColor(a0, a2); // external return type unresolved
    var call_194 = UnityEngine.Object.op_Inequality(a0.addFriend, null); // external return type unresolved
    if (!call_194) goto L235;
    if (v3) goto L202;
    goto L203;   // 203
L202:
L203:
    v10 = 0;
    var call_207 = GameObjectExtension.CustomSetActive(a0.addFriend, v10); // external return type unresolved
    var call_210 = UnityEngine.GameObject.GetComponent(a0.addFriend); // external return type unresolved
    v11 = call_210;
    var call_214 = UnityEngine.Object.op_Inequality(null, v11); // external return type unresolved
    if (!call_214) goto L235;
    if (!v10) goto L235;
    &&v12 ▸ default(Assets.Scripts.UI.stUIEventParams);
    &v12.commonUInt64Param1 = a2.uID.ullUid;
    &v12.commonUInt32Param1 = a2.uID.iLogicWorldId;
    var call_234 = Assets.Scripts.UI.OLDSYS_CUIMiniEventScript.SetUIEvent(v11, 1, 319, v12); // external return type unresolved
L235:
    var call_237 = UnityEngine.Component.get_gameObject(a0.Head); // external return type unresolved
    var call_238 = UnityEngine.GameObject.GetComponent(call_237); // external return type unresolved
    v5 = call_238;
    if (!v1) goto L293;
    var call_242 = VM_00022(); // VM call; return arity not inferred here
    if (call_242) goto L473;
    var call_244 = Singleton`1[[Assets.Scripts.GameSystem.CRoleInfoManager.GetInstance(); // external return type unresolved
    var call_245 = Assets.Scripts.GameSystem.CRoleInfoManager.GetMasterRoleInfo(call_244); // external return type unresolved
    v13 = call_245;
    if (!v13) goto L288;
    v14 = null;
    if (!a2.TeamUpPrivateInfo) goto L278;
    var call_258 = Assets.Scripts.GameSystem.CTeamUpSystem.GetTeamUpHeadIconPathByID(a2.TeamUpPrivateInfo.dwHeadID, 1); // external return type unresolved
    v14 = call_258;
    if (!v14) goto L278;
    if (!a0.m_lastHeadUrl) goto L270;
    var call_268 = System.String.Equals(a0.m_lastHeadUrl, v14); // external return type unresolved
    if (call_268) goto L278;
L270:
    var call_273 = GameObjectExtension.CustomSetActive(a0.CustomHeadEffect, 0); // external return type unresolved
    var call_277 = GameObjectExtension.CustomSetActive(a0.CustomHeadEffect, 1); // external return type unresolved
L278:
    a0.m_lastHeadUrl = v14;
    var call_286 = Assets.Scripts.GameSystem.HeadSetter.SetHead(a0.Head, v13, a0.m_lastHeadUrl); // external return type unresolved
    goto L473;   // 473
L288:
    var call_290 = bq.log.error(SGameLog/*static*/, "Master Role info is NULL!!!"); // external return type unresolved
    /*pop*/ call_290;
    goto L473;   // 473
L293:
    v15 = a2.HeadIcon;
    v16 = a2.HeadFrameId;
    v17 = a2.HeadPendantId;
    v18 = a2.SwitchHeadPendant;
    var call_305 = Assets.Scripts.GameSystem.UISys.get_CFriendController(); // external return type unresolved
    var call_306 = Assets.Scripts.GameSystem.IFriendController.get_model(call_305); // external return type unresolved
    var call_313 = Assets.Scripts.GameSystem.IFriendModel.IsGameFriend(call_306, a2.uID.ullUid, a2.uID.iLogicWorldId); // external return type unresolved
    v19 = call_313;
    var call_315 = Assets.Scripts.GameSystem.UISys.get_CFriendController(); // external return type unresolved
    var call_316 = Assets.Scripts.GameSystem.IFriendController.get_model(call_315); // external return type unresolved
    if (v19) goto L327;
    goto L328;   // 328
L327:
L328:
    var call_328 = Assets.Scripts.GameSystem.IFriendModel.getFriendByUidAndLogicWorldID(a2.uID.ullUid, a2.uID.iLogicWorldId, 6, 1); // external return type unresolved
    v20 = call_328;
    if (!v20) goto L336;
    var call_334 = StringHelper.UTF8BytesToString(&v20.szHeadUrl); // external return type unresolved
    v15 = call_334;
L336:
    if (!a2.TeamUpPrivateInfo) goto L367;
    var call_343 = Assets.Scripts.GameSystem.CTeamUpSystem.GetTeamUpHeadIconPathByID(a2.TeamUpPrivateInfo.dwHeadID, 1); // external return type unresolved
    v23 = call_343;
    if (!v23) goto L349;
    v15 = v23;
L349:
    if (!v23) goto L367;
    if (!a0.m_lastHeadUrl) goto L359;
    var call_357 = System.String.Equals(a0.m_lastHeadUrl, v23); // external return type unresolved
    if (call_357) goto L367;
L359:
    var call_362 = GameObjectExtension.CustomSetActive(a0.CustomHeadEffect, 0); // external return type unresolved
    var call_366 = GameObjectExtension.CustomSetActive(a0.CustomHeadEffect, 1); // external return type unresolved
L367:
    a0.m_lastHeadUrl = v15;
    v21 = 0;
    var call_372 = Assets.Scripts.GameSystem.UISys.get_CFriendController(); // external return type unresolved
    var call_373 = Assets.Scripts.GameSystem.IFriendController.get_model(call_372); // external return type unresolved
    var call_380 = Assets.Scripts.GameSystem.IFriendModel.IsFriend(call_373, a2.uID.ullUid, a2.uID.iLogicWorldId); // external return type unresolved
    if (!call_380) goto L385;
    v21 = a2.GameVipLevel;
L385:
    var call_393 = Assets.Scripts.GameSystem.HeadSetter.SetHead(a0.Head, a0.m_lastHeadUrl, v16, v17, v21, v18); // external return type unresolved
    var call_396 = Singleton`1[[Assets.Scripts.GameSystem.CMatchingSystem.GetInstance(); // external return type unresolved
    var call_397 = Assets.Scripts.GameSystem.CMatchingSystem.get_CurrentMatchingMapType(call_396); // external return type unresolved
    var call_398 = bq.impl.param_wrapper.op_Implicit(call_397); // external return type unresolved
    var call_399 = bq.log.info(SGameLog/*static*/, "CurrentMatchingMapType：{0}", call_398); // external return type unresolved
    /*pop*/ call_399;
    var call_401 = Singleton`1[[Assets.Scripts.GameSystem.CMatchingSystem.GetInstance(); // external return type unresolved
    var call_402 = Assets.Scripts.GameSystem.CMatchingSystem.get_CurrentMatchingMapType(call_401); // external return type unresolved
    v22 = (call_402 == 8);
    var call_409 = bq.impl.param_wrapper.op_Implicit(v22); // external return type unresolved
    var call_410 = bq.log.info(SGameLog/*static*/, "isPlentyMode = {0}", call_409); // external return type unresolved
    /*pop*/ call_410;
    var call_414 = UnityEngine.Object.op_Inequality(v5, null); // external return type unresolved
    if (!call_414) goto L473;
    if (v22) goto L473;
    var call_420 = UnityEngine.Behaviour.set_enabled(v5, 0); // external return type unresolved
    var call_423 = UnityEngine.Behaviour.set_enabled(v5, 1); // external return type unresolved
    &&v24 ▸ default(Assets.Scripts.UI.stUIEventParams);
    &v24.commonUInt64Param1 = a2.uID.ullUid;
    &v24.commonUInt32Param1 = a2.uID.iLogicWorldId;
    var call_440 = Assets.Scripts.UI.OLDSYS_CUIEventScript.SetUIEvent(v5, 2, 33405, v24); // external return type unresolved
    var call_444 = Assets.Scripts.UI.OLDSYS_CUIEventScript.SetUIEvent(v5, 3, 33403); // external return type unresolved
    var call_448 = Assets.Scripts.UI.OLDSYS_CUIEventScript.SetUIEvent(v5, 4, 33404); // external return type unresolved
    var call_452 = UnityEngine.Behaviour.set_enabled(a0.btnShow, 0); // external return type unresolved
    var call_456 = UnityEngine.Behaviour.set_enabled(a0.btnShow, 1); // external return type unresolved
    var call_462 = Assets.Scripts.UI.OLDSYS_CUIEventScript.SetUIEvent(a0.btnShow, 2, 33405, v24); // external return type unresolved
    var call_467 = Assets.Scripts.UI.OLDSYS_CUIEventScript.SetUIEvent(a0.btnShow, 3, 33403); // external return type unresolved
    var call_472 = Assets.Scripts.UI.OLDSYS_CUIEventScript.SetUIEvent(a0.btnShow, 4, 33404); // external return type unresolved
L473:
    var call_475 = UnityEngine.Object.op_Inequality(v5, null); // external return type unresolved
    if (!call_475) goto L496;
    v5.m_onClickEventID = 468;
    &v5.m_onClickEventParams.commonUInt64Param1 = a2.uID.ullUid;
    &v5.m_onClickEventParams.tag2 = a2.uID.iLogicWorldId;
    &v5.m_onClickEventParams.tag3 = a1;
L496:
    if (a2.IntimacyFriendType <= 0) goto L580;
    var call_502 = UnityEngine.Component.get_gameObject(a0.imgFriendRelationIcon); // external return type unresolved
    var call_504 = GameObjectExtension.CustomSetActive(call_502, 1); // external return type unresolved
    var call_505 = ResCore.DLC.DLCDownloaderMgrImp.get_instance(); // external return type unresolved
    var call_508 = Assets.Scripts.GameSystem.DLCDowloanderMgrExten.IsTypedDLCDownload(call_505, FriendRelation/*static*/, 0); // external return type unresolved
    v25 = call_508;
    var call_515 = bq.impl.param_wrapper.op_Implicit(a2.uID.ullUid); // external return type unresolved
    var call_518 = bq.impl.param_wrapper.op_Implicit(a2.IntimacyFriendType); // external return type unresolved
    var call_521 = bq.impl.param_wrapper.op_Implicit(a2.IntimacyFriendShowLevel); // external return type unresolved
    var call_523 = bq.impl.param_wrapper.op_Implicit(v25); // external return type unresolved
    var call_526 = bq.impl.param_wrapper.op_Implicit(a2.MemberName); // external return type unresolved
    var call_527 = bq.log.info(SGameLog/*static*/, "sundy:亲密显示UI变化, ullUid={0}, IntimacyFriendType={1}, IntimacyFriendShowLevel={2},download={3},name={4}", call_515, call_518, call_521, call_523, call_526); // external return type unresolved
    /*pop*/ call_527;
    if (!v25) goto L549;
    var call_534 = ComponentExt.CustomSetActive(a0.imgFriendRelationLevelBg, 1); // external return type unresolved
    var call_539 = Assets.Scripts.GameSystem.CUICommonSystem.SethRelationLevelBg(a0.imgFriendRelationLevelBg, a2.IntimacyFriendType); // external return type unresolved
    var call_547 = Assets.Scripts.GameSystem.CUICommonSystem.SetRelationIconByType(a0.imgFriendRelationIcon, a2.IntimacyFriendType, a2.IntimacyFriendShowLevel, 1); // external return type unresolved
    goto L560;   // 560
L549:
    var call_552 = ComponentExt.CustomSetActive(a0.imgFriendRelationLevelBg, 0); // external return type unresolved
    var call_559 = Assets.Scripts.GameSystem.CUICommonSystem.SetRelationIconByType(a0.imgFriendRelationIcon, a2.IntimacyFriendType, 1, 1); // external return type unresolved
L560:
    if (a2.IntimacyFriendShowLevel <u 1) goto L571;
    var call_568 = System.UInt32.ToString(&a2.IntimacyFriendShowLevel); // external return type unresolved
    var call_569 = UnityEngine.UI.Text.set_text(a0.txtFriendRelationLevel, call_568); // external return type unresolved
    goto L585;   // 585
L571:
    var call_574 = UnityEngine.UI.Text.set_text(a0.txtFriendRelationLevel, ""); // external return type unresolved
    var call_578 = ComponentExt.CustomSetActive(a0.imgFriendRelationLevelBg, 0); // external return type unresolved
    goto L585;   // 585
L580:
    var call_582 = UnityEngine.Component.get_gameObject(a0.imgFriendRelationIcon); // external return type unresolved
    var call_584 = GameObjectExtension.CustomSetActive(call_582, 0); // external return type unresolved
L585:
    var call_587 = Assets.Scripts.GameSystem.MatchingTeamPlayerView.ShowMiniRaceCampIncon(a0, &a2); // external return type unresolved
return;
