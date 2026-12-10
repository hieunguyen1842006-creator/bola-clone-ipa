// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Assets.Scripts.GameSystem.CUIHeroSelectChatControlWindow::OnViewInited()
// ──────────────────────────────────────────────────────────
// block 0 · 34 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_2 = Assets.Scripts.GameSystem.CUIHeroSelectChatControlWindow.SetShowType(a0); // external return type unresolved
    var call_5 = bq.log.info(SGameLog/*static*/, "--------------------Modify Auto order!"); // external return type unresolved
    /*pop*/ call_5;
    var call_8 = UnityEngine.Component.get_transform(a0); // external return type unresolved
    var call_10 = UnityEngine.Transform.Find(call_8, "BanpickHeroSelectPanelRoot/SoldierSkinSendPanel/SubContainer"); // external return type unresolved
    v0 = call_10;
    var call_14 = UnityEngine.Object.op_Inequality(v0, null); // external return type unresolved
    if (!call_14) goto L20;
    var call_17 = UnityEngine.Component.GetComponent(v0); // external return type unresolved
    call_17.iOrderValue = 12;
L20:
    var call_21 = UnityEngine.Component.get_transform(a0); // external return type unresolved
    var call_23 = UnityEngine.Transform.Find(call_21, "BanpickHeroSelectPanelRoot/SoldierSkinSendPanel/SubContainer/bg/Image/Bg"); // external return type unresolved
    v1 = call_23;
    var call_27 = UnityEngine.Object.op_Inequality(v1, null); // external return type unresolved
    if (!call_27) goto L33;
    var call_30 = UnityEngine.Component.GetComponent(v1); // external return type unresolved
    call_30.iOrderValue = 13;
L33:
return;
