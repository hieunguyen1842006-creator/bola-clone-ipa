// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00008(VmState vm) {
  L00000: vm.StackSpace(0x92, 917512);
  L00001: vm.Ldloca(0x0D, 10);
  L00002: vm.Initobj(0x97, 29); // type[29] = System.TimeSpan, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00003: vm.Ldc_I4(0x8F, 32);
  L00004: vm.Newarr(0x59, 15); // type[15] = System.Byte, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00005: vm.Stloc(0x24, 0);
  L00006: vm.Ldarg(0xA4, 4);
  L00007: vm.Ldloc(0x48, 0);
  L00008: vm.CallExtern(0x7A, 131102); // argc=2; method[30] = System.Security.Cryptography.RandomNumberGenerator::GetBytes(System.Byte[])
  L00009: vm.Ldarg(0xA4, 5);
  L00010: vm.Ldloc(0x48, 0);
  L00011: vm.Call(0x2D, 65545); // argc=1; VM_00009
  L00012: vm.Stind_Ref(0x77, 0);
  L00013: vm.Ldloc(0x48, 0);
  L00014: vm.Ldarg(0xA4, 4);
  L00015: vm.Call(0x2D, 131082); // argc=2; VM_00010
  L00016: vm.Stloc(0x24, 1);
  L00017: vm.Ldloc(0x48, 0);
  L00018: vm.Ldc_I4(0x8F, 0);
  L00019: vm.Ldloc(0x48, 0);
  L00020: vm.Ldlen(0x8B, 0);
  L00021: vm.Conv_I4(0x45, 0);
  L00022: vm.CallExtern(0x7A, 196622); // argc=3; method[14] = System.Array::Clear(System.Array, System.Int32, System.Int32)
  L00023: vm.CallExtern(0x7A, 35); // argc=0; method[35] = System.DateTime::get_UtcNow()
  L00024: vm.Ldc_I4(0x8F, 1970);
  L00025: vm.Ldc_I4(0x8F, 1);
  L00026: vm.Ldc_I4(0x8F, 1);
  L00027: vm.Ldc_I4(0x8F, 0);
  L00028: vm.Ldc_I4(0x8F, 0);
  L00029: vm.Ldc_I4(0x8F, 0);
  L00030: vm.Ldc_I4(0x8F, 1);
  L00031: vm.Newobj(0x49, 458788); // argc=7; method[36] = System.DateTime::.ctor(System.Int32, System.Int32, System.Int32, System.Int32, System.Int32, System.Int32, System.DateTimeKind)
  L00032: vm.CallExtern(0x7A, 131109); // argc=2; method[37] = System.DateTime::op_Subtraction(System.DateTime, System.DateTime)
  L00033: vm.Stloc(0x24, 10);
  L00034: vm.Ldloca(0x0D, 10);
  L00035: vm.CallExtern(0x7A, 65574); // argc=1; method[38] = System.TimeSpan::get_TotalSeconds()
  L00036: vm.Conv_I8(0x07, 0);
  L00037: vm.Stloc(0x24, 2);
  L00038: vm.Ldloca(0x0D, 2);
  L00039: vm.CallExtern(0x7A, 65575); // argc=1; method[39] = System.Int64::ToString()
  L00040: vm.Stloc(0x24, 3);
  L00041: vm.CallExtern(0x7A, 40); // argc=0; method[40] = UnityEngine.SystemInfo::get_graphicsDeviceName()
  L00042: vm.Stloc(0x24, 4);
  L00043: vm.Ldloc(0x48, 4);
  L00044: vm.Ldnull(0x75, 0);
  L00045: vm.Ceq(0xA6, 0);
  L00046: vm.Ldc_I4(0x8F, 0);
  L00047: vm.Ceq(0xA6, 0);
  L00048: vm.Stloc(0x24, 11);
  L00049: vm.Ldloc(0x48, 11);
  L00050: vm.Brtrue(0x7F, 3); // branch target PC=53; relative
  L00051: vm.Ldstr(0x27, 4); // string[4] = ""
  L00052: vm.Stloc(0x24, 4);
  L00053: vm.CallExtern(0x7A, 41); // argc=0; method[41] = UnityEngine.SystemInfo::get_operatingSystem()
  L00054: vm.Stloc(0x24, 5);
  L00055: vm.Ldloc(0x48, 5);
  L00056: vm.Ldnull(0x75, 0);
  L00057: vm.Ceq(0xA6, 0);
  L00058: vm.Ldc_I4(0x8F, 0);
  L00059: vm.Ceq(0xA6, 0);
  L00060: vm.Stloc(0x24, 11);
  L00061: vm.Ldloc(0x48, 11);
  L00062: vm.Brtrue(0x7F, 3); // branch target PC=65; relative
  L00063: vm.Ldstr(0x27, 4); // string[4] = ""
  L00064: vm.Stloc(0x24, 5);
  L00065: vm.CallExtern(0x7A, 42); // argc=0; method[42] = UnityEngine.Screen::get_width()
  L00066: vm.Stloc(0x24, 12);
  L00067: vm.Ldloca(0x0D, 12);
  L00068: vm.CallExtern(0x7A, 65579); // argc=1; method[43] = System.Int32::ToString()
  L00069: vm.Ldstr(0x27, 13); // string[13] = "x"
  L00070: vm.CallExtern(0x7A, 44); // argc=0; method[44] = UnityEngine.Screen::get_height()
  L00071: vm.Stloc(0x24, 12);
  L00072: vm.Ldloca(0x0D, 12);
  L00073: vm.CallExtern(0x7A, 65579); // argc=1; method[43] = System.Int32::ToString()
  L00074: vm.CallExtern(0x7A, 196653); // argc=3; method[45] = System.String::Concat(System.String, System.String, System.String)
  L00075: vm.Stloc(0x24, 6);
  L00076: vm.Ldc_I4(0x8F, 7);
  L00077: vm.Newarr(0x59, 6); // type[6] = System.String, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00078: vm.Stloc(0x24, 13);
  L00079: vm.Ldloc(0x48, 13);
  L00080: vm.Ldc_I4(0x8F, 0);
  L00081: vm.Ldarg(0xA4, 0);
  L00082: vm.Stelem_Ref(0xAF, 0);
  L00083: vm.Ldloc(0x48, 13);
  L00084: vm.Ldc_I4(0x8F, 1);
  L00085: vm.Ldstr(0x27, 14); // string[14] = "|"
  L00086: vm.Stelem_Ref(0xAF, 0);
  L00087: vm.Ldloc(0x48, 13);
  L00088: vm.Ldc_I4(0x8F, 2);
  L00089: vm.Ldarg(0xA4, 1);
  L00090: vm.Stelem_Ref(0xAF, 0);
  L00091: vm.Ldloc(0x48, 13);
  L00092: vm.Ldc_I4(0x8F, 3);
  L00093: vm.Ldstr(0x27, 15); // string[15] = "|ios|1.64.1|"
  L00094: vm.Stelem_Ref(0xAF, 0);
  L00095: vm.Ldloc(0x48, 13);
  L00096: vm.Ldc_I4(0x8F, 4);
  L00097: vm.Ldarg(0xA4, 3);
  L00098: vm.Stelem_Ref(0xAF, 0);
  L00099: vm.Ldloc(0x48, 13);
  L00100: vm.Ldc_I4(0x8F, 5);
  L00101: vm.Ldstr(0x27, 14); // string[14] = "|"
  L00102: vm.Stelem_Ref(0xAF, 0);
  L00103: vm.Ldloc(0x48, 13);
  L00104: vm.Ldc_I4(0x8F, 6);
  L00105: vm.Ldloc(0x48, 3);
  L00106: vm.Stelem_Ref(0xAF, 0);
  L00107: vm.Ldloc(0x48, 13);
  L00108: vm.CallExtern(0x7A, 65582); // argc=1; method[46] = System.String::Concat(System.String[])
  L00109: vm.Stloc(0x24, 7);
  L00110: vm.Ldarg(0xA4, 5);
  L00111: vm.Ldind_Ref(0x4D, 0);
  L00112: vm.Ldloc(0x48, 7);
  L00113: vm.Call(0x2D, 131087); // argc=2; VM_00015
  L00114: vm.Stloc(0x24, 8);
  L00115: vm.Ldc_I4(0x8F, 26);
  L00116: vm.Newarr(0x59, 6); // type[6] = System.String, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00117: vm.Stloc(0x24, 13);
  L00118: vm.Ldloc(0x48, 13);
  L00119: vm.Ldc_I4(0x8F, 0);
  L00120: vm.Ldstr(0x27, 16); // string[16] = "49c5db24a4fcc565d8977877a7366551f126a68d7287f98d765afce5c15559a54de8d23caaf897"
  L00121: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00122: vm.Stelem_Ref(0xAF, 0);
  L00123: vm.Ldloc(0x48, 13);
  L00124: vm.Ldc_I4(0x8F, 1);
  L00125: vm.Ldstr(0x27, 17); // string[17] = "1"
  L00126: vm.Stelem_Ref(0xAF, 0);
  L00127: vm.Ldloc(0x48, 13);
  L00128: vm.Ldc_I4(0x8F, 2);
  L00129: vm.Ldstr(0x27, 18); // string[18] = "1fd6c124a3f0d860fd80696cbb31555cbe70e49a699de4857702"
  L00130: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00131: vm.Stelem_Ref(0xAF, 0);
  L00132: vm.Ldloc(0x48, 13);
  L00133: vm.Ldc_I4(0x8F, 3);
  L00134: vm.Ldarg(0xA4, 0);
  L00135: vm.CallExtern(0x7A, 65584); // argc=1; method[48] = System.Uri::EscapeDataString(System.String)
  L00136: vm.Stelem_Ref(0xAF, 0);
  L00137: vm.Ldloc(0x48, 13);
  L00138: vm.Ldc_I4(0x8F, 4);
  L00139: vm.Ldstr(0x27, 19); // string[19] = "1fdfd522afe8cb7be2be7461b1317e56aa7ce58d3a"
  L00140: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00141: vm.Stelem_Ref(0xAF, 0);
  L00142: vm.Ldloc(0x48, 13);
  L00143: vm.Ldc_I4(0x8F, 5);
  L00144: vm.Ldarg(0xA4, 1);
  L00145: vm.CallExtern(0x7A, 65584); // argc=1; method[48] = System.Uri::EscapeDataString(System.String)
  L00146: vm.Stelem_Ref(0xAF, 0);
  L00147: vm.Ldloc(0x48, 13);
  L00148: vm.Ldc_I4(0x8F, 6);
  L00149: vm.Ldstr(0x27, 20); // string[20] = "1fd3d126a2fccf56e6937e6dbd2b6f5cb860f29a3a"
  L00150: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00151: vm.Stelem_Ref(0xAF, 0);
  L00152: vm.Ldloc(0x48, 13);
  L00153: vm.Ldc_I4(0x8F, 7);
  L00154: vm.Ldarg(0xA4, 2);
  L00155: vm.CallExtern(0x7A, 65584); // argc=1; method[48] = System.Uri::EscapeDataString(System.String)
  L00156: vm.Stelem_Ref(0xAF, 0);
  L00157: vm.Ldloc(0x48, 13);
  L00158: vm.Ldc_I4(0x8F, 8);
  L00159: vm.Ldstr(0x27, 21); // string[21] = "1fd0c631bbf7c36af4be7c61b52f7e5abe28"
  L00160: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00161: vm.Stelem_Ref(0xAF, 0);
  L00162: vm.Ldloc(0x48, 13);
  L00163: vm.Ldc_I4(0x8F, 9);
  L00164: vm.Ldloc(0x48, 4);
  L00165: vm.CallExtern(0x7A, 65584); // argc=1; method[48] = System.Uri::EscapeDataString(System.String)
  L00166: vm.Stelem_Ref(0xAF, 0);
  L00167: vm.Ldloc(0x48, 13);
  L00168: vm.Ldc_I4(0x8F, 10);
  L00169: vm.Ldstr(0x27, 22); // string[22] = "1fd8c435b9fede60e9864275b83e7e59a367edc2"
  L00170: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00171: vm.Stelem_Ref(0xAF, 0);
  L00172: vm.Ldloc(0x48, 13);
  L00173: vm.Ldc_I4(0x8F, 11);
  L00174: vm.Ldloc(0x48, 5);
  L00175: vm.CallExtern(0x7A, 65584); // argc=1; method[48] = System.Uri::EscapeDataString(System.String)
  L00176: vm.Stelem_Ref(0xAF, 0);
  L00177: vm.Ldloc(0x48, 13);
  L00178: vm.Ldc_I4(0x8F, 12);
  L00179: vm.Ldstr(0x27, 23); // string[23] = "1fc1dd35bcefc57bf3be6f60a730664ab87cef913a"
  L00180: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00181: vm.Stelem_Ref(0xAF, 0);
  L00182: vm.Ldloc(0x48, 13);
  L00183: vm.Ldc_I4(0x8F, 13);
  L00184: vm.Ldloc(0x48, 6);
  L00185: vm.CallExtern(0x7A, 65584); // argc=1; method[48] = System.Uri::EscapeDataString(System.String)
  L00186: vm.Stelem_Ref(0xAF, 0);
  L00187: vm.Ldloc(0x48, 13);
  L00188: vm.Ldc_I4(0x8F, 14);
  L00189: vm.Ldstr(0x27, 24); // string[24] = "1fc3d522acfade56e28f6b6ca6306452a97bf4c2"
  L00190: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00191: vm.Stelem_Ref(0xAF, 0);
  L00192: vm.Ldloc(0x48, 13);
  L00193: vm.Ldc_I4(0x8F, 15);
  L00194: vm.Ldstr(0x27, 25); // string[25] = "ios"
  L00195: vm.CallExtern(0x7A, 65584); // argc=1; method[48] = System.Uri::EscapeDataString(System.String)
  L00196: vm.Stelem_Ref(0xAF, 0);
  L00197: vm.Ldloc(0x48, 13);
  L00198: vm.Ldc_I4(0x8F, 16);
  L00199: vm.Ldstr(0x27, 26); // string[26] = "1fd4d839aef1de56f5846b6ca7366551f1"
  L00200: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00201: vm.Stelem_Ref(0xAF, 0);
  L00202: vm.Ldloc(0x48, 13);
  L00203: vm.Ldc_I4(0x8F, 17);
  L00204: vm.Ldstr(0x27, 27); // string[27] = "1.64.1"
  L00205: vm.CallExtern(0x7A, 65584); // argc=1; method[48] = System.Uri::EscapeDataString(System.String)
  L00206: vm.Stelem_Ref(0xAF, 0);
  L00207: vm.Ldloc(0x48, 13);
  L00208: vm.Ldc_I4(0x8F, 18);
  L00209: vm.Ldstr(0x27, 28); // string[28] = "1fd4c629bbebc56ef5806d6dbd3c5551a37be39a3a"
  L00210: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00211: vm.Stelem_Ref(0xAF, 0);
  L00212: vm.Ldloc(0x48, 13);
  L00213: vm.Ldc_I4(0x8F, 19);
  L00214: vm.Ldarg(0xA4, 3);
  L00215: vm.CallExtern(0x7A, 65584); // argc=1; method[48] = System.Uri::EscapeDataString(System.String)
  L00216: vm.Stelem_Ref(0xAF, 0);
  L00217: vm.Ldloc(0x48, 13);
  L00218: vm.Ldc_I4(0x8F, 20);
  L00219: vm.Ldstr(0x27, 29); // string[29] = "1fd2c43fa8f7f57dee8c7876a03e674ff1"
  L00220: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00221: vm.Stelem_Ref(0xAF, 0);
  L00222: vm.Ldloc(0x48, 13);
  L00223: vm.Ldc_I4(0x8F, 21);
  L00224: vm.Ldloc(0x48, 3);
  L00225: vm.CallExtern(0x7A, 65584); // argc=1; method[48] = System.Uri::EscapeDataString(System.String)
  L00226: vm.Stelem_Ref(0xAF, 0);
  L00227: vm.Ldloc(0x48, 13);
  L00228: vm.Ldc_I4(0x8F, 22);
  L00229: vm.Ldstr(0x27, 30); // string[30] = "1fd2c438aef2cf7be68d4260ac3c625ea272e5a06c8cf4d9"
  L00230: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00231: vm.Stelem_Ref(0xAF, 0);
  L00232: vm.Ldloc(0x48, 13);
  L00233: vm.Ldc_I4(0x8F, 23);
  L00234: vm.Ldloc(0x48, 1);
  L00235: vm.Stelem_Ref(0xAF, 0);
  L00236: vm.Ldloc(0x48, 13);
  L00237: vm.Ldc_I4(0x8F, 24);
  L00238: vm.Ldstr(0x27, 31); // string[31] = "1fdeda24aef8d860f3984276bd38645eb860f29a3a"
  L00239: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00240: vm.Stelem_Ref(0xAF, 0);
  L00241: vm.Ldloc(0x48, 13);
  L00242: vm.Ldc_I4(0x8F, 25);
  L00243: vm.Ldloc(0x48, 8);
  L00244: vm.Stelem_Ref(0xAF, 0);
  L00245: vm.Ldloc(0x48, 13);
  L00246: vm.CallExtern(0x7A, 65582); // argc=1; method[46] = System.String::Concat(System.String[])
  L00247: vm.Stloc(0x24, 9);
  L00248: vm.Br(0x5D, 1); // branch target PC=249; relative
  L00249: vm.Ldloc(0x48, 9);
  L00250: vm.Ret(0xAD, 1);
}
