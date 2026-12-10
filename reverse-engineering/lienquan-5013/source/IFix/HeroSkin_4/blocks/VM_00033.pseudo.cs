// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 33 · 77 instructions · handlers=[[0, 14, 1, 73, 73, 76]]
// ──────────────────────────────────────────────────────────
    var call_1 = Assets.LuaAdapter.LuaRoot.get_LuaEnv(); // external return type unresolved
    v0 = call_1;
    v5 = ((v0 == null) == 0);
    if (v5) goto L13;
    goto L76;   // 76
L13:
    var call_14 = VM_00034(a0); // VM call; return arity not inferred here
    v1 = call_14;
    var call_17 = VM_00034(a1); // VM call; return arity not inferred here
    v2 = call_17;
    v6 = new System.String[9];
    v6[0] = "pcall(function() local ui=nil; local n=rawget(_G,'N'); if n and n.OLDSYS_CUIManager then ui=n.OLDSYS_CUIManager.instance or (n.OLDSYS_CUIManager.GetInstance and n.OLDSYS_CUIManager.GetInstance()); end; if not ui then local cs=rawget(_G,'CS'); local u=cs and cs.Assets and cs.Assets.Scripts and cs.Assets.Scripts.UI and cs.Assets.Scripts.UI.OLDSYS_CUIManager; if u then ui=u.instance or (u.GetInstance and u.GetInstance()); end; end; if ui then if ui.OpenMessageBoxWithTitle then pcall(function() ui:OpenMessageBoxWithTitle('";
    v6[1] = v2;
    v6[2] = "','";
    v6[3] = v1;
    v6[4] = "',false) end); elseif ui.OpenTips then pcall(function() ui:OpenTips('";
    v6[5] = v1;
    v6[6] = ": ";
    v6[7] = v2;
    v6[8] = "',false,6.0) end); end; end; end)";
    var call_59 = System.String.Concat(v6); // external return type unresolved
    v3 = call_59;
    var call_61 = System.Text.Encoding.get_UTF8(); // external return type unresolved
    var call_63 = System.Text.Encoding.GetBytes(call_61, v3); // external return type unresolved
    v4 = call_63;
    var call_69 = XLua.LuaEnv.DoString(v0, v4, "@ui_msg", null); // external return type unresolved
    /*pop*/ call_69;
    goto L76;   // 76
L73:
    /*pop*/ caughtException_73;
    goto L76;   // 76
L76:
return;
    // handler table: [[0, 14, 1, 73, 73, 76]]
