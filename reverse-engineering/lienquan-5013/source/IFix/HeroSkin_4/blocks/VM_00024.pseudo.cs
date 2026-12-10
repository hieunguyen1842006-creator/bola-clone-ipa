// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 24 · 12 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_2 = VM_00003("d53518bc51364697170ba8a938dbbbd35b816c5883c7616c83d42c0f498db53e990e58ca7b732ea96d57912b"); // VM call; return arity not inferred here
    var call_4 = System.String.Concat(call_2, a0); // external return type unresolved
    var call_5 = UnityEngine.PlayerPrefs.DeleteKey(call_4); // external return type unresolved
    var call_7 = VM_00003("d53518bc51364697170ba8a938dbbbd35b816c5883c7616c83d42c0f498db53e990e5fe37f751e896d518f2b"); // VM call; return arity not inferred here
    var call_9 = System.String.Concat(call_7, a0); // external return type unresolved
    var call_10 = UnityEngine.PlayerPrefs.DeleteKey(call_9); // external return type unresolved
return;
