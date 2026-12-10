// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 22 · 139 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_4 = System.String.get_Length(a0); // external return type unresolved
    if (*(a1) >= call_4) goto L13;
    var call_9 = System.String.get_Chars(a0, *(a1)); // external return type unresolved
    goto L14;   // 14
L13:
L14:
    v4 = 0;
    if (v4) goto L20;
    v3 = "";
    goto L137;   // 137
L20:
    *(a1) = (*(a1) + 1);
    v0 = new System.Text.StringBuilder..ctor();
    goto L125;   // 125
L29:
    v5 = *(a1);
    *(a1) = (*(a1) + 1);
    var call_39 = System.String.get_Chars(a0, v5); // external return type unresolved
    v1 = call_39;
    v4 = ((v1 == 34) == 0);
    if (v4) goto L50;
    goto L133;   // 133
L50:
    if (v1 !=u 92) goto L61;
    var call_56 = System.String.get_Length(a0); // external return type unresolved
    goto L62;   // 62
L61:
L62:
    v4 = 1;
    if (v4) goto L121;
    v5 = *(a1);
    *(a1) = (*(a1) + 1);
    var call_75 = System.String.get_Chars(a0, v5); // external return type unresolved
    v2 = call_75;
    v4 = ((v2 == 110) == 0);
    if (v4) goto L90;
    var call_87 = System.Text.StringBuilder.Append(v0, 10); // external return type unresolved
    /*pop*/ call_87;
    goto L120;   // 120
L90:
    v4 = ((v2 == 114) == 0);
    if (v4) goto L103;
    var call_100 = System.Text.StringBuilder.Append(v0, 13); // external return type unresolved
    /*pop*/ call_100;
    goto L120;   // 120
L103:
    v4 = ((v2 == 116) == 0);
    if (v4) goto L116;
    var call_113 = System.Text.StringBuilder.Append(v0, 9); // external return type unresolved
    /*pop*/ call_113;
    goto L120;   // 120
L116:
    var call_118 = System.Text.StringBuilder.Append(v0, v2); // external return type unresolved
    /*pop*/ call_118;
L120:
    goto L125;   // 125
L121:
    var call_123 = System.Text.StringBuilder.Append(v0, v1); // external return type unresolved
    /*pop*/ call_123;
L125:
    var call_128 = System.String.get_Length(a0); // external return type unresolved
    v4 = (*(a1) < call_128);
    if (v4) goto L29;
L133:
    var call_134 = System.Object.ToString(v0); // external return type unresolved
    v3 = call_134;
    goto L137;   // 137
L137:
return v3;
