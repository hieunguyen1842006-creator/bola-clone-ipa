// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Assets.Scripts.GameLogic.AnniverseraryTitleMgr::RefreshTimeRange()
// ──────────────────────────────────────────────────────────
// block 39 · 43 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_2 = bq.TsHotfixCommonHelper.CheckNeedHot(24498); // external return type unresolved
    if (!call_2) goto L13;
    var call_8 = bq.TsHotfixCommonHelper.TryExecuteHotUpdateUnsafe(24498, &v3, &v4, a0); // external return type unresolved
    if (!call_8) goto L13;
    if (!v3) goto L13;
return;
L13:
    var call_13 = Assets.Scripts.GameSystem.CRoleInfo.GetCurrentUTCTime(); // external return type unresolved
    v0 = ((I8)call_13);
    var call_18 = Utility.DatetimeToTimestamp(a0.m_ullStartTime); // external return type unresolved
    v1 = ((U8)call_18);
    var call_23 = Utility.DatetimeToTimestamp(a0.m_ullEndTime); // external return type unresolved
    v2 = ((U8)call_23);
    if (!v1) goto L32;
    if (v1 >=u v0) goto L40;
L32:
    if (!v2) goto L38;
    goto L41;   // 41
L38:
    goto L41;   // 41
L40:
L41:
    1.m_bInTimeRange = 0;
return;
