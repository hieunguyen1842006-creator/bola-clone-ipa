// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Assets.Scripts.GameSystem.CLogicWaitEmailLogic::OnEnter()
// ──────────────────────────────────────────────────────────
// block 32 · 44 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_2 = bq.TsHotfixCommonHelper.CheckNeedHot(24851); // external return type unresolved
    if (!call_2) goto L13;
    var call_8 = bq.TsHotfixCommonHelper.TryExecuteHotUpdateUnsafe(24851, &v0, &v1, a0); // external return type unresolved
    if (!call_8) goto L13;
    if (!v0) goto L13;
return;
L13:
    if ((a0.m_startParam as System.String)) goto L20;
    goto L23;   // 23
L20:
L23:
    Empty/*static*/.m_email = (System.String)a0.m_startParam;
    var call_25 = Assets.Scripts.GameSystem.CLogicWaitEmailLogic.InitViewData(a0); // external return type unresolved
    var call_30 = FEventRegister.AddEventHandler(PLAYER_JOIN_TEAM/*static*/, new System.Action..ctor(a0, methodof(Assets.Scripts.GameSystem.CLogicWaitEmailLogic.OnCloseThisForm))); // external return type unresolved
    var call_31 = Singleton`1[[Assets.Scripts.UI.CUIEventManager.GetInstance(); // external return type unresolved
    var call_36 = Assets.Scripts.UI.CUIEventManager.AddUIEventListener(call_31, 92661, new System.Action`1[[Assets.Scripts.UI.CUIEvent..ctor(a0, methodof(Assets.Scripts.GameSystem.CLogicWaitEmailLogic.OnReAuthentication))); // external return type unresolved
    var call_37 = Singleton`1[[Assets.Scripts.UI.CUIEventManager.GetInstance(); // external return type unresolved
    var call_42 = Assets.Scripts.UI.CUIEventManager.AddUIEventListener(call_37, 92662, new System.Action`1[[Assets.Scripts.UI.CUIEvent..ctor(a0, methodof(Assets.Scripts.GameSystem.CLogicWaitEmailLogic.OnEnterGame))); // external return type unresolved
return;
