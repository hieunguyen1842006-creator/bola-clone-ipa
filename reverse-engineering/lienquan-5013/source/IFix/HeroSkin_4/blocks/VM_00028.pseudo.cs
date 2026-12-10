// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 28 · 19 instructions · handlers=[[0, 14, 1, 15, 15, 18]]
// ──────────────────────────────────────────────────────────
    var call_2 = VM_00003("d52a0cbc6d024697170bafac38ff8ad352b06c798bc7675cabd51b264e87b439a31e5ff7437320ad6a65ade852ffe7be7c"); // VM call; return arity not inferred here
    var call_3 = UnityEngine.PlayerPrefs.DeleteKey(call_2); // external return type unresolved
    var call_5 = UnityEngine.PlayerPrefs.DeleteKey("라이선스상태저장소.표시코드"); // external return type unresolved
    var call_7 = UnityEngine.PlayerPrefs.DeleteKey("라이선스상태저장소.만료시각"); // external return type unresolved
    var call_9 = UnityEngine.PlayerPrefs.DeleteKey("라이선스상태저장소.패키지명"); // external return type unresolved
    var call_11 = UnityEngine.PlayerPrefs.DeleteKey("라이선스상태저장소.활성기능수"); // external return type unresolved
    var call_12 = UnityEngine.PlayerPrefs.Save(); // external return type unresolved
    goto L18;   // 18
L15:
    /*pop*/ caughtException_15;
    goto L18;   // 18
L18:
return;
    // handler table: [[0, 14, 1, 15, 15, 18]]
