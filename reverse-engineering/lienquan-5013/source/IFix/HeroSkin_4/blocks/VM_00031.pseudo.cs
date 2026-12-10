// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 31 · 60 instructions · handlers=[[0, 14, 1, 53, 53, 58]]
// ──────────────────────────────────────────────────────────
    var call_1 = Assets.Scripts.UI.ClipboardManager.GetTextFromClipboard(); // external return type unresolved
    v0 = call_1;
    var call_4 = System.String.IsNullOrEmpty(v0); // external return type unresolved
    v3 = (call_4 == 0);
    if (v3) goto L14;
    v2 = null;
    goto L58;   // 58
L14:
    var call_15 = System.String.Trim(v0); // external return type unresolved
    v1 = call_15;
    var call_20 = System.String.StartsWith(v1, "/key ", 5); // external return type unresolved
    if (call_20) goto L29;
    var call_25 = System.String.StartsWith(v1, "!key ", 5); // external return type unresolved
    goto L30;   // 30
L29:
L30:
    v3 = 0;
    if (v3) goto L38;
    var call_35 = System.String.Substring(v1, 5); // external return type unresolved
    var call_36 = System.String.Trim(call_35); // external return type unresolved
    v1 = call_36;
L38:
    var call_39 = VM_00032(v1); // VM call; return arity not inferred here
    v3 = (call_39 == 0);
    if (v3) goto L49;
    v2 = v1;
    goto L58;   // 58
L49:
    v2 = null;
    goto L58;   // 58
L53:
    /*pop*/ caughtException_53;
    v2 = null;
    goto L58;   // 58
L58:
return v2;
    // handler table: [[0, 14, 1, 53, 53, 58]]
