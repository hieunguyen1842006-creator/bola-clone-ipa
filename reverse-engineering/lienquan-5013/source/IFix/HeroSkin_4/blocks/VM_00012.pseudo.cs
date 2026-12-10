// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 12 · 48 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    v0 = new System.Byte[256];
    v1 = 0;
    goto L36;   // 36
L7:
    var call_11 = System.String.get_Chars(a0, (v1 * 2)); // external return type unresolved
    var call_12 = VM_00004(call_11); // VM call; return arity not inferred here
    v2 = call_12;
    var call_20 = System.String.get_Chars(a0, ((v1 * 2) + 1)); // external return type unresolved
    var call_21 = VM_00004(call_20); // VM call; return arity not inferred here
    v3 = call_21;
    v0[v1] = ((U1)((v2 << 4) | v3));
    v1 = (v1 + 1);
L36:
    v5 = (v1 < 256);
    if (v5) goto L7;
    var call_43 = VM_00011(v0); // VM call; return arity not inferred here
    v4 = call_43;
    goto L46;   // 46
L46:
return v4;
