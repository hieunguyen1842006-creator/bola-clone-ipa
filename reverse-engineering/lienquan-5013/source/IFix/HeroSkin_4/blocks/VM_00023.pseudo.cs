// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 23 · 88 instructions · handlers=[[0, 14, 1, 84, 84, 87]]
// ──────────────────────────────────────────────────────────
    var call_2 = System.String.IsNullOrEmpty(a0); // external return type unresolved
    if (call_2) goto L9;
    var call_5 = System.String.IsNullOrEmpty(a1); // external return type unresolved
    goto L10;   // 10
L9:
L10:
    v4 = 0;
    if (v4) goto L15;
    goto L87;   // 87
L15:
    var call_16 = VM_00006(a1); // VM call; return arity not inferred here
    v0 = call_16;
    var call_18 = System.Text.Encoding.get_UTF8(); // external return type unresolved
    var call_20 = System.String.Trim(a0); // external return type unresolved
    var call_21 = System.Text.Encoding.GetBytes(call_18, call_20); // external return type unresolved
    v1 = call_21;
    v2 = new System.Byte[((I4)v1.Length)];
    v3 = 0;
    goto L50;   // 50
L31:
    v2[v3] = ((U1)(v1[v3] ^ v0[(v3 % ((I4)v0.Length))]));
    v3 = (v3 + 1);
L50:
    v4 = (v3 < ((I4)v1.Length));
    if (v4) goto L31;
    var call_59 = VM_00003("d52a0cbc6d024697170bafac38ff8ad352b06c798bc7675cabd51b264e87b439a31e5ff7437320ad6a65ade852ffe7be7c"); // VM call; return arity not inferred here
    var call_61 = VM_00009(v2); // VM call; return arity not inferred here
    var call_62 = UnityEngine.PlayerPrefs.SetString(call_59, call_61); // external return type unresolved
    var call_63 = UnityEngine.PlayerPrefs.Save(); // external return type unresolved
    var call_69 = System.Array.Clear(v0, 0, ((I4)v0.Length)); // external return type unresolved
    var call_75 = System.Array.Clear(v1, 0, ((I4)v1.Length)); // external return type unresolved
    var call_81 = System.Array.Clear(v2, 0, ((I4)v2.Length)); // external return type unresolved
    goto L87;   // 87
L84:
    /*pop*/ caughtException_84;
    goto L87;   // 87
L87:
return;
    // handler table: [[0, 14, 1, 84, 84, 87]]
