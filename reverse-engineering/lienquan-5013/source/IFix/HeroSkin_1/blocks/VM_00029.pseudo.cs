// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Assets.Scripts.GameSystem.PVELoadingView::OnEnter()
// ──────────────────────────────────────────────────────────
// block 29 · 649 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_2 = bq.TsHotfixCommonHelper.CheckNeedHot(5968); // external return type unresolved
    if (!call_2) goto L13;
    var call_8 = bq.TsHotfixCommonHelper.TryExecuteHotUpdateUnsafe(5968, &v11, &v12, a0); // external return type unresolved
    if (!call_8) goto L13;
    if (!v11) goto L13;
return;
L13:
    var call_15 = bq.log.info(SGameLog/*static*/, "[PVELoadingView] OnEnter"); // external return type unresolved
    /*pop*/ call_15;
    var call_20 = Assets.LuaAdapter.LuaInteraction.CallStatic("AOV.Career.CareerSys", "SetIsClickJumpTo", 0); // external return type unresolved
    var call_24 = UnityEngine.Object.op_Equality(a0.mLoadingEffect, null); // external return type unresolved
    if (!call_24) goto L51;
    var call_28 = UnityEngine.Component.get_transform(a0.form); // external return type unresolved
    var call_30 = UnityEngine.Transform.Find(call_28, "LowerBg/ProgressBar/Fill Area/Fill/Image"); // external return type unresolved
    v13 = call_30;
    var call_34 = UnityEngine.Object.op_Inequality(v13, null); // external return type unresolved
    if (!call_34) goto L40;
    var call_38 = UnityEngine.Component.GetComponent(v13); // external return type unresolved
    a0.mLoadingEffect = call_38;
