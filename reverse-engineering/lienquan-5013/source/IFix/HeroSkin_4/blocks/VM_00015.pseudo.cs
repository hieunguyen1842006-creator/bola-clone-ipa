// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 15 · 28 instructions · handlers=[[2, -1, 6, 17, 17, 26]]
// ──────────────────────────────────────────────────────────
    var call_1 = System.Text.Encoding.get_UTF8(); // external return type unresolved
    var call_3 = System.Text.Encoding.GetBytes(call_1, a0); // external return type unresolved
    v0 = new System.Security.Cryptography.HMACSHA256..ctor(call_3);
    var call_7 = System.Text.Encoding.get_UTF8(); // external return type unresolved
    var call_9 = System.Text.Encoding.GetBytes(call_7, a1); // external return type unresolved
    var call_10 = System.Security.Cryptography.HashAlgorithm.ComputeHash(v0, call_9); // external return type unresolved
    v1 = call_10;
    var call_13 = VM_00009(v1); // VM call; return arity not inferred here
    v2 = call_13;
    goto L26; /* Leave operand is absolute; finally handlers apply */
    goto L17;   // 17
L17:
    v3 = (v0 == null);
    if (v3) goto L25;
    var call_24 = System.IDisposable.Dispose(v0); // external return type unresolved
L25:
/* endfinally */
L26:
return v2;
    // handler table: [[2, -1, 6, 17, 17, 26]]
