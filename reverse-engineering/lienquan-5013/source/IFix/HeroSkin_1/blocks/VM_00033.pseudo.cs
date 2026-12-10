// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Assets.Scripts.GameSystem.CLogicWaitEmailLogic::OnEnterGame(Assets.Scripts.UI.CUIEvent)
// ──────────────────────────────────────────────────────────
// block 33 · 34 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_2 = bq.TsHotfixCommonHelper.CheckNeedHot(24855); // external return type unresolved
    if (!call_2) goto L26;
    var call_21 = bq.TsHotfixCommonHelper.TryExecuteHotUpdateUnsafe(24855, &v0, &v1, a0, "o", a1, null, null, null, null, null, null, null, null, null, null, null); // external return type unresolved
    if (!call_21) goto L26;
    if (!v0) goto L26;
return;
L26:
    var call_30 = bq.impl.param_wrapper.op_Implicit(a0.m_complianceScene); // external return type unresolved
    var call_31 = bq.log.info(SGameLog/*static*/, "[WaitEmailLogic] [Compliance] EnterGame scene:{0}", call_30); // external return type unresolved
    /*pop*/ call_31;
return;
