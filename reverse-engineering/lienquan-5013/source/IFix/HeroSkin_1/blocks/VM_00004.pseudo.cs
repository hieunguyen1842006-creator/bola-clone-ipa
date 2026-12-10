// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Assets.Scripts.GameSystem.CLiveEventSystem::get_HasRealPlayedIntroVideo()
// ──────────────────────────────────────────────────────────
// block 4 · 60 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_4 = bq.ccs.get_settings_value_bool("LobbyLiveEventVideo.ForcePlayed", 0, 0); // external return type unresolved
    if (!call_4) goto L12;
    var call_8 = bq.log.info(SGameLog/*static*/, "[LiveEvent] HasPlayedIntroVideo: force played by cloud ctrl"); // external return type unresolved
    /*pop*/ call_8;
return 1;
L12:
    var call_12 = Singleton`1[[Assets.Scripts.GameSystem.CRoleInfoManager.GetInstance(); // external return type unresolved
    var call_13 = Assets.Scripts.GameSystem.CRoleInfoManager.GetMasterRoleInfo(call_12); // external return type unresolved
    v0 = call_13;
    if (v0) goto L23;
    var call_19 = bq.log.info(SGameLog/*static*/, "[LiveEvent] HasPlayedIntroVideo: roleInfo is null, return false"); // external return type unresolved
    /*pop*/ call_19;
return 0;
L23:
    var call_26 = bq.ccs.get_settings_value_bool("LiveEventSystem.UseServerPlayedFlag", 0, 0); // external return type unresolved
    if (!call_26) goto L40;
    var call_30 = Assets.Scripts.GameSystem.CRoleInfo.IsClientBitsSet(v0, 180); // external return type unresolved
    v2 = call_30;
    var call_35 = bq.impl.param_wrapper.op_Implicit(v2); // external return type unresolved
    var call_36 = bq.log.info(SGameLog/*static*/, "[LiveEvent][IFix] HasRealPlayedIntroVideo: server bits played={0}", call_35); // external return type unresolved
    /*pop*/ call_36;
return v2;
L40:
    var call_41 = VM_00005(v0); // VM call; return arity not inferred here
    v3 = call_41;
    var call_44 = System.UInt64.ToString(&v3); // external return type unresolved
    var call_46 = System.String.Concat(call_44, "_LiveEventVideo_Anniversary10"); // external return type unresolved
    var call_48 = UnityEngine.PlayerPrefs.GetInt(call_46, 0); // external return type unresolved
    v1 = (call_48 >u 0);
    var call_55 = bq.impl.param_wrapper.op_Implicit(v1); // external return type unresolved
    var call_56 = bq.log.info(SGameLog/*static*/, "[LiveEvent][IFix] HasRealPlayedIntroVideo: local prefs played={0}", call_55); // external return type unresolved
    /*pop*/ call_56;
return v1;
