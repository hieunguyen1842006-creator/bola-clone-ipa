// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Assets.Scripts.GameSystem.CChatController::CChatNetUT_Send_Guild_Chat(System.String)
// ──────────────────────────────────────────────────────────
// block 44 · 12 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_2 = VM_00038(a1); // VM call; return arity not inferred here
    v0 = (call_2 == 0);
    if (v0) goto L9;
    goto L11;   // 11
L9:
    var call_10 = Assets.Scripts.GameSystem.CChatNetUT.Send_Guild_Chat(a1); // external return type unresolved
L11:
return;
