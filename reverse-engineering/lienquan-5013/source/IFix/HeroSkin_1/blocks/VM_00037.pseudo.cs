// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Assets.Scripts.GameLogic.BattleLogic::OnPrepareFight()
// ──────────────────────────────────────────────────────────
// block 37 · 168 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    &&v2 ▸ default(CSProtocol.COM_GAME_TYPE);
    &&v4 ▸ default(SGameRenderQuality);
    &&v5 ▸ default(Assets.Scripts.Framework.EFPSMode);
    var call_7 = Kyrios.KyriosFramework.get_VActionMgr(); // external return type unresolved
    if (!call_7) goto L11;
    var call_9 = Kyrios.KyriosFramework.get_VActionMgr(); // external return type unresolved
    var call_10 = Kyrios.VAGE.VAgeWrapManger.OnPostBeginPlay(call_9); // external return type unresolved
L11:
    var call_11 = Singleton`1[[Assets.Scripts.GameLogic.LobbyLogic.get_instance(); // external return type unresolved
    if (call_11.inMultiGame) goto L17;
    var call_14 = Singleton`1[[PhoneNotify.PhoneNotifySystem.GetInstance(); // external return type unresolved
    var call_16 = PhoneNotify.PhoneNotifySystem.LoadPage(call_14, "L3"); // external return type unresolved
L17:
    var call_17 = Kyrios.KyriosFramework.get_unityAdapter(); // external return type unresolved
    if (!call_17) goto L22;
    var call_19 = Kyrios.KyriosFramework.get_unityAdapter(); // external return type unresolved
    call_19.PauseHanleCmds = 0;
L22:
    var call_23 = Assets.Scripts.GameLogic.BattleLogic.UpdateSettingAndOpenBattleForm_Noraml(a0); // external return type unresolved
    var call_25 = Assets.Scripts.GameLogic.BattleLogic.GetCurLvelContext(a0); // external return type unresolved
    v0 = call_25;
    if (!v0) goto L40;
    if (!v0.bShowTrainingHelper) goto L40;
    var call_33 = NucleusDrive.Share.SimpleLevelContext.IsAutoChessMode(v0); // external return type unresolved
    if (call_33) goto L40;
    var call_35 = Singleton`1[[Assets.Scripts.UI.OLDSYS_CUIEventManager.GetInstance(); // external return type unresolved
    var call_39 = Assets.Scripts.UI.OLDSYS_CUIEventManager.DispatchUIEvent(call_35, 1190, 0, null); // external return type unresolved
L40:
    var call_40 = MonoSingleton`1[[CameraSystem.GetInstance(); // external return type unresolved
    var call_41 = CameraSystem.PrepareFight(call_40); // external return type unresolved
    var call_45 = Assets.Scripts.GameLogic.BattleLogic.SetCameraShakeState(a0, 0, null); // external return type unresolved
    var call_47 = UnityEngine.GameObject.Find("Design"); // external return type unresolved
    v1 = call_47;
    var call_50 = UnityEngine.Object.op_Implicit(v1); // external return type unresolved
    if (!call_50) goto L56;
    var call_54 = UnityEngine.GameObject.GetComponent(v1); // external return type unresolved
    var call_55 = VM_00038(a0, call_54); // VM call; return arity not inferred here
L56:
    v2 = 1;
    if (!a0.gameContext) goto L70;
    var call_63 = Assets.Scripts.GameLogic.GameContextBase.get_levelContext(a0.gameContext); // external return type unresolved
    if (!call_63) goto L70;
    var call_67 = Assets.Scripts.GameLogic.GameContextBase.get_levelContext(a0.gameContext); // external return type unresolved
    v2 = call_67.GameType;
L70:
    // constrained prefix: CSProtocol.COM_GAME_TYPE
    var call_73 = System.Object.ToString(&v2); // external return type unresolved
    var call_75 = System.String.Concat(call_73, "-"); // external return type unresolved
    v3 = call_75;
    var call_78 = Assets.Scripts.Framework.GameSettings.get_RenderQualityForUser(); // external return type unresolved
    v4 = call_78;
    // constrained prefix: SGameRenderQuality
    var call_83 = System.Object.ToString(&v4); // external return type unresolved
    var call_84 = System.String.Concat(v3, call_83); // external return type unresolved
    v3 = call_84;
    var call_88 = System.String.Concat(v3, "-"); // external return type unresolved
    v3 = call_88;
    var call_91 = Singleton`1[[Assets.Scripts.GameLogic.BattleLogic.GetInstance(); // external return type unresolved
    var call_92 = Assets.Scripts.GameLogic.BattleLogic.GetLevelTypeDescription(call_91); // external return type unresolved
    var call_93 = System.String.Concat(v3, call_92); // external return type unresolved
    v3 = call_93;
    var call_97 = System.String.Concat(v3, "-"); // external return type unresolved
    v3 = call_97;
    var call_100 = Assets.Scripts.Framework.ConfigEnum`1[[Assets.Scripts.Framework.EFPSMode.op_Implicit(FPSMode/*static*/); // external return type unresolved
    v5 = call_100;
    switch ((v5 - 1)) {
        case 0: goto L142;
        case 1: goto L134;
        case 2: goto L126;
        case 3: goto L118;
        case 4: goto L110;
        default: goto L109;
    }
L109:
    goto L150;   // 150
L110:
    v6 = 144;
    var call_114 = System.Int32.ToString(&v6); // external return type unresolved
    var call_115 = System.String.Concat(v3, call_114); // external return type unresolved
    v3 = call_115;
    goto L157;   // 157
L118:
    v6 = 120;
    var call_122 = System.Int32.ToString(&v6); // external return type unresolved
    var call_123 = System.String.Concat(v3, call_122); // external return type unresolved
    v3 = call_123;
    goto L157;   // 157
L126:
    v6 = 90;
    var call_130 = System.Int32.ToString(&v6); // external return type unresolved
    var call_131 = System.String.Concat(v3, call_130); // external return type unresolved
    v3 = call_131;
    goto L157;   // 157
L134:
    v6 = 60;
    var call_138 = System.Int32.ToString(&v6); // external return type unresolved
    var call_139 = System.String.Concat(v3, call_138); // external return type unresolved
    v3 = call_139;
    goto L157;   // 157
L142:
    v6 = 45;
    var call_146 = System.Int32.ToString(&v6); // external return type unresolved
    var call_147 = System.String.Concat(v3, call_146); // external return type unresolved
    v3 = call_147;
    goto L157;   // 157
L150:
    v6 = 30;
    var call_154 = System.Int32.ToString(&v6); // external return type unresolved
    var call_155 = System.String.Concat(v3, call_154); // external return type unresolved
    v3 = call_155;
L157:
    var call_157 = ApolloHelper.GetInstance(); // external return type unresolved
    var call_159 = IApolloHelper.PrepareGsdk(call_157, v3); // external return type unresolved
    var call_160 = ApolloHelper.GetInstance(); // external return type unresolved
    var call_165 = IApolloHelper.ApolloRepoertEvent(call_160, "PrepareFight", null, 1, 1); // external return type unresolved
return 1;
