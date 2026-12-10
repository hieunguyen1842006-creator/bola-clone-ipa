// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: [[0, 14, 1, 73, 73, 76]]
void VM_00033(VmState vm) {
  L00000: vm.StackSpace(0x92, 458756);
  L00001: vm.CallExtern(0x7A, 99); // argc=0; method[99] = Assets.LuaAdapter.LuaRoot::get_LuaEnv()
  L00002: vm.Stloc(0x24, 0);
  L00003: vm.Ldloc(0x48, 0);
  L00004: vm.Ldnull(0x75, 0);
  L00005: vm.Ceq(0xA6, 0);
  L00006: vm.Ldc_I4(0x8F, 0);
  L00007: vm.Ceq(0xA6, 0);
  L00008: vm.Stloc(0x24, 5);
  L00009: vm.Ldloc(0x48, 5);
  L00010: vm.Brtrue(0x7F, 3); // branch target PC=13; relative
  L00011: vm.Br(0x5D, 65); // branch target PC=76; relative
  L00012: vm.Nop(0x67, 0);
  L00013: vm.Ldarg(0xA4, 0);
  L00014: vm.Call(0x2D, 65570); // argc=1; VM_00034
  L00015: vm.Stloc(0x24, 1);
  L00016: vm.Ldarg(0xA4, 1);
  L00017: vm.Call(0x2D, 65570); // argc=1; VM_00034
  L00018: vm.Stloc(0x24, 2);
  L00019: vm.Ldc_I4(0x8F, 9);
  L00020: vm.Newarr(0x59, 6); // type[6] = System.String, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00021: vm.Stloc(0x24, 6);
  L00022: vm.Ldloc(0x48, 6);
  L00023: vm.Ldc_I4(0x8F, 0);
  L00024: vm.Ldstr(0x27, 95); // string[95] = "pcall(function() local ui=nil; local n=rawget(_G,'N'); if n and n.OLDSYS_CUIManager then ui=n.OLDSYS_CUIManager.instance or (n.OLDSYS_CUIManager.GetInstance and n.OLDSYS_CUIManager.GetInstance()); end; if not ui then local cs=rawget(_G,'CS'); local u=cs and cs.Assets and cs.Assets.Scripts and cs.Assets.Scripts.UI and cs.Assets.Scripts.UI.OLDSYS_CUIManager; if u then ui=u.instance or (u.GetInstance and u.GetInstance()); end; end; if ui then if ui.OpenMessageBoxWithTitle then pcall(function() ui:OpenMessageBoxWithTitle('"
  L00025: vm.Stelem_Ref(0xAF, 0);
  L00026: vm.Ldloc(0x48, 6);
  L00027: vm.Ldc_I4(0x8F, 1);
  L00028: vm.Ldloc(0x48, 2);
  L00029: vm.Stelem_Ref(0xAF, 0);
  L00030: vm.Ldloc(0x48, 6);
  L00031: vm.Ldc_I4(0x8F, 2);
  L00032: vm.Ldstr(0x27, 96); // string[96] = "','"
  L00033: vm.Stelem_Ref(0xAF, 0);
  L00034: vm.Ldloc(0x48, 6);
  L00035: vm.Ldc_I4(0x8F, 3);
  L00036: vm.Ldloc(0x48, 1);
  L00037: vm.Stelem_Ref(0xAF, 0);
  L00038: vm.Ldloc(0x48, 6);
  L00039: vm.Ldc_I4(0x8F, 4);
  L00040: vm.Ldstr(0x27, 97); // string[97] = "',false) end); elseif ui.OpenTips then pcall(function() ui:OpenTips('"
  L00041: vm.Stelem_Ref(0xAF, 0);
  L00042: vm.Ldloc(0x48, 6);
  L00043: vm.Ldc_I4(0x8F, 5);
  L00044: vm.Ldloc(0x48, 1);
  L00045: vm.Stelem_Ref(0xAF, 0);
  L00046: vm.Ldloc(0x48, 6);
  L00047: vm.Ldc_I4(0x8F, 6);
  L00048: vm.Ldstr(0x27, 98); // string[98] = ": "
  L00049: vm.Stelem_Ref(0xAF, 0);
  L00050: vm.Ldloc(0x48, 6);
  L00051: vm.Ldc_I4(0x8F, 7);
  L00052: vm.Ldloc(0x48, 2);
  L00053: vm.Stelem_Ref(0xAF, 0);
  L00054: vm.Ldloc(0x48, 6);
  L00055: vm.Ldc_I4(0x8F, 8);
  L00056: vm.Ldstr(0x27, 99); // string[99] = "',false,6.0) end); end; end; end)"
  L00057: vm.Stelem_Ref(0xAF, 0);
  L00058: vm.Ldloc(0x48, 6);
  L00059: vm.CallExtern(0x7A, 65582); // argc=1; method[46] = System.String::Concat(System.String[])
  L00060: vm.Stloc(0x24, 3);
  L00061: vm.CallExtern(0x7A, 12); // argc=0; method[12] = System.Text.Encoding::get_UTF8()
  L00062: vm.Ldloc(0x48, 3);
  L00063: vm.CallExtern(0x7A, 131096); // argc=2; method[24] = System.Text.Encoding::GetBytes(System.String)
  L00064: vm.Stloc(0x24, 4);
  L00065: vm.Ldloc(0x48, 0);
  L00066: vm.Ldloc(0x48, 4);
  L00067: vm.Ldstr(0x27, 100); // string[100] = "@ui_msg"
  L00068: vm.Ldnull(0x75, 0);
  L00069: vm.CallExtern(0x7A, 262245); // argc=4; method[101] = XLua.LuaEnv::DoString(System.Byte[], System.String, XLua.LuaTable)
  L00070: vm.Pop(0x80, 0);
  L00071: vm.Br(0x5D, 5); // branch target PC=76; relative
  L00072: vm.Nop(0x67, 0);
  L00073: vm.Pop(0x80, 0);
  L00074: vm.Br(0x5D, 2); // branch target PC=76; relative
  L00075: vm.Nop(0x67, 0);
  L00076: vm.Ret(0xAD, 0);
}
