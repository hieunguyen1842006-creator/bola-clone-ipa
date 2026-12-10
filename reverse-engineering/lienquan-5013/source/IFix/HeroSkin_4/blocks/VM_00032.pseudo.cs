// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 32 · 136 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_2 = System.String.IsNullOrEmpty(a0); // external return type unresolved
    v7 = (call_2 == 0);
    if (v7) goto L11;
    v6 = 0;
    goto L134;   // 134
L11:
    var call_12 = System.String.get_Length(a0); // external return type unresolved
    v0 = call_12;
    if (v0 < 10) goto L23;
    goto L24;   // 24
L23:
L24:
    v7 = 0;
    if (v7) goto L30;
    v6 = 0;
    goto L134;   // 134
L30:
    v1 = 0;
    v2 = 0;
    goto L85;   // 85
L35:
    var call_37 = System.String.get_Chars(a0, v2); // external return type unresolved
    v3 = call_37;
    v7 = ((v3 == 45) == 0);
    if (v7) goto L50;
    v1 = 1;
    goto L81;   // 81
L50:
    if (v3 < 48) goto L56;
    if (v3 <= 57) goto L72;
L56:
    if (v3 < 65) goto L62;
    if (v3 <= 90) goto L72;
L62:
    if (v3 < 97) goto L68;
    if (v3 <= 122) goto L72;
L68:
    goto L73;   // 73
L72:
L73:
    v4 = 1;
    v7 = v4;
    if (v7) goto L81;
    v6 = 0;
    goto L134;   // 134
L81:
    v2 = (v2 + 1);
L85:
    v7 = (v2 < v0);
    if (v7) goto L35;
    v7 = v1;
    if (v7) goto L98;
    v6 = 0;
    goto L134;   // 134
L98:
    var call_99 = System.String.ToUpperInvariant(a0); // external return type unresolved
    v5 = call_99;
    var call_104 = System.String.StartsWith(v5, "AOV-", 4); // external return type unresolved
    if (call_104) goto L131;
    var call_109 = System.String.StartsWith(v5, "ACT-", 4); // external return type unresolved
    if (call_109) goto L131;
    var call_114 = System.String.StartsWith(v5, "KEY-", 4); // external return type unresolved
    if (call_114) goto L131;
    var call_119 = System.String.StartsWith(v5, "VIP-", 4); // external return type unresolved
    if (call_119) goto L131;
    var call_124 = System.String.StartsWith(v5, "TEST-", 4); // external return type unresolved
    if (call_124) goto L131;
    var call_129 = System.String.StartsWith(v5, "LMHT-", 4); // external return type unresolved
    goto L132;   // 132
L131:
L132:
    v6 = 1;
    goto L134;   // 134
L134:
return v6;
