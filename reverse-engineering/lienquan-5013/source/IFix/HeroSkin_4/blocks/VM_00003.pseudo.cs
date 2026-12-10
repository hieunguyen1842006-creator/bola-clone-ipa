// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 3 · 132 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_2 = System.String.IsNullOrEmpty(a0); // external return type unresolved
    if (call_2) goto L11;
    var call_5 = System.String.get_Length(a0); // external return type unresolved
    goto L12;   // 12
L11:
L12:
    v8 = 0;
    if (v8) goto L18;
    v7 = "";
    goto L130;   // 130
L18:
    var call_19 = System.String.get_Length("39b7b450cb9faa0987e11d05d45f0a3fcc1580ff07e98de41b3fa396a22730d5"); // external return type unresolved
    v0 = (call_19 / 2);
    v1 = new System.Byte[v0];
    v2 = 0;
    goto L54;   // 54
L29:
    var call_35 = System.String.get_Chars("39b7b450cb9faa0987e11d05d45f0a3fcc1580ff07e98de41b3fa396a22730d5", (v2 * 2)); // external return type unresolved
    var call_36 = VM_00004(call_35); // VM call; return arity not inferred here
    var call_45 = System.String.get_Chars("39b7b450cb9faa0987e11d05d45f0a3fcc1580ff07e98de41b3fa396a22730d5", ((v2 * 2) + 1)); // external return type unresolved
    var call_46 = VM_00004(call_45); // VM call; return arity not inferred here
    v1[v2] = ((U1)((call_36 << 4) | call_46));
    v2 = (v2 + 1);
L54:
    v8 = (v2 < v0);
    if (v8) goto L29;
    var call_61 = System.String.get_Length(a0); // external return type unresolved
    v3 = (call_61 / 2);
    v4 = new System.Byte[v3];
    v2 = 0;
    goto L105;   // 105
L71:
    var call_75 = System.String.get_Chars(a0, (v2 * 2)); // external return type unresolved
    var call_76 = VM_00004(call_75); // VM call; return arity not inferred here
    var call_85 = System.String.get_Chars(a0, ((v2 * 2) + 1)); // external return type unresolved
    var call_86 = VM_00004(call_85); // VM call; return arity not inferred here
    v5 = ((U1)((call_76 << 4) | call_86));
    v4[v2] = ((U1)(v5 ^ v1[(v2 % v0)]));
    v2 = (v2 + 1);
L105:
    v8 = (v2 < v3);
    if (v8) goto L71;
    var call_111 = System.Text.Encoding.get_UTF8(); // external return type unresolved
    var call_113 = System.Text.Encoding.GetString(call_111, v4); // external return type unresolved
    v6 = call_113;
    var call_120 = System.Array.Clear(v4, 0, ((I4)v4.Length)); // external return type unresolved
    var call_126 = System.Array.Clear(v1, 0, ((I4)v1.Length)); // external return type unresolved
    v7 = v6;
    goto L130;   // 130
L130:
return v7;
