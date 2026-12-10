// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00011(VmState vm) {
  L00000: vm.StackSpace(0x92, 196611);
  L00001: vm.CallExtern(0x7A, 94); // argc=0; method[94] = Singleton`1[[Assets.Scripts.GameSystem.CLobbyReturnFlowSystem::get_instance()
  L00002: vm.CallExtern(0x7A, 65631); // argc=1; method[95] = Assets.Scripts.GameSystem.CLobbyReturnFlowSystem::get_IsReturnFlowPlayer()
  L00003: vm.Brtrue(0x7F, 3); // branch target PC=6; relative
  L00004: vm.Ldc_I4(0x8F, 0);
  L00005: vm.Ret(0xAD, 1);
  L00006: vm.Ldstr(0x27, 40); // string[40] = "AOV.NewReturnFlow.NewReturnFlowSys"
  L00007: vm.Stloc(0x24, 0);
  L00008: vm.Ldloc(0x48, 0);
  L00009: vm.Ldstr(0x27, 41); // string[41] = "GetBattleNum"
  L00010: vm.CallExtern(0x7A, 131168); // argc=2; method[96] = Assets.LuaAdapter.LuaInteraction::CallStatic(System.String, System.String)
  L00011: vm.Stloc(0x24, 1);
  L00012: vm.Ldloc(0x48, 1);
  L00013: vm.Ldc_I4(0x8F, 2);
  L00014: vm.Ble(0x11, 3); // branch target PC=17; relative
  L00015: vm.Ldc_I4(0x8F, 0);
  L00016: vm.Ret(0xAD, 1);
  L00017: vm.Ldloc(0x48, 0);
  L00018: vm.Ldstr(0x27, 42); // string[42] = "IsCshapBattleOutOfTime"
  L00019: vm.CallExtern(0x7A, 131169); // argc=2; method[97] = Assets.LuaAdapter.LuaInteraction::CallStatic(System.String, System.String)
  L00020: vm.Stloc(0x24, 2);
  L00021: vm.Ldloc(0x48, 1);
  L00022: vm.Ldc_I4(0x8F, 1);
  L00023: vm.Ceq(0xA6, 0);
  L00024: vm.Ldloc(0x48, 2);
  L00025: vm.And(0x94, 0);
  L00026: vm.Brfalse(0x86, 3); // branch target PC=29; relative
  L00027: vm.Ldc_I4(0x8F, 0);
  L00028: vm.Ret(0xAD, 1);
  L00029: vm.CallExtern(0x7A, 98); // argc=0; method[98] = ResCore.DLC.DLCDownloaderMgrImp::get_instance()
  L00030: vm.Ldstr(0x27, 43); // string[43] = "ActivityCommon"
  L00031: vm.Ldc_I4(0x8F, 0);
  L00032: vm.CallExtern(0x7A, 196707); // argc=3; method[99] = Assets.Scripts.GameSystem.DLCDowloanderMgrExten::IsTypedDLCDownload(ResCore.DLC.DLCDownloaderMgr, System.String, System.Int32)
  L00033: vm.Brfalse(0x86, 6); // branch target PC=39; relative
  L00034: vm.CallExtern(0x7A, 98); // argc=0; method[98] = ResCore.DLC.DLCDownloaderMgrImp::get_instance()
  L00035: vm.Ldstr(0x27, 44); // string[44] = "Ilua_Sound"
  L00036: vm.Ldc_I4(0x8F, 0);
  L00037: vm.CallExtern(0x7A, 196707); // argc=3; method[99] = Assets.Scripts.GameSystem.DLCDowloanderMgrExten::IsTypedDLCDownload(ResCore.DLC.DLCDownloaderMgr, System.String, System.Int32)
  L00038: vm.Brtrue(0x7F, 7); // branch target PC=45; relative
  L00039: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00040: vm.Ldstr(0x27, 45); // string[45] = "[ghostban LobbySystem] IsReturnBattleLobbyTips not download Ilua_Sound dlc or not download ActivityCommon dlc"
  L00041: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00042: vm.Pop(0x80, 0);
  L00043: vm.Ldc_I4(0x8F, 0);
  L00044: vm.Ret(0xAD, 1);
  L00045: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00046: vm.Ldstr(0x27, 46); // string[46] = "[ghostban LobbySystem] IsReturnBattleLobbyTips isReturnPlayer battleNum <= 2"
  L00047: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = bq.log::info(System.String)
  L00048: vm.Pop(0x80, 0);
  L00049: vm.Ldc_I4(0x8F, 1);
  L00050: vm.Ret(0xAD, 1);
}
