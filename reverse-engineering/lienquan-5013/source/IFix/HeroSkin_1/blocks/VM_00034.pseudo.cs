// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Assets.Scripts.GameSystem.WatchController::LoadMsgNewWay(CSProtocol.CSPkg&, System.IO.BinaryReader, System.IO.FileStream)
// ──────────────────────────────────────────────────────────
// block 34 · 203 instructions · handlers=[[0, 233, 9, 186, 186, 201]]
// ──────────────────────────────────────────────────────────
    &&v2 ▸ default(tsf4g_tdr_csharp.TdrError+ErrorType);
    *(a1) = null;
    v0 = new System.Byte[256000];
    if (!a3) goto L32;
    var call_12 = System.IO.Stream.get_Position(a3); // external return type unresolved
    var call_14 = System.IO.Stream.get_Length(a3); // external return type unresolved
    if (call_12 >= call_14) goto L32;
    var call_29 = System.IO.BinaryReader.Read(a2, v0, a0.bufferUsedSize, (((I4)v0.Length) - a0.bufferUsedSize)); // external return type unresolved
    a0.bufferUsedSize = (a0.bufferUsedSize + call_29);
L32:
    if (a0.bufferUsedSize > 0) goto L52;
    if (a3) goto L43;
    goto L45;   // 45
L43:
    var call_44 = System.IO.Stream.get_Length(a3); // external return type unresolved
L45:
    var call_45 = bq.impl.param_wrapper.op_Implicit(call_44); // external return type unresolved
    var call_46 = bq.log.error("LoadMsgNewWay 未读到任何数据，录像文件可能为空。streamLen={0}", ((I8)-1), call_45); // external return type unresolved
    /*pop*/ call_46;
    v3 = 0;
    goto L201;   // 201
L52:
    var call_53 = CSProtocol.CSPkg.New(); // external return type unresolved
    *(a1) = call_53;
    v1 = 0;
    var call_64 = CSProtocol.CSPkg.unpack(*(a1), &v0, a0.bufferUsedSize, &v1, 0); // external return type unresolved
    v2 = call_64;
    if (v2 !=u -2) goto L114;
    if (!a3) goto L114;
    var call_72 = System.IO.Stream.get_Position(a3); // external return type unresolved
    var call_74 = System.IO.Stream.get_Length(a3); // external return type unresolved
    if (call_72 >= call_74) goto L114;
    if (a0.bufferUsedSize >= ((I4)v0.Length)) goto L114;
    var call_92 = System.IO.BinaryReader.Read(a2, v0, a0.bufferUsedSize, (((I4)v0.Length) - a0.bufferUsedSize)); // external return type unresolved
    v4 = call_92;
    if (v4 <= 0) goto L114;
    a0.bufferUsedSize = (a0.bufferUsedSize + v4);
    v1 = 0;
    var call_112 = CSProtocol.CSPkg.unpack(*(a1), &v0, a0.bufferUsedSize, &v1, 0); // external return type unresolved
    v2 = call_112;
L114:
    if (v2) goto L140;
    if (0 >= v1) goto L140;
    if (v1 > a0.bufferUsedSize) goto L140;
    a0.bufferUsedSize = (a0.bufferUsedSize - v1);
    var call_135 = System.Buffer.BlockCopy(v0, v1, v0, 0, a0.bufferUsedSize); // external return type unresolved
    v3 = 1;
    goto L201;   // 201
L140:
    var call_143 = bq.impl.param_wrapper.op_Implicit(v2); // external return type unresolved
    if (*(a1).stPkgHead) goto L150;
    goto L154;   // 154
L150:
L154:
    var call_154 = bq.impl.param_wrapper.op_Implicit(*(a1).stPkgHead.dwMsgID); // external return type unresolved
    var call_157 = bq.impl.param_wrapper.op_Implicit(a0.bufferUsedSize); // external return type unresolved
    var call_159 = bq.impl.param_wrapper.op_Implicit(v1); // external return type unresolved
    var call_163 = bq.impl.param_wrapper.op_Implicit(((I4)v0.Length)); // external return type unresolved
    if (a3) goto L169;
    goto L171;   // 171
L169:
    var call_170 = System.IO.Stream.get_Position(a3); // external return type unresolved
L171:
    var call_171 = bq.impl.param_wrapper.op_Implicit(call_170); // external return type unresolved
    if (a3) goto L177;
    goto L179;   // 179
L177:
    var call_178 = System.IO.Stream.get_Length(a3); // external return type unresolved
L179:
    var call_179 = bq.impl.param_wrapper.op_Implicit(call_178); // external return type unresolved
    var call_180 = bq.log.error(0, call_154, call_157, call_159, call_163, ((I8)-1), call_171, ((I8)-1), call_179); // external return type unresolved
    /*pop*/ call_180;
    v3 = 0;
    goto L201;   // 201
L186:
    v5 = caughtException_186;
    var call_190 = System.Exception.get_Message(v5); // external return type unresolved
    var call_191 = bq.impl.param_wrapper.op_Implicit(call_190); // external return type unresolved
    var call_193 = System.Exception.get_StackTrace(v5); // external return type unresolved
    var call_194 = bq.impl.param_wrapper.op_Implicit(call_193); // external return type unresolved
    var call_195 = bq.log.error(SGameLog/*static*/, "LoadMsgNewWay 解析 abs/abc 异常: {0}\n{1}", call_191, call_194); // external return type unresolved
    /*pop*/ call_195;
    v3 = 0;
    goto L201;   // 201
L201:
return v3;
    // handler table: [[0, 233, 9, 186, 186, 201]]
