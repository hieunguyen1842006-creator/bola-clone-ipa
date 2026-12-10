// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00003(VmState vm) {
  L00000: vm.StackSpace(0x92, 262152);
  L00001: vm.Ldloca(0x0D, 1);
  L00002: vm.Initobj(0x97, 14); // type[14] = tsf4g_tdr_csharp.TdrError+ErrorType, AovTdr, Version=0.0.0.0, Culture=neutral, PublicKeyToken=null
  L00003: vm.Ldarg(0xA4, 0);
  L00004: vm.CallExtern(0x7A, 65555); // argc=1; method[19] = NucleusDrive.Logic.LFrameworkModule::get_framework()
  L00005: vm.CallExtern(0x7A, 65559); // argc=1; method[23] = NucleusDrive.Logic.LFramework::get_lGameReplayModule()
  L00006: vm.CallExtern(0x7A, 65560); // argc=1; method[24] = NucleusDrive.Logic.LGameReplayModule::IsGameReplayOpen()
  L00007: vm.Brtrue(0x7F, 4); // branch target PC=11; relative
  L00008: vm.Ldarg(0xA4, 0);
  L00009: vm.CallExtern(0x7A, 65561); // argc=1; method[25] = NucleusDrive.Logic.LGameReplayModule::ClearRecord()
  L00010: vm.Ret(0xAD, 0);
  L00011: vm.Ldarg(0xA4, 0);
  L00012: vm.CallExtern(0x7A, 65562); // argc=1; method[26] = NucleusDrive.Logic.LGameReplayModule::get_IsReplaying()
  L00013: vm.Brfalse(0x86, 2); // branch target PC=15; relative
  L00014: vm.Ret(0xAD, 0);
  L00015: vm.Ldarg(0xA4, 1);
  L00016: vm.Ldfld(0xA7, 8); // field[8] = stPkgHead; declaringType=19
  L00017: vm.Ldfld(0xA7, 9); // field[9] = dwMsgID; declaringType=35
  L00018: vm.Ldc_I4(0x8F, 1075);
  L00019: vm.Bne_Un(0x2B, 7); // branch target PC=26; relative
  L00020: vm.Ldarg(0xA4, 0);
  L00021: vm.Ldarg(0xA4, 1);
  L00022: vm.Ldfld(0xA7, 10); // field[10] = stPkgData; declaringType=19
  L00023: vm.CallExtern(0x7A, 65563); // argc=1; method[27] = CSProtocol.CSPkgBody::get_stMultGameBeginLoad()
  L00024: vm.CallExtern(0x7A, 131100); // argc=2; method[28] = NucleusDrive.Logic.LGameReplayModule::BeginRecord(CSProtocol.SCPKG_MULTGAME_BEGINLOAD)
  L00025: vm.Br(0x5D, 11); // branch target PC=36; relative
  L00026: vm.Ldarg(0xA4, 1);
  L00027: vm.Ldfld(0xA7, 8); // field[8] = stPkgHead; declaringType=19
  L00028: vm.Ldfld(0xA7, 9); // field[9] = dwMsgID; declaringType=35
  L00029: vm.Ldc_I4(0x8F, 1051);
  L00030: vm.Bne_Un(0x2B, 6); // branch target PC=36; relative
  L00031: vm.Ldarg(0xA4, 0);
  L00032: vm.Ldarg(0xA4, 1);
  L00033: vm.Ldfld(0xA7, 10); // field[10] = stPkgData; declaringType=19
  L00034: vm.CallExtern(0x7A, 65565); // argc=1; method[29] = CSProtocol.CSPkgBody::get_stStartSingleGameRsp()
  L00035: vm.CallExtern(0x7A, 131102); // argc=2; method[30] = NucleusDrive.Logic.LGameReplayModule::BeginRecord(CSProtocol.SCPKG_STARTSINGLEGAMERSP)
  L00036: vm.Ldsfld(0x3C, 1); // field[1] = SGameLog; declaringType=6
  L00037: vm.Ldstr(0x27, 5); // string[5] = "LGameReplayModule.Recorder::CacheRecord MsgID={0}, IsReplaying={1}"
  L00038: vm.Ldarg(0xA4, 1);
  L00039: vm.Ldfld(0xA7, 8); // field[8] = stPkgHead; declaringType=19
  L00040: vm.Brtrue(0x7F, 3); // branch target PC=43; relative
  L00041: vm.Ldc_I4(0x8F, 0);
  L00042: vm.Br(0x5D, 4); // branch target PC=46; relative
  L00043: vm.Ldarg(0xA4, 1);
  L00044: vm.Ldfld(0xA7, 8); // field[8] = stPkgHead; declaringType=19
  L00045: vm.Ldfld(0xA7, 9); // field[9] = dwMsgID; declaringType=35
  L00046: vm.CallExtern(0x7A, 65567); // argc=1; method[31] = bq.impl.param_wrapper::op_Implicit(System.UInt32)
  L00047: vm.Ldarg(0xA4, 0);
  L00048: vm.CallExtern(0x7A, 65562); // argc=1; method[26] = NucleusDrive.Logic.LGameReplayModule::get_IsReplaying()
  L00049: vm.CallExtern(0x7A, 65539); // argc=1; method[3] = bq.impl.param_wrapper::op_Implicit(System.Boolean)
  L00050: vm.CallExtern(0x7A, 262176); // argc=4; method[32] = bq.log::verbose(System.String, bq.impl.param_wrapper, bq.impl.param_wrapper)
  L00051: vm.Pop(0x80, 0);
  L00052: vm.Ldarg(0xA4, 0);
  L00053: vm.Ldfld(0xA7, 11); // field[11] = recordWriter; declaringType=15
  L00054: vm.Brtrue(0x7F, 4); // branch target PC=58; relative
  L00055: vm.Ldstr(0x27, 6); // string[6] = "LGameReplayModule.Recorder::CacheRecord:: recordWriter is null"
  L00056: vm.CallExtern(0x7A, 65569); // argc=1; method[33] = SGameLog::error_ed(System.String)
  L00057: vm.Ret(0xAD, 0);
  L00058: vm.Ldarg(0xA4, 1);
  L00059: vm.Ldfld(0xA7, 8); // field[8] = stPkgHead; declaringType=19
  L00060: vm.Ldfld(0xA7, 9); // field[9] = dwMsgID; declaringType=35
  L00061: vm.Ldc_I4(0x8F, 1006);
  L00062: vm.Bne_Un(0x2B, 37); // branch target PC=99; relative
  L00063: vm.Ldarg(0xA4, 1);
  L00064: vm.Ldfld(0xA7, 10); // field[10] = stPkgData; declaringType=19
  L00065: vm.CallExtern(0x7A, 65570); // argc=1; method[34] = CSProtocol.CSPkgBody::get_stGamingUperMsg()
  L00066: vm.Ldfld(0xA7, 12); // field[12] = stUperMsg; declaringType=40
  L00067: vm.Stloc(0x24, 2);
  L00068: vm.Ldloc(0x48, 2);
  L00069: vm.Ldfld(0xA7, 13); // field[13] = bNum; declaringType=41
  L00070: vm.Ldc_I4(0x8F, 1);
  L00071: vm.Ble(0x11, 28); // branch target PC=99; relative
  L00072: vm.Ldsfld(0x3C, 1); // field[1] = SGameLog; declaringType=6
  L00073: vm.Ldstr(0x27, 7); // string[7] = "[SingleReplay-Dedup] bNum={0}→1, frame={1} cmdType={2}"
  L00074: vm.Ldloc(0x48, 2);
  L00075: vm.Ldfld(0xA7, 13); // field[13] = bNum; declaringType=41
  L00076: vm.CallExtern(0x7A, 65571); // argc=1; method[35] = bq.impl.param_wrapper::op_Implicit(System.Byte)
  L00077: vm.Ldloc(0x48, 2);
  L00078: vm.Ldfld(0xA7, 14); // field[14] = astUperInfo; declaringType=41
  L00079: vm.Ldc_I4(0x8F, 0);
  L00080: vm.Ldelem_Ref(0x81, 0);
  L00081: vm.Ldfld(0xA7, 15); // field[15] = dwCmdSeq; declaringType=42
  L00082: vm.CallExtern(0x7A, 65567); // argc=1; method[31] = bq.impl.param_wrapper::op_Implicit(System.UInt32)
  L00083: vm.Ldloc(0x48, 2);
  L00084: vm.Ldfld(0xA7, 14); // field[14] = astUperInfo; declaringType=41
  L00085: vm.Ldc_I4(0x8F, 0);
  L00086: vm.Ldelem_Ref(0x81, 0);
  L00087: vm.Ldfld(0xA7, 16); // field[16] = stUperDt; declaringType=42
  L00088: vm.CallExtern(0x7A, 65572); // argc=1; method[36] = CSProtocol.UN_GAMING_UPER_DT::get_stCCInfo()
  L00089: vm.Brtrue(0x7F, 3); // branch target PC=92; relative
  L00090: vm.Ldstr(0x27, 8); // string[8] = "CS"
  L00091: vm.Br(0x5D, 2); // branch target PC=93; relative
  L00092: vm.Ldstr(0x27, 9); // string[9] = "CC"
  L00093: vm.CallExtern(0x7A, 65573); // argc=1; method[37] = bq.impl.param_wrapper::op_Implicit(System.String)
  L00094: vm.CallExtern(0x7A, 327718); // argc=5; method[38] = bq.log::debug(System.String, bq.impl.param_wrapper, bq.impl.param_wrapper, bq.impl.param_wrapper)
  L00095: vm.Pop(0x80, 0);
  L00096: vm.Ldloc(0x48, 2);
  L00097: vm.Ldc_I4(0x8F, 1);
  L00098: vm.Stfld(0x4B, 13); // field[13] = bNum; declaringType=41
  L00099: vm.Ldc_I4(0x8F, 0);
  L00100: vm.Stloc(0x24, 0);
  L00101: vm.Ldarg(0xA4, 1);
  L00102: vm.Ldarg(0xA4, 0);
  L00103: vm.Ldflda(0x22, 5); // field[5] = streamBuffer; declaringType=15
  L00104: vm.Ldarg(0xA4, 0);
  L00105: vm.Ldfld(0xA7, 5); // field[5] = streamBuffer; declaringType=15
  L00106: vm.Ldlen(0x8B, 0);
  L00107: vm.Conv_I4(0x45, 0);
  L00108: vm.Ldloca(0x0D, 0);
  L00109: vm.Ldc_I4(0x8F, 0);
  L00110: vm.CallExtern(0x7A, 327719); // argc=5; method[39] = CSProtocol.CSPkg::pack(System.Byte[]&, System.Int32, System.Int32&, System.UInt32)
  L00111: vm.Stloc(0x24, 1);
  L00112: vm.Ldloc(0x48, 1);
  L00113: vm.Ldc_I4(0x8F, -1);
  L00114: vm.Bne_Un(0x2B, 54); // branch target PC=168; relative
  L00115: vm.Ldarg(0xA4, 0);
  L00116: vm.Ldfld(0xA7, 5); // field[5] = streamBuffer; declaringType=15
  L00117: vm.Ldlen(0x8B, 0);
  L00118: vm.Conv_I4(0x45, 0);
  L00119: vm.Stloc(0x24, 3);
  L00120: vm.Ldarg(0xA4, 0);
  L00121: vm.Ldflda(0x22, 5); // field[5] = streamBuffer; declaringType=15
  L00122: vm.Ldc_I4(0x8F, 256000);
  L00123: vm.CallExtern(0x7A, 131112); // argc=2; method[40] = System.Array::Resize(!!0[]&, System.Int32)
  L00124: vm.Ldarg(0xA4, 1);
  L00125: vm.Ldarg(0xA4, 0);
  L00126: vm.Ldflda(0x22, 5); // field[5] = streamBuffer; declaringType=15
  L00127: vm.Ldarg(0xA4, 0);
  L00128: vm.Ldfld(0xA7, 5); // field[5] = streamBuffer; declaringType=15
  L00129: vm.Ldlen(0x8B, 0);
  L00130: vm.Conv_I4(0x45, 0);
  L00131: vm.Ldloca(0x0D, 0);
  L00132: vm.Ldc_I4(0x8F, 0);
  L00133: vm.CallExtern(0x7A, 327719); // argc=5; method[39] = CSProtocol.CSPkg::pack(System.Byte[]&, System.Int32, System.Int32&, System.UInt32)
  L00134: vm.Stloc(0x24, 1);
  L00135: vm.Ldsfld(0x3C, 1); // field[1] = SGameLog; declaringType=6
  L00136: vm.Ldstr(0x27, 10); // string[10] = "[SizeProbe] 大包扩容 msgID={0} seq={1} cap {2}->{3} realSize={4} ret={5}"
  L00137: vm.Ldarg(0xA4, 1);
  L00138: vm.Ldfld(0xA7, 8); // field[8] = stPkgHead; declaringType=19
  L00139: vm.Brtrue(0x7F, 3); // branch target PC=142; relative
  L00140: vm.Ldc_I4(0x8F, 0);
  L00141: vm.Br(0x5D, 4); // branch target PC=145; relative
  L00142: vm.Ldarg(0xA4, 1);
  L00143: vm.Ldfld(0xA7, 8); // field[8] = stPkgHead; declaringType=19
  L00144: vm.Ldfld(0xA7, 9); // field[9] = dwMsgID; declaringType=35
  L00145: vm.CallExtern(0x7A, 65567); // argc=1; method[31] = bq.impl.param_wrapper::op_Implicit(System.UInt32)
  L00146: vm.Ldarg(0xA4, 1);
  L00147: vm.Ldfld(0xA7, 8); // field[8] = stPkgHead; declaringType=19
  L00148: vm.Brtrue(0x7F, 3); // branch target PC=151; relative
  L00149: vm.Ldc_I4(0x8F, 0);
  L00150: vm.Br(0x5D, 4); // branch target PC=154; relative
  L00151: vm.Ldarg(0xA4, 1);
  L00152: vm.Ldfld(0xA7, 8); // field[8] = stPkgHead; declaringType=19
  L00153: vm.Ldfld(0xA7, 17); // field[17] = dwSvrPkgSeq; declaringType=35
  L00154: vm.CallExtern(0x7A, 65567); // argc=1; method[31] = bq.impl.param_wrapper::op_Implicit(System.UInt32)
  L00155: vm.Ldloc(0x48, 3);
  L00156: vm.CallExtern(0x7A, 65551); // argc=1; method[15] = bq.impl.param_wrapper::op_Implicit(System.Int32)
  L00157: vm.Ldarg(0xA4, 0);
  L00158: vm.Ldfld(0xA7, 5); // field[5] = streamBuffer; declaringType=15
  L00159: vm.Ldlen(0x8B, 0);
  L00160: vm.Conv_I4(0x45, 0);
  L00161: vm.CallExtern(0x7A, 65551); // argc=1; method[15] = bq.impl.param_wrapper::op_Implicit(System.Int32)
  L00162: vm.Ldloc(0x48, 0);
  L00163: vm.CallExtern(0x7A, 65551); // argc=1; method[15] = bq.impl.param_wrapper::op_Implicit(System.Int32)
  L00164: vm.Ldloc(0x48, 1);
  L00165: vm.CallExtern(0x7A, 65551); // argc=1; method[15] = bq.impl.param_wrapper::op_Implicit(System.Int32)
  L00166: vm.CallExtern(0x7A, 524329); // argc=8; method[41] = bq.log::info(System.String, bq.impl.param_wrapper, bq.impl.param_wrapper, bq.impl.param_wrapper, bq.impl.param_wrapper, bq.impl.param_wrapper, bq.impl.param_wrapper)
  L00167: vm.Pop(0x80, 0);
  L00168: vm.Ldloc(0x48, 1);
  L00169: vm.Brtrue(0x7F, 9); // branch target PC=178; relative
  L00170: vm.Ldarg(0xA4, 0);
  L00171: vm.Ldfld(0xA7, 11); // field[11] = recordWriter; declaringType=15
  L00172: vm.Ldarg(0xA4, 0);
  L00173: vm.Ldfld(0xA7, 5); // field[5] = streamBuffer; declaringType=15
  L00174: vm.Ldc_I4(0x8F, 0);
  L00175: vm.Ldloc(0x48, 0);
  L00176: vm.CallExtern(0x7A, 262186); // argc=4; method[42] = System.IO.BinaryWriter::Write(System.Byte[], System.Int32, System.Int32)
  L00177: vm.Ret(0xAD, 0);
  L00178: vm.Ldsfld(0x3C, 1); // field[1] = SGameLog; declaringType=6
  L00179: vm.Ldstr(0x27, 11); // string[11] = "LGameReplayModule.Recorder::CacheRecord record msg failed! ret={0} msgID={1} seq={2} bufCap={3} usedSize={4}"
  L00180: vm.Ldloc(0x48, 1);
  L00181: vm.CallExtern(0x7A, 65551); // argc=1; method[15] = bq.impl.param_wrapper::op_Implicit(System.Int32)
  L00182: vm.Ldarg(0xA4, 1);
  L00183: vm.Ldfld(0xA7, 8); // field[8] = stPkgHead; declaringType=19
  L00184: vm.Brtrue(0x7F, 3); // branch target PC=187; relative
  L00185: vm.Ldc_I4(0x8F, 0);
  L00186: vm.Br(0x5D, 4); // branch target PC=190; relative
  L00187: vm.Ldarg(0xA4, 1);
  L00188: vm.Ldfld(0xA7, 8); // field[8] = stPkgHead; declaringType=19
  L00189: vm.Ldfld(0xA7, 9); // field[9] = dwMsgID; declaringType=35
  L00190: vm.CallExtern(0x7A, 65567); // argc=1; method[31] = bq.impl.param_wrapper::op_Implicit(System.UInt32)
  L00191: vm.Ldarg(0xA4, 1);
  L00192: vm.Ldfld(0xA7, 8); // field[8] = stPkgHead; declaringType=19
  L00193: vm.Brtrue(0x7F, 3); // branch target PC=196; relative
  L00194: vm.Ldc_I4(0x8F, 0);
  L00195: vm.Br(0x5D, 4); // branch target PC=199; relative
  L00196: vm.Ldarg(0xA4, 1);
  L00197: vm.Ldfld(0xA7, 8); // field[8] = stPkgHead; declaringType=19
  L00198: vm.Ldfld(0xA7, 17); // field[17] = dwSvrPkgSeq; declaringType=35
  L00199: vm.CallExtern(0x7A, 65567); // argc=1; method[31] = bq.impl.param_wrapper::op_Implicit(System.UInt32)
  L00200: vm.Ldarg(0xA4, 0);
  L00201: vm.Ldfld(0xA7, 5); // field[5] = streamBuffer; declaringType=15
  L00202: vm.Ldlen(0x8B, 0);
  L00203: vm.Conv_I4(0x45, 0);
  L00204: vm.CallExtern(0x7A, 65551); // argc=1; method[15] = bq.impl.param_wrapper::op_Implicit(System.Int32)
  L00205: vm.Ldloc(0x48, 0);
  L00206: vm.CallExtern(0x7A, 65551); // argc=1; method[15] = bq.impl.param_wrapper::op_Implicit(System.Int32)
  L00207: vm.CallExtern(0x7A, 458795); // argc=7; method[43] = bq.log::error(System.String, bq.impl.param_wrapper, bq.impl.param_wrapper, bq.impl.param_wrapper, bq.impl.param_wrapper, bq.impl.param_wrapper)
  L00208: vm.Pop(0x80, 0);
  L00209: vm.Ret(0xAD, 0);
}
