// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 9 · 11 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_2 = System.BitConverter.ToString(a0); // external return type unresolved
    var call_5 = System.String.Replace(call_2, "-", ""); // external return type unresolved
    var call_6 = System.String.ToLowerInvariant(call_5); // external return type unresolved
    v0 = call_6;
    goto L9;   // 9
L9:
return v0;
