// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 14 · 64 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    v0 = new System.Byte[256];
    v1 = 0;
    goto L53;   // 53
L7:
    v2 = (252 - (v1 * 4));
    v3 = a0[v1];
    v0[v2] = ((U1)(v3 >>> 24));
    v0[(v2 + 1)] = ((U1)(v3 >>> 16));
    v0[(v2 + 2)] = ((U1)(v3 >>> 8));
    v0[(v2 + 3)] = ((U1)v3);
    v1 = (v1 + 1);
L53:
    v5 = (v1 < 64);
    if (v5) goto L7;
    v4 = v0;
    goto L62;   // 62
L62:
return v4;
