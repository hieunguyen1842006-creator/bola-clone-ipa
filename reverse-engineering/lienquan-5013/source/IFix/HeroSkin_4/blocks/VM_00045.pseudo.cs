// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Assets.Scripts.GameSystem.CChatController::CChatNetUT_Send_Private_Chat(System.UInt64, System.UInt32, System.String)
// ──────────────────────────────────────────────────────────
// block 45 · 14 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_2 = VM_00038(a3); // VM call; return arity not inferred here
    v0 = (call_2 == 0);
    if (v0) goto L9;
    goto L13;   // 13
L9:
    var call_12 = Assets.Scripts.GameSystem.CChatNetUT.Send_Private_Chat(a1, a2, a3); // external return type unresolved
L13:
return;
