// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Assets.Scripts.GameSystem.HeroSelectBanPickWindow::ApplyListHostHeroInfoTaskNodeRect(System.Boolean)
// ──────────────────────────────────────────────────────────
// block 7 · 62 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_2 = bq.TsHotfixCommonHelper.CheckNeedHot(26104); // external return type unresolved
    if (!call_2) goto L28;
    var call_23 = bq.TsHotfixCommonHelper.TryExecuteHotUpdateUnsafe(26104, &v1, &v2, a0, "b", ((U)&a1), null, null, null, null, null, null, null, null, null, null, null, null); // external return type unresolved
    if (!call_23) goto L28;
    if (!v1) goto L28;
return;
L28:
    var call_31 = UnityEngine.Object.op_Equality(a0.ListHostHeroInfo, null); // external return type unresolved
    if (!call_31) goto L34;
return;
L34:
    if (a1) goto L38;
    goto L39;   // 39
L38:
L39:
    v0 = "WithTask";
    var call_43 = Assets.Scripts.UI.CUIStatus`1[[Assets.Scripts.UI.CUIRectTransformStatus+StatusData.get_CurrentStatus(a0.listRectTransformStatus); // external return type unresolved
    var call_45 = System.String.op_Equality(v0, call_43.key); // external return type unresolved
    if (!call_45) goto L48;
return;
L48:
    var call_52 = Assets.Scripts.UI.CUIStatus`1[[Assets.Scripts.UI.CUIRectTransformStatus+StatusData.SetStatus(a0.listRectTransformStatus, v0, 0); // external return type unresolved
    var call_56 = UnityEngine.Object.op_Inequality(a0.HeroListScript, null); // external return type unresolved
    if (!call_56) goto L61;
    var call_60 = Assets.Scripts.UI.UIList.ResetScrollAreaSize(a0.HeroListScript); // external return type unresolved
L61:
return;
