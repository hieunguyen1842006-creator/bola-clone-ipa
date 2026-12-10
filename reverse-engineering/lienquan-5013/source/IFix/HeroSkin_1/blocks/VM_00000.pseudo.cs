// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: com.tencent.pandora.Pandora::GetHOKDeviceDefaultLevel()
// ──────────────────────────────────────────────────────────
// block 0 · 11 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_3 = bq.log.info(SGameLog/*static*/, "GetHOKDeviceDefaultLevel Fix"); // external return type unresolved
    /*pop*/ call_3;
    var call_5 = MonoSingleton`1[[Assets.Scripts.GameSystem.PandoraSys.get_instance(); // external return type unresolved
    var call_6 = Assets.Scripts.GameSystem.PandoraSys.GetPandoraDeviceLevel(call_5); // external return type unresolved
    v0 = call_6;
    var call_9 = System.Int32.ToString(&v0); // external return type unresolved
return call_9;
