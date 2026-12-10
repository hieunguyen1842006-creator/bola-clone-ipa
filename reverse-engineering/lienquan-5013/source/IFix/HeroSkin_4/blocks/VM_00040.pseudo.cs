// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 40 · 103 instructions · handlers=[[0, 14, 1, 99, 99, 102]]
// ──────────────────────────────────────────────────────────
    var call_1 = Assets.LuaAdapter.LuaRoot.get_LuaEnv(); // external return type unresolved
    v0 = call_1;
    v4 = ((v0 == null) == 0);
    if (v4) goto L13;
    goto L102;   // 102
L13:
    var call_14 = VM_00034(a1); // VM call; return arity not inferred here
    v1 = call_14;
    var call_17 = VM_00034(a2); // VM call; return arity not inferred here
    v2 = call_17;
    v5 = new System.String[15];
    v5[0] = "pcall(function() if rawget(_G,'__kr_key_gui_wait') then   rawset(_G,'__kr_key_gui_ok',";
    if (a0) goto L32;
    goto L33;   // 33
L32:
L33:
    1["false"] = "true";
    v5[2] = ");   rawset(_G,'__kr_key_gui_msg','";
    v5[3] = v2;
    v5[4] = "');   rawset(_G,'__kr_key_gui_ttl','";
    v5[5] = v1;
    v5[6] = "');   return; end; local ui=nil; local n=rawget(_G,'N'); if n and n.OLDSYS_CUIManager then ui=n.OLDSYS_CUIManager.instance or (n.OLDSYS_CUIManager.GetInstance and n.OLDSYS_CUIManager.GetInstance()); end; if not ui then local cs=rawget(_G,'CS'); local u=cs and cs.Assets and cs.Assets.Scripts and cs.Assets.Scripts.UI and cs.Assets.Scripts.UI.OLDSYS_CUIManager; if u then ui=u.instance or (u.GetInstance and u.GetInstance()); end; end; if ui and ui.OpenMessageBoxWithTitle then pcall(function() ui:OpenMessageBoxWithTitle('";
    v5[7] = v2;
    v5[8] = "','";
    v5[9] = v1;
    v5[10] = "',false) end); elseif ui and ui.OpenTips then pcall(function() ui:OpenTips('";
    v5[11] = v1;
    v5[12] = ": ";
    v5[13] = v2;
    v5[14] = "',false,6.0) end); end; end)";
    var call_87 = System.String.Concat(v5); // external return type unresolved
    v3 = call_87;
    var call_90 = System.Text.Encoding.get_UTF8(); // external return type unresolved
    var call_92 = System.Text.Encoding.GetBytes(call_90, v3); // external return type unresolved
    var call_95 = XLua.LuaEnv.DoString(v0, call_92, "@ui_res", null); // external return type unresolved
    /*pop*/ call_95;
    goto L102;   // 102
L99:
    /*pop*/ caughtException_99;
    goto L102;   // 102
L102:
return;
    // handler table: [[0, 14, 1, 99, 99, 102]]
