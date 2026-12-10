// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 8 · 251 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    &&v10 ▸ default(System.TimeSpan);
    v0 = new System.Byte[32];
    var call_8 = System.Security.Cryptography.RandomNumberGenerator.GetBytes(a4, v0); // external return type unresolved
    var call_11 = VM_00009(v0); // VM call; return arity not inferred here
    *(a5) = call_11;
    var call_15 = VM_00010(v0, a4); // VM call; return arity not inferred here
    v1 = call_15;
    var call_22 = System.Array.Clear(v0, 0, ((I4)v0.Length)); // external return type unresolved
    var call_23 = System.DateTime.get_UtcNow(); // external return type unresolved
    var call_32 = System.DateTime.op_Subtraction(call_23, new System.DateTime..ctor(1970, 1, 1, 0, 0, 0, 1)); // external return type unresolved
    v10 = call_32;
    var call_35 = System.TimeSpan.get_TotalSeconds(&v10); // external return type unresolved
    v2 = ((I8)call_35);
    var call_39 = System.Int64.ToString(&v2); // external return type unresolved
    v3 = call_39;
    var call_41 = UnityEngine.SystemInfo.get_graphicsDeviceName(); // external return type unresolved
    v4 = call_41;
    v11 = ((v4 == null) == 0);
    if (v11) goto L53;
    v4 = "";
L53:
    var call_53 = UnityEngine.SystemInfo.get_operatingSystem(); // external return type unresolved
    v5 = call_53;
    v11 = ((v5 == null) == 0);
    if (v11) goto L65;
    v5 = "";
L65:
    var call_65 = UnityEngine.Screen.get_width(); // external return type unresolved
    v12 = call_65;
    var call_68 = System.Int32.ToString(&v12); // external return type unresolved
    var call_70 = UnityEngine.Screen.get_height(); // external return type unresolved
    v12 = call_70;
    var call_73 = System.Int32.ToString(&v12); // external return type unresolved
    var call_74 = System.String.Concat(call_68, "x", call_73); // external return type unresolved
    v6 = call_74;
    v13 = new System.String[7];
    v13[0] = a0;
    v13[1] = "|";
    v13[2] = a1;
    v13[3] = "|ios|1.64.1|";
    v13[4] = a3;
    v13[5] = "|";
    v13[6] = v3;
    var call_108 = System.String.Concat(v13); // external return type unresolved
    v7 = call_108;
    var call_113 = VM_00015(*(a5), v7); // VM call; return arity not inferred here
    v8 = call_113;
    v13 = new System.String[26];
    var call_121 = VM_00003("49c5db24a4fcc565d8977877a7366551f126a68d7287f98d765afce5c15559a54de8d23caaf897"); // VM call; return arity not inferred here
    v13[0] = call_121;
    v13[1] = "1";
    var call_130 = VM_00003("1fd6c124a3f0d860fd80696cbb31555cbe70e49a699de4857702"); // VM call; return arity not inferred here
    v13[2] = call_130;
    var call_135 = System.Uri.EscapeDataString(a0); // external return type unresolved
    v13[3] = call_135;
    var call_140 = VM_00003("1fdfd522afe8cb7be2be7461b1317e56aa7ce58d3a"); // VM call; return arity not inferred here
    v13[4] = call_140;
    var call_145 = System.Uri.EscapeDataString(a1); // external return type unresolved
    v13[5] = call_145;
    var call_150 = VM_00003("1fd3d126a2fccf56e6937e6dbd2b6f5cb860f29a3a"); // VM call; return arity not inferred here
    v13[6] = call_150;
    var call_155 = System.Uri.EscapeDataString(a2); // external return type unresolved
    v13[7] = call_155;
    var call_160 = VM_00003("1fd0c631bbf7c36af4be7c61b52f7e5abe28"); // VM call; return arity not inferred here
    v13[8] = call_160;
    var call_165 = System.Uri.EscapeDataString(v4); // external return type unresolved
    v13[9] = call_165;
    var call_170 = VM_00003("1fd8c435b9fede60e9864275b83e7e59a367edc2"); // VM call; return arity not inferred here
    v13[10] = call_170;
    var call_175 = System.Uri.EscapeDataString(v5); // external return type unresolved
    v13[11] = call_175;
    var call_180 = VM_00003("1fc1dd35bcefc57bf3be6f60a730664ab87cef913a"); // VM call; return arity not inferred here
    v13[12] = call_180;
    var call_185 = System.Uri.EscapeDataString(v6); // external return type unresolved
    v13[13] = call_185;
    var call_190 = VM_00003("1fc3d522acfade56e28f6b6ca6306452a97bf4c2"); // VM call; return arity not inferred here
    v13[14] = call_190;
    var call_195 = System.Uri.EscapeDataString("ios"); // external return type unresolved
    v13[15] = call_195;
    var call_200 = VM_00003("1fd4d839aef1de56f5846b6ca7366551f1"); // VM call; return arity not inferred here
    v13[16] = call_200;
    var call_205 = System.Uri.EscapeDataString("1.64.1"); // external return type unresolved
    v13[17] = call_205;
    var call_210 = VM_00003("1fd4c629bbebc56ef5806d6dbd3c5551a37be39a3a"); // VM call; return arity not inferred here
    v13[18] = call_210;
    var call_215 = System.Uri.EscapeDataString(a3); // external return type unresolved
    v13[19] = call_215;
    var call_220 = VM_00003("1fd2c43fa8f7f57dee8c7876a03e674ff1"); // VM call; return arity not inferred here
    v13[20] = call_220;
    var call_225 = System.Uri.EscapeDataString(v3); // external return type unresolved
    v13[21] = call_225;
    var call_230 = VM_00003("1fd2c438aef2cf7be68d4260ac3c625ea272e5a06c8cf4d9"); // VM call; return arity not inferred here
    v13[22] = call_230;
    v13[23] = v1;
    var call_239 = VM_00003("1fdeda24aef8d860f3984276bd38645eb860f29a3a"); // VM call; return arity not inferred here
    v13[24] = call_239;
    v13[25] = v8;
    var call_246 = System.String.Concat(v13); // external return type unresolved
    v9 = call_246;
    goto L249;   // 249
L249:
return v9;
