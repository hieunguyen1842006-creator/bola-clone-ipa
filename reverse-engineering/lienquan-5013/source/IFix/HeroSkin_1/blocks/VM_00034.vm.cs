// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: [[0, 233, 9, 186, 186, 201]]
void VM_00034(VmState vm) {
  L00000: vm.StackSpace(0x92, 393225);
  L00001: vm.Ldloca(0x0D, 2);
  L00002: vm.Initobj(0x97, 232); // type[232] = tsf4g_tdr_csharp.TdrError+ErrorType, AovTdr, Version=0.0.0.0, Culture=neutral, PublicKeyToken=null
  L00003: vm.Ldarg(0xA4, 1);
  L00004: vm.Ldnull(0x75, 0);
  L00005: vm.Stind_Ref(0x77, 0);
  L00006: vm.Ldc_I4(0x8F, 256000);
  L00007: vm.Newarr(0x59, 234); // type[234] = System.Byte, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00008: vm.Stloc(0x24, 0);
  L00009: vm.Ldarg(0xA4, 3);
  L00010: vm.Brfalse(0x86, 22); // branch target PC=32; relative
  L00011: vm.Ldarg(0xA4, 3);
  L00012: vm.CallExtern(0x7A, 66109); // argc=1; method[573] = System.IO.Stream::get_Position()
  L00013: vm.Ldarg(0xA4, 3);
  L00014: vm.CallExtern(0x7A, 66110); // argc=1; method[574] = System.IO.Stream::get_Length()
  L00015: vm.Bge(0x7D, 17); // branch target PC=32; relative
  L00016: vm.Ldarg(0xA4, 0);
  L00017: vm.Ldarg(0xA4, 0);
  L00018: vm.Ldfld(0xA7, 167); // field[167] = bufferUsedSize; declaringType=236
  L00019: vm.Ldarg(0xA4, 2);
  L00020: vm.Ldloc(0x48, 0);
  L00021: vm.Ldarg(0xA4, 0);
  L00022: vm.Ldfld(0xA7, 167); // field[167] = bufferUsedSize; declaringType=236
  L00023: vm.Ldloc(0x48, 0);
  L00024: vm.Ldlen(0x8B, 0);
  L00025: vm.Conv_I4(0x45, 0);
  L00026: vm.Ldarg(0xA4, 0);
  L00027: vm.Ldfld(0xA7, 167); // field[167] = bufferUsedSize; declaringType=236
  L00028: vm.Sub(0x7E, 0);
  L00029: vm.CallExtern(0x7A, 262719); // argc=4; method[575] = System.IO.BinaryReader::Read(System.Byte[], System.Int32, System.Int32)
  L00030: vm.Add(0x50, 0);
  L00031: vm.Stfld(0x4B, 167); // field[167] = bufferUsedSize; declaringType=236
  L00032: vm.Ldarg(0xA4, 0);
  L00033: vm.Ldfld(0xA7, 167); // field[167] = bufferUsedSize; declaringType=236
  L00034: vm.Ldc_I4(0x8F, 0);
  L00035: vm.Bgt(0x0B, 17); // branch target PC=52; relative
  L00036: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00037: vm.Ldstr(0x27, 128); // string[128] = "LoadMsgNewWay 未读到任何数据，录像文件可能为空。streamLen={0}"
  L00038: vm.Ldarg(0xA4, 3);
  L00039: vm.Brtrue(0x7F, 4); // branch target PC=43; relative
  L00040: vm.Ldc_I4(0x8F, -1);
  L00041: vm.Conv_I8(0x07, 0);
  L00042: vm.Br(0x5D, 3); // branch target PC=45; relative
  L00043: vm.Ldarg(0xA4, 3);
  L00044: vm.CallExtern(0x7A, 66110); // argc=1; method[574] = System.IO.Stream::get_Length()
  L00045: vm.CallExtern(0x7A, 66112); // argc=1; method[576] = bq.impl.param_wrapper::op_Implicit(System.Int64)
  L00046: vm.CallExtern(0x7A, 197185); // argc=3; method[577] = bq.log::error(System.String, bq.impl.param_wrapper)
  L00047: vm.Pop(0x80, 0);
  L00048: vm.Ldc_I4(0x8F, 0);
  L00049: vm.Stloc(0x24, 3);
  L00050: vm.Br(0x5D, 151); // branch target PC=201; relative
  L00051: vm.Nop(0x67, 0);
  L00052: vm.Ldarg(0xA4, 1);
  L00053: vm.CallExtern(0x7A, 578); // argc=0; method[578] = CSProtocol.CSPkg::New()
  L00054: vm.Stind_Ref(0x77, 0);
  L00055: vm.Ldc_I4(0x8F, 0);
  L00056: vm.Stloc(0x24, 1);
  L00057: vm.Ldarg(0xA4, 1);
  L00058: vm.Ldind_Ref(0x4D, 0);
  L00059: vm.Ldloca(0x0D, 0);
  L00060: vm.Ldarg(0xA4, 0);
  L00061: vm.Ldfld(0xA7, 167); // field[167] = bufferUsedSize; declaringType=236
  L00062: vm.Ldloca(0x0D, 1);
  L00063: vm.Ldc_I4(0x8F, 0);
  L00064: vm.CallExtern(0x7A, 328259); // argc=5; method[579] = CSProtocol.CSPkg::unpack(System.Byte[]&, System.Int32, System.Int32&, System.UInt32)
  L00065: vm.Stloc(0x24, 2);
  L00066: vm.Ldloc(0x48, 2);
  L00067: vm.Ldc_I4(0x8F, -2);
  L00068: vm.Bne_Un(0x2B, 46); // branch target PC=114; relative
  L00069: vm.Ldarg(0xA4, 3);
  L00070: vm.Brfalse(0x86, 44); // branch target PC=114; relative
  L00071: vm.Ldarg(0xA4, 3);
  L00072: vm.CallExtern(0x7A, 66109); // argc=1; method[573] = System.IO.Stream::get_Position()
  L00073: vm.Ldarg(0xA4, 3);
  L00074: vm.CallExtern(0x7A, 66110); // argc=1; method[574] = System.IO.Stream::get_Length()
  L00075: vm.Bge(0x7D, 39); // branch target PC=114; relative
  L00076: vm.Ldarg(0xA4, 0);
  L00077: vm.Ldfld(0xA7, 167); // field[167] = bufferUsedSize; declaringType=236
  L00078: vm.Ldloc(0x48, 0);
  L00079: vm.Ldlen(0x8B, 0);
  L00080: vm.Conv_I4(0x45, 0);
  L00081: vm.Bge(0x7D, 33); // branch target PC=114; relative
  L00082: vm.Ldarg(0xA4, 2);
  L00083: vm.Ldloc(0x48, 0);
  L00084: vm.Ldarg(0xA4, 0);
  L00085: vm.Ldfld(0xA7, 167); // field[167] = bufferUsedSize; declaringType=236
  L00086: vm.Ldloc(0x48, 0);
  L00087: vm.Ldlen(0x8B, 0);
  L00088: vm.Conv_I4(0x45, 0);
  L00089: vm.Ldarg(0xA4, 0);
  L00090: vm.Ldfld(0xA7, 167); // field[167] = bufferUsedSize; declaringType=236
  L00091: vm.Sub(0x7E, 0);
  L00092: vm.CallExtern(0x7A, 262719); // argc=4; method[575] = System.IO.BinaryReader::Read(System.Byte[], System.Int32, System.Int32)
  L00093: vm.Stloc(0x24, 4);
  L00094: vm.Ldloc(0x48, 4);
  L00095: vm.Ldc_I4(0x8F, 0);
  L00096: vm.Ble(0x11, 18); // branch target PC=114; relative
  L00097: vm.Ldarg(0xA4, 0);
  L00098: vm.Ldarg(0xA4, 0);
  L00099: vm.Ldfld(0xA7, 167); // field[167] = bufferUsedSize; declaringType=236
  L00100: vm.Ldloc(0x48, 4);
  L00101: vm.Add(0x50, 0);
  L00102: vm.Stfld(0x4B, 167); // field[167] = bufferUsedSize; declaringType=236
  L00103: vm.Ldc_I4(0x8F, 0);
  L00104: vm.Stloc(0x24, 1);
  L00105: vm.Ldarg(0xA4, 1);
  L00106: vm.Ldind_Ref(0x4D, 0);
  L00107: vm.Ldloca(0x0D, 0);
  L00108: vm.Ldarg(0xA4, 0);
  L00109: vm.Ldfld(0xA7, 167); // field[167] = bufferUsedSize; declaringType=236
  L00110: vm.Ldloca(0x0D, 1);
  L00111: vm.Ldc_I4(0x8F, 0);
  L00112: vm.CallExtern(0x7A, 328259); // argc=5; method[579] = CSProtocol.CSPkg::unpack(System.Byte[]&, System.Int32, System.Int32&, System.UInt32)
  L00113: vm.Stloc(0x24, 2);
  L00114: vm.Ldloc(0x48, 2);
  L00115: vm.Brtrue(0x7F, 25); // branch target PC=140; relative
  L00116: vm.Ldc_I4(0x8F, 0);
  L00117: vm.Ldloc(0x48, 1);
  L00118: vm.Bge(0x7D, 22); // branch target PC=140; relative
  L00119: vm.Ldloc(0x48, 1);
  L00120: vm.Ldarg(0xA4, 0);
  L00121: vm.Ldfld(0xA7, 167); // field[167] = bufferUsedSize; declaringType=236
  L00122: vm.Bgt(0x0B, 18); // branch target PC=140; relative
  L00123: vm.Ldarg(0xA4, 0);
  L00124: vm.Ldarg(0xA4, 0);
  L00125: vm.Ldfld(0xA7, 167); // field[167] = bufferUsedSize; declaringType=236
  L00126: vm.Ldloc(0x48, 1);
  L00127: vm.Sub(0x7E, 0);
  L00128: vm.Stfld(0x4B, 167); // field[167] = bufferUsedSize; declaringType=236
  L00129: vm.Ldloc(0x48, 0);
  L00130: vm.Ldloc(0x48, 1);
  L00131: vm.Ldloc(0x48, 0);
  L00132: vm.Ldc_I4(0x8F, 0);
  L00133: vm.Ldarg(0xA4, 0);
  L00134: vm.Ldfld(0xA7, 167); // field[167] = bufferUsedSize; declaringType=236
  L00135: vm.CallExtern(0x7A, 328260); // argc=5; method[580] = System.Buffer::BlockCopy(System.Array, System.Int32, System.Array, System.Int32, System.Int32)
  L00136: vm.Ldc_I4(0x8F, 1);
  L00137: vm.Stloc(0x24, 3);
  L00138: vm.Br(0x5D, 63); // branch target PC=201; relative
  L00139: vm.Nop(0x67, 0);
  L00140: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00141: vm.Ldstr(0x27, 129); // string[129] = "LoadMsgNewWay unpack 失败 err={0} msgID={1} bufUsed={2} usedSize={3} bufCap={4} streamPos={5}/{6}"
  L00142: vm.Ldloc(0x48, 2);
  L00143: vm.CallExtern(0x7A, 65544); // argc=1; method[8] = bq.impl.param_wrapper::op_Implicit(System.Int32)
  L00144: vm.Ldarg(0xA4, 1);
  L00145: vm.Ldind_Ref(0x4D, 0);
  L00146: vm.Ldfld(0xA7, 168); // field[168] = stPkgHead; declaringType=239
  L00147: vm.Brtrue(0x7F, 3); // branch target PC=150; relative
  L00148: vm.Ldc_I4(0x8F, 0);
  L00149: vm.Br(0x5D, 5); // branch target PC=154; relative
  L00150: vm.Ldarg(0xA4, 1);
  L00151: vm.Ldind_Ref(0x4D, 0);
  L00152: vm.Ldfld(0xA7, 168); // field[168] = stPkgHead; declaringType=239
  L00153: vm.Ldfld(0xA7, 169); // field[169] = dwMsgID; declaringType=242
  L00154: vm.CallExtern(0x7A, 65780); // argc=1; method[244] = bq.impl.param_wrapper::op_Implicit(System.UInt32)
  L00155: vm.Ldarg(0xA4, 0);
  L00156: vm.Ldfld(0xA7, 167); // field[167] = bufferUsedSize; declaringType=236
  L00157: vm.CallExtern(0x7A, 65544); // argc=1; method[8] = bq.impl.param_wrapper::op_Implicit(System.Int32)
  L00158: vm.Ldloc(0x48, 1);
  L00159: vm.CallExtern(0x7A, 65544); // argc=1; method[8] = bq.impl.param_wrapper::op_Implicit(System.Int32)
  L00160: vm.Ldloc(0x48, 0);
  L00161: vm.Ldlen(0x8B, 0);
  L00162: vm.Conv_I4(0x45, 0);
  L00163: vm.CallExtern(0x7A, 65544); // argc=1; method[8] = bq.impl.param_wrapper::op_Implicit(System.Int32)
  L00164: vm.Ldarg(0xA4, 3);
  L00165: vm.Brtrue(0x7F, 4); // branch target PC=169; relative
  L00166: vm.Ldc_I4(0x8F, -1);
  L00167: vm.Conv_I8(0x07, 0);
  L00168: vm.Br(0x5D, 3); // branch target PC=171; relative
  L00169: vm.Ldarg(0xA4, 3);
  L00170: vm.CallExtern(0x7A, 66109); // argc=1; method[573] = System.IO.Stream::get_Position()
  L00171: vm.CallExtern(0x7A, 66112); // argc=1; method[576] = bq.impl.param_wrapper::op_Implicit(System.Int64)
  L00172: vm.Ldarg(0xA4, 3);
  L00173: vm.Brtrue(0x7F, 4); // branch target PC=177; relative
  L00174: vm.Ldc_I4(0x8F, -1);
  L00175: vm.Conv_I8(0x07, 0);
  L00176: vm.Br(0x5D, 3); // branch target PC=179; relative
  L00177: vm.Ldarg(0xA4, 3);
  L00178: vm.CallExtern(0x7A, 66110); // argc=1; method[574] = System.IO.Stream::get_Length()
  L00179: vm.CallExtern(0x7A, 66112); // argc=1; method[576] = bq.impl.param_wrapper::op_Implicit(System.Int64)
  L00180: vm.CallExtern(0x7A, 590405); // argc=9; method[581] = bq.log::error(System.String, bq.impl.param_wrapper, bq.impl.param_wrapper, bq.impl.param_wrapper, bq.impl.param_wrapper, bq.impl.param_wrapper, bq.impl.param_wrapper, bq.impl.param_wrapper)
  L00181: vm.Pop(0x80, 0);
  L00182: vm.Ldc_I4(0x8F, 0);
  L00183: vm.Stloc(0x24, 3);
  L00184: vm.Br(0x5D, 17); // branch target PC=201; relative
  L00185: vm.Nop(0x67, 0);
  L00186: vm.Stloc(0x24, 5);
  L00187: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00188: vm.Ldstr(0x27, 130); // string[130] = "LoadMsgNewWay 解析 abs/abc 异常: {0}\n{1}"
  L00189: vm.Ldloc(0x48, 5);
  L00190: vm.CallExtern(0x7A, 66118); // argc=1; method[582] = System.Exception::get_Message()
  L00191: vm.CallExtern(0x7A, 65743); // argc=1; method[207] = bq.impl.param_wrapper::op_Implicit(System.String)
  L00192: vm.Ldloc(0x48, 5);
  L00193: vm.CallExtern(0x7A, 66119); // argc=1; method[583] = System.Exception::get_StackTrace()
  L00194: vm.CallExtern(0x7A, 65743); // argc=1; method[207] = bq.impl.param_wrapper::op_Implicit(System.String)
  L00195: vm.CallExtern(0x7A, 262728); // argc=4; method[584] = bq.log::error(System.String, bq.impl.param_wrapper, bq.impl.param_wrapper)
  L00196: vm.Pop(0x80, 0);
  L00197: vm.Ldc_I4(0x8F, 0);
  L00198: vm.Stloc(0x24, 3);
  L00199: vm.Br(0x5D, 2); // branch target PC=201; relative
  L00200: vm.Nop(0x67, 0);
  L00201: vm.Ldloc(0x48, 3);
  L00202: vm.Ret(0xAD, 1);
}