L40:
    var call_42 = UnityEngine.Component.get_gameObject(a0.mLoadingEffect); // external return type unresolved
    var call_43 = Singleton`1[[Assets.Scripts.GameLogic.BattleLogic.get_instance(); // external return type unresolved
    var call_44 = Assets.Scripts.GameLogic.BattleLogic.IsNewbieGuideLevel11(call_43); // external return type unresolved
    if (!call_44) goto L49;
    var call_46 = Singleton`1[[Assets.Scripts.GameLogic.CBattleGuideManager.get_instance(); // external return type unresolved
    var call_47 = Assets.Scripts.GameLogic.CBattleGuideManager.IsCombinedNewbieGuide(call_46); // external return type unresolved
    goto L50;   // 50
L49:
L50:
    var call_50 = GameObjectExtension.CustomSetActive(call_47, 0); // external return type unresolved
L51:
    var call_54 = UnityEngine.Object.op_Equality(a0.mFillbar, null); // external return type unresolved
    if (!call_54) goto L70;
    var call_58 = UnityEngine.Component.get_transform(a0.form); // external return type unresolved
    var call_60 = UnityEngine.Transform.Find(call_58, "LowerBg/ProgressBar/Fill Area/Fill"); // external return type unresolved
    v14 = call_60;
    var call_64 = UnityEngine.Object.op_Inequality(v14, null); // external return type unresolved
    if (!call_64) goto L70;
    var call_68 = UnityEngine.Component.GetComponent(v14); // external return type unresolved
    a0.mFillbar = call_68;
L70:
    var call_70 = Singleton`1[[Assets.Scripts.GameLogic.BattleLogic.GetInstance(); // external return type unresolved
    var call_71 = Assets.Scripts.GameLogic.BattleLogic.GetCurLvelContext(call_70); // external return type unresolved
    v0 = call_71;
    v1 = 0;
    v2 = "";
    v3 = 0;
    if (!v0) goto L168;
    if (v0.GameType !=u 2) goto L166;
    if (v0.iLevelID !=u 1) goto L96;
    v1 = 1;
    var call_91 = Singleton`1[[CTextManager.GetInstance(); // external return type unresolved
    var call_93 = CTextManager.GetText(call_91, "loadingtips_Tutorial_1"); // external return type unresolved
    v2 = call_93;
    goto L168;   // 168
L96:
    if (v0.iLevelID !=u 3) goto L107;
    v1 = 2;
    var call_102 = Singleton`1[[CTextManager.GetInstance(); // external return type unresolved
    var call_104 = CTextManager.GetText(call_102, "loadingtips_Tutorial_2"); // external return type unresolved
    v2 = call_104;
    goto L168;   // 168
L107:
    if (v0.iLevelID == 8) goto L115;
    if (v0.iLevelID !=u 2013) goto L122;
L115:
    v1 = 3;
    var call_117 = Singleton`1[[CTextManager.GetInstance(); // external return type unresolved
    var call_119 = CTextManager.GetText(call_117, "loadingtips_Tutorial_3"); // external return type unresolved
    v2 = call_119;
    goto L168;   // 168
L122:
    if (v0.iLevelID == 6) goto L134;
    if (v0.iLevelID == 2011) goto L134;
    if (v0.iLevelID !=u 2012) goto L141;
L134:
    v1 = 4;
    var call_136 = Singleton`1[[CTextManager.GetInstance(); // external return type unresolved
    var call_138 = CTextManager.GetText(call_136, "loadingtips_Tutorial_4"); // external return type unresolved
    v2 = call_138;
    goto L168;   // 168
L141:
    if (v0.iLevelID == 7) goto L149;
    if (v0.iLevelID !=u 9) goto L154;
L149:
    v1 = 5;
    v3 = 1;
    goto L168;   // 168
L154:
    if (v0.iLevelID !=u 2010) goto L163;
    v1 = 6;
    v2 = Empty/*static*/;
    goto L168;   // 168
L163:
    v1 = 1;
    goto L168;   // 168
L166:
    v1 = 1;
L168:
    v4 = a0.form.m_formWidgets[5];
    var call_176 = GameObjectExtension.CustomSetActive(v4, 0); // external return type unresolved
    var call_182 = UnityEngine.GameObject.GetComponent(a0.form.m_formWidgets[1]); // external return type unresolved
    var call_185 = Assets.Scripts.GameSystem.PVELoadingView.GenerateRandomPveLoadingTips(a0, v1); // external return type unresolved
    var call_186 = UnityEngine.UI.Text.set_text(call_182, call_185); // external return type unresolved
    var call_189 = Assets.Scripts.GameSystem.LoadingView.OnSetProgress(a0, 0f); // external return type unresolved
    v5 = a0.form.m_formWidgets[4];
    v6 = null;
    if (v1 == 5) goto L221;
    var call_206 = System.String.Format("{0}{1}{2}", "ISPDiff/", "Dynamic/Loading/LoadingNotice", (object)v1); // external return type unresolved
    v6 = call_206;
    var call_208 = ResCore.CResourceManager.get_instance(); // external return type unresolved
    var call_213 = ResCore.CResourceManager.IsResourceFileReady(call_208, v6, 0, 0, null); // external return type unresolved
    if (call_213) goto L226;
    var call_218 = System.String.Format("{0}{1}", "UGUI/Form/System/", "PvE/Adv/HeroTrainingCamp"); // external return type unresolved
    v6 = call_218;
    goto L226;   // 226
L221:
    var call_224 = System.String.Format("{0}{1}", "UGUI/Form/System/", "PvE/Adv/HeroTrainingCamp"); // external return type unresolved
    v6 = call_224;
L226:
    var call_226 = Singleton`1[[Assets.Scripts.GameLogic.CBattleGuideManager.get_instance(); // external return type unresolved
    var call_229 = Assets.Scripts.GameLogic.CBattleGuideManager.isTrainCampLevel(call_226, v0.iLevelID); // external return type unresolved
    v7 = call_229;
    var call_231 = Singleton`1[[Assets.Scripts.GameLogic.BattleLogic.get_instance(); // external return type unresolved
    var call_232 = Assets.Scripts.GameLogic.BattleLogic.IsNewbieGuideLevel11(call_231); // external return type unresolved
    if (!call_232) goto L237;
    var call_234 = Singleton`1[[Assets.Scripts.GameLogic.CBattleGuideManager.get_instance(); // external return type unresolved
    var call_235 = Assets.Scripts.GameLogic.CBattleGuideManager.IsCombinedNewbieGuide(call_234); // external return type unresolved
    goto L238;   // 238
L237:
L238:
    if (!(0 | v7)) goto L243;
    v6 = "ISPDiff/Dynamic/Loading/NewbieGuideLevel11";
L243:
    var call_245 = UnityEngine.Component.get_transform(a0.form); // external return type unresolved
    var call_247 = UnityEngine.Transform.Find(call_245, "ImgCDN"); // external return type unresolved
    v8 = call_247;
    var call_249 = Kyrios.KyriosFramework.get_hostLogic(); // external return type unresolved
    var call_250 = VM_00030(call_249); // VM call; return arity not inferred here
    v9 = call_250.CaptainId;
    var call_253 = Assets.Scripts.Framework.GameDataMgr.get_heroDatabin(); // external return type unresolved
    var call_255 = NucleusDrive.DataCenter.Table.Generic.KeyValueDataMap`2[[System.UInt32.GetDataByKey(call_253, v9); // external return type unresolved
    v10 = call_255;
    var call_259 = UnityEngine.Object.op_Inequality(v8, null); // external return type unresolved
    if (!call_259) goto L265;
    var call_262 = UnityEngine.Component.get_gameObject(v8); // external return type unresolved
    var call_264 = GameObjectExtension.CustomSetActive(call_262, 0); // external return type unresolved
L265:
    if (!v10) goto L295;
    if (!v10.bIsTrainUse) goto L295;
    if (v1 !=u 5) goto L295;
    var call_275 = UnityEngine.Object.op_Inequality(v8, null); // external return type unresolved
    if (!call_275) goto L433;
    var call_278 = UnityEngine.Component.get_gameObject(v8); // external return type unresolved
    var call_280 = GameObjectExtension.CustomSetActive(call_278, 1); // external return type unresolved
    var call_282 = UnityEngine.Component.GetComponent(v8); // external return type unresolved
    v15 = call_282;
    var call_286 = UnityEngine.Object.op_Inequality(v15, null); // external return type unresolved
    if (!call_286) goto L433;
    var call_288 = Singleton`1[[Assets.Scripts.GameSystem.CDNSystem.get_instance(); // external return type unresolved
    var call_293 = Assets.Scripts.GameSystem.CDNSystem.SetImageWithPicture(call_288, v10.szHeroTrainDrawPicName, 7, v15); // external return type unresolved
    goto L433;   // 433
L295:
    var call_298 = bq.impl.param_wrapper.op_Implicit(bannerPath/*static*/); // external return type unresolved
    var call_299 = bq.log.info(SGameLog/*static*/, "[PVELoadingView][OnEnter] current banner path = {0}", call_298); // external return type unresolved
    /*pop*/ call_299;
    if (!v0) goto L344;
    if (v0.iLevelID == 2011) goto L311;
    if (v0.iLevelID !=u 2012) goto L344;
L311:
    var call_312 = System.String.IsNullOrEmpty(bannerPath/*static*/); // external return type unresolved
    if (call_312) goto L344;
    var call_316 = bq.log.info(SGameLog/*static*/, "[PVELoadingView][OnEnter][加载Banner] 训练营凯撒魔龙模式 - 加载itop"); // external return type unresolved
    /*pop*/ call_316;
    var call_320 = UnityEngine.Object.op_Inequality(v8, null); // external return type unresolved
    if (!call_320) goto L341;
    var call_323 = UnityEngine.Component.get_gameObject(v8); // external return type unresolved
    var call_325 = GameObjectExtension.CustomSetActive(call_323, 1); // external return type unresolved
    var call_328 = UnityEngine.Object.op_Inequality(v5, null); // external return type unresolved
    if (!call_328) goto L341;
    var call_331 = UnityEngine.GameObject.GetComponent(v5); // external return type unresolved
    var call_333 = UnityEngine.Object.op_Equality(call_331, null); // external return type unresolved
    if (!call_333) goto L341;
    var call_336 = UnityEngine.GameObject.AddComponent(v5); // external return type unresolved
    /*pop*/ call_336;
    var call_340 = GameObjectExtension.CustomSetActive(v5, 0); // external return type unresolved
L341:
    var call_342 = Assets.Scripts.GameSystem.PVELoadingView.LoadDynamicPic(bannerPath/*static*/); // external return type unresolved
    goto L433;   // 433
L344:
    var call_346 = bq.log.info(SGameLog/*static*/, "[PVELoadingView][OnEnter][加载Banner] 其他模式 - 加载prefab"); // external return type unresolved
    /*pop*/ call_346;
    var call_348 = ResCore.CResourceManager.get_instance(); // external return type unresolved
    var call_357 = ResCore.CResourceManager.GetResource(call_348, v6, typeof(UnityEngine.GameObject), 4, 0, 0, 1, 0); // external return type unresolved
    v16 = (call_357.m_content as UnityEngine.GameObject);
    var call_363 = UnityEngine.Object.op_Inequality(v16, null); // external return type unresolved
    if (!call_363) goto L417;
    var call_365 = Singleton`1[[Assets.Scripts.GameLogic.BattleLogic.get_instance(); // external return type unresolved
    var call_366 = Assets.Scripts.GameLogic.BattleLogic.IsNewbieGuideLevel11(call_365); // external return type unresolved
    if (!((call_366 == 0) & v7)) goto L383;
    var call_374 = Utility.FindChild(v16, "txt"); // external return type unresolved
    v18 = call_374;
    var call_378 = UnityEngine.Object.op_Inequality(v18, null); // external return type unresolved
    if (!call_378) goto L383;
    var call_382 = GameObjectExtension.CustomSetActive(v18, 0); // external return type unresolved
L383:
    var call_384 = Assets.Scripts.UI.UIUtility.Instantiate(v16); // external return type unresolved
    var call_388 = Assets.Scripts.GameSystem.CUICommonSystem.InitializeChildTextComponent(call_384, a0.form); // external return type unresolved
    var call_390 = UnityEngine.GameObject.get_transform(call_388); // external return type unresolved
    var call_392 = UnityEngine.GameObject.get_transform(v5); // external return type unresolved
    var call_393 = UnityEngine.Transform.SetParent(call_390, call_392); // external return type unresolved
    var call_394 = UnityEngine.GameObject.get_transform(call_393); // external return type unresolved
    v17 = (call_394 as UnityEngine.RectTransform);
    var call_399 = UnityEngine.Object.op_Inequality(v17, null); // external return type unresolved
    if (!call_399) goto L433;
    var call_402 = UnityEngine.Vector2.get_zero(); // external return type unresolved
    var call_403 = UnityEngine.RectTransform.set_anchorMin(v17, call_402); // external return type unresolved
    var call_405 = UnityEngine.Vector2.get_one(); // external return type unresolved
    var call_406 = UnityEngine.RectTransform.set_anchorMax(v17, call_405); // external return type unresolved
    var call_408 = UnityEngine.Vector3.get_one(); // external return type unresolved
    var call_409 = UnityEngine.Transform.set_localScale(v17, call_408); // external return type unresolved
    var call_411 = UnityEngine.Vector2.get_zero(); // external return type unresolved
    var call_412 = UnityEngine.RectTransform.set_offsetMin(v17, call_411); // external return type unresolved
    var call_414 = UnityEngine.Vector2.get_zero(); // external return type unresolved
    var call_415 = UnityEngine.RectTransform.set_offsetMax(v17, call_414); // external return type unresolved
    goto L433;   // 433
L417:
    var call_419 = UnityEngine.Object.op_Inequality(v5, null); // external return type unresolved
    if (!call_419) goto L433;
    var call_422 = UnityEngine.GameObject.GetComponent(v5); // external return type unresolved
    var call_424 = UnityEngine.Object.op_Equality(call_422, null); // external return type unresolved
    if (!call_424) goto L433;
    var call_427 = UnityEngine.GameObject.AddComponent(v5); // external return type unresolved
    var call_430 = GameObjectExtension.CustomSetActive(v5, 1); // external return type unresolved
    var call_432 = Assets.Scripts.UI.ImageExtension.SetSprite(call_430, v6); // external return type unresolved
L433:
    if (!v3) goto L644;
    var call_437 = GameObjectExtension.CustomSetActive(v4, 1); // external return type unresolved
    var call_439 = UnityEngine.GameObject.get_transform(v4); // external return type unresolved
    var call_441 = UnityEngine.Transform.Find(call_439, "Condition1"); // external return type unresolved
    v19 = call_441;
    var call_444 = UnityEngine.GameObject.get_transform(v4); // external return type unresolved
    var call_446 = UnityEngine.Transform.Find(call_444, "Condition2"); // external return type unresolved
    v20 = call_446;
    var call_450 = UnityEngine.Object.op_Inequality(v19, null); // external return type unresolved
    if (!call_450) goto L644;
    var call_454 = UnityEngine.Object.op_Inequality(v20, null); // external return type unresolved
    if (!call_454) goto L644;
    var call_457 = UnityEngine.Component.get_gameObject(v19); // external return type unresolved
    var call_459 = GameObjectExtension.CustomSetActive(call_457, 0); // external return type unresolved
    var call_461 = UnityEngine.Component.get_gameObject(v20); // external return type unresolved
    var call_463 = GameObjectExtension.CustomSetActive(call_461, 0); // external return type unresolved
    v21 = 8;
    var call_466 = Assets.Scripts.Framework.GameDataMgr.get_globalInfoDatabin(); // external return type unresolved
    var call_468 = NucleusDrive.DataCenter.Table.Generic.KeyValueDataMap`2[[System.UInt32.GetDataByKey(call_466, 264); // external return type unresolved
    v22 = call_468;
    if (!v22) goto L475;
    v21 = v22.dwConfValue;
L475:
    var call_475 = Singleton`1[[Assets.Scripts.GameSystem.CRoleInfoManager.GetInstance(); // external return type unresolved
    var call_476 = Assets.Scripts.GameSystem.CRoleInfoManager.GetMasterRoleInfo(call_475); // external return type unresolved
    var call_477 = Assets.Scripts.GameSystem.CRoleInfo.get_PvpLevel(call_476); // external return type unresolved
    v23 = call_477;
    if (v23 <u v21) goto L577;
    if (a0.trainingTimes <= 0) goto L577;
    var call_487 = UnityEngine.Component.get_gameObject(v20); // external return type unresolved
    var call_489 = GameObjectExtension.CustomSetActive(call_487, 1); // external return type unresolved
    var call_492 = UnityEngine.Transform.Find(v20, "TxtTitle"); // external return type unresolved
    v24 = call_492;
    var call_496 = UnityEngine.Transform.Find(v20, "TxtDescription"); // external return type unresolved
    v25 = call_496;
    var call_500 = UnityEngine.Transform.Find(v20, "MiddleImg"); // external return type unresolved
    v26 = call_500;
    var call_503 = Assets.Scripts.Framework.DatabinTable`2[[ResData.ResTrainLoadingConfig.get_count(trainLoadingCfgDatabin/*static*/); // external return type unresolved
    v27 = call_503;
    v28 = new System.Random..ctor();
    var call_510 = System.Random.Next(v28, 1, v27); // external return type unresolved
    v29 = call_510;
    v30 = 0;
    goto L527;   // 527
L515:
    var call_518 = System.Random.Next(v28, 1, v27); // external return type unresolved
    v29 = call_518;
    v30 = (v30 + 1);
    if (v30 > 1000) goto L534;
L527:
    if (a0.lastRandomId !=u v29) goto L534;
    if (v27 > 1) goto L515;
L534:
    a0.lastRandomId = v29;
    var call_539 = Assets.Scripts.Framework.DatabinTable`2[[ResData.ResTrainLoadingConfig.GetDataByIndex(trainLoadingCfgDatabin/*static*/, v29); // external return type unresolved
    v31 = call_539;
    var call_543 = UnityEngine.Object.op_Inequality(v24, null); // external return type unresolved
    if (!call_543) goto L644;
    var call_547 = UnityEngine.Object.op_Inequality(v25, null); // external return type unresolved
    if (!call_547) goto L644;
    var call_551 = UnityEngine.Object.op_Inequality(v26, null); // external return type unresolved
    if (!call_551) goto L644;
    var call_554 = UnityEngine.Component.GetComponent(v24); // external return type unresolved
    var call_555 = Singleton`1[[CTextManager.get_instance(); // external return type unresolved
    var call_558 = CTextManager.GetText(call_555, v31.szLoadingTitle); // external return type unresolved
    var call_559 = UnityEngine.UI.Text.set_text(call_554, call_558); // external return type unresolved
    var call_561 = UnityEngine.Component.GetComponent(v25); // external return type unresolved
    var call_562 = Singleton`1[[CTextManager.get_instance(); // external return type unresolved
    var call_565 = CTextManager.GetText(call_562, v31.szLoadingDesc); // external return type unresolved
    var call_566 = UnityEngine.UI.Text.set_text(call_561, call_565); // external return type unresolved
    var call_568 = UnityEngine.Component.GetComponent(v26); // external return type unresolved
    var call_572 = System.String.Concat(s_Sprite_System_Newbie_Dir/*static*/, v31.szLoadingPic); // external return type unresolved
    var call_575 = Assets.Scripts.UI.ImageExtension.SetSprite(call_568, call_572, 1, 0); // external return type unresolved
    goto L644;   // 644
L577:
    if (v23 <u v21) goto L586;
    a0.trainingTimes = (a0.trainingTimes + 1);
L586:
    var call_587 = UnityEngine.Component.get_gameObject(v19); // external return type unresolved
    var call_589 = GameObjectExtension.CustomSetActive(call_587, 1); // external return type unresolved
    /*pop*/ v10.szImagePath;
    v32 = v10.szName;
    v33 = v10.szHeroTitle;
    v34 = v10.szHeroWarmTips;
    var call_604 = UnityEngine.Transform.Find(v19, "TxtContainer/TxtName"); // external return type unresolved
    v35 = call_604;
    var call_608 = UnityEngine.Transform.Find(v19, "TxtContainer/TxtTitle"); // external return type unresolved
    v36 = call_608;
    var call_612 = UnityEngine.Transform.Find(v19, "TxtDescription"); // external return type unresolved
    v37 = call_612;
    var call_616 = UnityEngine.Object.op_Inequality(v35, null); // external return type unresolved
    if (!call_616) goto L644;
    var call_620 = UnityEngine.Object.op_Inequality(v36, null); // external return type unresolved
    if (!call_620) goto L644;
    var call_624 = UnityEngine.Object.op_Inequality(v37, null); // external return type unresolved
    if (!call_624) goto L644;
    var call_627 = UnityEngine.Component.GetComponent(v35); // external return type unresolved
    var call_628 = Singleton`1[[CTextManager.get_instance(); // external return type unresolved
    var call_630 = CTextManager.GetText(call_628, v32); // external return type unresolved
    var call_631 = UnityEngine.UI.Text.set_text(call_627, call_630); // external return type unresolved
    var call_633 = UnityEngine.Component.GetComponent(v36); // external return type unresolved
    var call_634 = Singleton`1[[CTextManager.get_instance(); // external return type unresolved
    var call_636 = CTextManager.GetText(call_634, v33); // external return type unresolved
    var call_637 = UnityEngine.UI.Text.set_text(call_633, call_636); // external return type unresolved
    var call_639 = UnityEngine.Component.GetComponent(v37); // external return type unresolved
    var call_640 = Singleton`1[[CTextManager.get_instance(); // external return type unresolved
    var call_642 = CTextManager.GetText(call_640, v34); // external return type unresolved
    var call_643 = UnityEngine.UI.Text.set_text(call_639, call_642); // external return type unresolved
L644:
    var call_647 = Assets.Scripts.GameSystem.PVELoadingView.SetNewbeeTips(a0, v3, v2); // external return type unresolved
return;
