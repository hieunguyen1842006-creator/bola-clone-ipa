// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 17 · 118 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_2 = System.String.IsNullOrEmpty(a0); // external return type unresolved
    v6 = (call_2 == 0);
    if (v6) goto L11;
    v5 = a0;
    goto L116;   // 116
L11:
    v0 = 0;
    v1 = 0;
    goto L33;   // 33
L16:
    var call_18 = System.String.get_Chars(a0, v1); // external return type unresolved
    v6 = ((call_18 > 127) == 0);
    if (v6) goto L29;
    v0 = 1;
    goto L40;   // 40
L29:
    v1 = (v1 + 1);
L33:
    var call_35 = System.String.get_Length(a0); // external return type unresolved
    v6 = (v1 < call_35);
    if (v6) goto L16;
L40:
    v6 = v0;
    if (v6) goto L47;
    v5 = a0;
    goto L116;   // 116
L47:
    var call_47 = System.Text.Encoding.get_UTF8(); // external return type unresolved
    var call_49 = System.Text.Encoding.GetBytes(call_47, a0); // external return type unresolved
    v2 = call_49;
    v3 = new System.Text.StringBuilder..ctor((((I4)v2.Length) * 2));
    v1 = 0;
    goto L104;   // 104
L61:
    v4 = v2[v1];
    v6 = ((v4 < 128) == 0);
    if (v6) goto L78;
    var call_75 = System.Text.StringBuilder.Append(v3, v4); // external return type unresolved
    /*pop*/ call_75;
    goto L100;   // 100
L78:
    var call_80 = System.Text.StringBuilder.Append(v3, 37); // external return type unresolved
    /*pop*/ call_80;
    var call_89 = System.String.get_Chars("0123456789ABCDEF", ((v4 >> 4) & 15)); // external return type unresolved
    var call_90 = System.Text.StringBuilder.Append(v3, call_89); // external return type unresolved
    /*pop*/ call_90;
    var call_97 = System.String.get_Chars("0123456789ABCDEF", (v4 & 15)); // external return type unresolved
    var call_98 = System.Text.StringBuilder.Append(v3, call_97); // external return type unresolved
    /*pop*/ call_98;
L100:
    v1 = (v1 + 1);
L104:
    v6 = (v1 < ((I4)v2.Length));
    if (v6) goto L61;
    var call_113 = System.Object.ToString(v3); // external return type unresolved
    v5 = call_113;
    goto L116;   // 116
L116:
return v5;
