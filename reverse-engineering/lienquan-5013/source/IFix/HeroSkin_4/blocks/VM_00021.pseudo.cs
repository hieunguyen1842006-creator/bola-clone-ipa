// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 21 · 137 instructions · handlers=[[0, 14, 9, 133, 133, 136]]
// ──────────────────────────────────────────────────────────
    var call_2 = System.String.IsNullOrEmpty(a0); // external return type unresolved
    v7 = (call_2 == 0);
    if (v7) goto L9;
    goto L136;   // 136
L9:
    var call_11 = VM_00003("d5330cbc4e074697170bafac39d9aad24da5"); // VM call; return arity not inferred here
    var call_13 = System.String.Concat("\"", call_11, "\":"); // external return type unresolved
    v0 = call_13;
    var call_18 = System.String.IndexOf(a0, v0, 4); // external return type unresolved
    v1 = call_18;
    v7 = (v1 < 0);
    if (v7) goto L64;
    var call_30 = System.String.get_Length(v0); // external return type unresolved
    var call_32 = System.String.IndexOf(a0, 34, (v1 + call_30)); // external return type unresolved
    v2 = call_32;
    v7 = (v2 < 0);
    if (v7) goto L64;
    v3 = v2;
    var call_44 = VM_00022(a0, &v3); // VM call; return arity not inferred here
    v4 = call_44;
    var call_47 = System.String.IsNullOrEmpty(v4); // external return type unresolved
    if (call_47) goto L57;
    var call_51 = VM_00003("74e3fb1b94"); // VM call; return arity not inferred here
    var call_53 = System.String.StartsWith(v4, call_51, 4); // external return type unresolved
    goto L58;   // 58
L57:
L58:
    v7 = 1;
    if (v7) goto L64;
    var call_63 = VM_00023(v4, a1); // VM call; return arity not inferred here
L64:
    var call_67 = System.String.IndexOf(a0, "\"렌더링파이프라인.전장유닛외형.활성화\":0", 4); // external return type unresolved
    v7 = (call_67 < 0);
    if (v7) goto L76;
    var call_74 = VM_00003("d21738bb460b41ae060c918938c2bed258916b62bb05105c35d303124eb99539a5175fdb507333b16a79882b39c78ed352b96c5f8605174df18f31"); // VM call; return arity not inferred here
    var call_75 = UnityEngine.PlayerPrefs.DeleteKey(call_74); // external return type unresolved
L76:
    var call_79 = System.String.IndexOf(a0, "\"카메라투영행렬.시야거리배율.활성화\":0", 4); // external return type unresolved
    v7 = (call_79 < 0);
    if (v7) goto L88;
    var call_86 = VM_00003("d50e00bb620b41943b0c95a938c78bd25a9c6b5fabc7616f87d3362a4896803e9f1b5fe07b7336a1a90bae8138d792"); // VM call; return arity not inferred here
    var call_87 = VM_00024(call_86); // VM call; return arity not inferred here
L88:
    var call_91 = System.String.IndexOf(a0, "\"구성매개변수매핑\":", 4); // external return type unresolved
    v5 = call_91;
    v7 = ((v5 < 0) == 0);
    if (v7) goto L106;
    var call_104 = System.String.IndexOf(a0, "\"_prefs\":", 4); // external return type unresolved
    v5 = call_104;
L106:
    v7 = (v5 < 0);
    if (v7) goto L130;
    var call_117 = System.String.IndexOf(a0, 123, (v5 + 3)); // external return type unresolved
    v6 = call_117;
    v7 = (v6 < 0);
    if (v7) goto L130;
    var call_129 = VM_00025(a0, (v6 + 1)); // VM call; return arity not inferred here
L130:
    var call_130 = UnityEngine.PlayerPrefs.Save(); // external return type unresolved
    goto L136;   // 136
L133:
    /*pop*/ caughtException_133;
    goto L136;   // 136
L136:
return;
    // handler table: [[0, 14, 9, 133, 133, 136]]
