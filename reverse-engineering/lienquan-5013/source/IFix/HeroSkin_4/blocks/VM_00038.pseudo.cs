// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 38 · 167 instructions · handlers=[[0, 14, 75, 91, 91, 94], [0, 14, 1, 160, 160, 165]]
// ──────────────────────────────────────────────────────────
    var call_3 = VM_00039(a0, &v0); // VM call; return arity not inferred here
    v1 = call_3;
    if (v0) goto L12;
    var call_8 = System.String.IsNullOrEmpty(v1); // external return type unresolved
    goto L13;   // 13
L12:
L13:
    v9 = 1;
    if (v9) goto L20;
    v8 = 0;
    goto L165;   // 165
L20:
    if (v0) goto L30;
    var call_23 = VM_00003("d21118bc4d134683230a929c3ee7bad255816c6683022e68f6ae3f7a29ba"); // VM call; return arity not inferred here
    var call_24 = UnityEngine.GameObject.Find(call_23); // external return type unresolved
    var call_26 = UnityEngine.Object.op_Inequality(call_24, null); // external return type unresolved
    goto L31;   // 31
L30:
L31:
    v9 = 1;
    if (v9) goto L38;
    v8 = 0;
    goto L165;   // 165
L38:
    var call_39 = System.String.IsNullOrEmpty(v1); // external return type unresolved
    v9 = (call_39 == 0);
    if (v9) goto L53;
    var call_48 = VM_00036("", "", 0); // VM call; return arity not inferred here
    v8 = 1;
    goto L165;   // 165
L53:
    var call_56 = System.String.Equals(v1, "off", 5); // external return type unresolved
    if (call_56) goto L70;
    var call_61 = System.String.Equals(v1, "clear", 5); // external return type unresolved
    if (call_61) goto L70;
    var call_66 = System.String.Equals(v1, "reset", 5); // external return type unresolved
    goto L71;   // 71
L70:
L71:
    v9 = 0;
    if (v9) goto L102;
    var call_74 = VM_00028(); // VM call; return arity not inferred here
    var call_76 = VM_00003("d21118bc4d134683230a929c3ee7bad255816c6683022e68f6ae3f7a29ba"); // VM call; return arity not inferred here
    var call_77 = UnityEngine.GameObject.Find(call_76); // external return type unresolved
    v2 = call_77;
    var call_81 = UnityEngine.Object.op_Inequality(v2, null); // external return type unresolved
    v9 = (call_81 == 0);
    if (v9) goto L89;
    var call_88 = UnityEngine.Object.Destroy(v2); // external return type unresolved
L89:
    goto L94;   // 94
L91:
    /*pop*/ caughtException_91;
    goto L94;   // 94
L94:
    var call_97 = VM_00036("Đã xóa bản quyền cũ khỏi thiết bị. Vui lòng dán mã mới để kích hoạt.", "", 0); // VM call; return arity not inferred here
    v8 = 1;
    goto L165;   // 165
L102:
    var call_102 = UnityEngine.SystemInfo.get_deviceUniqueIdentifier(); // external return type unresolved
    v3 = call_102;
    var call_105 = System.String.IsNullOrEmpty(v3); // external return type unresolved
    v9 = (call_105 == 0);
    if (v9) goto L119;
    var call_114 = VM_00040(0, "LỖI THIẾT BỊ", "Không thể đọc mã định danh thiết bị."); // VM call; return arity not inferred here
    v8 = 1;
    goto L165;   // 165
L119:
    var call_119 = UnityEngine.SystemInfo.get_deviceModel(); // external return type unresolved
    v4 = call_119;
    v9 = ((v4 == null) == 0);
    if (v9) goto L131;
    v4 = "";
L131:
    v5 = new System.Security.Cryptography.RNGCryptoServiceProvider..ctor();
    var call_138 = VM_00007(v1, v3, v4, v5, &v6); // VM call; return arity not inferred here
    v7 = call_138;
    v9 = (v7 == 0);
    if (v9) goto L151;
    var call_149 = VM_00040(1, "KÍCH HOẠT THÀNH CÔNG", "Bản quyền đã được gắn vĩnh viễn cho thiết bị này.\nLần mở game tiếp theo hệ thống sẽ tự động đăng nhập."); // VM call; return arity not inferred here
    goto L156;   // 156
L151:
    var call_154 = VM_00035(v6); // VM call; return arity not inferred here
    var call_155 = VM_00040(0, "XÁC THỰC THẤT BẠI", call_154); // VM call; return arity not inferred here
L156:
    v8 = 1;
    goto L165;   // 165
L160:
    /*pop*/ caughtException_160;
    v8 = 1;
    goto L165;   // 165
L165:
return v8;
    // handler table: [[0, 14, 75, 91, 91, 94], [0, 14, 1, 160, 160, 165]]
