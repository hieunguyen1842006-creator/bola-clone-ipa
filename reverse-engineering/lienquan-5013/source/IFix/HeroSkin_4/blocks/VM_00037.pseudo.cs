// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Assets.Scripts.GameSystem.CChatController::CheckSend(Assets.Scripts.GameSystem.EChatChannel, System.String, System.Boolean)
// ──────────────────────────────────────────────────────────
// block 37 · 28 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    &&v0 ▸ default(Assets.Scripts.GameSystem.CChatController+enCheckChatResult);
    var call_4 = VM_00038(a2); // VM call; return arity not inferred here
    v1 = (call_4 == 0);
    if (v1) goto L13;
    v0 = 5;
    goto L26;   // 26
L13:
    var call_14 = System.String.IsNullOrEmpty(a2); // external return type unresolved
    v1 = (call_14 == 0);
    if (v1) goto L23;
    v0 = 5;
    goto L26;   // 26
L23:
    v0 = 0;
    goto L26;   // 26
L26:
return v0;
