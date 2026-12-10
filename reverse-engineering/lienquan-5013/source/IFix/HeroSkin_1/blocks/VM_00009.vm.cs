// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00009(VmState vm) {
  L00000: vm.StackSpace(0x92, 131081);
  L00001: vm.Ldc_I4(0x8F, 21416);
  L00002: vm.CallExtern(0x7A, 65540); // argc=1; method[4] = bq.TsHotfixCommonHelper::CheckNeedHot(System.Int32)
  L00003: vm.Brfalse(0x86, 10); // branch target PC=13; relative
  L00004: vm.Ldc_I4(0x8F, 21416);
  L00005: vm.Ldloca(0x0D, 0);
  L00006: vm.Ldloca(0x0D, 1);
  L00007: vm.Ldarg(0xA4, 0);
  L00008: vm.CallExtern(0x7A, 262192); // argc=4; method[48] = bq.TsHotfixCommonHelper::TryExecuteHotUpdateUnsafe(System.Int32, System.Boolean&, System.Object&, System.Object)
  L00009: vm.Brfalse(0x86, 4); // branch target PC=13; relative
  L00010: vm.Ldloc(0x48, 0);
  L00011: vm.Brfalse(0x86, 2); // branch target PC=13; relative
  L00012: vm.Ret(0xAD, 0);
  L00013: vm.CallExtern(0x7A, 76); // argc=0; method[76] = Singleton`1[[Assets.Scripts.GameLogic.GameInput::GetInstance()
  L00014: vm.CallExtern(0x7A, 65613); // argc=1; method[77] = Assets.Scripts.GameLogic.GameInput::ChangeLobbyMode()
  L00015: vm.CallExtern(0x7A, 78); // argc=0; method[78] = Assets.Scripts.GameSystem.UISys::get_CChatSystem()
  L00016: vm.CallExtern(0x7A, 65615); // argc=1; method[79] = Assets.Scripts.GameSystem.IChatController::CChatUT_EnterLobby()
  L00017: vm.Ldstr(0x27, 28); // string[28] = "ConnectionRate_isuse"
  L00018: vm.Ldc_I4(0x8F, 1);
  L00019: vm.Ldc_I4(0x8F, 0);
  L00020: vm.CallExtern(0x7A, 196628); // argc=3; method[20] = bq.ccs::get_settings_value_bool(System.String, System.Boolean, System.Boolean)
  L00021: vm.Brfalse(0x86, 16); // branch target PC=37; relative
  L00022: vm.CallExtern(0x7A, 80); // argc=0; method[80] = Singleton`1[[Assets.Scripts.GameLogic.TLogReport.TLogReportMgr::get_instance()
  L00023: vm.Ldc_I4(0x8F, 9821);
  L00024: vm.Ldstr(0x27, 29); // string[29] = "ConnectionRate"
  L00025: vm.Ldc_I4(0x8F, 0);
  L00026: vm.Conv_I8(0x07, 0);
  L00027: vm.Ldc_I4(0x8F, 0);
  L00028: vm.CallExtern(0x7A, 196689); // argc=3; method[81] = bq.ccs::get_settings_value_integer(System.String, System.Int64, System.Boolean)
  L00029: vm.Conv_U4(0x8C, 0);
  L00030: vm.Ldc_I4(0x8F, 0);
  L00031: vm.Ldc_I4(0x8F, 0);
  L00032: vm.Ldstr(0x27, 30); // string[30] = ""
  L00033: vm.Ldstr(0x27, 30); // string[30] = ""
  L00034: vm.Ldstr(0x27, 30); // string[30] = ""
  L00035: vm.Ldstr(0x27, 30); // string[30] = ""
  L00036: vm.CallExtern(0x7A, 589906); // argc=9; method[82] = Assets.Scripts.GameLogic.TLogReport.TLogReportMgr::ReportCustomEvent(Assets.Scripts.GameLogic.TLogReport.TLogReportMgr+TLOG_CLIENT_CUSTOM_EVENT_ID, System.UInt32, System.UInt32, System.UInt32, System.String, System.String, System.String, System.String)
  L00037: vm.Ret(0xAD, 0);
}
