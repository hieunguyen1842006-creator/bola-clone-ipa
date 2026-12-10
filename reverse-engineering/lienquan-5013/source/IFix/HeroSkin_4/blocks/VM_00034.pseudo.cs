// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 34 · 93 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_2 = System.String.IsNullOrEmpty(a0); // external return type unresolved
    v4 = (call_2 == 0);
    if (v4) goto L11;
    v3 = "";
    goto L91;   // 91
L11:
    var call_12 = System.String.get_Length(a0); // external return type unresolved
    v0 = new System.Text.StringBuilder..ctor((call_12 + 16));
    v1 = 0;
    goto L80;   // 80
L20:
    var call_22 = System.String.get_Chars(a0, v1); // external return type unresolved
    v2 = call_22;
    v4 = ((v2 == 92) == 0);
    if (v4) goto L37;
    var call_34 = System.Text.StringBuilder.Append(v0, "\\\\"); // external return type unresolved
    /*pop*/ call_34;
    goto L76;   // 76
L37:
    v4 = ((v2 == 39) == 0);
    if (v4) goto L50;
    var call_47 = System.Text.StringBuilder.Append(v0, "\\'"); // external return type unresolved
    /*pop*/ call_47;
    goto L76;   // 76
L50:
    v4 = ((v2 == 10) == 0);
    if (v4) goto L63;
    var call_60 = System.Text.StringBuilder.Append(v0, "\\n"); // external return type unresolved
    /*pop*/ call_60;
    goto L76;   // 76
L63:
    v4 = ((v2 == 13) == 0);
    if (v4) goto L72;
    goto L76;   // 76
L72:
    var call_74 = System.Text.StringBuilder.Append(v0, v2); // external return type unresolved
    /*pop*/ call_74;
L76:
    v1 = (v1 + 1);
L80:
    var call_82 = System.String.get_Length(a0); // external return type unresolved
    v4 = (v1 < call_82);
    if (v4) goto L20;
    var call_88 = System.Object.ToString(v0); // external return type unresolved
    v3 = call_88;
    goto L91;   // 91
L91:
return v3;
