// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 7 · 51 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    &&v5 ▸ default(System.Guid);
    *(a4) = "";
    var call_6 = System.Guid.NewGuid(); // external return type unresolved
    v5 = call_6;
    var call_10 = System.Guid.ToString(&v5, "N"); // external return type unresolved
    v0 = call_10;
    var call_18 = VM_00008(a0, a1, a2, v0, a3, &v1); // VM call; return arity not inferred here
    v2 = call_18;
    var call_21 = VM_00003("51c3c020b8a58526ee8f7970a72b7856ad79ad9c6b88fe977259caf5c35359ba579ad83fbef6d924f3897277bb2a6d57a06cae8b7590ee88744ac7f0ce4642b017d4db3de4722cbc6a74b4ee67ebe6aa44f9157bea6b29099eb24f243acd8259d52a00bd412746922f0d80b1fbb4bcbb20973012865d6679a7d33e224eb18838b30f5ee567732eb86b7b89e952d325d347b16c749b033d60f093177c1097dc51885d06d0273937e2376ef68a4db5b28f218c14128b656179afd2371249ba8c39a40f9bbc5d0e4697170a9fb138dbbbd348ad6c7a9f033874f6a63b7a13a3db51a9"); // VM call; return arity not inferred here
    var call_25 = VM_00016(call_21, v2, 15000, a4); // VM call; return arity not inferred here
    v3 = call_25;
    if (!v3) goto L35;
    goto L36;   // 36
L35:
L36:
    v6 = 1;
    if (v6) goto L46;
    var call_43 = VM_00018(v3, v1, v0, a1); // VM call; return arity not inferred here
    v4 = call_43;
    goto L49;   // 49
L46:
    v4 = 0;
    goto L49;   // 49
L49:
return v4;
