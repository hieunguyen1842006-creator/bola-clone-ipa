// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 6 · 30 instructions · handlers=[[2, -1, 3, 19, 19, 28]]
// ──────────────────────────────────────────────────────────
    v0 = new System.Security.Cryptography.SHA256Managed..ctor();
    var call_4 = System.Text.Encoding.get_UTF8(); // external return type unresolved
    if (a0) goto L10;
    /*pop*/ a0;
L10:
    var call_10 = System.String.Trim(""); // external return type unresolved
    var call_12 = VM_00003("45fce60f87adf55dc8aa4237e46d3c"); // VM call; return arity not inferred here
    var call_13 = System.String.Concat(call_10, call_12); // external return type unresolved
    var call_14 = System.Text.Encoding.GetBytes(call_4, call_13); // external return type unresolved
    var call_15 = System.Security.Cryptography.HashAlgorithm.ComputeHash(v0, call_14); // external return type unresolved
    v1 = call_15;
    goto L28; /* Leave operand is absolute; finally handlers apply */
    goto L19;   // 19
L19:
    v2 = (v0 == null);
    if (v2) goto L27;
    var call_26 = System.IDisposable.Dispose(v0); // external return type unresolved
L27:
/* endfinally */
L28:
return v1;
    // handler table: [[2, -1, 3, 19, 19, 28]]
