// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Assets.Scripts.GameSystem.VoiceSys::JoinRoom(System.String)
// ──────────────────────────────────────────────────────────
// block 36 · 21 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_3 = Assets.Scripts.GameSystem.VoiceSys.FindVoiceRoom(a0, a1); // external return type unresolved
    v0 = call_3;
    if (v0) goto L15;
    var call_10 = bq.impl.param_wrapper.op_Implicit(a1); // external return type unresolved
    var call_11 = bq.log.info(SGameLog/*static*/, "[VoiceSys] JoinRoom failed, room:{0} is null", call_10); // external return type unresolved
    /*pop*/ call_11;
return 0;
L15:
    var call_17 = Assets.Scripts.GameSystem.VoiceRoom.EnterRoomInternal(v0, a1); // external return type unresolved
return (call_17 == 0);
