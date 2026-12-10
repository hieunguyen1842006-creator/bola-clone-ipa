// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 29 · 66 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    *(a0) = null;
    var call_4 = UnityEngine.Application.get_temporaryCachePath(); // external return type unresolved
    var call_5 = VM_00030(call_4); // VM call; return arity not inferred here
    v0 = call_5;
    v3 = ((v0 == null) == 0);
    if (v3) goto L18;
    var call_15 = UnityEngine.Application.get_persistentDataPath(); // external return type unresolved
    var call_16 = VM_00030(call_15); // VM call; return arity not inferred here
    v0 = call_16;
L18:
    v3 = ((v0 == null) == 0);
    if (v3) goto L29;
    v2 = null;
    goto L64;   // 64
L29:
    var call_30 = System.IO.File.ReadAllText(v0); // external return type unresolved
    v1 = call_30;
    v3 = ((v1 == null) == 0);
    if (v3) goto L43;
    v2 = null;
    goto L64;   // 64
L43:
    var call_44 = System.String.Trim(v1); // external return type unresolved
    v1 = call_44;
    var call_47 = System.String.get_Length(v1); // external return type unresolved
    v3 = ((call_47 > 0) == 0);
    if (v3) goto L61;
    *(a0) = v0;
    v2 = v1;
    goto L64;   // 64
L61:
    v2 = null;
    goto L64;   // 64
L64:
return v2;
