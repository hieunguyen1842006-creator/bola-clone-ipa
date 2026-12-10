// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: [[0, 14, 197, 216, 216, 219], [0, 14, 231, 235, 235, 238], [0, 14, 295, 303, 303, 306], [2, -1, 281, 295, 295, 325], [0, 14, 238, 327, 327, 330], [2, -1, 358, 364, 364, 373], [2, -1, 354, 375, 375, 382], [2, -1, 404, 410, 410, 419], [2, -1, 400, 421, 421, 428], [0, 14, 446, 450, 450, 453], [2, -1, 219, 434, 434, 454], [2, -1, 35, 454, 454, 461]]
void VM_00018(VmState vm) {
  L00000: vm.StackSpace(0x92, 1769481);
  L00001: vm.Ldloca(0x0D, 26);
  L00002: vm.Initobj(0x97, 29); // type[29] = System.TimeSpan, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00003: vm.Ldarg(0xA4, 0);
  L00004: vm.Ldc_I4(0x8F, 75);
  L00005: vm.Ldc_I4(0x8F, 82);
  L00006: vm.Ldc_I4(0x8F, 88);
  L00007: vm.Ldc_I4(0x8F, 49);
  L00008: vm.Ldarg(0xA4, 1);
  L00009: vm.Ldarg(0xA4, 2);
  L00010: vm.Ldarg(0xA4, 3);
  L00011: vm.Ldloca(0x0D, 0);
  L00012: vm.Call(0x2D, 589843); // argc=9; VM_00019
  L00013: vm.Stloc(0x24, 1);
  L00014: vm.Ldloc(0x48, 1);
  L00015: vm.Brfalse(0x86, 13); // branch target PC=28; relative
  L00016: vm.Ldloc(0x48, 0);
  L00017: vm.Ldc_I4(0x8F, 1);
  L00018: vm.Beq(0x6E, 8); // branch target PC=26; relative
  L00019: vm.Ldloc(0x48, 0);
  L00020: vm.Ldc_I4(0x8F, 2);
  L00021: vm.Beq(0x6E, 5); // branch target PC=26; relative
  L00022: vm.Ldloc(0x48, 0);
  L00023: vm.Ldc_I4(0x8F, 3);
  L00024: vm.Ceq(0xA6, 0);
  L00025: vm.Br(0x5D, 2); // branch target PC=27; relative
  L00026: vm.Ldc_I4(0x8F, 1);
  L00027: vm.Br(0x5D, 2); // branch target PC=29; relative
  L00028: vm.Ldc_I4(0x8F, 0);
  L00029: vm.Stloc(0x24, 25);
  L00030: vm.Ldloc(0x48, 25);
  L00031: vm.Brtrue(0x7F, 4); // branch target PC=35; relative
  L00032: vm.Ldc_I4(0x8F, 0);
  L00033: vm.Stloc(0x24, 24);
  L00034: vm.Br(0x5D, 427); // branch target PC=461; relative
  L00035: vm.Ldloc(0x48, 0);
  L00036: vm.Ldc_I4(0x8F, 3);
  L00037: vm.Beq(0x6E, 8); // branch target PC=45; relative
  L00038: vm.Ldloc(0x48, 0);
  L00039: vm.Ldc_I4(0x8F, 2);
  L00040: vm.Beq(0x6E, 3); // branch target PC=43; relative
  L00041: vm.Ldc_I4(0x8F, 12);
  L00042: vm.Br(0x5D, 2); // branch target PC=44; relative
  L00043: vm.Ldc_I4(0x8F, 16);
  L00044: vm.Br(0x5D, 2); // branch target PC=46; relative
  L00045: vm.Ldc_I4(0x8F, 20);
  L00046: vm.Stloc(0x24, 2);
  L00047: vm.Ldloc(0x48, 1);
  L00048: vm.Ldlen(0x8B, 0);
  L00049: vm.Conv_I4(0x45, 0);
  L00050: vm.Ldloc(0x48, 2);
  L00051: vm.Clt(0x6D, 0);
  L00052: vm.Ldc_I4(0x8F, 0);
  L00053: vm.Ceq(0xA6, 0);
  L00054: vm.Stloc(0x24, 25);
  L00055: vm.Ldloc(0x48, 25);
  L00056: vm.Brtrue(0x7F, 5); // branch target PC=61; relative
  L00057: vm.Ldc_I4(0x8F, 0);
  L00058: vm.Stloc(0x24, 24);
  L00059: vm.Leave(0x99, 461); // branch target PC=461; Leave is absolute
  L00060: vm.Br(0x5D, 394); // branch target PC=454; relative
  L00061: vm.Ldloc(0x48, 1);
  L00062: vm.Ldc_I4(0x8F, 0);
  L00063: vm.CallExtern(0x7A, 131151); // argc=2; method[79] = System.BitConverter::ToUInt32(System.Byte[], System.Int32)
  L00064: vm.Stloc(0x24, 3);
  L00065: vm.Ldloc(0x48, 3);
  L00066: vm.Ldc_I4(0x8F, 0);
  L00067: vm.Cgt_Un(0x02, 0);
  L00068: vm.Ldc_I4(0x8F, 0);
  L00069: vm.Ceq(0xA6, 0);
  L00070: vm.Stloc(0x24, 25);
  L00071: vm.Ldloc(0x48, 25);
  L00072: vm.Brtrue(0x7F, 32); // branch target PC=104; relative
  L00073: vm.CallExtern(0x7A, 35); // argc=0; method[35] = System.DateTime::get_UtcNow()
  L00074: vm.Ldc_I4(0x8F, 1970);
  L00075: vm.Ldc_I4(0x8F, 1);
  L00076: vm.Ldc_I4(0x8F, 1);
  L00077: vm.Ldc_I4(0x8F, 0);
  L00078: vm.Ldc_I4(0x8F, 0);
  L00079: vm.Ldc_I4(0x8F, 0);
  L00080: vm.Ldc_I4(0x8F, 1);
  L00081: vm.Newobj(0x49, 458788); // argc=7; method[36] = System.DateTime::.ctor(System.Int32, System.Int32, System.Int32, System.Int32, System.Int32, System.Int32, System.DateTimeKind)
  L00082: vm.CallExtern(0x7A, 131109); // argc=2; method[37] = System.DateTime::op_Subtraction(System.DateTime, System.DateTime)
  L00083: vm.Stloc(0x24, 26);
  L00084: vm.Ldloca(0x0D, 26);
  L00085: vm.CallExtern(0x7A, 65574); // argc=1; method[38] = System.TimeSpan::get_TotalSeconds()
  L00086: vm.Conv_I8(0x07, 0);
  L00087: vm.Stloc(0x24, 4);
  L00088: vm.Ldloc(0x48, 4);
  L00089: vm.Ldloc(0x48, 3);
  L00090: vm.Conv_U8(0x78, 0);
  L00091: vm.Ldc_I4(0x8F, 60);
  L00092: vm.Conv_I8(0x07, 0);
  L00093: vm.Add(0x50, 0);
  L00094: vm.Cgt(0x28, 0);
  L00095: vm.Ldc_I4(0x8F, 0);
  L00096: vm.Ceq(0xA6, 0);
  L00097: vm.Stloc(0x24, 25);
  L00098: vm.Ldloc(0x48, 25);
  L00099: vm.Brtrue(0x7F, 5); // branch target PC=104; relative
  L00100: vm.Ldc_I4(0x8F, 0);
  L00101: vm.Stloc(0x24, 24);
  L00102: vm.Leave(0x99, 461); // branch target PC=461; Leave is absolute
  L00103: vm.Br(0x5D, 351); // branch target PC=454; relative
  L00104: vm.Ldloc(0x48, 0);
  L00105: vm.Ldc_I4(0x8F, 2);
  L00106: vm.Bge(0x7D, 3); // branch target PC=109; relative
  L00107: vm.Ldc_I4(0x8F, 0);
  L00108: vm.Br(0x5D, 4); // branch target PC=112; relative
  L00109: vm.Ldloc(0x48, 1);
  L00110: vm.Ldc_I4(0x8F, 4);
  L00111: vm.CallExtern(0x7A, 131151); // argc=2; method[79] = System.BitConverter::ToUInt32(System.Byte[], System.Int32)
  L00112: vm.Stloc(0x24, 5);
  L00113: vm.Ldloc(0x48, 0);
  L00114: vm.Ldc_I4(0x8F, 3);
  L00115: vm.Beq(0x6E, 3); // branch target PC=118; relative
  L00116: vm.Ldc_I4(0x8F, 0);
  L00117: vm.Br(0x5D, 4); // branch target PC=121; relative
  L00118: vm.Ldloc(0x48, 1);
  L00119: vm.Ldc_I4(0x8F, 8);
  L00120: vm.CallExtern(0x7A, 131151); // argc=2; method[79] = System.BitConverter::ToUInt32(System.Byte[], System.Int32)
  L00121: vm.Stloc(0x24, 6);
  L00122: vm.Ldloc(0x48, 1);
  L00123: vm.Ldloc(0x48, 0);
  L00124: vm.Ldc_I4(0x8F, 3);
  L00125: vm.Beq(0x6E, 8); // branch target PC=133; relative
  L00126: vm.Ldloc(0x48, 0);
  L00127: vm.Ldc_I4(0x8F, 2);
  L00128: vm.Beq(0x6E, 3); // branch target PC=131; relative
  L00129: vm.Ldc_I4(0x8F, 4);
  L00130: vm.Br(0x5D, 2); // branch target PC=132; relative
  L00131: vm.Ldc_I4(0x8F, 8);
  L00132: vm.Br(0x5D, 2); // branch target PC=134; relative
  L00133: vm.Ldc_I4(0x8F, 12);
  L00134: vm.CallExtern(0x7A, 131151); // argc=2; method[79] = System.BitConverter::ToUInt32(System.Byte[], System.Int32)
  L00135: vm.Stloc(0x24, 7);
  L00136: vm.Ldloc(0x48, 1);
  L00137: vm.Ldloc(0x48, 0);
  L00138: vm.Ldc_I4(0x8F, 3);
  L00139: vm.Beq(0x6E, 8); // branch target PC=147; relative
  L00140: vm.Ldloc(0x48, 0);
  L00141: vm.Ldc_I4(0x8F, 2);
  L00142: vm.Beq(0x6E, 3); // branch target PC=145; relative
  L00143: vm.Ldc_I4(0x8F, 8);
  L00144: vm.Br(0x5D, 2); // branch target PC=146; relative
  L00145: vm.Ldc_I4(0x8F, 12);
  L00146: vm.Br(0x5D, 2); // branch target PC=148; relative
  L00147: vm.Ldc_I4(0x8F, 16);
  L00148: vm.CallExtern(0x7A, 131151); // argc=2; method[79] = System.BitConverter::ToUInt32(System.Byte[], System.Int32)
  L00149: vm.Stloc(0x24, 8);
  L00150: vm.Ldloc(0x48, 2);
  L00151: vm.Conv_I8(0x07, 0);
  L00152: vm.Ldloc(0x48, 5);
  L00153: vm.Conv_U8(0x78, 0);
  L00154: vm.Add(0x50, 0);
  L00155: vm.Ldloc(0x48, 6);
  L00156: vm.Conv_U8(0x78, 0);
  L00157: vm.Add(0x50, 0);
  L00158: vm.Ldloc(0x48, 7);
  L00159: vm.Conv_U8(0x78, 0);
  L00160: vm.Add(0x50, 0);
  L00161: vm.Ldloc(0x48, 8);
  L00162: vm.Conv_U8(0x78, 0);
  L00163: vm.Add(0x50, 0);
  L00164: vm.Ldloc(0x48, 1);
  L00165: vm.Ldlen(0x8B, 0);
  L00166: vm.Conv_I4(0x45, 0);
  L00167: vm.Conv_I8(0x07, 0);
  L00168: vm.Ceq(0xA6, 0);
  L00169: vm.Stloc(0x24, 25);
  L00170: vm.Ldloc(0x48, 25);
  L00171: vm.Brtrue(0x7F, 5); // branch target PC=176; relative
  L00172: vm.Ldc_I4(0x8F, 0);
  L00173: vm.Stloc(0x24, 24);
  L00174: vm.Leave(0x99, 461); // branch target PC=461; Leave is absolute
  L00175: vm.Br(0x5D, 279); // branch target PC=454; relative
  L00176: vm.Ldloc(0x48, 5);
  L00177: vm.Ldc_I4(0x8F, 0);
  L00178: vm.Cgt_Un(0x02, 0);
  L00179: vm.Ldc_I4(0x8F, 0);
  L00180: vm.Ceq(0xA6, 0);
  L00181: vm.Stloc(0x24, 25);
  L00182: vm.Ldloc(0x48, 25);
  L00183: vm.Brtrue(0x7F, 10); // branch target PC=193; relative
  L00184: vm.CallExtern(0x7A, 12); // argc=0; method[12] = System.Text.Encoding::get_UTF8()
  L00185: vm.Ldloc(0x48, 1);
  L00186: vm.Ldloc(0x48, 2);
  L00187: vm.Ldloc(0x48, 5);
  L00188: vm.CallExtern(0x7A, 262212); // argc=4; method[68] = System.Text.Encoding::GetString(System.Byte[], System.Int32, System.Int32)
  L00189: vm.Stloc(0x24, 9);
  L00190: vm.Ldloc(0x48, 9);
  L00191: vm.Ldarg(0xA4, 3);
  L00192: vm.Call(0x2D, 131093); // argc=2; VM_00021
  L00193: vm.Ldnull(0x75, 0);
  L00194: vm.Stloc(0x24, 10);
  L00195: vm.Ldc_I4(0x8F, 0);
  L00196: vm.Stloc(0x24, 11);
  L00197: vm.Ldstr(0x27, 3); // string[3] = "d21118bc4d134683230a929c3ee7bad255816c6683022e68f6ae3f7a29ba"
  L00198: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00199: vm.Stloc(0x24, 12);
  L00200: vm.Ldloc(0x48, 12);
  L00201: vm.CallExtern(0x7A, 65551); // argc=1; method[15] = UnityEngine.GameObject::Find(System.String)
  L00202: vm.Ldnull(0x75, 0);
  L00203: vm.CallExtern(0x7A, 131167); // argc=2; method[95] = UnityEngine.Object::op_Equality(UnityEngine.Object, UnityEngine.Object)
  L00204: vm.Ldc_I4(0x8F, 0);
  L00205: vm.Ceq(0xA6, 0);
  L00206: vm.Stloc(0x24, 25);
  L00207: vm.Ldloc(0x48, 25);
  L00208: vm.Brtrue(0x7F, 6); // branch target PC=214; relative
  L00209: vm.Ldloc(0x48, 12);
  L00210: vm.Newobj(0x49, 65632); // argc=1; method[96] = UnityEngine.GameObject::.ctor(System.String)
  L00211: vm.Stloc(0x24, 10);
  L00212: vm.Ldloc(0x48, 10);
  L00213: vm.CallExtern(0x7A, 65633); // argc=1; method[97] = UnityEngine.Object::DontDestroyOnLoad(UnityEngine.Object)
  L00214: vm.Br(0x5D, 5); // branch target PC=219; relative
  L00215: vm.Nop(0x67, 0);
  L00216: vm.Pop(0x80, 0);
  L00217: vm.Br(0x5D, 2); // branch target PC=219; relative
  L00218: vm.Nop(0x67, 0);
  L00219: vm.Ldloc(0x48, 2);
  L00220: vm.Ldloc(0x48, 5);
  L00221: vm.Add(0x50, 0);
  L00222: vm.Stloc(0x24, 13);
  L00223: vm.Ldloc(0x48, 6);
  L00224: vm.Ldc_I4(0x8F, 0);
  L00225: vm.Cgt_Un(0x02, 0);
  L00226: vm.Ldc_I4(0x8F, 0);
  L00227: vm.Ceq(0xA6, 0);
  L00228: vm.Stloc(0x24, 25);
  L00229: vm.Ldloc(0x48, 25);
  L00230: vm.Brtrue(0x7F, 100); // branch target PC=330; relative
  L00231: vm.Ldc_I4(0x8F, 0);
  L00232: vm.CallExtern(0x7A, 65634); // argc=1; method[98] = Assets.LuaAdapter.LuaRoot::set_GcloudEnableUnloadLua(System.Boolean)
  L00233: vm.Br(0x5D, 5); // branch target PC=238; relative
  L00234: vm.Nop(0x67, 0);
  L00235: vm.Pop(0x80, 0);
  L00236: vm.Br(0x5D, 2); // branch target PC=238; relative
  L00237: vm.Nop(0x67, 0);
  L00238: vm.CallExtern(0x7A, 99); // argc=0; method[99] = Assets.LuaAdapter.LuaRoot::get_LuaEnv()
  L00239: vm.Stloc(0x24, 14);
  L00240: vm.Ldloc(0x48, 14);
  L00241: vm.Ldnull(0x75, 0);
  L00242: vm.Ceq(0xA6, 0);
  L00243: vm.Stloc(0x24, 25);
  L00244: vm.Ldloc(0x48, 25);
  L00245: vm.Brtrue(0x7F, 80); // branch target PC=325; relative
  L00246: vm.Ldloc(0x48, 6);
  L00247: vm.Conv_U(0x25, 0);
  L00248: vm.Newarr(0x59, 15); // type[15] = System.Byte, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00249: vm.Stloc(0x24, 15);
  L00250: vm.Ldloc(0x48, 1);
  L00251: vm.Ldloc(0x48, 13);
  L00252: vm.Ldloc(0x48, 15);
  L00253: vm.Ldc_I4(0x8F, 0);
  L00254: vm.Ldloc(0x48, 6);
  L00255: vm.CallExtern(0x7A, 327714); // argc=5; method[34] = System.Buffer::BlockCopy(System.Array, System.Int32, System.Array, System.Int32, System.Int32)
  L00256: vm.Ldarg(0xA4, 1);
  L00257: vm.Ldstr(0x27, 67); // string[67] = "52c5eb37fae3"
  L00258: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00259: vm.Ldarg(0xA4, 2);
  L00260: vm.Ldstr(0x27, 14); // string[14] = "|"
  L00261: vm.Ldarg(0xA4, 3);
  L00262: vm.CallExtern(0x7A, 262244); // argc=4; method[100] = System.String::Concat(System.String, System.String, System.String, System.String)
  L00263: vm.Call(0x2D, 131087); // argc=2; VM_00015
  L00264: vm.Ldc_I4(0x8F, 0);
  L00265: vm.Ldc_I4(0x8F, 32);
  L00266: vm.CallExtern(0x7A, 196694); // argc=3; method[86] = System.String::Substring(System.Int32, System.Int32)
  L00267: vm.Stloc(0x24, 16);
  L00268: vm.CallExtern(0x7A, 12); // argc=0; method[12] = System.Text.Encoding::get_UTF8()
  L00269: vm.Ldstr(0x27, 68); // string[68] = "66f0ef77203906e5016df18f70b3819b21830914ae7d664eb3d4053a4893b03e950f930df6e4de34a0"
  L00270: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00271: vm.Ldloc(0x48, 16);
  L00272: vm.Ldstr(0x27, 69); // string[69] = "'}"
  L00273: vm.CallExtern(0x7A, 196653); // argc=3; method[45] = System.String::Concat(System.String, System.String, System.String)
  L00274: vm.CallExtern(0x7A, 131096); // argc=2; method[24] = System.Text.Encoding::GetBytes(System.String)
  L00275: vm.Stloc(0x24, 17);
  L00276: vm.CallExtern(0x7A, 12); // argc=0; method[12] = System.Text.Encoding::get_UTF8()
  L00277: vm.Ldstr(0x27, 70); // string[70] = "66f0ef77203906e5016df18f70b3819b21830914ae7d664eb3d4053a4893b03e950f930df6f1c365"
  L00278: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00279: vm.CallExtern(0x7A, 131096); // argc=2; method[24] = System.Text.Encoding::GetBytes(System.String)
  L00280: vm.Stloc(0x24, 18);
  L00281: vm.Ldloc(0x48, 14);
  L00282: vm.Ldloc(0x48, 17);
  L00283: vm.Ldstr(0x27, 71); // string[71] = "@리소스모듈"
  L00284: vm.Ldnull(0x75, 0);
  L00285: vm.CallExtern(0x7A, 262245); // argc=4; method[101] = XLua.LuaEnv::DoString(System.Byte[], System.String, XLua.LuaTable)
  L00286: vm.Pop(0x80, 0);
  L00287: vm.Ldloc(0x48, 14);
  L00288: vm.Ldloc(0x48, 15);
  L00289: vm.Ldstr(0x27, 71); // string[71] = "@리소스모듈"
  L00290: vm.Ldnull(0x75, 0);
  L00291: vm.CallExtern(0x7A, 262245); // argc=4; method[101] = XLua.LuaEnv::DoString(System.Byte[], System.String, XLua.LuaTable)
  L00292: vm.Pop(0x80, 0);
  L00293: vm.Leave(0x99, 325); // branch target PC=325; Leave is absolute
  L00294: vm.Br(0x5D, 1); // branch target PC=295; relative
  L00295: vm.Ldloc(0x48, 14);
  L00296: vm.Ldloc(0x48, 18);
  L00297: vm.Ldstr(0x27, 71); // string[71] = "@리소스모듈"
  L00298: vm.Ldnull(0x75, 0);
  L00299: vm.CallExtern(0x7A, 262245); // argc=4; method[101] = XLua.LuaEnv::DoString(System.Byte[], System.String, XLua.LuaTable)
  L00300: vm.Pop(0x80, 0);
  L00301: vm.Br(0x5D, 5); // branch target PC=306; relative
  L00302: vm.Nop(0x67, 0);
  L00303: vm.Pop(0x80, 0);
  L00304: vm.Br(0x5D, 2); // branch target PC=306; relative
  L00305: vm.Nop(0x67, 0);
  L00306: vm.Ldloc(0x48, 17);
  L00307: vm.Ldc_I4(0x8F, 0);
  L00308: vm.Ldloc(0x48, 17);
  L00309: vm.Ldlen(0x8B, 0);
  L00310: vm.Conv_I4(0x45, 0);
  L00311: vm.CallExtern(0x7A, 196622); // argc=3; method[14] = System.Array::Clear(System.Array, System.Int32, System.Int32)
  L00312: vm.Ldloc(0x48, 18);
  L00313: vm.Ldc_I4(0x8F, 0);
  L00314: vm.Ldloc(0x48, 18);
  L00315: vm.Ldlen(0x8B, 0);
  L00316: vm.Conv_I4(0x45, 0);
  L00317: vm.CallExtern(0x7A, 196622); // argc=3; method[14] = System.Array::Clear(System.Array, System.Int32, System.Int32)
  L00318: vm.Ldloc(0x48, 15);
  L00319: vm.Ldc_I4(0x8F, 0);
  L00320: vm.Ldloc(0x48, 15);
  L00321: vm.Ldlen(0x8B, 0);
  L00322: vm.Conv_I4(0x45, 0);
  L00323: vm.CallExtern(0x7A, 196622); // argc=3; method[14] = System.Array::Clear(System.Array, System.Int32, System.Int32)
  L00324: vm.Endfinally(0xB1, 10);
  L00325: vm.Br(0x5D, 5); // branch target PC=330; relative
  L00326: vm.Nop(0x67, 0);
  L00327: vm.Pop(0x80, 0);
  L00328: vm.Br(0x5D, 2); // branch target PC=330; relative
  L00329: vm.Nop(0x67, 0);
  L00330: vm.Ldloc(0x48, 13);
  L00331: vm.Ldloc(0x48, 6);
  L00332: vm.Add(0x50, 0);
  L00333: vm.Stloc(0x24, 19);
  L00334: vm.Ldloc(0x48, 8);
  L00335: vm.Ldc_I4(0x8F, 0);
  L00336: vm.Cgt_Un(0x02, 0);
  L00337: vm.Ldc_I4(0x8F, 0);
  L00338: vm.Ceq(0xA6, 0);
  L00339: vm.Stloc(0x24, 25);
  L00340: vm.Ldloc(0x48, 25);
  L00341: vm.Brtrue(0x7F, 41); // branch target PC=382; relative
  L00342: vm.Ldloc(0x48, 8);
  L00343: vm.Conv_U(0x25, 0);
  L00344: vm.Newarr(0x59, 15); // type[15] = System.Byte, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00345: vm.Stloc(0x24, 20);
  L00346: vm.Ldloc(0x48, 1);
  L00347: vm.Ldloc(0x48, 19);
  L00348: vm.Ldloc(0x48, 7);
  L00349: vm.Add(0x50, 0);
  L00350: vm.Ldloc(0x48, 20);
  L00351: vm.Ldc_I4(0x8F, 0);
  L00352: vm.Ldloc(0x48, 8);
  L00353: vm.CallExtern(0x7A, 327714); // argc=5; method[34] = System.Buffer::BlockCopy(System.Array, System.Int32, System.Array, System.Int32, System.Int32)
  L00354: vm.Ldloc(0x48, 20);
  L00355: vm.Ldc_I4(0x8F, 0);
  L00356: vm.Newobj(0x49, 131174); // argc=2; method[102] = System.IO.MemoryStream::.ctor(System.Byte[], System.Boolean)
  L00357: vm.Stloc(0x24, 21);
  L00358: vm.Ldloc(0x48, 21);
  L00359: vm.Ldc_I4(0x8F, 0);
  L00360: vm.CallExtern(0x7A, 131175); // argc=2; method[103] = IFix.Core.PatchManager::Load(System.IO.Stream, System.Boolean)
  L00361: vm.Pop(0x80, 0);
  L00362: vm.Leave(0x99, 373); // branch target PC=373; Leave is absolute
  L00363: vm.Br(0x5D, 1); // branch target PC=364; relative
  L00364: vm.Ldloc(0x48, 21);
  L00365: vm.Ldnull(0x75, 0);
  L00366: vm.Ceq(0xA6, 0);
  L00367: vm.Stloc(0x24, 25);
  L00368: vm.Ldloc(0x48, 25);
  L00369: vm.Brtrue(0x7F, 3); // branch target PC=372; relative
  L00370: vm.Ldloc(0x48, 21);
  L00371: vm.CallExtern(0x7A, 65562); // argc=1; method[26] = System.IDisposable::Dispose()
  L00372: vm.Endfinally(0xB1, 6);
  L00373: vm.Leave(0x99, 382); // branch target PC=382; Leave is absolute
  L00374: vm.Br(0x5D, 1); // branch target PC=375; relative
  L00375: vm.Ldloc(0x48, 20);
  L00376: vm.Ldc_I4(0x8F, 0);
  L00377: vm.Ldloc(0x48, 20);
  L00378: vm.Ldlen(0x8B, 0);
  L00379: vm.Conv_I4(0x45, 0);
  L00380: vm.CallExtern(0x7A, 196622); // argc=3; method[14] = System.Array::Clear(System.Array, System.Int32, System.Int32)
  L00381: vm.Endfinally(0xB1, 10);
  L00382: vm.Ldloc(0x48, 7);
  L00383: vm.Ldc_I4(0x8F, 0);
  L00384: vm.Cgt_Un(0x02, 0);
  L00385: vm.Ldc_I4(0x8F, 0);
  L00386: vm.Ceq(0xA6, 0);
  L00387: vm.Stloc(0x24, 25);
  L00388: vm.Ldloc(0x48, 25);
  L00389: vm.Brtrue(0x7F, 39); // branch target PC=428; relative
  L00390: vm.Ldloc(0x48, 7);
  L00391: vm.Conv_U(0x25, 0);
  L00392: vm.Newarr(0x59, 15); // type[15] = System.Byte, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00393: vm.Stloc(0x24, 22);
  L00394: vm.Ldloc(0x48, 1);
  L00395: vm.Ldloc(0x48, 19);
  L00396: vm.Ldloc(0x48, 22);
  L00397: vm.Ldc_I4(0x8F, 0);
  L00398: vm.Ldloc(0x48, 7);
  L00399: vm.CallExtern(0x7A, 327714); // argc=5; method[34] = System.Buffer::BlockCopy(System.Array, System.Int32, System.Array, System.Int32, System.Int32)
  L00400: vm.Ldloc(0x48, 22);
  L00401: vm.Ldc_I4(0x8F, 0);
  L00402: vm.Newobj(0x49, 131174); // argc=2; method[102] = System.IO.MemoryStream::.ctor(System.Byte[], System.Boolean)
  L00403: vm.Stloc(0x24, 23);
  L00404: vm.Ldloc(0x48, 23);
  L00405: vm.Ldc_I4(0x8F, 0);
  L00406: vm.CallExtern(0x7A, 131175); // argc=2; method[103] = IFix.Core.PatchManager::Load(System.IO.Stream, System.Boolean)
  L00407: vm.Pop(0x80, 0);
  L00408: vm.Leave(0x99, 419); // branch target PC=419; Leave is absolute
  L00409: vm.Br(0x5D, 1); // branch target PC=410; relative
  L00410: vm.Ldloc(0x48, 23);
  L00411: vm.Ldnull(0x75, 0);
  L00412: vm.Ceq(0xA6, 0);
  L00413: vm.Stloc(0x24, 25);
  L00414: vm.Ldloc(0x48, 25);
  L00415: vm.Brtrue(0x7F, 3); // branch target PC=418; relative
  L00416: vm.Ldloc(0x48, 23);
  L00417: vm.CallExtern(0x7A, 65562); // argc=1; method[26] = System.IDisposable::Dispose()
  L00418: vm.Endfinally(0xB1, 8);
  L00419: vm.Leave(0x99, 428); // branch target PC=428; Leave is absolute
  L00420: vm.Br(0x5D, 1); // branch target PC=421; relative
  L00421: vm.Ldloc(0x48, 22);
  L00422: vm.Ldc_I4(0x8F, 0);
  L00423: vm.Ldloc(0x48, 22);
  L00424: vm.Ldlen(0x8B, 0);
  L00425: vm.Conv_I4(0x45, 0);
  L00426: vm.CallExtern(0x7A, 196622); // argc=3; method[14] = System.Array::Clear(System.Array, System.Int32, System.Int32)
  L00427: vm.Endfinally(0xB1, 10);
  L00428: vm.Ldc_I4(0x8F, 1);
  L00429: vm.Stloc(0x24, 11);
  L00430: vm.Ldc_I4(0x8F, 1);
  L00431: vm.Stloc(0x24, 24);
  L00432: vm.Leave(0x99, 461); // branch target PC=461; Leave is absolute
  L00433: vm.Br(0x5D, 1); // branch target PC=434; relative
  L00434: vm.Ldloc(0x48, 11);
  L00435: vm.Brtrue(0x7F, 7); // branch target PC=442; relative
  L00436: vm.Ldloc(0x48, 10);
  L00437: vm.Ldnull(0x75, 0);
  L00438: vm.CallExtern(0x7A, 131076); // argc=2; method[4] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00439: vm.Ldc_I4(0x8F, 0);
  L00440: vm.Ceq(0xA6, 0);
  L00441: vm.Br(0x5D, 2); // branch target PC=443; relative
  L00442: vm.Ldc_I4(0x8F, 1);
  L00443: vm.Stloc(0x24, 25);
  L00444: vm.Ldloc(0x48, 25);
  L00445: vm.Brtrue(0x7F, 8); // branch target PC=453; relative
  L00446: vm.Ldloc(0x48, 10);
  L00447: vm.CallExtern(0x7A, 65640); // argc=1; method[104] = UnityEngine.Object::Destroy(UnityEngine.Object)
  L00448: vm.Br(0x5D, 5); // branch target PC=453; relative
  L00449: vm.Nop(0x67, 0);
  L00450: vm.Pop(0x80, 0);
  L00451: vm.Br(0x5D, 2); // branch target PC=453; relative
  L00452: vm.Nop(0x67, 0);
  L00453: vm.Endfinally(0xB1, 11);
  L00454: vm.Ldloc(0x48, 1);
  L00455: vm.Ldc_I4(0x8F, 0);
  L00456: vm.Ldloc(0x48, 1);
  L00457: vm.Ldlen(0x8B, 0);
  L00458: vm.Conv_I4(0x45, 0);
  L00459: vm.CallExtern(0x7A, 196622); // argc=3; method[14] = System.Array::Clear(System.Array, System.Int32, System.Int32)
  L00460: vm.Endfinally(0xB1, -1);
  L00461: vm.Ldloc(0x48, 24);
  L00462: vm.Ret(0xAD, 1);
}
