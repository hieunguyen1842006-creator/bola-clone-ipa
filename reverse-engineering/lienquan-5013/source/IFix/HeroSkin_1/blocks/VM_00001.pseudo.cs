// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Assets.Scripts.UI.EventPatchManager::ClearAllData(System.Boolean)
// ──────────────────────────────────────────────────────────
// block 1 · 51 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_2 = bq.TsHotfixCommonHelper.CheckNeedHot(23426); // external return type unresolved
    if (!call_2) goto L28;
    var call_23 = bq.TsHotfixCommonHelper.TryExecuteHotUpdateUnsafe(23426, &v0, &v1, a0, "b", ((U)&a1), null, null, null, null, null, null, null, null, null, null, null, null); // external return type unresolved
    if (!call_23) goto L28;
    if (!v0) goto L28;
return;
L28:
    var call_31 = bq.impl.param_wrapper.op_Implicit(a1); // external return type unresolved
    var call_34 = ListViewBase.get_Count(a0.m_BattleToLobbyTipMessageBoxEventList); // external return type unresolved
    var call_35 = bq.impl.param_wrapper.op_Implicit(call_34); // external return type unresolved
    var call_36 = bq.log.info(SGameLog/*static*/, "[PaiLianTrace] ClearAllData isLogout={0} BattleListCount(before)={1}", call_31, call_35); // external return type unresolved
    /*pop*/ call_36;
    if (!a1) goto L46;
    a0.HasRsp = 0;
    var call_45 = DictionaryView`2[[System.String.Clear(a0.m_PriorityConfigItemMap); // external return type unresolved
L46:
    var call_46 = Singleton`1[[Assets.Scripts.GameSystem.CLobbySystem.get_instance(); // external return type unresolved
    var call_47 = Assets.Scripts.GameSystem.CLobbySystem.ResetOpenTipsData(call_46); // external return type unresolved
    var call_49 = Assets.Scripts.UI.EventPatchManager.ResetState(a0); // external return type unresolved
return;
