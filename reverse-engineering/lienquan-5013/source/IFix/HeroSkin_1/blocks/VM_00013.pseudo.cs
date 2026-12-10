// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Assets.Scripts.GameSystem.CLadderSystem::BeginOpenLadderEntryVisual()
// ──────────────────────────────────────────────────────────
// block 13 · 103 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_2 = bq.TsHotfixCommonHelper.CheckNeedHot(26260); // external return type unresolved
    if (!call_2) goto L13;
    var call_8 = bq.TsHotfixCommonHelper.TryExecuteHotUpdateUnsafe(26260, &v0, &v1, a0); // external return type unresolved
    if (!call_8) goto L13;
    if (!v0) goto L13;
return;
L13:
    var call_14 = Assets.Scripts.GameSystem.CLadderSystem.GetLadderEntryForm(a0); // external return type unresolved
    var call_16 = UnityEngine.Object.op_Inequality(call_14, null); // external return type unresolved
    if (!call_16) goto L19;
return;
L19:
    if (!a0.m_ladderEntryFadeHandle) goto L27;
    var call_24 = VM_00014(a0.m_ladderEntryFadeHandle); // VM call; return arity not inferred here
    if (!call_24) goto L27;
return;
L27:
    var call_30 = bq.ccs.get_settings_value_bool("lobby.rank_entry.interaction_guard", 0, 0); // external return type unresolved
    if (!call_30) goto L86;
    new System.String[2][0] = "ch_lobby_menu";
    new System.String[2][1] = "ch_lobby_friend_rank_expand";
    v2 = new System.String[2];
    v3 = 0;
    goto L81;   // 81
L46:
    v4 = v2[v3];
    var call_52 = Assets.Scripts.UI.TimelineControlArbitrator.IsTargetOccupied(v4, &v5); // external return type unresolved
    if (!call_52) goto L66;
    if (!v5.source) goto L61;
    if (v5.source !=u 1) goto L66;
L61:
    var call_63 = bq.log.info(SGameLog/*static*/, "[LobbyRankInteractionGuard] stage=reply blocked=lease"); // external return type unresolved
    /*pop*/ call_63;
return;
L66:
    var call_67 = Assets.Scripts.UI.CUITimelineChannelBase.IsChannelRegistered(v4); // external return type unresolved
    if (!call_67) goto L77;
    var call_70 = Assets.Scripts.UI.CUITimelineChannelBase.IsChannelPlayingSegment(v4); // external return type unresolved
    if (!call_70) goto L77;
    var call_74 = bq.log.info(SGameLog/*static*/, "[LobbyRankInteractionGuard] stage=reply blocked=playing"); // external return type unresolved
    /*pop*/ call_74;
return;
L77:
    v3 = (v3 + 1);
L81:
    if (v3 < ((I4)v2.Length)) goto L46;
L86:
    var call_87 = Assets.Scripts.GameSystem.CLadderSystem.NotifyLobbyBackdropState(98279); // external return type unresolved
    var call_88 = Singleton`1[[NewbieWeakGuideControl.GetInstance(); // external return type unresolved
    var call_89 = NewbieWeakGuideControl.IsLobbyGuide(call_88); // external return type unresolved
    if (!call_89) goto L93;
    var call_91 = Singleton`1[[NewbieWeakGuideControl.GetInstance(); // external return type unresolved
    var call_92 = NewbieWeakGuideControl.Stop(call_91); // external return type unresolved
L93:
    var call_94 = Assets.Scripts.GameSystem.CLadderSystem.GetLobbyFadeOutForms(); // external return type unresolved
    var call_100 = Assets.Scripts.UI.FormFadeBatch.Play(call_94, 1, new System.Action`1[[Assets.Scripts.UI.FormFadeBatchResult..ctor(a0, methodof(Assets.Scripts.GameSystem.CLadderSystem.OnLobbyFormsFadeOutCompleted)), 3f); // external return type unresolved
    a0.m_ladderEntryFadeHandle = call_100;
return;
