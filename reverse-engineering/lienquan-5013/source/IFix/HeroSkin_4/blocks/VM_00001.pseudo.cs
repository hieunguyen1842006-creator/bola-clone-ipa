// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Assets.Scripts.GameSystem.CChatController::CChatUT_EnterLobby()
// ──────────────────────────────────────────────────────────
// block 1 · 4 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_1 = Assets.Scripts.GameSystem.CChatUT.EnterLobby(); // external return type unresolved
    var call_2 = VM_00002(); // VM call; return arity not inferred here
return;
