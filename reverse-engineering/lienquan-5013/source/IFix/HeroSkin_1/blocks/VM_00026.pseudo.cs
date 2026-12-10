// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Assets.Scripts.GameSystem.PersonalButton::RefreshPersonalButtonForSkillButton(System.Boolean)
// ──────────────────────────────────────────────────────────
// block 26 · 146 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_3 = Assets.Scripts.GameSystem.FightForm.GetSkillBtnFormScript(a0.m_refFightForm); // external return type unresolved
    v0 = call_3;
    var call_7 = UnityEngine.Object.op_Equality(null, v0); // external return type unresolved
    if (!call_7) goto L14;
    var call_11 = bq.log.error(SGameLog/*static*/, "PresonalButton::RefreshPersonalButtonForSkillButton:: Failed, _formSkillBtnScript is null"); // external return type unresolved
    /*pop*/ call_11;
return;
L14:
    var call_16 = VM_00027(a0.m_refFightForm); // VM call; return arity not inferred here
    var call_19 = Assets.Scripts.GameSystem.CSkillButtonManager.GetButton(call_16, 0); // external return type unresolved
    v1 = call_19;
    var call_24 = Assets.Scripts.GameSystem.PersonalButton.RefreshPersonalButtonForSkillButton(a0, v1, a1); // external return type unresolved
    if (!a1) goto L30;
    var call_29 = Assets.Scripts.GameSystem.SkillButton.PreloadPersonalButton(v1, 1); // external return type unresolved
L30:
    var call_33 = Assets.Scripts.GameSystem.CSkillButtonManager.GetAttackButton(call_29, v0, 8); // external return type unresolved
    v2 = call_33;
    var call_38 = Assets.Scripts.GameSystem.PersonalButton.RefreshPersonalButtonForSkillButton(a0, v2, a1); // external return type unresolved
    var call_42 = Assets.Scripts.GameSystem.CSkillButtonManager.GetAttackButton(call_38, v0, 15); // external return type unresolved
    v3 = call_42;
    var call_47 = Assets.Scripts.GameSystem.PersonalButton.RefreshPersonalButtonForSkillButton(a0, v3, a1); // external return type unresolved
    var call_51 = Assets.Scripts.GameSystem.CSkillButtonManager.GetAttackButton(call_47, v0, 16); // external return type unresolved
    v4 = call_51;
    var call_56 = Assets.Scripts.GameSystem.PersonalButton.RefreshPersonalButtonForSkillButton(a0, v4, a1); // external return type unresolved
    var call_60 = Assets.Scripts.GameSystem.CSkillButtonManager.GetAttackButton(call_56, v0, 18); // external return type unresolved
    v5 = call_60;
    var call_65 = Assets.Scripts.GameSystem.PersonalButton.RefreshPersonalButtonForSkillButton(a0, v5, a1); // external return type unresolved
    var call_68 = Assets.Scripts.GameSystem.CSkillButtonManager.GetButton(call_65, 1); // external return type unresolved
    v6 = call_68;
    var call_73 = Assets.Scripts.GameSystem.PersonalButton.RefreshPersonalButtonForSkillButton(a0, v6, a1); // external return type unresolved
    var call_76 = Assets.Scripts.GameSystem.CSkillButtonManager.GetButton(call_73, 2); // external return type unresolved
    v7 = call_76;
    var call_81 = Assets.Scripts.GameSystem.PersonalButton.RefreshPersonalButtonForSkillButton(a0, v7, a1); // external return type unresolved
    var call_84 = Assets.Scripts.GameSystem.CSkillButtonManager.GetButton(call_81, 3); // external return type unresolved
    v8 = call_84;
    var call_89 = Assets.Scripts.GameSystem.PersonalButton.RefreshPersonalButtonForSkillButton(a0, v8, a1); // external return type unresolved
    var call_92 = Assets.Scripts.GameSystem.CSkillButtonManager.GetButton(call_89, 13); // external return type unresolved
    v9 = call_92;
    var call_97 = Assets.Scripts.GameSystem.PersonalButton.RefreshPersonalButtonForSkillButton(a0, v9, a1); // external return type unresolved
    var call_100 = Assets.Scripts.GameSystem.CSkillButtonManager.GetButton(call_97, 4); // external return type unresolved
    v10 = call_100;
    var call_105 = Assets.Scripts.GameSystem.PersonalButton.RefreshPersonalButtonForSkillButton(a0, v10, a1); // external return type unresolved
    var call_108 = Assets.Scripts.GameSystem.CSkillButtonManager.GetButton(call_105, 5); // external return type unresolved
    v11 = call_108;
    var call_113 = Assets.Scripts.GameSystem.PersonalButton.RefreshPersonalButtonForSkillButton(a0, v11, a1); // external return type unresolved
    var call_116 = Assets.Scripts.GameSystem.CSkillButtonManager.GetButton(call_113, 6); // external return type unresolved
    v12 = call_116;
    var call_121 = Assets.Scripts.GameSystem.PersonalButton.RefreshPersonalButtonForSkillButton(a0, v12, a1); // external return type unresolved
    var call_124 = Assets.Scripts.GameSystem.CSkillButtonManager.GetButton(call_121, 9); // external return type unresolved
    v13 = call_124;
    var call_129 = Assets.Scripts.GameSystem.PersonalButton.RefreshPersonalButtonForSkillButton(a0, v13, a1); // external return type unresolved
    var call_132 = Assets.Scripts.GameSystem.CSkillButtonManager.GetButton(call_129, 11); // external return type unresolved
    v14 = call_132;
    var call_137 = Assets.Scripts.GameSystem.PersonalButton.RefreshPersonalButtonForSkillButton(a0, v14, a1); // external return type unresolved
    var call_139 = Assets.Scripts.GameSystem.CSkillButtonManager.GetButton(call_137, 15); // external return type unresolved
    v15 = call_139;
    var call_144 = Assets.Scripts.GameSystem.PersonalButton.RefreshPersonalButtonForSkillButton(a0, v15, a1); // external return type unresolved
return;
