// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Assets.Scripts.GameSystem.CLobbySystem::PlayEnterLobbyAnim()
// ──────────────────────────────────────────────────────────
// block 12 · 101 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_2 = bq.TsHotfixCommonHelper.CheckNeedHot(26050); // external return type unresolved
    if (!call_2) goto L13;
    var call_8 = bq.TsHotfixCommonHelper.TryExecuteHotUpdateUnsafe(26050, &v1, &v2, a0); // external return type unresolved
    if (!call_8) goto L13;
    if (!v1) goto L13;
return;
L13:
    var call_16 = UnityEngine.Object.op_Equality(a0.m_LobbyForm, null); // external return type unresolved
    if (call_16) goto L24;
    var call_20 = UnityEngine.Component.get_gameObject(a0.m_LobbyForm); // external return type unresolved
    var call_22 = UnityEngine.Object.op_Equality(call_20, null); // external return type unresolved
    if (!call_22) goto L32;
L24:
    var call_26 = bq.log.info(SGameLog/*static*/, "[ghostban LobbySystem] PlayEnterLobbyAnim m_LobbyForm == null, return"); // external return type unresolved
    /*pop*/ call_26;
    a0.bAlradyPlay = 1;
return;
L32:
    var call_34 = UnityEngine.Component.get_gameObject(a0.m_LobbyForm); // external return type unresolved
    var call_36 = Utility.FindChild(call_34, "RefreshUI"); // external return type unresolved
    v0 = call_36;
    var call_40 = UnityEngine.Object.op_Equality(v0, null); // external return type unresolved
    if (!call_40) goto L46;
    a0.bAlradyPlay = 1;
return;
L46:
    var call_47 = Assets.Scripts.GameSystem.CLobbySystem.IsPlayEnterLobbyAnim(a0); // external return type unresolved
    var call_49 = Assets.Scripts.GameSystem.CLobbySystem.SetUI50LobbyAnimGuideLable(a0); // external return type unresolved
    if (call_49) goto L66;
    var call_53 = UnityEngine.Object.op_Inequality(v0, null); // external return type unresolved
    if (!call_53) goto L58;
    var call_57 = GameObjectExtension.CustomSetActive(v0, 0); // external return type unresolved
L58:
    a0.bAlradyPlay = 1;
    var call_63 = bq.log.info(SGameLog/*static*/, "[ghostban LobbySystem] PlayEnterLobbyAnim PlayEnterLobbyAnim() Go == false"); // external return type unresolved
    /*pop*/ call_63;
return;
L66:
    var call_68 = bq.log.info(SGameLog/*static*/, "[ghostban LobbySystem] PlayEnterLobbyAnim PlayEnterLobbyAnim() Success"); // external return type unresolved
    /*pop*/ call_68;
    var call_72 = UnityEngine.Object.op_Inequality(v0, null); // external return type unresolved
    if (!call_72) goto L77;
    var call_76 = GameObjectExtension.CustomSetActive(v0, 1); // external return type unresolved
L77:
    var call_77 = Singleton`1[[Assets.Scripts.GameLogic.TLogReport.TLogReportMgr.get_instance(); // external return type unresolved
    var call_86 = Assets.Scripts.GameLogic.TLogReport.TLogReportMgr.ReportCustomEvent(call_77, 5250, 0, 0, 0, "", "", "", ""); // external return type unresolved
    var call_89 = Assets.Scripts.GameSystem.CLobbySystem.SetEnterLobbyAnimState(a0, 1); // external return type unresolved
    var call_90 = Singleton`1[[Assets.Scripts.GameSystem.CLobbySystem.GetInstance(); // external return type unresolved
    if (call_90.EnterLobbyAnimCoroutine) goto L100;
    var call_93 = Singleton`1[[Assets.Scripts.GameSystem.CLobbySystem.GetInstance(); // external return type unresolved
    var call_94 = MonoSingleton`1[[Assets.Scripts.Framework.GameFramework.get_instance(); // external return type unresolved
    var call_97 = Assets.Scripts.GameSystem.CLobbySystem.EnterLobbyAnimFinish(a0, 6f); // external return type unresolved
    var call_98 = UnityEngine.MonoBehaviour.StartCoroutine(call_94, call_97); // external return type unresolved
    call_93.EnterLobbyAnimCoroutine = call_98;
L100:
return;
