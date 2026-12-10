// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 39 · 106 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    *(a1) = 0;
    var call_5 = System.String.IsNullOrEmpty(a0); // external return type unresolved
    v2 = (call_5 == 0);
    if (v2) goto L14;
    v1 = null;
    goto L104;   // 104
L14:
    var call_15 = System.String.Trim(a0); // external return type unresolved
    v0 = call_15;
    var call_18 = System.String.get_Length(v0); // external return type unresolved
    v2 = ((call_18 == 0) == 0);
    if (v2) goto L29;
    v1 = null;
    goto L104;   // 104
L29:
    var call_32 = System.String.StartsWith(v0, "/key ", 5); // external return type unresolved
    if (call_32) goto L41;
    var call_37 = System.String.StartsWith(v0, "!key ", 5); // external return type unresolved
    goto L42;   // 42
L41:
L42:
    v2 = 0;
    if (v2) goto L54;
    *(a1) = 1;
    var call_50 = System.String.Substring(v0, 5); // external return type unresolved
    var call_51 = System.String.Trim(call_50); // external return type unresolved
    v1 = call_51;
    goto L104;   // 104
L54:
    var call_57 = System.String.Equals(v0, "/key", 5); // external return type unresolved
    if (call_57) goto L81;
    var call_62 = System.String.Equals(v0, "!key", 5); // external return type unresolved
    if (call_62) goto L81;
    var call_67 = System.String.Equals(v0, "/status", 5); // external return type unresolved
    if (call_67) goto L81;
    var call_72 = System.String.Equals(v0, "!status", 5); // external return type unresolved
    if (call_72) goto L81;
    var call_77 = System.String.Equals(v0, "/checkkey", 5); // external return type unresolved
    goto L82;   // 82
L81:
L82:
    v2 = 0;
    if (v2) goto L91;
    *(a1) = 1;
    v1 = "";
    goto L104;   // 104
L91:
    var call_92 = VM_00032(v0); // VM call; return arity not inferred here
    v2 = (call_92 == 0);
    if (v2) goto L101;
    v1 = v0;
    goto L104;   // 104
L101:
    v1 = null;
    goto L104;   // 104
L104:
return v1;
