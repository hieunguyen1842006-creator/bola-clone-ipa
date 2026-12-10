// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 4 · 44 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    if (a0 < 48) goto L8;
    goto L9;   // 9
L8:
L9:
    v1 = 1;
    if (v1) goto L17;
    v0 = (a0 - 48);
    goto L42;   // 42
L17:
    if (a0 < 97) goto L24;
    goto L25;   // 25
L24:
L25:
    v1 = 1;
    if (v1) goto L35;
    v0 = ((a0 - 97) + 10);
    goto L42;   // 42
L35:
    v0 = ((a0 - 65) + 10);
    goto L42;   // 42
L42:
return v0;
