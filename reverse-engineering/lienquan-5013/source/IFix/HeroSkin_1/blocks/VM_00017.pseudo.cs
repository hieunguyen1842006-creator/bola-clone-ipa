// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 17 · 30 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_3 = bq.log.info(SGameLog/*static*/, "[CMatchingSystem] MatchingConfirmHolidayBG 资源加载 完成/失败 通用回调"); // external return type unresolved
    /*pop*/ call_3;
    var call_11 = Assets.Scripts.GameSystem.CMatchingSystem.SetMatchingConfirmTitle(a0.m_bInTimeRange, null, 0, 0, 0); // external return type unresolved
    var call_13 = Assets.Scripts.GameSystem.CMatchingSystem.GetMatchingConfirmBoxHolidayView(0); // external return type unresolved
    v0 = call_13;
    var call_17 = UnityEngine.Object.op_Inequality(v0, null); // external return type unresolved
    if (!call_17) goto L29;
    var call_28 = Assets.Scripts.GameSystem.MatchingConfirmBoxHolidayView.InitHeroCampListInfo(v0, a0.m_ullEndTime, a0.m_ullStartTime, &a0.FPSMode, a0.gameContext); // external return type unresolved
L29:
return;
