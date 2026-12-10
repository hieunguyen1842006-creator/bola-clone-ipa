// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Assets.Scripts.GameSystem.CMatchingSystem::OnMatching_OpenConfirmBox(Assets.Scripts.UI.OLDSYS_CUIEvent)
// ──────────────────────────────────────────────────────────
// block 15 · 678 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    &&v16 ▸ default(ResData.RES_ENTERTAINMENT_MAP_SUB_TYPE);
    &&v44 ▸ default(Assets.Scripts.UI.stUIEventParams);
    v0 = new AnonymousStorey_0();
    v0.m_bInTimeRange = a0;
    var call_11 = bq.TsHotfixCommonHelper.CheckNeedHot(17697); // external return type unresolved
    if (!call_11) goto L35;
    var call_30 = bq.TsHotfixCommonHelper.TryExecuteHotUpdateUnsafe(17697, &v6, &v7, a0, "o", a1, null, null, null, null, null, null, null, null, null, null, null); // external return type unresolved
    if (!call_30) goto L35;
    if (!v6) goto L35;
return;
L35:
    var call_35 = Singleton`1[[NewbieWeakGuideControl.GetInstance(); // external return type unresolved
    if (!call_35.curWeakMainLineConf) goto L47;
    var call_38 = Singleton`1[[NewbieWeakGuideControl.GetInstance(); // external return type unresolved
    if (call_38.curWeakMainLineConf.dwID !=u 449) goto L47;
    var call_43 = Singleton`1[[NewbieWeakGuideControl.GetInstance(); // external return type unresolved
    var call_46 = NewbieWeakGuideControl.Complete(call_43, 449, 0); // external return type unresolved
L47:
    var call_47 = UnityEngine.Time.get_realtimeSinceStartupAsDouble(); // external return type unresolved
    v1 = call_47;
    v2 = "进入匹配倒计时界面";
    if (!a0.IsUseGM) goto L59;
    var call_57 = VM_00018(a0, a0.GMPlayerCount); // VM call; return arity not inferred here
    goto L66;   // 66
L59:
    var call_64 = Assets.Scripts.GameSystem.CLevelCfgLogicManager.GetMapPlayerNum(a0.mapId, a0.mapType); // external return type unresolved
    var call_65 = VM_00018(a0, call_64); // VM call; return arity not inferred here
L66:
    var call_66 = Singleton`1[[Assets.Scripts.UI.OLDSYS_CUIEventManager.get_instance(); // external return type unresolved
    var call_70 = Assets.Scripts.UI.OLDSYS_CUIEventManager.DispatchUIEvent(call_66, 1501, 0, null); // external return type unresolved
    var call_72 = Assets.Scripts.GameSystem.CMatchingSystem.ProcessTeamRoom2MatchEvent(a0); // external return type unresolved
    a0.confirmPlayerNum = 0;
    var call_76 = Singleton`1[[Assets.Scripts.GameSystem.CRoomSystem.GetInstance(); // external return type unresolved
    v3 = call_76.roomInfo;
    var call_81 = VM_00019(a0, 1); // VM call; return arity not inferred here
    a0.LoadConfirm2v2Func = null;
    a0.MatchingView2v2Ctrl = null;
    var call_88 = Singleton`1[[Assets.Scripts.GameSystem.CMatchingSystem.GetInstance(); // external return type unresolved
    var call_89 = Assets.Scripts.GameSystem.CMatchingSystem.GetTeamWindowView(call_88); // external return type unresolved
    v4 = call_89;
    var call_93 = UnityEngine.Object.op_Inequality(v4, null); // external return type unresolved
    if (!call_93) goto L99;
    var call_96 = Assets.Scripts.GameSystem.MatchingTeamWindowViewNew.CloseReturnFlowRewardTips(v4); // external return type unresolved
    var call_98 = Assets.Scripts.GameSystem.MatchingTeamWindowViewNew.CloseWanWuBoxRewardTips(v4); // external return type unresolved
L99:
    if (!v3) goto L624;
    var call_102 = Assets.Scripts.GameSystem.RoomInfo.IsFiveCamp(v3); // external return type unresolved
    var call_104 = Assets.Scripts.GameSystem.RoomInfo.IsPlentyMode(v3); // external return type unresolved
    /*pop*/ call_104;
    var call_107 = Assets.Scripts.GameSystem.RoomInfo.IsAutoChessMode(v3); // external return type unresolved
    v8 = call_107;
    var call_110 = Assets.Scripts.GameSystem.RoomInfo.IsMasterMatchingMode(v3); // external return type unresolved
    v9 = call_110;
    var call_113 = Assets.Scripts.GameSystem.RoomInfo.IsRaceMode(v3); // external return type unresolved
    v10 = call_113;
    var call_116 = Assets.Scripts.GameSystem.RoomInfo.IsMiniRaceMode(v3); // external return type unresolved
    v11 = call_116;
    var call_119 = Assets.Scripts.GameSystem.RoomInfo.Is2v2Mode(v3); // external return type unresolved
    v12 = call_119;
    var call_122 = Assets.Scripts.GameSystem.RoomInfo.IsGuangAn(v3); // external return type unresolved
    v13 = call_122;
    var call_125 = Assets.Scripts.GameSystem.RoomInfo.IsBossRush(v3); // external return type unresolved
    v14 = call_125;
    if ((call_102 | v10)) goto L133;
    var call_131 = Assets.Scripts.GameSystem.RoomInfo.IsTinyArena(v3); // external return type unresolved
    if (!call_131) goto L160;
L133:
    var call_136 = Assets.Scripts.GameSystem.CMatchingSystem.OpenSubForm(a0, PATH_MATCHING_CONFIRMBOX_FiveCamp/*static*/, 0); // external return type unresolved
    v15 = call_136;
    var call_138 = MonoSingleton`1[[Assets.Scripts.Sound.CSoundManager.GetInstance(); // external return type unresolved
    var call_141 = Assets.Scripts.Sound.CSoundManager.PostEvent(call_138, "Play_UI_Matching_Scrimmage_Suc", null); // external return type unresolved
    /*pop*/ call_141;
    var call_143 = Utility.VibrateHelper(); // external return type unresolved
    var call_145 = Assets.Scripts.GameSystem.CMatchingView.AddDynamicObjectForFiveCamp(v15); // external return type unresolved
    var call_147 = UnityEngine.Component.get_gameObject(v15); // external return type unresolved
    var call_149 = VM_00020(a0); // VM call; return arity not inferred here
    var call_152 = Assets.Scripts.GameSystem.CMatchingView.InitConfirmBoxForFiveCamp(call_147, call_149, &v3, v15); // external return type unresolved
    var call_158 = Assets.Scripts.GameSystem.CMatchingSystem.SetMatchingConfirmTitle(a0, v15, 1, 0, 0); // external return type unresolved
    goto L622;   // 622
L160:
    if (!v8) goto L188;
    var call_165 = Assets.Scripts.Framework.GameDataMgr.GetEntertainmentSubType(v3.roomAttrib.dwMapId); // external return type unresolved
    v16 = call_165;
    var call_167 = Utility.VibrateHelper(); // external return type unresolved
    var call_171 = Assets.Scripts.GameSystem.CMatchingSystem.OpenSubForm(a0, PATH_MATCHING_CONFIRMBOX_AUTOCHESS/*static*/, 0); // external return type unresolved
    v17 = call_171;
    var call_178 = Assets.Scripts.GameSystem.CMatchingSystem.SetMatchingConfirmTitle(a0, v17, 0, 0, 1); // external return type unresolved
    var call_181 = VM_00020(a0); // VM call; return arity not inferred here
    var call_186 = Assets.Scripts.GameSystem.CMatchingView.InitAutoChessConfirmBox(v17, call_181, &v3, (v16 == 10)); // external return type unresolved
    goto L622;   // 622
L188:
    if (!v9) goto L197;
    var call_190 = Assets.LuaAdapter.LuaRoot.get_LuaEnv(); // external return type unresolved
    var call_191 = XLua.LuaEnv.NewTable(call_190); // external return type unresolved
    v18 = call_191;
    var call_195 = Assets.LuaAdapter.CUILuaView.Open("AOV.MasterMatch.MasterMatchingConfirm", v18); // external return type unresolved
    goto L622;   // 622
L197:
    if (!v12) goto L202;
    var call_200 = Assets.Scripts.GameSystem.CMatchingSystem.Load2v2ConfirmBoxPanel(a0); // external return type unresolved
    goto L622;   // 622
L202:
    if (!v13) goto L262;
    var call_204 = Assets.Scripts.GameSystem.CUICommonSystem.GetCurrentDeviceIsLow(); // external return type unresolved
    v19 = call_204;
    var call_206 = Utility.VibrateHelper(); // external return type unresolved
    var call_207 = Singleton`1[[Assets.Scripts.UI.OLDSYS_CUIManager.GetInstance(); // external return type unresolved
    var call_209 = Assets.Scripts.UI.OLDSYS_CUIManager.CloseAllFormExceptLobbyAndMatchingTeam(call_207, 1); // external return type unresolved
    var call_213 = Assets.Scripts.GameSystem.CMatchingSystem.OpenSubForm(a0, PATH_MATCHING_CONFIRMBOX/*static*/, 0); // external return type unresolved
    v20 = call_213;
    var call_216 = UnityEngine.Component.get_gameObject(v20); // external return type unresolved
    var call_218 = Utility.FindChild(call_216, "PanelDynamicBG"); // external return type unresolved
    v21 = call_218;
    var call_220 = Singleton`1[[Assets.Scripts.GameSystem.CUICommonSystem.GetInstance(); // external return type unresolved
    var call_227 = Assets.Scripts.GameSystem.CUICommonSystem.LoadHolidayDynamic(call_220, v20, v21, "MatchingConfirmHolidayGuangAnBG", "MatchingConfirmHolidayGuangAnBG", 0, v19); // external return type unresolved
    /*pop*/ call_227;
    var call_231 = UnityEngine.Time.get_frameCount(); // external return type unresolved
    var call_232 = bq.impl.param_wrapper.op_Implicit(call_231); // external return type unresolved
    var call_233 = bq.log.info(SGameLog/*static*/, "加载光暗对决的特殊资源{0}", call_232); // external return type unresolved
    /*pop*/ call_233;
    var call_236 = Assets.Scripts.GameSystem.CMatchingSystem.GetMatchingConfirmBoxHolidayView(0); // external return type unresolved
    v22 = call_236;
    var call_242 = Assets.Scripts.GameSystem.CMatchingSystem.checkTeamLaderGradeMax(a0, v3.roomAttrib.bMapType); // external return type unresolved
    v23 = call_242;
    var call_249 = Assets.Scripts.GameSystem.CMatchingSystem.SetMatchingConfirmTitle(a0, null, 0, 0, 0); // external return type unresolved
    var call_252 = UnityEngine.Object.op_Inequality(v22, null); // external return type unresolved
    if (!call_252) goto L622;
    var call_257 = VM_00020(a0); // VM call; return arity not inferred here
    var call_260 = Assets.Scripts.GameSystem.MatchingConfirmBoxHolidayView.InitHeroCampListInfo(v22, v20, call_257, &v3, v23); // external return type unresolved
    goto L622;   // 622
L262:
    if (!v14) goto L322;
    var call_264 = Assets.Scripts.GameSystem.CUICommonSystem.GetCurrentDeviceIsLow(); // external return type unresolved
    v24 = call_264;
    var call_266 = Utility.VibrateHelper(); // external return type unresolved
    var call_267 = Singleton`1[[Assets.Scripts.UI.OLDSYS_CUIManager.GetInstance(); // external return type unresolved
    var call_269 = Assets.Scripts.UI.OLDSYS_CUIManager.CloseAllFormExceptLobbyAndMatchingTeam(call_267, 1); // external return type unresolved
    var call_273 = Assets.Scripts.GameSystem.CMatchingSystem.OpenSubForm(a0, PATH_MATCHING_CONFIRMBOX/*static*/, 0); // external return type unresolved
    v25 = call_273;
    var call_276 = UnityEngine.Component.get_gameObject(v25); // external return type unresolved
    var call_278 = Utility.FindChild(call_276, "PanelDynamicBG"); // external return type unresolved
    v26 = call_278;
    var call_280 = Singleton`1[[Assets.Scripts.GameSystem.CUICommonSystem.GetInstance(); // external return type unresolved
    var call_287 = Assets.Scripts.GameSystem.CUICommonSystem.LoadHolidayDynamic(call_280, v25, v26, "MatchingConfirmHolidayBossRushBG", "MatchingConfirmHolidayBossRushBG", 0, v24); // external return type unresolved
    /*pop*/ call_287;
    var call_291 = UnityEngine.Time.get_frameCount(); // external return type unresolved
    var call_292 = bq.impl.param_wrapper.op_Implicit(call_291); // external return type unresolved
    var call_293 = bq.log.info(SGameLog/*static*/, "加载BossRush的特殊资源{0}", call_292); // external return type unresolved
    /*pop*/ call_293;
    var call_296 = Assets.Scripts.GameSystem.CMatchingSystem.GetMatchingConfirmBoxHolidayView(0); // external return type unresolved
    v27 = call_296;
    var call_302 = Assets.Scripts.GameSystem.CMatchingSystem.checkTeamLaderGradeMax(a0, v3.roomAttrib.bMapType); // external return type unresolved
    v28 = call_302;
    var call_309 = Assets.Scripts.GameSystem.CMatchingSystem.SetMatchingConfirmTitle(a0, null, 0, 0, 0); // external return type unresolved
    var call_312 = UnityEngine.Object.op_Inequality(v27, null); // external return type unresolved
    if (!call_312) goto L622;
    var call_317 = VM_00020(a0); // VM call; return arity not inferred here
    var call_320 = Assets.Scripts.GameSystem.MatchingConfirmBoxHolidayView.InitHeroCampListInfo(v27, v25, call_317, &v3, v28); // external return type unresolved
    goto L622;   // 622
L322:
    var call_326 = Assets.Scripts.GameSystem.CMatchingSystem.checkTeamLaderGradeMax(a0, v3.roomAttrib.bMapType); // external return type unresolved
    v29 = call_326;
    var call_328 = Assets.Scripts.GameSystem.CUICommonSystem.GetCurrentDeviceIsLow(); // external return type unresolved
    v30 = call_328;
    var call_330 = MonoSingleton`1[[NewbieGuideManager.GetInstance(); // external return type unresolved
    var call_331 = NewbieGuideManager.StopCurrentGuide(call_330); // external return type unresolved
    var call_332 = MonoSingleton`1[[NewbieGuideManager.GetInstance(); // external return type unresolved
    var call_334 = System.Array.Empty(); // external return type unresolved
    var call_335 = NewbieGuideManager.CheckTriggerTime(call_332, 39, call_334); // external return type unresolved
    if (call_335) goto L346;
    if (ignoreAnim/*static*/) goto L346;
    if (!a0.formMultiMatchingIsShowWhenMatchingSuc) goto L346;
    goto L347;   // 347
L346:
L347:
    var call_347 = Singleton`1[[Assets.Scripts.GameSystem.CMatchingSystem.GetInstance(); // external return type unresolved
    var call_348 = Assets.Scripts.GameSystem.CMatchingSystem.GetTeamWindowView(call_347); // external return type unresolved
    v31 = call_348;
    var call_352 = UnityEngine.Object.op_Inequality(v31, null); // external return type unresolved
    if (!call_352) goto L356;
    var call_355 = Assets.Scripts.GameSystem.MatchingTeamWindowViewNew.HideStarProtect(v31); // external return type unresolved
L356:
    if (!call_355) goto L427;
    var call_359 = UnityEngine.Object.op_Inequality(v31, null); // external return type unresolved
    if (!call_359) goto L427;
    var call_363 = UnityEngine.Object.op_Implicit(v31.BGCtrl); // external return type unresolved
    if (!call_363) goto L427;
    var call_368 = UnityEngine.Object.op_Implicit(v31.BGCtrl.DynamicNormalBigBgView); // external return type unresolved
    if (!call_368) goto L427;
    var call_373 = UnityEngine.Component.GetComponentInChildren(v31.BGCtrl.DynamicNormalBigBgView); // external return type unresolved
    var call_375 = UnityEngine.Object.op_Inequality(call_373, null); // external return type unresolved
    if (!call_375) goto L427;
    var call_377 = Singleton`1[[Assets.Scripts.UI.OLDSYS_CUIManager.GetInstance(); // external return type unresolved
    var call_379 = Assets.Scripts.UI.OLDSYS_CUIManager.GetForm(call_377, PATH_MATCHING_MULTI/*static*/); // external return type unresolved
    v32 = call_379;
    var call_383 = Assets.Scripts.GameSystem.MatchingTeamWindowViewNew.LoadMatchConfirmRes(v31, v11); // external return type unresolved
    var call_387 = GameObjectExtension.CustomSetActive(v31.formBlocker, 1); // external return type unresolved
    var call_390 = Assets.Scripts.GameSystem.MatchingTeamWindowViewNew.SetchatListShow(v31, 0); // external return type unresolved
    var call_393 = UnityEngine.Component.get_transform(v31.DynamicVipShareSkinInfoPanel); // external return type unresolved
    var call_395 = ComponentExt.CustomSetActive(call_393, 0); // external return type unresolved
    var call_397 = Assets.Scripts.GameSystem.MatchingTeamWindowViewNew.CloseReturnFlowRewardTips(v31); // external return type unresolved
    var call_399 = Assets.Scripts.GameSystem.MatchingTeamWindowViewNew.CloseFriendApplyInvitePanel(v31); // external return type unresolved
    var call_401 = Assets.Scripts.GameSystem.CMatchingSystem.GetMatchingConfirmBoxHolidayView(0); // external return type unresolved
    v33 = call_401;
    var call_408 = Assets.Scripts.GameSystem.CMatchingSystem.SetMatchingConfirmTitle(a0, null, 0, 0, 0); // external return type unresolved
    var call_411 = UnityEngine.Object.op_Inequality(v33, null); // external return type unresolved
    if (!call_411) goto L420;
    var call_416 = VM_00020(a0); // VM call; return arity not inferred here
    var call_419 = Assets.Scripts.GameSystem.MatchingConfirmBoxHolidayView.InitHeroCampListInfo(v33, v32, call_416, &v3, v29); // external return type unresolved
L420:
    var call_420 = Singleton`1[[Assets.Scripts.GameSystem.CInviteSystem.get_instance(); // external return type unresolved
    var call_422 = Assets.Scripts.GameSystem.CInviteSystem.SwitchClickable(call_420, 0); // external return type unresolved
    var call_425 = CUIAnimSystem.BroadCastAnimEvent("MulltiMatching_ComeToMatchingConfirm", null); // external return type unresolved
    goto L620;   // 620
L427:
    var call_429 = UnityEngine.Object.op_Inequality(v31, null); // external return type unresolved
    if (!call_429) goto L467;
    var call_433 = UnityEngine.Object.op_Implicit(v31.BGCtrl); // external return type unresolved
    if (!call_433) goto L467;
    var call_438 = UnityEngine.Object.op_Implicit(v31.BGCtrl.DynamicNormalBigBgView); // external return type unresolved
    if (!call_438) goto L467;
    var call_443 = UnityEngine.Component.GetComponent(v31.BGCtrl.DynamicNormalBigBgView); // external return type unresolved
    var call_445 = UnityEngine.Object.op_Inequality(call_443, null); // external return type unresolved
    if (call_445) goto L454;
    var call_450 = UnityEngine.Component.GetComponentInChildren(v31.BGCtrl.DynamicNormalBigBgView); // external return type unresolved
    var call_452 = UnityEngine.Object.op_Inequality(call_450, null); // external return type unresolved
    if (!call_452) goto L467;
L454:
    var call_460 = Assets.Scripts.GameSystem.CMatchingSystem.LoadConfirm(a0, v31, v11, v30, v3, v29); // external return type unresolved
    v34 = call_460;
    var call_462 = MonoSingleton`1[[Assets.Scripts.Framework.GameFramework.get_instance(); // external return type unresolved
    var call_464 = UnityEngine.MonoBehaviour.StartCoroutine(call_462, v34); // external return type unresolved
    /*pop*/ call_464;
    goto L620;   // 620
L467:
    var call_467 = Utility.VibrateHelper(); // external return type unresolved
    var call_468 = Singleton`1[[Assets.Scripts.UI.OLDSYS_CUIManager.GetInstance(); // external return type unresolved
    var call_470 = Assets.Scripts.UI.OLDSYS_CUIManager.CloseAllFormExceptLobbyAndMatchingTeam(call_468, 1); // external return type unresolved
    var call_474 = Assets.Scripts.GameSystem.CMatchingSystem.OpenSubForm(a0, PATH_MATCHING_CONFIRMBOX/*static*/, 0); // external return type unresolved
    v35 = call_474;
    var call_477 = UnityEngine.Component.get_gameObject(v35); // external return type unresolved
    var call_479 = Utility.FindChild(call_477, "PanelDynamicBG"); // external return type unresolved
    v36 = call_479;
    if (!v11) goto L494;
    var call_483 = Singleton`1[[Assets.Scripts.GameSystem.CUICommonSystem.GetInstance(); // external return type unresolved
    var call_490 = Assets.Scripts.GameSystem.CUICommonSystem.LoadMiniRaceDynamic(call_483, v35, v36, "MiniRaceMatching/MatchingConfirmHoliday", "MatchingConfirmHolidayBG", 0, v30); // external return type unresolved
    var call_492 = Assets.Scripts.GameSystem.CMatchingSystem.SwitchMiniRaceBgm(1); // external return type unresolved
    goto L617;   // 617
L494:
    if (!v13) goto L512;
    var call_496 = Singleton`1[[Assets.Scripts.GameSystem.CUICommonSystem.GetInstance(); // external return type unresolved
    var call_503 = Assets.Scripts.GameSystem.CUICommonSystem.LoadHolidayDynamic(call_496, v35, v36, "MatchingConfirmHolidayGuangAnBG", "MatchingConfirmHolidayGuangAnBG", 0, v30); // external return type unresolved
    /*pop*/ call_503;
    var call_507 = UnityEngine.Time.get_frameCount(); // external return type unresolved
    var call_508 = bq.impl.param_wrapper.op_Implicit(call_507); // external return type unresolved
    var call_509 = bq.log.info(SGameLog/*static*/, "加载光暗对决的特殊资源{0}", call_508); // external return type unresolved
    /*pop*/ call_509;
    goto L617;   // 617
L512:
    var call_514 = bq.log.info(SGameLog/*static*/, "[CMatchingSystem] 这里开始加载氛围资源"); // external return type unresolved
    /*pop*/ call_514;
    var call_516 = Singleton`1[[Assets.Scripts.GameSystem.CUICommonSystem.GetInstance(); // external return type unresolved
    var call_517 = Assets.Scripts.GameSystem.CUICommonSystem.GetTinyAppID(call_516); // external return type unresolved
    v37 = call_517;
    var call_519 = Singleton`1[[Assets.Scripts.GameSystem.CUICommonSystem.GetInstance(); // external return type unresolved
    var call_520 = Assets.Scripts.GameSystem.CUICommonSystem.GetHolidayFallbackID(call_519); // external return type unresolved
    v38 = call_520;
    if (v37 <= 2000) goto L528;
    if (v37 < 100000) goto L532;
L528:
    goto L533;   // 533
L532:
L533:
    if (!1) goto L565;
    v0.m_ullEndTime = v35;
    var call_539 = VM_00020(a0); // VM call; return arity not inferred here
    v0.m_ullStartTime = call_539;
    v0.FPSMode = v3;
    v0.gameContext = v29;
    v39 = new System.Action..ctor(v0, 17);
    var call_551 = Singleton`1[[Assets.Scripts.GameSystem.CUICommonSystem.GetInstance(); // external return type unresolved
    var call_562 = Assets.Scripts.GameSystem.CUICommonSystem.TryLoadHolidayTinyResource(call_551, v35, v36, "MatchingConfirmHolidayBG", "MatchingConfirmHolidayBG", 0, v30, v39, v39, 1, v39); // external return type unresolved
    /*pop*/ call_562;
    goto L617;   // 617
L565:
    var call_567 = bq.log.info(SGameLog/*static*/, "[CMatchingSystem] 非小应用模式，使用传统加载方式"); // external return type unresolved
    /*pop*/ call_567;
    var call_569 = Singleton`1[[Assets.Scripts.GameSystem.CUICommonSystem.GetInstance(); // external return type unresolved
    var call_576 = Assets.Scripts.GameSystem.CUICommonSystem.LoadHolidayDynamic(call_569, v35, v36, "MatchingConfirmHolidayBG", "MatchingConfirmHolidayBG", 0, v30); // external return type unresolved
    /*pop*/ call_576;
    var call_583 = Assets.Scripts.GameSystem.CMatchingSystem.SetMatchingConfirmTitle(a0, null, 0, 0, 0); // external return type unresolved
    var call_585 = Assets.Scripts.GameSystem.CMatchingSystem.GetMatchingConfirmBoxHolidayView(0); // external return type unresolved
    v40 = call_585;
    var call_591 = UnityEngine.Object.op_Inequality(v40, null); // external return type unresolved
    var call_592 = bq.impl.param_wrapper.op_Implicit(call_591); // external return type unresolved
    var call_593 = bq.log.info(SGameLog/*static*/, "[CMatchingSystem] GetMatchingConfirmBoxHolidayView返回: {0}", call_592); // external return type unresolved
    /*pop*/ call_593;
    var call_597 = UnityEngine.Object.op_Inequality(v40, null); // external return type unresolved
    if (!call_597) goto L617;
    var call_601 = bq.log.info(SGameLog/*static*/, "[CMatchingSystem] 准备调用InitHeroCampListInfo"); // external return type unresolved
    /*pop*/ call_601;
    /*pop*/ new System.Diagnostics.StackTrace..ctor(1);
    var call_609 = VM_00020(a0); // VM call; return arity not inferred here
    var call_612 = Assets.Scripts.GameSystem.MatchingConfirmBoxHolidayView.InitHeroCampListInfo(v40, v35, call_609, &v3, v29); // external return type unresolved
    var call_615 = bq.log.info(SGameLog/*static*/, "[CMatchingSystem] InitHeroCampListInfo调用完成"); // external return type unresolved
    /*pop*/ call_615;
L617:
    var call_619 = CUIAnimSystem.BroadCastAnimEvent("MatchingConfirm_Come", null); // external return type unresolved
L620:
    var call_621 = Assets.Scripts.GameSystem.CMatchingSystem.SwitchHolidayBgm(v11); // external return type unresolved
L622:
    var call_623 = Assets.Scripts.GameSystem.CMatchingSystem.ProcessLingBaoMatchSpecialStatus(a0); // external return type unresolved
L624:
    var call_624 = UnityEngine.Time.get_realtimeSinceStartupAsDouble(); // external return type unresolved
    v5 = (call_624 - v1);
    var call_628 = Singleton`1[[ApolloDataReport.get_instance(); // external return type unresolved
    var call_635 = ApolloDataReport.CostReportAndProfiler(call_628, v2, (v5 * 1000.0), 0); // external return type unresolved
    var call_636 = Assets.Scripts.GameSystem.CUICommonSystem.GetCurrentDeviceIsLow(); // external return type unresolved
    var call_637 = ResCore.DLC.DLCDownloaderMgrImp.get_instance(); // external return type unresolved
    var call_640 = Assets.Scripts.GameSystem.DLCDowloanderMgrExten.IsTypedDLCDownload(call_637, Holiday/*static*/, 0); // external return type unresolved
    v41 = call_640;
    if (!((call_636 == 0) & v41)) goto L677;
    var call_648 = Assets.Scripts.GameSystem.CMatchingSystem.GetMatchingConfirmBoxHolidayView(0); // external return type unresolved
    v42 = call_648;
    v43 = null;
    var call_654 = UnityEngine.Object.op_Inequality(v42, null); // external return type unresolved
    if (!call_654) goto L665;
    v43 = v42.HeroSelectTransition;
    var call_662 = bq.impl.param_wrapper.op_Implicit(v43); // external return type unresolved
    var call_663 = bq.log.info(SGameLog/*static*/, "[HeroSelectTransition] 确认界面获取的 heroSelectTransition = {0}", call_662); // external return type unresolved
    /*pop*/ call_663;
L665:
    var call_666 = System.String.IsNullOrEmpty(v43); // external return type unresolved
    if (call_666) goto L677;
    &&v44 ▸ default(Assets.Scripts.UI.stUIEventParams);
    &v44.tagStr = v43;
    var call_673 = Singleton`1[[Assets.Scripts.UI.CUIEventManager.GetInstance(); // external return type unresolved
    var call_676 = Assets.Scripts.UI.CUIEventManager.DispatchUIEvent(call_673, -908513575, v44); // external return type unresolved
L677:
return;
