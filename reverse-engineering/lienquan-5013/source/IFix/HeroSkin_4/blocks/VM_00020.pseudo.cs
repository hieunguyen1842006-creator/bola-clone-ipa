// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 20 · 22 instructions · handlers=[[2, -1, 3, 11, 11, 20]]
// ──────────────────────────────────────────────────────────
    v0 = new System.Security.Cryptography.SHA256Managed..ctor();
    var call_4 = System.Text.Encoding.get_UTF8(); // external return type unresolved
    var call_6 = System.Text.Encoding.GetBytes(call_4, a0); // external return type unresolved
    var call_7 = System.Security.Cryptography.HashAlgorithm.ComputeHash(v0, call_6); // external return type unresolved
    v1 = call_7;
    goto L20; /* Leave operand is absolute; finally handlers apply */
    goto L11;   // 11
L11:
    v2 = (v0 == null);
    if (v2) goto L19;
    var call_18 = System.IDisposable.Dispose(v0); // external return type unresolved
L19:
/* endfinally */
L20:
return v1;
    // handler table: [[2, -1, 3, 11, 11, 20]]
