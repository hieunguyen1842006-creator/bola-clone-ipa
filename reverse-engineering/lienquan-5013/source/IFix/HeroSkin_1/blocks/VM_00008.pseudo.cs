// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Assets.Scripts.GameSystem.PlayerSelectHeroItemView::RefreshHeroInfo(Assets.Scripts.GameSystem.MemberInfo)
// ──────────────────────────────────────────────────────────
// block 8 · 218 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    &&v0 ▸ default(ResData.RES_LANE_TYPE);
    var call_4 = bq.TsHotfixCommonHelper.CheckNeedHot(17512); // external return type unresolved
    if (!call_4) goto L28;
    var call_23 = bq.TsHotfixCommonHelper.TryExecuteHotUpdateUnsafe(17512, &v4, &v5, a0, "o", a1, null, null, null, null, null, null, null, null, null, null, null); // external return type unresolved
    if (!call_23) goto L28;
    if (!v4) goto L28;
return;
L28:
    var call_28 = Singleton`1[[Assets.Scripts.GameSystem.CHeroSelectNormalSystem.get_instance(); // external return type unresolved
    var call_30 = Assets.Scripts.GameSystem.CHeroSelectNormalSystem.GetMemberRoadType(call_28, a1); // external return type unresolved
    v0 = call_30;
    v1 = a1.ChoiceHero[0].stBaseInfo.stCommonInfo.dwHeroID;
    var call_43 = UnityEngine.Object.op_Inequality(a0.questionIcon, null); // external return type unresolved
    if (!call_43) goto L51;
    var call_50 = GameObjectExtension.CustomSetActive(a0.questionIcon, (v1 == 0)); // external return type unresolved
L51:
    var call_54 = UnityEngine.Object.op_Inequality(a0.LaneGo, null); // external return type unresolved
    if (!call_54) goto L60;
    var call_59 = GameObjectExtension.CustomSetActive(a0.LaneGo, 0); // external return type unresolved
L60:
    var call_63 = UnityEngine.Object.op_Inequality(a0.LaneWithoutHeroGo, null); // external return type unresolved
    if (!call_63) goto L69;
    var call_68 = GameObjectExtension.CustomSetActive(a0.LaneWithoutHeroGo, 0); // external return type unresolved
L69:
    var call_72 = UnityEngine.Object.op_Inequality(a0.HeroIconImage, null); // external return type unresolved
    if (!call_72) goto L81;
    var call_76 = UnityEngine.Component.get_gameObject(a0.HeroIconImage); // external return type unresolved
    var call_80 = GameObjectExtension.CustomSetActive(call_76, (v1 >u 0)); // external return type unresolved
L81:
    var call_83 = Assets.Scripts.GameSystem.PlayerSelectHeroItemView.RefreshIsPrepare(a0, a1); // external return type unresolved
    if (!v1) goto L104;
    var call_88 = Assets.Scripts.GameSystem.PlayerSelectHeroItemView.SetMowen(a0, a1); // external return type unresolved
    /*pop*/ call_88;
    var call_96 = Assets.Scripts.GameSystem.PlayerSelectHeroItemView.RefreshSelectRoadType(a0, a0.LaneGo, a0.LaneImage, v0); // external return type unresolved
    var call_102 = Assets.Scripts.GameSystem.CHeroSelectBaseSystem.setHeroSkinImage(a0.HeroIconImage, a1, a0.m_belongedFormScript); // external return type unresolved
    goto L166;   // 166
L104:
    var call_106 = UnityEngine.Object.op_Implicit(a0.MowenItem); // external return type unresolved
    if (!call_106) goto L113;
    var call_110 = UnityEngine.Component.get_gameObject(a0.MowenItem); // external return type unresolved
    var call_112 = GameObjectExtension.CustomSetActive(call_110, 0); // external return type unresolved
L113:
    var call_113 = Singleton`1[[Assets.Scripts.GameSystem.CHeroSelectBaseSystem.get_instance(); // external return type unresolved
    var call_114 = Assets.Scripts.GameSystem.CHeroSelectBaseSystem.IsMobaMode(call_113); // external return type unresolved
    if (!call_114) goto L166;
    var call_119 = bq.ccs.get_settings_value_bool("TNPC_ComputerHead", 0, 0); // external return type unresolved
    if (call_119) goto L129;
    var call_127 = Assets.Scripts.GameSystem.PlayerSelectHeroItemView.RefreshSelectRoadType(a0, a0.LaneWithoutHeroGo, a0.LaneWithoutHeroImage, v0); // external return type unresolved
    goto L166;   // 166
L129:
    if (a1.RoomMemberType !=u 2) goto L159;
    var call_133 = Singleton`1[[Assets.Scripts.GameSystem.CHeroSelectBaseSystem.get_instance(); // external return type unresolved
    var call_134 = Assets.Scripts.GameSystem.CHeroSelectBaseSystem.get_roomInfo(call_133); // external return type unresolved
    if (call_134.roomAttrib.bWarmBattle) goto L159;
    var call_142 = System.String.Concat(s_Sprite_System_HeroSelect_Dir/*static*/, "Img_ComputerHead"); // external return type unresolved
    var call_143 = Assets.Scripts.UI.ImageExtension.SetSprite(a0.HeroIconImage, call_142); // external return type unresolved
    var call_147 = UnityEngine.Object.op_Inequality(a0.HeroIconImage, null); // external return type unresolved
    if (!call_147) goto L154;
    var call_151 = UnityEngine.Component.get_gameObject(a0.HeroIconImage); // external return type unresolved
    var call_153 = GameObjectExtension.CustomSetActive(call_151, 1); // external return type unresolved
L154:
    var call_157 = GameObjectExtension.CustomSetActive(a0.questionIcon, 0); // external return type unresolved
    goto L166;   // 166
L159:
    var call_165 = Assets.Scripts.GameSystem.PlayerSelectHeroItemView.RefreshSelectRoadType(a0, a0.LaneWithoutHeroGo, a0.LaneWithoutHeroImage, v0); // external return type unresolved
L166:
    var call_169 = UnityEngine.Object.op_Inequality(a0.LaneGo, null); // external return type unresolved
    if (!call_169) goto L175;
    var call_173 = UnityEngine.GameObject.get_activeSelf(a0.LaneGo); // external return type unresolved
    goto L176;   // 176
L175:
L176:
    v2 = 0;
    var call_180 = UnityEngine.Object.op_Inequality(a0.LaneWithoutHeroGo, null); // external return type unresolved
    if (!call_180) goto L186;
    var call_184 = UnityEngine.GameObject.get_activeSelf(a0.LaneWithoutHeroGo); // external return type unresolved
    goto L187;   // 187
L186:
L187:
    v3 = 0;
    if (a0.last_afterShow == v2) goto L200;
    if (a0.last_beforeShow == v3) goto L200;
    a0.replayRoadConflictTag = 1;
    goto L203;   // 203
L200:
    a0.replayRoadConflictTag = 0;
L203:
    a0.last_afterShow = v2;
    a0.last_beforeShow = v3;
    var call_211 = Assets.Scripts.GameSystem.PlayerSelectHeroItemView.SetHeroName(a0, a1); // external return type unresolved
    if (!a0.needRefreshBattleGuessIcon) goto L217;
    var call_216 = Assets.Scripts.GameSystem.PlayerSelectHeroItemView.SetBattleGuessIconImg(a0); // external return type unresolved
L217:
return;
