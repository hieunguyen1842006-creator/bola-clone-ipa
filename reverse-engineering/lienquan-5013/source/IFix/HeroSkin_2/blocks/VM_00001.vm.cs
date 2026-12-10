// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: [[0, 9, 11, 179, 179, 203]]
void VM_00001(VmState vm) {
  L00000: vm.StackSpace(0x92, 393223);
  L00001: vm.Ldloca(0x0D, 1);
  L00002: vm.Initobj(0x97, 14); // type[14] = tsf4g_tdr_csharp.TdrError+ErrorType, AovTdr, Version=0.0.0.0, Culture=neutral, PublicKeyToken=null
  L00003: vm.Ldarg(0xA4, 1);
  L00004: vm.Ldnull(0x75, 0);
  L00005: vm.Stind_Ref(0x77, 0);
  L00006: vm.Ldarg(0xA4, 0);
  L00007: vm.Ldfld(0xA7, 3); // field[3] = nativeConnector; declaringType=15
  L00008: vm.Brtrue(0x7F, 3); // branch target PC=11; relative
  L00009: vm.Ldc_I4(0x8F, 0);
  L00010: vm.Ret(0xAD, 1);
  L00011: vm.Ldarg(0xA4, 0);
  L00012: vm.Ldfld(0xA7, 4); // field[4] = bufferUsedSize; declaringType=15
  L00013: vm.Ldc_I4(0x8F, 1024);
  L00014: vm.Bgt(0x0B, 24); // branch target PC=38; relative
  L00015: vm.Ldarg(0xA4, 0);
  L00016: vm.Ldfld(0xA7, 3); // field[3] = nativeConnector; declaringType=15
  L00017: vm.CallExtern(0x7A, 65546); // argc=1; method[10] = NucleusDrive.Logic.NativeConnector::IsEOF()
  L00018: vm.Brtrue(0x7F, 20); // branch target PC=38; relative
  L00019: vm.Ldarg(0xA4, 0);
  L00020: vm.Ldarg(0xA4, 0);
  L00021: vm.Ldfld(0xA7, 4); // field[4] = bufferUsedSize; declaringType=15
  L00022: vm.Ldarg(0xA4, 0);
  L00023: vm.CallExtern(0x7A, 65547); // argc=1; method[11] = NucleusDrive.Logic.LGameReplayModule::get_replayReader()
  L00024: vm.Ldarg(0xA4, 0);
  L00025: vm.Ldfld(0xA7, 5); // field[5] = streamBuffer; declaringType=15
  L00026: vm.Ldarg(0xA4, 0);
  L00027: vm.Ldfld(0xA7, 4); // field[4] = bufferUsedSize; declaringType=15
  L00028: vm.Ldarg(0xA4, 0);
  L00029: vm.Ldfld(0xA7, 5); // field[5] = streamBuffer; declaringType=15
  L00030: vm.Ldlen(0x8B, 0);
  L00031: vm.Conv_I4(0x45, 0);
  L00032: vm.Ldarg(0xA4, 0);
  L00033: vm.Ldfld(0xA7, 4); // field[4] = bufferUsedSize; declaringType=15
  L00034: vm.Sub(0x7E, 0);
  L00035: vm.CallExtern(0x7A, 262156); // argc=4; method[12] = System.IO.BinaryReader::Read(System.Byte[], System.Int32, System.Int32)
  L00036: vm.Add(0x50, 0);
  L00037: vm.Stfld(0x4B, 4); // field[4] = bufferUsedSize; declaringType=15
  L00038: vm.Ldarg(0xA4, 0);
  L00039: vm.Ldfld(0xA7, 4); // field[4] = bufferUsedSize; declaringType=15
  L00040: vm.Ldc_I4(0x8F, 0);
  L00041: vm.Bgt(0x0B, 5); // branch target PC=46; relative
  L00042: vm.Ldc_I4(0x8F, 1);
  L00043: vm.Stloc(0x24, 2);
  L00044: vm.Br(0x5D, 159); // branch target PC=203; relative
  L00045: vm.Nop(0x67, 0);
  L00046: vm.Ldarg(0xA4, 1);
  L00047: vm.CallExtern(0x7A, 13); // argc=0; method[13] = CSProtocol.CSPkg::New()
  L00048: vm.Stind_Ref(0x77, 0);
  L00049: vm.Ldc_I4(0x8F, 0);
  L00050: vm.Stloc(0x24, 0);
  L00051: vm.Ldarg(0xA4, 1);
  L00052: vm.Ldind_Ref(0x4D, 0);
  L00053: vm.Ldarg(0xA4, 0);
  L00054: vm.Ldflda(0x22, 5); // field[5] = streamBuffer; declaringType=15
  L00055: vm.Ldarg(0xA4, 0);
  L00056: vm.Ldfld(0xA7, 4); // field[4] = bufferUsedSize; declaringType=15
  L00057: vm.Ldloca(0x0D, 0);
  L00058: vm.Ldc_I4(0x8F, 0);
  L00059: vm.CallExtern(0x7A, 327694); // argc=5; method[14] = CSProtocol.CSPkg::unpack(System.Byte[]&, System.Int32, System.Int32&, System.UInt32)
  L00060: vm.Stloc(0x24, 1);
  L00061: vm.Ldloc(0x48, 1);
  L00062: vm.Ldc_I4(0x8F, -2);
  L00063: vm.Bne_Un(0x2B, 62); // branch target PC=125; relative
  L00064: vm.Ldarg(0xA4, 0);
  L00065: vm.Ldfld(0xA7, 3); // field[3] = nativeConnector; declaringType=15
  L00066: vm.CallExtern(0x7A, 65546); // argc=1; method[10] = NucleusDrive.Logic.NativeConnector::IsEOF()
  L00067: vm.Brtrue(0x7F, 58); // branch target PC=125; relative
  L00068: vm.Ldarg(0xA4, 0);
  L00069: vm.Ldfld(0xA7, 5); // field[5] = streamBuffer; declaringType=15
  L00070: vm.Ldlen(0x8B, 0);
  L00071: vm.Conv_I4(0x45, 0);
  L00072: vm.Ldc_I4(0x8F, 256000);
  L00073: vm.Bge(0x7D, 16); // branch target PC=89; relative
  L00074: vm.Ldsfld(0x3C, 1); // field[1] = SGameLog; declaringType=6
  L00075: vm.Ldstr(0x27, 2); // string[2] = "[ReplayDiag][LoadMsg] grow streamBuffer {0} -> {1}"
  L00076: vm.Ldarg(0xA4, 0);
  L00077: vm.Ldfld(0xA7, 5); // field[5] = streamBuffer; declaringType=15
  L00078: vm.Ldlen(0x8B, 0);
  L00079: vm.Conv_I4(0x45, 0);
  L00080: vm.CallExtern(0x7A, 65551); // argc=1; method[15] = bq.impl.param_wrapper::op_Implicit(System.Int32)
  L00081: vm.Ldc_I4(0x8F, 256000);
  L00082: vm.CallExtern(0x7A, 65551); // argc=1; method[15] = bq.impl.param_wrapper::op_Implicit(System.Int32)
  L00083: vm.CallExtern(0x7A, 262151); // argc=4; method[7] = bq.log::info(System.String, bq.impl.param_wrapper, bq.impl.param_wrapper)
  L00084: vm.Pop(0x80, 0);
  L00085: vm.Ldarg(0xA4, 0);
  L00086: vm.Ldflda(0x22, 5); // field[5] = streamBuffer; declaringType=15
  L00087: vm.Ldc_I4(0x8F, 256000);
  L00088: vm.CallExtern(0x7A, 131088); // argc=2; method[16] = System.Array::Resize(!!0[]&, System.Int32)
  L00089: vm.Ldarg(0xA4, 0);
  L00090: vm.CallExtern(0x7A, 65547); // argc=1; method[11] = NucleusDrive.Logic.LGameReplayModule::get_replayReader()
  L00091: vm.Ldarg(0xA4, 0);
  L00092: vm.Ldfld(0xA7, 5); // field[5] = streamBuffer; declaringType=15
  L00093: vm.Ldarg(0xA4, 0);
  L00094: vm.Ldfld(0xA7, 4); // field[4] = bufferUsedSize; declaringType=15
  L00095: vm.Ldarg(0xA4, 0);
  L00096: vm.Ldfld(0xA7, 5); // field[5] = streamBuffer; declaringType=15
  L00097: vm.Ldlen(0x8B, 0);
  L00098: vm.Conv_I4(0x45, 0);
  L00099: vm.Ldarg(0xA4, 0);
  L00100: vm.Ldfld(0xA7, 4); // field[4] = bufferUsedSize; declaringType=15
  L00101: vm.Sub(0x7E, 0);
  L00102: vm.CallExtern(0x7A, 262156); // argc=4; method[12] = System.IO.BinaryReader::Read(System.Byte[], System.Int32, System.Int32)
  L00103: vm.Stloc(0x24, 3);
  L00104: vm.Ldloc(0x48, 3);
  L00105: vm.Ldc_I4(0x8F, 0);
  L00106: vm.Ble(0x11, 19); // branch target PC=125; relative
  L00107: vm.Ldarg(0xA4, 0);
  L00108: vm.Ldarg(0xA4, 0);
  L00109: vm.Ldfld(0xA7, 4); // field[4] = bufferUsedSize; declaringType=15
  L00110: vm.Ldloc(0x48, 3);
  L00111: vm.Add(0x50, 0);
  L00112: vm.Stfld(0x4B, 4); // field[4] = bufferUsedSize; declaringType=15
  L00113: vm.Ldc_I4(0x8F, 0);
  L00114: vm.Stloc(0x24, 0);
  L00115: vm.Ldarg(0xA4, 1);
  L00116: vm.Ldind_Ref(0x4D, 0);
  L00117: vm.Ldarg(0xA4, 0);
  L00118: vm.Ldflda(0x22, 5); // field[5] = streamBuffer; declaringType=15
  L00119: vm.Ldarg(0xA4, 0);
  L00120: vm.Ldfld(0xA7, 4); // field[4] = bufferUsedSize; declaringType=15
  L00121: vm.Ldloca(0x0D, 0);
  L00122: vm.Ldc_I4(0x8F, 0);
  L00123: vm.CallExtern(0x7A, 327694); // argc=5; method[14] = CSProtocol.CSPkg::unpack(System.Byte[]&, System.Int32, System.Int32&, System.UInt32)
  L00124: vm.Stloc(0x24, 1);
  L00125: vm.Ldloc(0x48, 1);
  L00126: vm.Brtrue(0x7F, 27); // branch target PC=153; relative
  L00127: vm.Ldc_I4(0x8F, 0);
  L00128: vm.Ldloc(0x48, 0);
  L00129: vm.Bge(0x7D, 24); // branch target PC=153; relative
  L00130: vm.Ldloc(0x48, 0);
  L00131: vm.Ldarg(0xA4, 0);
  L00132: vm.Ldfld(0xA7, 4); // field[4] = bufferUsedSize; declaringType=15
  L00133: vm.Bgt(0x0B, 20); // branch target PC=153; relative
  L00134: vm.Ldarg(0xA4, 0);
  L00135: vm.Ldarg(0xA4, 0);
  L00136: vm.Ldfld(0xA7, 4); // field[4] = bufferUsedSize; declaringType=15
  L00137: vm.Ldloc(0x48, 0);
  L00138: vm.Sub(0x7E, 0);
  L00139: vm.Stfld(0x4B, 4); // field[4] = bufferUsedSize; declaringType=15
  L00140: vm.Ldarg(0xA4, 0);
  L00141: vm.Ldfld(0xA7, 5); // field[5] = streamBuffer; declaringType=15
  L00142: vm.Ldloc(0x48, 0);
  L00143: vm.Ldarg(0xA4, 0);
  L00144: vm.Ldfld(0xA7, 5); // field[5] = streamBuffer; declaringType=15
  L00145: vm.Ldc_I4(0x8F, 0);
  L00146: vm.Ldarg(0xA4, 0);
  L00147: vm.Ldfld(0xA7, 4); // field[4] = bufferUsedSize; declaringType=15
  L00148: vm.CallExtern(0x7A, 327697); // argc=5; method[17] = System.Buffer::BlockCopy(System.Array, System.Int32, System.Array, System.Int32, System.Int32)
  L00149: vm.Ldc_I4(0x8F, 1);
  L00150: vm.Stloc(0x24, 2);
  L00151: vm.Br(0x5D, 52); // branch target PC=203; relative
  L00152: vm.Nop(0x67, 0);
  L00153: vm.Ldsfld(0x3C, 1); // field[1] = SGameLog; declaringType=6
  L00154: vm.Ldstr(0x27, 3); // string[3] = "Invalide Replay {0}"
  L00155: vm.Ldloc(0x48, 1);
  L00156: vm.CallExtern(0x7A, 65551); // argc=1; method[15] = bq.impl.param_wrapper::op_Implicit(System.Int32)
  L00157: vm.CallExtern(0x7A, 196626); // argc=3; method[18] = bq.log::error(System.String, bq.impl.param_wrapper)
  L00158: vm.Pop(0x80, 0);
  L00159: vm.Ldarg(0xA4, 0);
  L00160: vm.CallExtern(0x7A, 65555); // argc=1; method[19] = NucleusDrive.Logic.LFrameworkModule::get_framework()
  L00161: vm.Callvirt(0x8A, 65538); // argc=1; VM_00002
  L00162: vm.Ldc_I4(0x8F, 1);
  L00163: vm.CallExtern(0x7A, 131092); // argc=2; method[20] = NucleusDrive.Share.LVPipe::GetCmd(NucleusDrive.Share.NtfPriority)
  L00164: vm.Stloc(0x24, 4);
  L00165: vm.Ldloc(0x48, 4);
  L00166: vm.Brfalse(0x86, 9); // branch target PC=175; relative
  L00167: vm.Ldloc(0x48, 4);
  L00168: vm.Ldstr(0x27, 4); // string[4] = "Download_VersionNotMatch"
  L00169: vm.Stfld(0x4B, 7); // field[7] = key; declaringType=29
  L00170: vm.Ldarg(0xA4, 0);
  L00171: vm.CallExtern(0x7A, 65555); // argc=1; method[19] = NucleusDrive.Logic.LFrameworkModule::get_framework()
  L00172: vm.Callvirt(0x8A, 65538); // argc=1; VM_00002
  L00173: vm.Ldloc(0x48, 4);
  L00174: vm.CallExtern(0x7A, 131093); // argc=2; method[21] = NucleusDrive.Share.LPipeConnector::PushNotify(NucleusDrive.Share.EnginePipeCmd)
  L00175: vm.Ldc_I4(0x8F, 0);
  L00176: vm.Stloc(0x24, 2);
  L00177: vm.Br(0x5D, 26); // branch target PC=203; relative
  L00178: vm.Nop(0x67, 0);
  L00179: vm.Pop(0x80, 0);
  L00180: vm.Ldarg(0xA4, 0);
  L00181: vm.CallExtern(0x7A, 65555); // argc=1; method[19] = NucleusDrive.Logic.LFrameworkModule::get_framework()
  L00182: vm.Callvirt(0x8A, 65538); // argc=1; VM_00002
  L00183: vm.Ldc_I4(0x8F, 1);
  L00184: vm.CallExtern(0x7A, 131094); // argc=2; method[22] = NucleusDrive.Share.LVPipe::GetCmd(NucleusDrive.Share.NtfPriority)
  L00185: vm.Stloc(0x24, 5);
  L00186: vm.Ldloc(0x48, 5);
  L00187: vm.Brfalse(0x86, 9); // branch target PC=196; relative
  L00188: vm.Ldloc(0x48, 5);
  L00189: vm.Ldstr(0x27, 4); // string[4] = "Download_VersionNotMatch"
  L00190: vm.Stfld(0x4B, 7); // field[7] = key; declaringType=29
  L00191: vm.Ldarg(0xA4, 0);
  L00192: vm.CallExtern(0x7A, 65555); // argc=1; method[19] = NucleusDrive.Logic.LFrameworkModule::get_framework()
  L00193: vm.Callvirt(0x8A, 65538); // argc=1; VM_00002
  L00194: vm.Ldloc(0x48, 5);
  L00195: vm.CallExtern(0x7A, 131093); // argc=2; method[21] = NucleusDrive.Share.LPipeConnector::PushNotify(NucleusDrive.Share.EnginePipeCmd)
  L00196: vm.Ldarg(0xA4, 0);
  L00197: vm.Ldc_I4(0x8F, 0);
  L00198: vm.Stfld(0x4B, 4); // field[4] = bufferUsedSize; declaringType=15
  L00199: vm.Ldc_I4(0x8F, 0);
  L00200: vm.Stloc(0x24, 2);
  L00201: vm.Br(0x5D, 2); // branch target PC=203; relative
  L00202: vm.Nop(0x67, 0);
  L00203: vm.Ldloc(0x48, 2);
  L00204: vm.Ret(0xAD, 1);
}
