// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 5 · 150 instructions · handlers=[[0, 14, 1, 143, 143, 148]]
// ──────────────────────────────────────────────────────────
    var call_2 = System.String.IsNullOrEmpty(a0); // external return type unresolved
    v9 = (call_2 == 0);
    if (v9) goto L12;
    v8 = null;
    goto L148;   // 148
L12:
    var call_13 = VM_00003("d52a0cbc6d024697170bafac38ff8ad352b06c798bc7675cabd51b264e87b439a31e5ff7437320ad6a65ade852ffe7be7c"); // VM call; return arity not inferred here
    v0 = call_13;
    var call_16 = UnityEngine.PlayerPrefs.HasKey(v0); // external return type unresolved
    v9 = call_16;
    if (v9) goto L24;
    v8 = null;
    goto L148;   // 148
L24:
    var call_26 = UnityEngine.PlayerPrefs.GetString(v0, ""); // external return type unresolved
    v1 = call_26;
    var call_29 = System.String.IsNullOrEmpty(v1); // external return type unresolved
    if (call_29) goto L38;
    var call_32 = System.String.get_Length(v1); // external return type unresolved
    goto L39;   // 39
L38:
L39:
    v9 = 0;
    if (v9) goto L46;
    v8 = null;
    goto L148;   // 148
L46:
    var call_47 = VM_00006(a0); // VM call; return arity not inferred here
    v2 = call_47;
    var call_50 = System.String.get_Length(v1); // external return type unresolved
    v3 = (call_50 / 2);
    v4 = new System.Byte[v3];
    v5 = 0;
    goto L96;   // 96
L60:
    var call_64 = System.String.get_Chars(v1, (v5 * 2)); // external return type unresolved
    var call_65 = VM_00004(call_64); // VM call; return arity not inferred here
    var call_74 = System.String.get_Chars(v1, ((v5 * 2) + 1)); // external return type unresolved
    var call_75 = VM_00004(call_74); // VM call; return arity not inferred here
    v6 = ((U1)((call_65 << 4) | call_75));
    v4[v5] = ((U1)(v6 ^ v2[(v5 % ((I4)v2.Length))]));
    v5 = (v5 + 1);
L96:
    v9 = (v5 < v3);
    if (v9) goto L60;
    var call_102 = System.Text.Encoding.get_UTF8(); // external return type unresolved
    var call_104 = System.Text.Encoding.GetString(call_102, v4); // external return type unresolved
    var call_105 = System.String.Trim(call_104); // external return type unresolved
    v7 = call_105;
    var call_112 = System.Array.Clear(v2, 0, ((I4)v2.Length)); // external return type unresolved
    var call_118 = System.Array.Clear(v4, 0, ((I4)v4.Length)); // external return type unresolved
    var call_120 = System.String.get_Length(v7); // external return type unresolved
    if (call_120 <= 10) goto L131;
    var call_125 = VM_00003("74e3fb1b94"); // VM call; return arity not inferred here
    var call_127 = System.String.StartsWith(v7, call_125, 4); // external return type unresolved
    goto L132;   // 132
L131:
L132:
    v9 = 1;
    if (v9) goto L139;
    v8 = v7;
    goto L148;   // 148
L139:
    v8 = null;
    goto L148;   // 148
L143:
    /*pop*/ caughtException_143;
    v8 = null;
    goto L148;   // 148
L148:
return v8;
    // handler table: [[0, 14, 1, 143, 143, 148]]
