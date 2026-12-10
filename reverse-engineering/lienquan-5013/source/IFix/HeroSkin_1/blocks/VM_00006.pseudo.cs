// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Assets.Scripts.GameSystem.CLiveEventSystem::FinishIntroVideo()
// ──────────────────────────────────────────────────────────
// block 6 · 62 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_2 = bq.TsHotfixCommonHelper.CheckNeedHot(25224); // external return type unresolved
    if (!call_2) goto L13;
    var call_8 = bq.TsHotfixCommonHelper.TryExecuteHotUpdateUnsafe(25224, &v1, &v2, a0); // external return type unresolved
    if (!call_8) goto L13;
    if (!v1) goto L13;
return;
L13:
    var call_13 = Singleton`1[[Assets.Scripts.GameSystem.CRoleInfoManager.GetInstance(); // external return type unresolved
    var call_14 = Assets.Scripts.GameSystem.CRoleInfoManager.GetMasterRoleInfo(call_13); // external return type unresolved
    v0 = call_14;
    if (!v0) goto L48;
    var call_21 = bq.ccs.get_settings_value_bool("LiveEventSystem.UseServerPlayedFlag", 0, 0); // external return type unresolved
    if (!call_21) goto L33;
    var call_27 = Assets.Scripts.GameSystem.CRoleInfo.SetClientBits(v0, 180, 1, 1); // external return type unresolved
    var call_30 = bq.log.info(SGameLog/*static*/, "[LiveEvent][IFix] FinishIntroVideo: persisted played flag to server bits"); // external return type unresolved
    /*pop*/ call_30;
    goto L52;   // 52
L33:
    var call_34 = VM_00005(v0); // VM call; return arity not inferred here
    v3 = call_34;
    var call_37 = System.UInt64.ToString(&v3); // external return type unresolved
    var call_39 = System.String.Concat(call_37, "_LiveEventVideo_Anniversary10"); // external return type unresolved
    var call_41 = UnityEngine.PlayerPrefs.SetInt(call_39, 1); // external return type unresolved
    var call_42 = UnityEngine.PlayerPrefs.Save(); // external return type unresolved
    var call_45 = bq.log.info(SGameLog/*static*/, "[LiveEvent][IFix] FinishIntroVideo: persisted played flag to local prefs"); // external return type unresolved
    /*pop*/ call_45;
    goto L52;   // 52
L48:
    var call_50 = bq.log.error(SGameLog/*static*/, "[LiveEvent] FinishIntroVideo: roleInfo is null, played flag NOT persisted"); // external return type unresolved
    /*pop*/ call_50;
L52:
    var call_53 = FEvent.BroadCastEvent(LOBBY_INTRO_VIDEO_FINISHED/*static*/); // external return type unresolved
    var call_57 = VM_00004(a0); // VM call; return arity not inferred here
    var call_58 = bq.impl.param_wrapper.op_Implicit(call_57); // external return type unresolved
    var call_59 = bq.log.info(SGameLog/*static*/, "[LiveEvent][IFix] FinishIntroVideo done, HasRealPlayedIntroVideo = {0}", call_58); // external return type unresolved
    /*pop*/ call_59;
return;
