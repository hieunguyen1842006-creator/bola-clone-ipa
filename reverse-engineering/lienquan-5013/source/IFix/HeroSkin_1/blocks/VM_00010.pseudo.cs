// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Assets.Scripts.GameSystem.CLobbySystem::OnClickLadderBtn(Assets.Scripts.UI.OLDSYS_CUIEvent)
// ──────────────────────────────────────────────────────────
// block 10 · 160 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_2 = bq.TsHotfixCommonHelper.CheckNeedHot(15317); // external return type unresolved
    if (!call_2) goto L26;
    var call_21 = bq.TsHotfixCommonHelper.TryExecuteHotUpdateUnsafe(15317, &v0, &v1, a0, "o", a1, null, null, null, null, null, null, null, null, null, null, null); // external return type unresolved
    if (!call_21) goto L26;
    if (!v0) goto L26;
return;
L26:
    var call_29 = bq.ccs.get_settings_value_bool("lobby.rank_entry.interaction_guard", 0, 0); // external return type unresolved
    if (!call_29) goto L132;
    var call_31 = Singleton`1[[Assets.Scripts.UI.OLDSYS_CUIManager.GetInstance(); // external return type unresolved
    var call_34 = Assets.Scripts.UI.OLDSYS_CUIManager.GetForm(call_31, LOBBY_FORM_PATH/*static*/); // external return type unresolved
    v2 = call_34;
    var call_38 = Assets.Scripts.UI.OLDSYS_CUIManager.GetForm(call_31, SYSENTRY_FORM_PATH/*static*/); // external return type unresolved
    v3 = call_38;
    var call_41 = Assets.Scripts.UI.OLDSYS_CUIManager.GetForm(call_31, FRIENDRANK_FORM_PATH/*static*/); // external return type unresolved
    v4 = call_41;
    var call_45 = UnityEngine.Object.op_Inequality(v2, null); // external return type unresolved
    if (!call_45) goto L53;
    var call_48 = Assets.Scripts.UI.UIForm.IsInFadeIn(v2); // external return type unresolved
    if (call_48) goto L73;
    var call_51 = Assets.Scripts.UI.UIForm.IsInFadeOut(v2); // external return type unresolved
    if (call_51) goto L73;
L53:
    var call_55 = UnityEngine.Object.op_Inequality(v3, null); // external return type unresolved
    if (!call_55) goto L63;
    var call_58 = Assets.Scripts.UI.UIForm.IsInFadeIn(v3); // external return type unresolved
    if (call_58) goto L73;
    var call_61 = Assets.Scripts.UI.UIForm.IsInFadeOut(v3); // external return type unresolved
    if (call_61) goto L73;
L63:
    var call_65 = UnityEngine.Object.op_Inequality(v4, null); // external return type unresolved
    if (!call_65) goto L78;
    var call_68 = Assets.Scripts.UI.UIForm.IsInFadeIn(v4); // external return type unresolved
    if (call_68) goto L73;
    var call_71 = Assets.Scripts.UI.UIForm.IsInFadeOut(v4); // external return type unresolved
    if (!call_71) goto L78;
L73:
    var call_75 = bq.log.info(SGameLog/*static*/, "[LobbyRankInteractionGuard] stage=click blocked=fade"); // external return type unresolved
    /*pop*/ call_75;
return;
L78:
    new System.String[2][0] = "ch_lobby_menu";
    new System.String[2][1] = "ch_lobby_friend_rank_expand";
    v5 = new System.String[2];
    v6 = 0;
    goto L127;   // 127
L92:
    v7 = v5[v6];
    var call_98 = Assets.Scripts.UI.TimelineControlArbitrator.IsTargetOccupied(v7, &v8); // external return type unresolved
    if (!call_98) goto L112;
    if (!v8.source) goto L107;
    if (v8.source !=u 1) goto L112;
L107:
    var call_109 = bq.log.info(SGameLog/*static*/, "[LobbyRankInteractionGuard] stage=click blocked=lease"); // external return type unresolved
    /*pop*/ call_109;
return;
L112:
    var call_113 = Assets.Scripts.UI.CUITimelineChannelBase.IsChannelRegistered(v7); // external return type unresolved
    if (!call_113) goto L123;
    var call_116 = Assets.Scripts.UI.CUITimelineChannelBase.IsChannelPlayingSegment(v7); // external return type unresolved
    if (!call_116) goto L123;
    var call_120 = bq.log.info(SGameLog/*static*/, "[LobbyRankInteractionGuard] stage=click blocked=playing"); // external return type unresolved
    /*pop*/ call_120;
return;
L123:
    v6 = (v6 + 1);
L127:
    if (v6 < ((I4)v5.Length)) goto L92;
L132:
    var call_135 = Assets.LuaAdapter.LuaInteraction.CallStatic("AOV.VersionUpdate.VersionUpdateBannerSys", "NeedShowVersionUpdate", 0); // external return type unresolved
    if (!call_135) goto L142;
    var call_139 = bq.log.info(SGameLog/*static*/, "Client version too old!"); // external return type unresolved
    /*pop*/ call_139;
return;
L142:
    var call_143 = Assets.Scripts.GameSystem.CUICommonSystem.IsOldClientVersion(1); // external return type unresolved
    if (!call_143) goto L150;
    var call_147 = bq.log.info(SGameLog/*static*/, "Client version too old!"); // external return type unresolved
    /*pop*/ call_147;
return;
L150:
    var call_150 = Singleton`1[[Assets.Scripts.GameLogic.TLogReport.TLogReportMgr.GetInstance(); // external return type unresolved
    var call_153 = Assets.Scripts.GameLogic.TLogReport.TLogReportMgr.ReportClickPanelTLog(call_150, 127, 0); // external return type unresolved
    var call_154 = Singleton`1[[Assets.Scripts.UI.OLDSYS_CUIEventManager.GetInstance(); // external return type unresolved
    var call_158 = Assets.Scripts.UI.OLDSYS_CUIEventManager.DispatchUIEvent(call_154, 437, 0, null); // external return type unresolved
return;
