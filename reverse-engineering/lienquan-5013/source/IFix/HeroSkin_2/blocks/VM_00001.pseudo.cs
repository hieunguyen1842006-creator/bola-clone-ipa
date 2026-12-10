// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: NucleusDrive.Logic.LGameReplayModule::LoadMsg(CSProtocol.CSPkg&)
// ──────────────────────────────────────────────────────────
// block 1 · 205 instructions · handlers=[[0, 9, 11, 179, 179, 203]]
// ──────────────────────────────────────────────────────────
    &&v1 ▸ default(tsf4g_tdr_csharp.TdrError+ErrorType);
    *(a1) = null;
    if (a0.nativeConnector) goto L11;
return 0;
L11:
    if (a0.bufferUsedSize > 1024) goto L38;
    var call_17 = NucleusDrive.Logic.NativeConnector.IsEOF(a0.nativeConnector); // external return type unresolved
    if (call_17) goto L38;
    var call_23 = NucleusDrive.Logic.LGameReplayModule.get_replayReader(a0); // external return type unresolved
    var call_35 = System.IO.BinaryReader.Read(call_23, a0.streamBuffer, a0.bufferUsedSize, (((I4)a0.streamBuffer.Length) - a0.bufferUsedSize)); // external return type unresolved
    a0.bufferUsedSize = (a0.bufferUsedSize + call_35);
L38:
    if (a0.bufferUsedSize > 0) goto L46;
    v2 = 1;
    goto L203;   // 203
L46:
    var call_47 = CSProtocol.CSPkg.New(); // external return type unresolved
    *(a1) = call_47;
    v0 = 0;
    var call_59 = CSProtocol.CSPkg.unpack(*(a1), &a0.streamBuffer, a0.bufferUsedSize, &v0, 0); // external return type unresolved
    v1 = call_59;
    if (v1 !=u -2) goto L125;
    var call_66 = NucleusDrive.Logic.NativeConnector.IsEOF(a0.nativeConnector); // external return type unresolved
    if (call_66) goto L125;
    if (((I4)a0.streamBuffer.Length) >= 256000) goto L89;
    var call_80 = bq.impl.param_wrapper.op_Implicit(((I4)a0.streamBuffer.Length)); // external return type unresolved
    var call_82 = bq.impl.param_wrapper.op_Implicit(256000); // external return type unresolved
    var call_83 = bq.log.info(SGameLog/*static*/, "[ReplayDiag][LoadMsg] grow streamBuffer {0} -> {1}", call_80, call_82); // external return type unresolved
    /*pop*/ call_83;
    var call_88 = System.Array.Resize(&a0.streamBuffer, 256000); // external return type unresolved
L89:
    var call_90 = NucleusDrive.Logic.LGameReplayModule.get_replayReader(a0); // external return type unresolved
    var call_102 = System.IO.BinaryReader.Read(call_90, a0.streamBuffer, a0.bufferUsedSize, (((I4)a0.streamBuffer.Length) - a0.bufferUsedSize)); // external return type unresolved
    v3 = call_102;
    if (v3 <= 0) goto L125;
    a0.bufferUsedSize = (a0.bufferUsedSize + v3);
    v0 = 0;
    var call_123 = CSProtocol.CSPkg.unpack(*(a1), &a0.streamBuffer, a0.bufferUsedSize, &v0, 0); // external return type unresolved
    v1 = call_123;
L125:
    if (v1) goto L153;
    if (0 >= v0) goto L153;
    if (v0 > a0.bufferUsedSize) goto L153;
    a0.bufferUsedSize = (a0.bufferUsedSize - v0);
    var call_148 = System.Buffer.BlockCopy(a0.streamBuffer, v0, a0.streamBuffer, 0, a0.bufferUsedSize); // external return type unresolved
    v2 = 1;
    goto L203;   // 203
L153:
    var call_156 = bq.impl.param_wrapper.op_Implicit(v1); // external return type unresolved
    var call_157 = bq.log.error(SGameLog/*static*/, "Invalide Replay {0}", call_156); // external return type unresolved
    /*pop*/ call_157;
    var call_160 = NucleusDrive.Logic.LFrameworkModule.get_framework(a0); // external return type unresolved
    var call_161 = VM_00002(call_160); // VM call; return arity not inferred here
    var call_163 = NucleusDrive.Share.LVPipe.GetCmd(call_161, 1); // external return type unresolved
    v4 = call_163;
    if (!v4) goto L175;
    v4.key = "Download_VersionNotMatch";
    var call_171 = NucleusDrive.Logic.LFrameworkModule.get_framework(a0); // external return type unresolved
    var call_172 = VM_00002(call_171); // VM call; return arity not inferred here
    var call_174 = NucleusDrive.Share.LPipeConnector.PushNotify(call_172, v4); // external return type unresolved
L175:
    v2 = 0;
    goto L203;   // 203
L179:
    /*pop*/ caughtException_179;
    var call_181 = NucleusDrive.Logic.LFrameworkModule.get_framework(a0); // external return type unresolved
    var call_182 = VM_00002(call_181); // VM call; return arity not inferred here
    var call_184 = NucleusDrive.Share.LVPipe.GetCmd(call_182, 1); // external return type unresolved
    v5 = call_184;
    if (!v5) goto L196;
    v5.key = "Download_VersionNotMatch";
    var call_192 = NucleusDrive.Logic.LFrameworkModule.get_framework(a0); // external return type unresolved
    var call_193 = VM_00002(call_192); // VM call; return arity not inferred here
    var call_195 = NucleusDrive.Share.LPipeConnector.PushNotify(call_193, v5); // external return type unresolved
L196:
    a0.bufferUsedSize = 0;
    v2 = 0;
    goto L203;   // 203
L203:
return v2;
    // handler table: [[0, 9, 11, 179, 179, 203]]
