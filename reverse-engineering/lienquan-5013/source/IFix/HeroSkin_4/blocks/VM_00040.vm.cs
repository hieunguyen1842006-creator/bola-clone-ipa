// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: [[0, 14, 1, 99, 99, 102]]
void VM_00040(VmState vm) {
  L00000: vm.StackSpace(0x92, 393220);
  L00001: vm.CallExtern(0x7A, 99); // argc=0; method[99] = Assets.LuaAdapter.LuaRoot::get_LuaEnv()
  L00002: vm.Stloc(0x24, 0);
  L00003: vm.Ldloc(0x48, 0);
  L00004: vm.Ldnull(0x75, 0);
  L00005: vm.Ceq(0xA6, 0);
  L00006: vm.Ldc_I4(0x8F, 0);
  L00007: vm.Ceq(0xA6, 0);
  L00008: vm.Stloc(0x24, 4);
  L00009: vm.Ldloc(0x48, 4);
  L00010: vm.Brtrue(0x7F, 3); // branch target PC=13; relative
  L00011: vm.Br(0x5D, 91); // branch target PC=102; relative
  L00012: vm.Nop(0x67, 0);
  L00013: vm.Ldarg(0xA4, 1);
  L00014: vm.Call(0x2D, 65570); // argc=1; VM_00034
  L00015: vm.Stloc(0x24, 1);
  L00016: vm.Ldarg(0xA4, 2);
  L00017: vm.Call(0x2D, 65570); // argc=1; VM_00034
  L00018: vm.Stloc(0x24, 2);
  L00019: vm.Ldc_I4(0x8F, 15);
  L00020: vm.Newarr(0x59, 6); // type[6] = System.String, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00021: vm.Stloc(0x24, 5);
  L00022: vm.Ldloc(0x48, 5);
  L00023: vm.Ldc_I4(0x8F, 0);
  L00024: vm.Ldstr(0x27, 147); // string[147] = "pcall(function() if rawget(_G,'__kr_key_gui_wait') then   rawset(_G,'__kr_key_gui_ok',"
  L00025: vm.Stelem_Ref(0xAF, 0);
  L00026: vm.Ldloc(0x48, 5);
  L00027: vm.Ldc_I4(0x8F, 1);
  L00028: vm.Ldarg(0xA4, 0);
  L00029: vm.Brtrue(0x7F, 3); // branch target PC=32; relative
  L00030: vm.Ldstr(0x27, 66); // string[66] = "false"
  L00031: vm.Br(0x5D, 2); // branch target PC=33; relative
  L00032: vm.Ldstr(0x27, 65); // string[65] = "true"
  L00033: vm.Stelem_Ref(0xAF, 0);
  L00034: vm.Ldloc(0x48, 5);
  L00035: vm.Ldc_I4(0x8F, 2);
  L00036: vm.Ldstr(0x27, 148); // string[148] = ");   rawset(_G,'__kr_key_gui_msg','"
  L00037: vm.Stelem_Ref(0xAF, 0);
  L00038: vm.Ldloc(0x48, 5);
  L00039: vm.Ldc_I4(0x8F, 3);
  L00040: vm.Ldloc(0x48, 2);
  L00041: vm.Stelem_Ref(0xAF, 0);
  L00042: vm.Ldloc(0x48, 5);
  L00043: vm.Ldc_I4(0x8F, 4);
  L00044: vm.Ldstr(0x27, 149); // string[149] = "');   rawset(_G,'__kr_key_gui_ttl','"
  L00045: vm.Stelem_Ref(0xAF, 0);
  L00046: vm.Ldloc(0x48, 5);
  L00047: vm.Ldc_I4(0x8F, 5);
  L00048: vm.Ldloc(0x48, 1);
  L00049: vm.Stelem_Ref(0xAF, 0);
  L00050: vm.Ldloc(0x48, 5);
  L00051: vm.Ldc_I4(0x8F, 6);
  L00052: vm.Ldstr(0x27, 150); // string[150] = "');   return; end; local ui=nil; local n=rawget(_G,'N'); if n and n.OLDSYS_CUIManager then ui=n.OLDSYS_CUIManager.instance or (n.OLDSYS_CUIManager.GetInstance and n.OLDSYS_CUIManager.GetInstance()); end; if not ui then local cs=rawget(_G,'CS'); local u=cs and cs.Assets and cs.Assets.Scripts and cs.Assets.Scripts.UI and cs.Assets.Scripts.UI.OLDSYS_CUIManager; if u then ui=u.instance or (u.GetInstance and u.GetInstance()); end; end; if ui and ui.OpenMessageBoxWithTitle then pcall(function() ui:OpenMessageBoxWithTitle('"
  L00053: vm.Stelem_Ref(0xAF, 0);
  L00054: vm.Ldloc(0x48, 5);
  L00055: vm.Ldc_I4(0x8F, 7);
  L00056: vm.Ldloc(0x48, 2);
  L00057: vm.Stelem_Ref(0xAF, 0);
  L00058: vm.Ldloc(0x48, 5);
  L00059: vm.Ldc_I4(0x8F, 8);
  L00060: vm.Ldstr(0x27, 96); // string[96] = "','"
  L00061: vm.Stelem_Ref(0xAF, 0);
  L00062: vm.Ldloc(0x48, 5);
  L00063: vm.Ldc_I4(0x8F, 9);
  L00064: vm.Ldloc(0x48, 1);
  L00065: vm.Stelem_Ref(0xAF, 0);
  L00066: vm.Ldloc(0x48, 5);
  L00067: vm.Ldc_I4(0x8F, 10);
  L00068: vm.Ldstr(0x27, 151); // string[151] = "',false) end); elseif ui and ui.OpenTips then pcall(function() ui:OpenTips('"
  L00069: vm.Stelem_Ref(0xAF, 0);
  L00070: vm.Ldloc(0x48, 5);
  L00071: vm.Ldc_I4(0x8F, 11);
  L00072: vm.Ldloc(0x48, 1);
  L00073: vm.Stelem_Ref(0xAF, 0);
  L00074: vm.Ldloc(0x48, 5);
  L00075: vm.Ldc_I4(0x8F, 12);
  L00076: vm.Ldstr(0x27, 98); // string[98] = ": "
  L00077: vm.Stelem_Ref(0xAF, 0);
  L00078: vm.Ldloc(0x48, 5);
  L00079: vm.Ldc_I4(0x8F, 13);
  L00080: vm.Ldloc(0x48, 2);
  L00081: vm.Stelem_Ref(0xAF, 0);
  L00082: vm.Ldloc(0x48, 5);
  L00083: vm.Ldc_I4(0x8F, 14);
  L00084: vm.Ldstr(0x27, 152); // string[152] = "',false,6.0) end); end; end)"
  L00085: vm.Stelem_Ref(0xAF, 0);
  L00086: vm.Ldloc(0x48, 5);
  L00087: vm.CallExtern(0x7A, 65582); // argc=1; method[46] = System.String::Concat(System.String[])
  L00088: vm.Stloc(0x24, 3);
  L00089: vm.Ldloc(0x48, 0);
  L00090: vm.CallExtern(0x7A, 12); // argc=0; method[12] = System.Text.Encoding::get_UTF8()
  L00091: vm.Ldloc(0x48, 3);
  L00092: vm.CallExtern(0x7A, 131096); // argc=2; method[24] = System.Text.Encoding::GetBytes(System.String)
  L00093: vm.Ldstr(0x27, 153); // string[153] = "@ui_res"
  L00094: vm.Ldnull(0x75, 0);
  L00095: vm.CallExtern(0x7A, 262245); // argc=4; method[101] = XLua.LuaEnv::DoString(System.Byte[], System.String, XLua.LuaTable)
  L00096: vm.Pop(0x80, 0);
  L00097: vm.Br(0x5D, 5); // branch target PC=102; relative
  L00098: vm.Nop(0x67, 0);
  L00099: vm.Pop(0x80, 0);
  L00100: vm.Br(0x5D, 2); // branch target PC=102; relative
  L00101: vm.Nop(0x67, 0);
  L00102: vm.Ret(0xAD, 0);
}
