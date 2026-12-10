// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: ResCore.DLC.DLCDownloaderMgrImp::IsDLCItemDownloadedWithoutSideEffect(ResCore.DLC.DLCItem)
// ──────────────────────────────────────────────────────────
// block 0 · 45 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    v0 = ((I8)0);
    var call_6 = System.Object.GetHashCode(a1.ResPath); // external return type unresolved
    v1 = call_6;
    if (a0._DLCdownloadSession) goto L13;
return 0;
L13:
    var call_17 = System.Collections.Generic.Dictionary`2[[System.Int32.TryGetValue(a0._downloadedFiles, v1, &v0); // external return type unresolved
    if (!call_17) goto L26;
    var call_22 = ResCore.DLC.DLCDownloaderMgrImp.IsDLCItemNeedDownload(a0, a1, v0); // external return type unresolved
return (call_22 == 0);
L26:
    if (a0.optimizeRecordResCrc) goto L37;
    var call_33 = System.Collections.Generic.HashSet`1[[System.String.Contains(a0._delayCRCCheckPath, a1.ResPath); // external return type unresolved
    if (!call_33) goto L37;
return 1;
L37:
    var call_41 = ResCore.DLC.DLCFileDownloadSession.IsFileExistInServer(a0._DLCdownloadSession, a1.ResPath); // external return type unresolved
return (call_41 == 0);
