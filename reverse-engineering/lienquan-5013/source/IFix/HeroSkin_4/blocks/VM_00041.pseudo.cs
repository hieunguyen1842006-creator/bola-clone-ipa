// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Assets.Scripts.GameSystem.CChatController::RemoveRichText(System.String&)
// ──────────────────────────────────────────────────────────
// block 41 · 101 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_3 = System.String.IsNullOrEmpty(*(a1)); // external return type unresolved
    v4 = (call_3 == 0);
    if (v4) goto L10;
    goto L100;   // 100
L10:
    var call_12 = VM_00038(*(a1)); // VM call; return arity not inferred here
    v4 = (call_12 == 0);
    if (v4) goto L22;
    *(a1) = "";
    goto L100;   // 100
L22:
    var call_25 = System.String.IndexOf(*(a1), 60); // external return type unresolved
    if (call_25 < 0) goto L35;
    var call_31 = System.String.IndexOf(*(a1), 62); // external return type unresolved
    goto L36;   // 36
L35:
L36:
    v4 = 1;
    if (v4) goto L100;
    var call_41 = System.String.get_Length(*(a1)); // external return type unresolved
    v0 = new System.Text.StringBuilder..ctor(call_41);
    v1 = 0;
    v2 = 0;
    goto L88;   // 88
L49:
    var call_52 = System.String.get_Chars(*(a1), v2); // external return type unresolved
    v3 = call_52;
    v4 = ((v3 == 60) == 0);
    if (v4) goto L65;
    v1 = 1;
    goto L84;   // 84
L65:
    v4 = ((v3 == 62) == 0);
    if (v4) goto L76;
    v1 = 0;
    goto L84;   // 84
L76:
    v4 = v1;
    if (v4) goto L84;
    var call_82 = System.Text.StringBuilder.Append(v0, v3); // external return type unresolved
    /*pop*/ call_82;
L84:
    v2 = (v2 + 1);
L88:
    var call_91 = System.String.get_Length(*(a1)); // external return type unresolved
    v4 = (v2 < call_91);
    if (v4) goto L49;
    var call_98 = System.Object.ToString(v0); // external return type unresolved
    *(a1) = call_98;
L100:
return;
