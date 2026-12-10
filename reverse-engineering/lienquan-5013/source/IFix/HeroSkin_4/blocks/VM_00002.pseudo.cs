// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 2 · 200 instructions · handlers=[[0, 14, 102, 118, 118, 121], [0, 14, 141, 145, 145, 148], [0, 14, 172, 179, 179, 182], [0, 14, 1, 196, 196, 199]]
// ──────────────────────────────────────────────────────────
    var call_2 = VM_00003("d21118bc4d134683230a929c3ee7bad255816c6683022e68f6ae3f7a29ba"); // VM call; return arity not inferred here
    var call_3 = UnityEngine.GameObject.Find(call_2); // external return type unresolved
    var call_5 = UnityEngine.Object.op_Inequality(call_3, null); // external return type unresolved
    v11 = (call_5 == 0);
    if (v11) goto L13;
    goto L199;   // 199
L13:
    var call_13 = UnityEngine.SystemInfo.get_deviceUniqueIdentifier(); // external return type unresolved
    v0 = call_13;
    var call_16 = System.String.IsNullOrEmpty(v0); // external return type unresolved
    v11 = (call_16 == 0);
    if (v11) goto L24;
    goto L199;   // 199
L24:
    var call_24 = UnityEngine.SystemInfo.get_deviceModel(); // external return type unresolved
    v1 = call_24;
    v11 = ((v1 == null) == 0);
    if (v11) goto L36;
    v1 = "";
L36:
    v2 = new System.Security.Cryptography.RNGCryptoServiceProvider..ctor();
    v3 = "";
    var call_41 = VM_00005(v0); // VM call; return arity not inferred here
    v4 = call_41;
    var call_44 = System.String.IsNullOrEmpty(v4); // external return type unresolved
    v11 = call_44;
    if (v11) goto L81;
    var call_53 = VM_00007(v4, v0, v1, v2, &v3); // VM call; return arity not inferred here
    v11 = (call_53 == 0);
    if (v11) goto L61;
    goto L199;   // 199
L61:
    var call_62 = System.String.IsNullOrEmpty(v3); // external return type unresolved
    if (call_62) goto L73;
    var call_67 = System.String.IndexOf(v3, "NETWORK", 5); // external return type unresolved
    goto L74;   // 74
L73:
L74:
    v11 = 1;
    if (v11) goto L79;
    var call_77 = VM_00028(); // VM call; return arity not inferred here
    goto L81;   // 81
L79:
    goto L199;   // 199
L81:
    v5 = null;
    var call_84 = VM_00029(&v5); // VM call; return arity not inferred here
    v6 = call_84;
    var call_87 = System.String.IsNullOrEmpty(v6); // external return type unresolved
    v11 = call_87;
    if (v11) goto L123;
    var call_96 = VM_00007(v6, v0, v1, v2, &v3); // VM call; return arity not inferred here
    v11 = (call_96 == 0);
    if (v11) goto L123;
    var call_103 = System.String.IsNullOrEmpty(v5); // external return type unresolved
    if (call_103) goto L110;
    var call_106 = System.IO.File.Exists(v5); // external return type unresolved
    goto L111;   // 111
L110:
L111:
    v11 = 1;
    if (v11) goto L116;
    var call_115 = System.IO.File.Delete(v5); // external return type unresolved
L116:
    goto L121;   // 121
L118:
    /*pop*/ caughtException_118;
    goto L121;   // 121
L121:
    goto L199;   // 199
L123:
    var call_123 = VM_00031(); // VM call; return arity not inferred here
    v7 = call_123;
    var call_126 = System.String.IsNullOrEmpty(v7); // external return type unresolved
    v11 = call_126;
    if (v11) goto L160;
    var call_135 = VM_00007(v7, v0, v1, v2, &v3); // VM call; return arity not inferred here
    v11 = (call_135 == 0);
    if (v11) goto L153;
    var call_142 = Assets.Scripts.UI.ClipboardManager.CopyToClipboard(""); // external return type unresolved
    goto L148;   // 148
L145:
    /*pop*/ caughtException_145;
    goto L148;   // 148
L148:
    var call_150 = VM_00033("KÍCH HOẠT THÀNH CÔNG", "Đã tự động kích hoạt bản quyền cho thiết bị này.\nLần mở game tiếp theo hệ thống sẽ tự động đăng nhập."); // VM call; return arity not inferred here
    goto L199;   // 199
L153:
    var call_154 = VM_00035(v3); // VM call; return arity not inferred here
    var call_157 = VM_00036(call_154, v7, 1200); // VM call; return arity not inferred here
    goto L199;   // 199
L160:
    var call_161 = VM_00003("d52a0cbc6d02469c0f0a9fb139ce96d347896c6683022e68f6ae3f7a29ba"); // VM call; return arity not inferred here
    v8 = call_161;
    var call_164 = UnityEngine.GameObject.Find(v8); // external return type unresolved
    var call_166 = UnityEngine.Object.op_Equality(call_164, null); // external return type unresolved
    v11 = (call_166 == 0);
    if (v11) goto L194;
    v9 = new UnityEngine.GameObject..ctor(v8);
    var call_176 = UnityEngine.Object.DontDestroyOnLoad(v9); // external return type unresolved
    goto L182;   // 182
L179:
    /*pop*/ caughtException_179;
    goto L182;   // 182
L182:
    var call_183 = System.String.IsNullOrEmpty(v3); // external return type unresolved
    if (!call_183) goto L187;
    goto L189;   // 189
L187:
    var call_188 = VM_00035(v3); // VM call; return arity not inferred here
L189:
    v10 = call_188;
    var call_193 = VM_00036(v10, "", 1200); // VM call; return arity not inferred here
L194:
    goto L199;   // 199
L196:
    /*pop*/ caughtException_196;
    goto L199;   // 199
L199:
return;
    // handler table: [[0, 14, 102, 118, 118, 121], [0, 14, 141, 145, 145, 148], [0, 14, 172, 179, 179, 182], [0, 14, 1, 196, 196, 199]]
