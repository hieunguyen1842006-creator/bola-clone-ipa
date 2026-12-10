// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Assets.Scripts.GameSystem.CInviteSystem::OpenInvitationForm(System.Boolean, System.Int32, System.Boolean)
// ──────────────────────────────────────────────────────────
// block 23 · 95 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_2 = bq.TsHotfixCommonHelper.CheckNeedHot(18402); // external return type unresolved
    if (!call_2) goto L32;
    var call_27 = bq.TsHotfixCommonHelper.TryExecuteHotUpdateUnsafe(18402, &v2, &v3, a0, "bib", ((U)&a1), ((U)&a2), ((U)&a3), null, null, null, null, null, null, null, null, null, null, null, null); // external return type unresolved
    if (!call_27) goto L32;
    if (!v2) goto L32;
return;
L32:
    var call_32 = Singleton`1[[Assets.Scripts.UI.OLDSYS_CUIManager.GetInstance(); // external return type unresolved
    var call_34 = Assets.Scripts.UI.OLDSYS_CUIManager.GetForm(call_32, PATH_INVITATION_MSG_FORM/*static*/); // external return type unresolved
    v0 = call_34;
    var call_38 = UnityEngine.Object.op_Equality(v0, null); // external return type unresolved
    if (!call_38) goto L75;
    var call_42 = bq.log.info(SGameLog/*static*/, "没有get到邀请界面form，需要open"); // external return type unresolved
    /*pop*/ call_42;
    var call_44 = Singleton`1[[Assets.Scripts.UI.OLDSYS_CUIManager.GetInstance(); // external return type unresolved
    var call_55 = Assets.Scripts.UI.OLDSYS_CUIManager.OpenForm(call_44, PATH_INVITATION_MSG_FORM/*static*/, 0, 1, 0, null, 0, null, 0, null, 0); // external return type unresolved
    v0 = call_55;
    var call_59 = UnityEngine.Object.op_Inequality(v0, null); // external return type unresolved
    if (!call_59) goto L79;
    var call_62 = UnityEngine.Component.get_transform(v0); // external return type unresolved
    var call_64 = UnityEngine.Transform.Find(call_62, "Panel/Right_TaskPanel"); // external return type unresolved
    v4 = call_64;
    var call_68 = UnityEngine.Object.op_Inequality(v4, null); // external return type unresolved
    if (!call_68) goto L79;
    var call_71 = UnityEngine.Component.get_gameObject(v4); // external return type unresolved
    var call_73 = GameObjectExtension.CustomSetActive(call_71, 0); // external return type unresolved
    goto L79;   // 79
L75:
    var call_77 = bq.log.info(SGameLog/*static*/, "已经get到了邀请界面form，无需open"); // external return type unresolved
    /*pop*/ call_77;
L79:
    var call_83 = System.Collections.Generic.Dictionary`2[[System.String.set_Item(new System.Collections.Generic.Dictionary`2[[System.String..ctor(), "type", "OpenInvitationForm"); // external return type unresolved
    var call_84 = NGame.MiniJSON.Json.Serialize(call_83); // external return type unresolved
    v1 = call_84;
    var call_86 = com.tencent.pandora.Pandora.get_Instance(); // external return type unresolved
    var call_88 = com.tencent.pandora.Pandora.DoJson(call_86, v1); // external return type unresolved
    var call_93 = Assets.Scripts.GameSystem.CInviteSystem.RefreshInvitationForm(a0, a1, a2, a3); // external return type unresolved
return;
