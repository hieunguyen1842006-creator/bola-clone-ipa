// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Assets.Scripts.GameSystem.PatSystem::FackSendChat(System.UInt64, System.UInt32, System.UInt64, System.UInt32, System.UInt32)
// ──────────────────────────────────────────────────────────
// block 35 · 140 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_9 = Assets.Scripts.GameSystem.CUseableManager.CreateUseable(28, a5, 0, 0, 0, 0, ((I8)0)); // external return type unresolved
    v0 = call_9;
    var call_11 = Singleton`1[[Assets.Scripts.GameSystem.CRoleInfoManager.GetInstance(); // external return type unresolved
    var call_12 = Assets.Scripts.GameSystem.CRoleInfoManager.GetMasterRoleInfo(call_11); // external return type unresolved
    if (call_12) goto L15;
return;
L15:
    v1 = 0;
    v2 = "";
    v4 = 0;
    goto L47;   // 47
L22:
    if (a0.m_viewFlyData.m_allPlayerUids[v4] !=u a3) goto L43;
    if (a0.m_viewFlyData.m_allPlayerWorldIds[v4] !=u a4) goto L43;
    v2 = a0.m_viewFlyData.m_allPlayerNickName[v4];
    goto L54;   // 54
L43:
    v4 = (v4 + 1);
L47:
    if (v4 < ((I4)a0.m_viewFlyData.m_allPlayerUids.Length)) goto L22;
L54:
    if (!a0.m_viewFlyData.m_targetPlayerUids) goto L95;
    v5 = 0;
    goto L88;   // 88
L61:
    if (a0.m_viewFlyData.m_targetPlayerUids[v5] !=u a3) goto L84;
    if (a0.m_viewFlyData.m_targetlPlayerWorldIds[v5] !=u a4) goto L84;
    v2 = a0.m_viewFlyData.m_targetPlayerNickName[v5];
    v1 = 1;
    goto L95;   // 95
L84:
    v5 = (v5 + 1);
L88:
    if (v5 < ((I4)a0.m_viewFlyData.m_targetPlayerUids.Length)) goto L61;
L95:
    var call_97 = System.String.op_Equality(v2, ""); // external return type unresolved
    if (!call_97) goto L104;
    var call_101 = bq.log.error(SGameLog/*static*/, "找不到目标玩家"); // external return type unresolved
    /*pop*/ call_101;
return;
L104:
    var call_104 = Singleton`1[[CTextManager.GetInstance(); // external return type unresolved
    var call_106 = CTextManager.GetText(call_104, "Pat_Chat_Effect_Dec"); // external return type unresolved
    var call_110 = System.String.Format(call_106, v2, v0.m_name); // external return type unresolved
    v3 = call_110;
    var call_112 = Singleton`1[[Assets.Scripts.GameSystem.CRoomSystem.get_instance(); // external return type unresolved
    var call_113 = Assets.Scripts.GameSystem.CRoomSystem.get_IsInRoom(call_112); // external return type unresolved
    if (!call_113) goto L119;
    var call_115 = Assets.Scripts.GameSystem.UISys.get_CChatSystem(); // external return type unresolved
    var call_117 = Assets.Scripts.GameSystem.IChatController.CChatNetUT_Send_Room_Chat(call_115, v3); // external return type unresolved
return;
L119:
    var call_119 = Singleton`1[[Assets.Scripts.GameSystem.CMatchingSystem.get_instance(); // external return type unresolved
    var call_120 = Assets.Scripts.GameSystem.CMatchingSystem.get_IsInMatchingTeam(call_119); // external return type unresolved
    if (!call_120) goto L127;
    var call_122 = Assets.Scripts.GameSystem.UISys.get_CChatSystem(); // external return type unresolved
    var call_125 = Assets.Scripts.GameSystem.IChatController.CChatNetUT_Send_Team_Chat(call_122, v3, 1); // external return type unresolved
return;
L127:
    if (!v1) goto L136;
    var call_129 = Singleton`1[[CTextManager.GetInstance(); // external return type unresolved
    var call_131 = CTextManager.GetText(call_129, "Pat_Chat_Opp_Dec_team1"); // external return type unresolved
    var call_134 = System.String.Format(call_131, v0.m_name); // external return type unresolved
    v3 = call_134;
L136:
    var call_136 = Assets.Scripts.GameSystem.UISys.get_CChatSystem(); // external return type unresolved
    var call_138 = Assets.Scripts.GameSystem.IChatController.CChatUT_Send_SelectHero_Chat(call_136, v3); // external return type unresolved
return;
