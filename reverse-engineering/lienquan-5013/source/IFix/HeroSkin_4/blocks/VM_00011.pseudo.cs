// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 11 · 58 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    v0 = new System.UInt32[64];
    v1 = 0;
    goto L47;   // 47
L7:
    v2 = (252 - (v1 * 4));
    v0[v1] = ((((a0[v2] << 24) | (a0[(v2 + 1)] << 16)) | (a0[(v2 + 2)] << 8)) | a0[(v2 + 3)]);
    v1 = (v1 + 1);
L47:
    v4 = (v1 < 64);
    if (v4) goto L7;
    v3 = v0;
    goto L56;   // 56
L56:
return v3;
