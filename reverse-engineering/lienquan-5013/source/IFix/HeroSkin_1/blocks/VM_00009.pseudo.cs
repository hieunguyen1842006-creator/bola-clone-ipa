// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Assets.Scripts.GameSystem.CLobbySystem::CChatUTEnterLobby()
// ──────────────────────────────────────────────────────────
// block 9 · 38 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_2 = bq.TsHotfixCommonHelper.CheckNeedHot(21416); // external return type unresolved
    if (!call_2) goto L13;
    var call_8 = bq.TsHotfixCommonHelper.TryExecuteHotUpdateUnsafe(21416, &v0, &v1, a0); // external return type unresolved
    if (!call_8) goto L13;
    if (!v0) goto L13;
return;
L13:
    var call_13 = Singleton`1[[Assets.Scripts.GameLogic.GameInput.GetInstance(); // external return type unresolved
    var call_14 = Assets.Scripts.GameLogic.GameInput.ChangeLobbyMode(call_13); // external return type unresolved
    var call_15 = Assets.Scripts.GameSystem.UISys.get_CChatSystem(); // external return type unresolved
    var call_16 = Assets.Scripts.GameSystem.IChatController.CChatUT_EnterLobby(call_15); // external return type unresolved
    var call_20 = bq.ccs.get_settings_value_bool("ConnectionRate_isuse", 1, 0); // external return type unresolved
    if (!call_20) goto L37;
    var call_22 = Singleton`1[[Assets.Scripts.GameLogic.TLogReport.TLogReportMgr.get_instance(); // external return type unresolved
    var call_28 = bq.ccs.get_settings_value_integer("ConnectionRate", ((I8)0), 0); // external return type unresolved
    var call_36 = Assets.Scripts.GameLogic.TLogReport.TLogReportMgr.ReportCustomEvent(call_22, 9821, ((U4)call_28), 0, 0, "", "", "", ""); // external return type unresolved
L37:
return;
