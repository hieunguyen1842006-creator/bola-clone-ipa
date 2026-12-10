// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 27 · 24 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_2 = VM_00003("d53518bc51364697170ba8a938dbbbd35b816c5883c7616c83d42c0f498db53e990e58ca7b732ea96d57912b"); // VM call; return arity not inferred here
    var call_4 = System.String.Concat(call_2, a0); // external return type unresolved
    var call_6 = UnityEngine.PlayerPrefs.GetInt(call_4, 0); // external return type unresolved
    if (!call_6) goto L19;
    var call_9 = UnityEngine.PlayerPrefs.HasKey(a0); // external return type unresolved
    if (call_9) goto L17;
    var call_12 = VM_00003("d53518bc51364697170ba8a938dbbbd35b816c5883c7616c83d42c0f498db53e990e5fe37f751e896d518f2b"); // VM call; return arity not inferred here
    var call_14 = System.String.Concat(call_12, a0); // external return type unresolved
    var call_15 = UnityEngine.PlayerPrefs.HasKey(call_14); // external return type unresolved
    goto L18;   // 18
L17:
L18:
    goto L20;   // 20
L19:
L20:
    v0 = 0;
    goto L22;   // 22
L22:
return v0;
