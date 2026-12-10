// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Assets.Scripts.GameSystem.FightForm::CheckSkillButtonHide_SkillRepalace(PoolObjHandle`1[[Kyrios.Actor.ActorLinker)
// ──────────────────────────────────────────────────────────
// block 28 · 62 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_1 = Singleton`1[[Assets.Scripts.GameLogic.BattleLogic.GetInstance(); // external return type unresolved
    if (call_1) goto L7;
    /*pop*/ call_1;
    goto L8;   // 8
L7:
    var call_7 = Assets.Scripts.GameLogic.BattleLogic.GetCurLvelContext(null); // external return type unresolved
L8:
    v0 = call_7;
    if (!v0) goto L15;
    if (v0.SeasonSurfingSwitch == 1) goto L16;
L15:
return;
L16:
    var call_17 = PoolObjHandle`1[[Kyrios.Actor.ActorLinker.get_HasValue(&a1); // external return type unresolved
    if (!call_17) goto L23;
    var call_20 = PoolObjHandle`1[[Kyrios.Actor.ActorLinker.get_handle(&a1); // external return type unresolved
    if (call_20.SkillControl) goto L24;
L23:
return;
L24:
    var call_25 = PoolObjHandle`1[[Kyrios.Actor.ActorLinker.get_handle(&a1); // external return type unresolved
    var call_28 = Assets.Scripts.GameLogic.SkillComponent.GetSkillSlot(call_25.SkillControl, 12); // external return type unresolved
    v1 = call_28;
    if (v1) goto L33;
return;
L33:
    var call_34 = VM_00027(a0); // VM call; return arity not inferred here
    if (call_34) goto L38;
    goto L42;   // 42
L38:
    var call_39 = VM_00027(a0); // VM call; return arity not inferred here
    var call_41 = Assets.Scripts.GameSystem.CSkillButtonManager.GetButton(call_39, 12); // external return type unresolved
L42:
    v2 = call_41;
    if (!v2) goto L48;
    goto L49;   // 49
L48:
L49:
    v3 = 0;
    var call_51 = Assets.Scripts.GameLogic.SkillSlot.get_IsHide(v1); // external return type unresolved
    if (call_51) goto L56;
    if (v3) goto L56;
return;
L56:
    var call_60 = Assets.Scripts.GameSystem.FightForm.OnSkillSlotStatusChange(a0, 12, 0, 0); // external return type unresolved
return;
