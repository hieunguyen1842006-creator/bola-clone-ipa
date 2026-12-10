// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Assets.Scripts.GameLogic.LobbyLogic::CreateLocalPlayer(System.UInt32, System.UInt64, System.Int32)
// ──────────────────────────────────────────────────────────
// block 40 · 12 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_1 = Singleton`1[[Assets.Scripts.GameSystem.CRoleInfoManager.GetInstance(); // external return type unresolved
    var call_3 = Assets.Scripts.GameSystem.CRoleInfoManager.SetMaterUUID(call_1, a2); // external return type unresolved
    var call_4 = Singleton`1[[Assets.Scripts.GameSystem.CRoleInfoManager.GetInstance(); // external return type unresolved
    var call_8 = Assets.Scripts.GameSystem.CRoleInfoManager.CreateRoleInfo(call_4, 1, a2, a3); // external return type unresolved
    /*pop*/ call_8;
    var call_10 = VM_00041(); // VM call; return arity not inferred here
return;
