// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Assets.Scripts.GameSystem.CLobbySystem::IsReturnBattleLobbyTips()
// ──────────────────────────────────────────────────────────
// block 11 · 51 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_1 = Singleton`1[[Assets.Scripts.GameSystem.CLobbyReturnFlowSystem.get_instance(); // external return type unresolved
    var call_2 = Assets.Scripts.GameSystem.CLobbyReturnFlowSystem.get_IsReturnFlowPlayer(call_1); // external return type unresolved
    if (call_2) goto L6;
return 0;
L6:
    v0 = "AOV.NewReturnFlow.NewReturnFlowSys";
    var call_10 = Assets.LuaAdapter.LuaInteraction.CallStatic(v0, "GetBattleNum"); // external return type unresolved
    v1 = call_10;
    if (v1 <= 2) goto L17;
return 0;
L17:
    var call_19 = Assets.LuaAdapter.LuaInteraction.CallStatic(v0, "IsCshapBattleOutOfTime"); // external return type unresolved
    v2 = call_19;
    if (!((v1 == 1) & v2)) goto L29;
return 0;
L29:
    var call_29 = ResCore.DLC.DLCDownloaderMgrImp.get_instance(); // external return type unresolved
    var call_32 = Assets.Scripts.GameSystem.DLCDowloanderMgrExten.IsTypedDLCDownload(call_29, "ActivityCommon", 0); // external return type unresolved
    if (!call_32) goto L39;
    var call_34 = ResCore.DLC.DLCDownloaderMgrImp.get_instance(); // external return type unresolved
    var call_37 = Assets.Scripts.GameSystem.DLCDowloanderMgrExten.IsTypedDLCDownload(call_34, "Ilua_Sound", 0); // external return type unresolved
    if (call_37) goto L45;
L39:
    var call_41 = bq.log.info(SGameLog/*static*/, "[ghostban LobbySystem] IsReturnBattleLobbyTips not download Ilua_Sound dlc or not download ActivityCommon dlc"); // external return type unresolved
    /*pop*/ call_41;
return 0;
L45:
    var call_47 = bq.log.info(SGameLog/*static*/, "[ghostban LobbySystem] IsReturnBattleLobbyTips isReturnPlayer battleNum <= 2"); // external return type unresolved
    /*pop*/ call_47;
return 1;
