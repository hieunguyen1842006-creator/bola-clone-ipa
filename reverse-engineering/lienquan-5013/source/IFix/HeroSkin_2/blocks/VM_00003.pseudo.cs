// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: NucleusDrive.Logic.LGameReplayModule::CacheRecord(CSProtocol.CSPkg)
// ──────────────────────────────────────────────────────────
// block 3 · 210 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    &&v1 ▸ default(tsf4g_tdr_csharp.TdrError+ErrorType);
    var call_4 = NucleusDrive.Logic.LFrameworkModule.get_framework(a0); // external return type unresolved
    var call_5 = NucleusDrive.Logic.LFramework.get_lGameReplayModule(call_4); // external return type unresolved
    var call_6 = NucleusDrive.Logic.LGameReplayModule.IsGameReplayOpen(call_5); // external return type unresolved
    if (call_6) goto L11;
    var call_9 = NucleusDrive.Logic.LGameReplayModule.ClearRecord(a0); // external return type unresolved
return;
L11:
    var call_12 = NucleusDrive.Logic.LGameReplayModule.get_IsReplaying(a0); // external return type unresolved
    if (!call_12) goto L15;
return;
L15:
    if (a1.stPkgHead.dwMsgID !=u 1075) goto L26;
    var call_23 = CSProtocol.CSPkgBody.get_stMultGameBeginLoad(a1.stPkgData); // external return type unresolved
    var call_24 = NucleusDrive.Logic.LGameReplayModule.BeginRecord(a0, call_23); // external return type unresolved
    goto L36;   // 36
L26:
    if (a1.stPkgHead.dwMsgID !=u 1051) goto L36;
    var call_34 = CSProtocol.CSPkgBody.get_stStartSingleGameRsp(a1.stPkgData); // external return type unresolved
    var call_35 = NucleusDrive.Logic.LGameReplayModule.BeginRecord(a0, call_34); // external return type unresolved
L36:
    if (a1.stPkgHead) goto L43;
    goto L46;   // 46
L43:
L46:
    var call_46 = bq.impl.param_wrapper.op_Implicit(a1.stPkgHead.dwMsgID); // external return type unresolved
    var call_48 = NucleusDrive.Logic.LGameReplayModule.get_IsReplaying(a0); // external return type unresolved
    var call_49 = bq.impl.param_wrapper.op_Implicit(call_48); // external return type unresolved
    var call_50 = bq.log.verbose("LGameReplayModule.Recorder::CacheRecord MsgID={0}, IsReplaying={1}", 0, call_46, call_49); // external return type unresolved
    /*pop*/ call_50;
    if (a0.recordWriter) goto L58;
    var call_56 = SGameLog.error_ed("LGameReplayModule.Recorder::CacheRecord:: recordWriter is null"); // external return type unresolved
return;
L58:
    if (a1.stPkgHead.dwMsgID !=u 1006) goto L99;
    var call_65 = CSProtocol.CSPkgBody.get_stGamingUperMsg(a1.stPkgData); // external return type unresolved
    v2 = call_65.stUperMsg;
    if (v2.bNum <= 1) goto L99;
    var call_76 = bq.impl.param_wrapper.op_Implicit(v2.bNum); // external return type unresolved
    var call_82 = bq.impl.param_wrapper.op_Implicit(v2.astUperInfo[0].dwCmdSeq); // external return type unresolved
    var call_88 = CSProtocol.UN_GAMING_UPER_DT.get_stCCInfo(v2.astUperInfo[0].stUperDt); // external return type unresolved
    if (call_88) goto L92;
    goto L93;   // 93
L92:
L93:
    var call_93 = bq.impl.param_wrapper.op_Implicit("CC"); // external return type unresolved
    var call_94 = bq.log.debug("[SingleReplay-Dedup] bNum={0}→1, frame={1} cmdType={2}", call_76, call_82, "CS", call_93); // external return type unresolved
    /*pop*/ call_94;
    v2.bNum = 1;
L99:
    v0 = 0;
    var call_110 = CSProtocol.CSPkg.pack(a1, &a0.streamBuffer, ((I4)a0.streamBuffer.Length), &v0, 0); // external return type unresolved
    v1 = call_110;
    if (v1 !=u -1) goto L168;
    v3 = ((I4)a0.streamBuffer.Length);
    var call_123 = System.Array.Resize(&a0.streamBuffer, 256000); // external return type unresolved
    var call_133 = CSProtocol.CSPkg.pack(a1, &a0.streamBuffer, ((I4)a0.streamBuffer.Length), &v0, 0); // external return type unresolved
    v1 = call_133;
    if (a1.stPkgHead) goto L142;
    goto L145;   // 145
L142:
L145:
    var call_145 = bq.impl.param_wrapper.op_Implicit(a1.stPkgHead.dwMsgID); // external return type unresolved
    if (a1.stPkgHead) goto L151;
    goto L154;   // 154
L151:
L154:
    var call_154 = bq.impl.param_wrapper.op_Implicit(a1.stPkgHead.dwSvrPkgSeq); // external return type unresolved
    var call_156 = bq.impl.param_wrapper.op_Implicit(v3); // external return type unresolved
    var call_161 = bq.impl.param_wrapper.op_Implicit(((I4)a0.streamBuffer.Length)); // external return type unresolved
    var call_163 = bq.impl.param_wrapper.op_Implicit(v0); // external return type unresolved
    var call_165 = bq.impl.param_wrapper.op_Implicit(v1); // external return type unresolved
    var call_166 = bq.log.info(0, call_145, 0, call_154, call_156, call_161, call_163, call_165); // external return type unresolved
    /*pop*/ call_166;
L168:
    if (v1) goto L178;
    var call_176 = System.IO.BinaryWriter.Write(a0.recordWriter, a0.streamBuffer, 0, v0); // external return type unresolved
return;
L178:
    var call_181 = bq.impl.param_wrapper.op_Implicit(v1); // external return type unresolved
    if (a1.stPkgHead) goto L187;
    goto L190;   // 190
L187:
L190:
    var call_190 = bq.impl.param_wrapper.op_Implicit(a1.stPkgHead.dwMsgID); // external return type unresolved
    if (a1.stPkgHead) goto L196;
    goto L199;   // 199
L196:
L199:
    var call_199 = bq.impl.param_wrapper.op_Implicit(a1.stPkgHead.dwSvrPkgSeq); // external return type unresolved
    var call_204 = bq.impl.param_wrapper.op_Implicit(((I4)a0.streamBuffer.Length)); // external return type unresolved
    var call_206 = bq.impl.param_wrapper.op_Implicit(v0); // external return type unresolved
    var call_207 = bq.log.error(call_181, 0, call_190, 0, call_199, call_204, call_206); // external return type unresolved
    /*pop*/ call_207;
return;
