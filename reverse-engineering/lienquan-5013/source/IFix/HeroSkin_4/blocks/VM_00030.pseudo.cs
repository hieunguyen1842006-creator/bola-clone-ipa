// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 30 · 87 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_2 = System.String.IsNullOrEmpty(a0); // external return type unresolved
    v6 = (call_2 == 0);
    if (v6) goto L11;
    v5 = null;
    goto L85;   // 85
L11:
    var call_12 = VM_00003("52d2cd7ebfe7de"); // VM call; return arity not inferred here
    v0 = call_12;
    var call_16 = VM_00003("6bd2c73fbeedc96cf4ce"); // VM call; return arity not inferred here
    var call_19 = VM_00003("16e3dc31a5f0d926"); // VM call; return arity not inferred here
    var call_21 = System.String.Concat(call_16, "1.64.1", call_19, v0); // external return type unresolved
    var call_22 = System.IO.Path.Combine(a0, call_21); // external return type unresolved
    v1 = call_22;
    var call_25 = System.IO.File.Exists(v1); // external return type unresolved
    v6 = (call_25 == 0);
    if (v6) goto L34;
    v5 = v1;
    goto L85;   // 85
L34:
    var call_36 = VM_00003("6bd2c73fbeedc96cf4ce496db531654ce3"); // VM call; return arity not inferred here
    var call_38 = System.String.Concat(call_36, v0); // external return type unresolved
    var call_39 = System.IO.Path.Combine(a0, call_38); // external return type unresolved
    v2 = call_39;
    var call_42 = System.IO.File.Exists(v2); // external return type unresolved
    v6 = (call_42 == 0);
    if (v6) goto L51;
    v5 = v2;
    goto L85;   // 85
L51:
    var call_53 = VM_00003("6ddfd53ea4ec85"); // VM call; return arity not inferred here
    var call_55 = System.String.Concat(call_53, v0); // external return type unresolved
    var call_56 = System.IO.Path.Combine(a0, call_55); // external return type unresolved
    v3 = call_56;
    var call_59 = System.IO.File.Exists(v3); // external return type unresolved
    v6 = (call_59 == 0);
    if (v6) goto L68;
    v5 = v3;
    goto L85;   // 85
L68:
    var call_70 = System.IO.Path.Combine(a0, v0); // external return type unresolved
    v4 = call_70;
    var call_73 = System.IO.File.Exists(v4); // external return type unresolved
    v6 = (call_73 == 0);
    if (v6) goto L82;
    v5 = v4;
    goto L85;   // 85
L82:
    v5 = null;
    goto L85;   // 85
L85:
return v5;
