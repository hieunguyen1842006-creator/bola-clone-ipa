// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00025(VmState vm) {
  L00000: vm.StackSpace(0x92, 589828);
  L00001: vm.Ldarg(0xA4, 0);
  L00002: vm.CallExtern(0x7A, 65546); // argc=1; method[10] = System.String::get_Length()
  L00003: vm.Stloc(0x24, 0);
  L00004: vm.Br(0x5D, 360); // branch target PC=364; relative
  L00005: vm.Br(0x5D, 5); // branch target PC=10; relative
  L00006: vm.Ldarg(0xA4, 1);
  L00007: vm.Ldc_I4(0x8F, 1);
  L00008: vm.Add(0x50, 0);
  L00009: vm.Starg(0x3E, 1);
  L00010: vm.Ldarg(0xA4, 1);
  L00011: vm.Ldloc(0x48, 0);
  L00012: vm.Bge(0x7D, 29); // branch target PC=41; relative
  L00013: vm.Ldarg(0xA4, 0);
  L00014: vm.Ldarg(0xA4, 1);
  L00015: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00016: vm.Ldc_I4(0x8F, 32);
  L00017: vm.Beq(0x6E, 22); // branch target PC=39; relative
  L00018: vm.Ldarg(0xA4, 0);
  L00019: vm.Ldarg(0xA4, 1);
  L00020: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00021: vm.Ldc_I4(0x8F, 9);
  L00022: vm.Beq(0x6E, 17); // branch target PC=39; relative
  L00023: vm.Ldarg(0xA4, 0);
  L00024: vm.Ldarg(0xA4, 1);
  L00025: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00026: vm.Ldc_I4(0x8F, 13);
  L00027: vm.Beq(0x6E, 12); // branch target PC=39; relative
  L00028: vm.Ldarg(0xA4, 0);
  L00029: vm.Ldarg(0xA4, 1);
  L00030: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00031: vm.Ldc_I4(0x8F, 10);
  L00032: vm.Beq(0x6E, 7); // branch target PC=39; relative
  L00033: vm.Ldarg(0xA4, 0);
  L00034: vm.Ldarg(0xA4, 1);
  L00035: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00036: vm.Ldc_I4(0x8F, 44);
  L00037: vm.Ceq(0xA6, 0);
  L00038: vm.Br(0x5D, 2); // branch target PC=40; relative
  L00039: vm.Ldc_I4(0x8F, 1);
  L00040: vm.Br(0x5D, 2); // branch target PC=42; relative
  L00041: vm.Ldc_I4(0x8F, 0);
  L00042: vm.Stloc(0x24, 8);
  L00043: vm.Ldloc(0x48, 8);
  L00044: vm.Brtrue(0x7F, -38); // branch target PC=6; relative
  L00045: vm.Ldarg(0xA4, 1);
  L00046: vm.Ldloc(0x48, 0);
  L00047: vm.Bge(0x7D, 9); // branch target PC=56; relative
  L00048: vm.Ldarg(0xA4, 0);
  L00049: vm.Ldarg(0xA4, 1);
  L00050: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00051: vm.Ldc_I4(0x8F, 125);
  L00052: vm.Ceq(0xA6, 0);
  L00053: vm.Ldc_I4(0x8F, 0);
  L00054: vm.Ceq(0xA6, 0);
  L00055: vm.Br(0x5D, 2); // branch target PC=57; relative
  L00056: vm.Ldc_I4(0x8F, 0);
  L00057: vm.Stloc(0x24, 8);
  L00058: vm.Ldloc(0x48, 8);
  L00059: vm.Brtrue(0x7F, 2); // branch target PC=61; relative
  L00060: vm.Br(0x5D, 310); // branch target PC=370; relative
  L00061: vm.Ldarg(0xA4, 0);
  L00062: vm.Ldarg(0xA4, 1);
  L00063: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00064: vm.Ldc_I4(0x8F, 34);
  L00065: vm.Ceq(0xA6, 0);
  L00066: vm.Stloc(0x24, 8);
  L00067: vm.Ldloc(0x48, 8);
  L00068: vm.Brtrue(0x7F, 2); // branch target PC=70; relative
  L00069: vm.Br(0x5D, 301); // branch target PC=370; relative
  L00070: vm.Ldarg(0xA4, 0);
  L00071: vm.Ldarga(0x08, 1);
  L00072: vm.Call(0x2D, 131094); // argc=2; VM_00022
  L00073: vm.Stloc(0x24, 1);
  L00074: vm.Br(0x5D, 5); // branch target PC=79; relative
  L00075: vm.Ldarg(0xA4, 1);
  L00076: vm.Ldc_I4(0x8F, 1);
  L00077: vm.Add(0x50, 0);
  L00078: vm.Starg(0x3E, 1);
  L00079: vm.Ldarg(0xA4, 1);
  L00080: vm.Ldloc(0x48, 0);
  L00081: vm.Bge(0x7D, 9); // branch target PC=90; relative
  L00082: vm.Ldarg(0xA4, 0);
  L00083: vm.Ldarg(0xA4, 1);
  L00084: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00085: vm.Ldc_I4(0x8F, 58);
  L00086: vm.Ceq(0xA6, 0);
  L00087: vm.Ldc_I4(0x8F, 0);
  L00088: vm.Ceq(0xA6, 0);
  L00089: vm.Br(0x5D, 2); // branch target PC=91; relative
  L00090: vm.Ldc_I4(0x8F, 0);
  L00091: vm.Stloc(0x24, 8);
  L00092: vm.Ldloc(0x48, 8);
  L00093: vm.Brtrue(0x7F, -18); // branch target PC=75; relative
  L00094: vm.Ldarg(0xA4, 1);
  L00095: vm.Ldloc(0x48, 0);
  L00096: vm.Clt(0x6D, 0);
  L00097: vm.Stloc(0x24, 8);
  L00098: vm.Ldloc(0x48, 8);
  L00099: vm.Brtrue(0x7F, 2); // branch target PC=101; relative
  L00100: vm.Br(0x5D, 270); // branch target PC=370; relative
  L00101: vm.Ldarg(0xA4, 1);
  L00102: vm.Ldc_I4(0x8F, 1);
  L00103: vm.Add(0x50, 0);
  L00104: vm.Starg(0x3E, 1);
  L00105: vm.Br(0x5D, 5); // branch target PC=110; relative
  L00106: vm.Ldarg(0xA4, 1);
  L00107: vm.Ldc_I4(0x8F, 1);
  L00108: vm.Add(0x50, 0);
  L00109: vm.Starg(0x3E, 1);
  L00110: vm.Ldarg(0xA4, 1);
  L00111: vm.Ldloc(0x48, 0);
  L00112: vm.Bge(0x7D, 24); // branch target PC=136; relative
  L00113: vm.Ldarg(0xA4, 0);
  L00114: vm.Ldarg(0xA4, 1);
  L00115: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00116: vm.Ldc_I4(0x8F, 32);
  L00117: vm.Beq(0x6E, 17); // branch target PC=134; relative
  L00118: vm.Ldarg(0xA4, 0);
  L00119: vm.Ldarg(0xA4, 1);
  L00120: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00121: vm.Ldc_I4(0x8F, 9);
  L00122: vm.Beq(0x6E, 12); // branch target PC=134; relative
  L00123: vm.Ldarg(0xA4, 0);
  L00124: vm.Ldarg(0xA4, 1);
  L00125: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00126: vm.Ldc_I4(0x8F, 13);
  L00127: vm.Beq(0x6E, 7); // branch target PC=134; relative
  L00128: vm.Ldarg(0xA4, 0);
  L00129: vm.Ldarg(0xA4, 1);
  L00130: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00131: vm.Ldc_I4(0x8F, 10);
  L00132: vm.Ceq(0xA6, 0);
  L00133: vm.Br(0x5D, 2); // branch target PC=135; relative
  L00134: vm.Ldc_I4(0x8F, 1);
  L00135: vm.Br(0x5D, 2); // branch target PC=137; relative
  L00136: vm.Ldc_I4(0x8F, 0);
  L00137: vm.Stloc(0x24, 8);
  L00138: vm.Ldloc(0x48, 8);
  L00139: vm.Brtrue(0x7F, -33); // branch target PC=106; relative
  L00140: vm.Ldarg(0xA4, 1);
  L00141: vm.Ldloc(0x48, 0);
  L00142: vm.Clt(0x6D, 0);
  L00143: vm.Stloc(0x24, 8);
  L00144: vm.Ldloc(0x48, 8);
  L00145: vm.Brtrue(0x7F, 2); // branch target PC=147; relative
  L00146: vm.Br(0x5D, 224); // branch target PC=370; relative
  L00147: vm.Ldarg(0xA4, 0);
  L00148: vm.Ldarg(0xA4, 1);
  L00149: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00150: vm.Ldc_I4(0x8F, 34);
  L00151: vm.Ceq(0xA6, 0);
  L00152: vm.Ldc_I4(0x8F, 0);
  L00153: vm.Ceq(0xA6, 0);
  L00154: vm.Stloc(0x24, 8);
  L00155: vm.Ldloc(0x48, 8);
  L00156: vm.Brtrue(0x7F, 14); // branch target PC=170; relative
  L00157: vm.Ldarg(0xA4, 0);
  L00158: vm.Ldarga(0x08, 1);
  L00159: vm.Call(0x2D, 131094); // argc=2; VM_00022
  L00160: vm.Stloc(0x24, 2);
  L00161: vm.Ldloc(0x48, 1);
  L00162: vm.CallExtern(0x7A, 65545); // argc=1; method[9] = System.String::IsNullOrEmpty(System.String)
  L00163: vm.Stloc(0x24, 8);
  L00164: vm.Ldloc(0x48, 8);
  L00165: vm.Brtrue(0x7F, 4); // branch target PC=169; relative
  L00166: vm.Ldloc(0x48, 1);
  L00167: vm.Ldloc(0x48, 2);
  L00168: vm.CallExtern(0x7A, 131155); // argc=2; method[83] = UnityEngine.PlayerPrefs::SetString(System.String, System.String)
  L00169: vm.Br(0x5D, 195); // branch target PC=364; relative
  L00170: vm.Ldarg(0xA4, 1);
  L00171: vm.Stloc(0x24, 3);
  L00172: vm.Br(0x5D, 5); // branch target PC=177; relative
  L00173: vm.Ldarg(0xA4, 1);
  L00174: vm.Ldc_I4(0x8F, 1);
  L00175: vm.Add(0x50, 0);
  L00176: vm.Starg(0x3E, 1);
  L00177: vm.Ldarg(0xA4, 1);
  L00178: vm.Ldloc(0x48, 0);
  L00179: vm.Bge(0x7D, 29); // branch target PC=208; relative
  L00180: vm.Ldarg(0xA4, 0);
  L00181: vm.Ldarg(0xA4, 1);
  L00182: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00183: vm.Ldc_I4(0x8F, 44);
  L00184: vm.Beq(0x6E, 24); // branch target PC=208; relative
  L00185: vm.Ldarg(0xA4, 0);
  L00186: vm.Ldarg(0xA4, 1);
  L00187: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00188: vm.Ldc_I4(0x8F, 125);
  L00189: vm.Beq(0x6E, 19); // branch target PC=208; relative
  L00190: vm.Ldarg(0xA4, 0);
  L00191: vm.Ldarg(0xA4, 1);
  L00192: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00193: vm.Ldc_I4(0x8F, 32);
  L00194: vm.Beq(0x6E, 14); // branch target PC=208; relative
  L00195: vm.Ldarg(0xA4, 0);
  L00196: vm.Ldarg(0xA4, 1);
  L00197: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00198: vm.Ldc_I4(0x8F, 13);
  L00199: vm.Beq(0x6E, 9); // branch target PC=208; relative
  L00200: vm.Ldarg(0xA4, 0);
  L00201: vm.Ldarg(0xA4, 1);
  L00202: vm.CallExtern(0x7A, 131083); // argc=2; method[11] = System.String::get_Chars(System.Int32)
  L00203: vm.Ldc_I4(0x8F, 10);
  L00204: vm.Ceq(0xA6, 0);
  L00205: vm.Ldc_I4(0x8F, 0);
  L00206: vm.Ceq(0xA6, 0);
  L00207: vm.Br(0x5D, 2); // branch target PC=209; relative
  L00208: vm.Ldc_I4(0x8F, 0);
  L00209: vm.Stloc(0x24, 8);
  L00210: vm.Ldloc(0x48, 8);
  L00211: vm.Brtrue(0x7F, -38); // branch target PC=173; relative
  L00212: vm.Ldarg(0xA4, 0);
  L00213: vm.Ldloc(0x48, 3);
  L00214: vm.Ldarg(0xA4, 1);
  L00215: vm.Ldloc(0x48, 3);
  L00216: vm.Sub(0x7E, 0);
  L00217: vm.CallExtern(0x7A, 196694); // argc=3; method[86] = System.String::Substring(System.Int32, System.Int32)
  L00218: vm.Stloc(0x24, 4);
  L00219: vm.Ldloc(0x48, 1);
  L00220: vm.CallExtern(0x7A, 65545); // argc=1; method[9] = System.String::IsNullOrEmpty(System.String)
  L00221: vm.Brtrue(0x7F, 4); // branch target PC=225; relative
  L00222: vm.Ldloc(0x48, 4);
  L00223: vm.CallExtern(0x7A, 65545); // argc=1; method[9] = System.String::IsNullOrEmpty(System.String)
  L00224: vm.Br(0x5D, 2); // branch target PC=226; relative
  L00225: vm.Ldc_I4(0x8F, 1);
  L00226: vm.Stloc(0x24, 8);
  L00227: vm.Ldloc(0x48, 8);
  L00228: vm.Brtrue(0x7F, 136); // branch target PC=364; relative
  L00229: vm.Ldloc(0x48, 1);
  L00230: vm.Call(0x2D, 65562); // argc=1; VM_00026
  L00231: vm.Stloc(0x24, 5);
  L00232: vm.Ldloc(0x48, 4);
  L00233: vm.Ldstr(0x27, 65); // string[65] = "true"
  L00234: vm.CallExtern(0x7A, 131159); // argc=2; method[87] = System.String::op_Equality(System.String, System.String)
  L00235: vm.Ldc_I4(0x8F, 0);
  L00236: vm.Ceq(0xA6, 0);
  L00237: vm.Stloc(0x24, 8);
  L00238: vm.Ldloc(0x48, 8);
  L00239: vm.Brtrue(0x7F, 14); // branch target PC=253; relative
  L00240: vm.Ldloc(0x48, 5);
  L00241: vm.Brfalse(0x86, 4); // branch target PC=245; relative
  L00242: vm.Ldloc(0x48, 1);
  L00243: vm.Call(0x2D, 65563); // argc=1; VM_00027
  L00244: vm.Br(0x5D, 2); // branch target PC=246; relative
  L00245: vm.Ldc_I4(0x8F, 0);
  L00246: vm.Stloc(0x24, 8);
  L00247: vm.Ldloc(0x48, 8);
  L00248: vm.Brtrue(0x7F, 4); // branch target PC=252; relative
  L00249: vm.Ldloc(0x48, 1);
  L00250: vm.Ldc_I4(0x8F, 1);
  L00251: vm.CallExtern(0x7A, 131161); // argc=2; method[89] = UnityEngine.PlayerPrefs::SetInt(System.String, System.Int32)
  L00252: vm.Br(0x5D, 112); // branch target PC=364; relative
  L00253: vm.Ldloc(0x48, 4);
  L00254: vm.Ldstr(0x27, 66); // string[66] = "false"
  L00255: vm.CallExtern(0x7A, 131159); // argc=2; method[87] = System.String::op_Equality(System.String, System.String)
  L00256: vm.Ldc_I4(0x8F, 0);
  L00257: vm.Ceq(0xA6, 0);
  L00258: vm.Stloc(0x24, 8);
  L00259: vm.Ldloc(0x48, 8);
  L00260: vm.Brtrue(0x7F, 13); // branch target PC=273; relative
  L00261: vm.Ldloc(0x48, 1);
  L00262: vm.Ldc_I4(0x8F, 0);
  L00263: vm.CallExtern(0x7A, 131161); // argc=2; method[89] = UnityEngine.PlayerPrefs::SetInt(System.String, System.Int32)
  L00264: vm.Ldloc(0x48, 5);
  L00265: vm.Ldc_I4(0x8F, 0);
  L00266: vm.Ceq(0xA6, 0);
  L00267: vm.Stloc(0x24, 8);
  L00268: vm.Ldloc(0x48, 8);
  L00269: vm.Brtrue(0x7F, 3); // branch target PC=272; relative
  L00270: vm.Ldloc(0x48, 1);
  L00271: vm.Call(0x2D, 65560); // argc=1; VM_00024
  L00272: vm.Br(0x5D, 92); // branch target PC=364; relative
  L00273: vm.Ldloc(0x48, 4);
  L00274: vm.Ldc_I4(0x8F, 46);
  L00275: vm.CallExtern(0x7A, 131162); // argc=2; method[90] = System.String::IndexOf(System.Char)
  L00276: vm.Ldc_I4(0x8F, 0);
  L00277: vm.Clt(0x6D, 0);
  L00278: vm.Stloc(0x24, 8);
  L00279: vm.Ldloc(0x48, 8);
  L00280: vm.Brtrue(0x7F, 42); // branch target PC=322; relative
  L00281: vm.Ldloc(0x48, 4);
  L00282: vm.Ldc_I4(0x8F, 167);
  L00283: vm.CallExtern(0x7A, 91); // argc=0; method[91] = System.Globalization.CultureInfo::get_InvariantCulture()
  L00284: vm.Ldloca(0x0D, 6);
  L00285: vm.CallExtern(0x7A, 262236); // argc=4; method[92] = System.Single::TryParse(System.String, System.Globalization.NumberStyles, System.IFormatProvider, System.Single&)
  L00286: vm.Ldc_I4(0x8F, 0);
  L00287: vm.Ceq(0xA6, 0);
  L00288: vm.Stloc(0x24, 8);
  L00289: vm.Ldloc(0x48, 8);
  L00290: vm.Brtrue(0x7F, 31); // branch target PC=321; relative
  L00291: vm.Ldloc(0x48, 6);
  L00292: vm.Ldc_R4(0x8D, 0); // float = 0.0
  L00293: vm.Cgt_Un(0x02, 0);
  L00294: vm.Stloc(0x24, 8);
  L00295: vm.Ldloc(0x48, 8);
  L00296: vm.Brtrue(0x7F, 13); // branch target PC=309; relative
  L00297: vm.Ldloc(0x48, 1);
  L00298: vm.Ldloc(0x48, 6);
  L00299: vm.CallExtern(0x7A, 131165); // argc=2; method[93] = UnityEngine.PlayerPrefs::SetFloat(System.String, System.Single)
  L00300: vm.Ldloc(0x48, 5);
  L00301: vm.Ldc_I4(0x8F, 0);
  L00302: vm.Ceq(0xA6, 0);
  L00303: vm.Stloc(0x24, 8);
  L00304: vm.Ldloc(0x48, 8);
  L00305: vm.Brtrue(0x7F, 3); // branch target PC=308; relative
  L00306: vm.Ldloc(0x48, 1);
  L00307: vm.Call(0x2D, 65560); // argc=1; VM_00024
  L00308: vm.Br(0x5D, 13); // branch target PC=321; relative
  L00309: vm.Ldloc(0x48, 5);
  L00310: vm.Brfalse(0x86, 4); // branch target PC=314; relative
  L00311: vm.Ldloc(0x48, 1);
  L00312: vm.Call(0x2D, 65563); // argc=1; VM_00027
  L00313: vm.Br(0x5D, 2); // branch target PC=315; relative
  L00314: vm.Ldc_I4(0x8F, 0);
  L00315: vm.Stloc(0x24, 8);
  L00316: vm.Ldloc(0x48, 8);
  L00317: vm.Brtrue(0x7F, 4); // branch target PC=321; relative
  L00318: vm.Ldloc(0x48, 1);
  L00319: vm.Ldloc(0x48, 6);
  L00320: vm.CallExtern(0x7A, 131165); // argc=2; method[93] = UnityEngine.PlayerPrefs::SetFloat(System.String, System.Single)
  L00321: vm.Br(0x5D, 43); // branch target PC=364; relative
  L00322: vm.Ldloc(0x48, 4);
  L00323: vm.Ldc_I4(0x8F, 7);
  L00324: vm.CallExtern(0x7A, 91); // argc=0; method[91] = System.Globalization.CultureInfo::get_InvariantCulture()
  L00325: vm.Ldloca(0x0D, 7);
  L00326: vm.CallExtern(0x7A, 262238); // argc=4; method[94] = System.Int32::TryParse(System.String, System.Globalization.NumberStyles, System.IFormatProvider, System.Int32&)
  L00327: vm.Ldc_I4(0x8F, 0);
  L00328: vm.Ceq(0xA6, 0);
  L00329: vm.Stloc(0x24, 8);
  L00330: vm.Ldloc(0x48, 8);
  L00331: vm.Brtrue(0x7F, 33); // branch target PC=364; relative
  L00332: vm.Ldloc(0x48, 7);
  L00333: vm.Ldc_I4(0x8F, 0);
  L00334: vm.Ceq(0xA6, 0);
  L00335: vm.Ldc_I4(0x8F, 0);
  L00336: vm.Ceq(0xA6, 0);
  L00337: vm.Stloc(0x24, 8);
  L00338: vm.Ldloc(0x48, 8);
  L00339: vm.Brtrue(0x7F, 13); // branch target PC=352; relative
  L00340: vm.Ldloc(0x48, 1);
  L00341: vm.Ldc_I4(0x8F, 0);
  L00342: vm.CallExtern(0x7A, 131161); // argc=2; method[89] = UnityEngine.PlayerPrefs::SetInt(System.String, System.Int32)
  L00343: vm.Ldloc(0x48, 5);
  L00344: vm.Ldc_I4(0x8F, 0);
  L00345: vm.Ceq(0xA6, 0);
  L00346: vm.Stloc(0x24, 8);
  L00347: vm.Ldloc(0x48, 8);
  L00348: vm.Brtrue(0x7F, 3); // branch target PC=351; relative
  L00349: vm.Ldloc(0x48, 1);
  L00350: vm.Call(0x2D, 65560); // argc=1; VM_00024
  L00351: vm.Br(0x5D, 13); // branch target PC=364; relative
  L00352: vm.Ldloc(0x48, 5);
  L00353: vm.Brfalse(0x86, 4); // branch target PC=357; relative
  L00354: vm.Ldloc(0x48, 1);
  L00355: vm.Call(0x2D, 65563); // argc=1; VM_00027
  L00356: vm.Br(0x5D, 2); // branch target PC=358; relative
  L00357: vm.Ldc_I4(0x8F, 0);
  L00358: vm.Stloc(0x24, 8);
  L00359: vm.Ldloc(0x48, 8);
  L00360: vm.Brtrue(0x7F, 4); // branch target PC=364; relative
  L00361: vm.Ldloc(0x48, 1);
  L00362: vm.Ldloc(0x48, 7);
  L00363: vm.CallExtern(0x7A, 131161); // argc=2; method[89] = UnityEngine.PlayerPrefs::SetInt(System.String, System.Int32)
  L00364: vm.Ldarg(0xA4, 1);
  L00365: vm.Ldloc(0x48, 0);
  L00366: vm.Clt(0x6D, 0);
  L00367: vm.Stloc(0x24, 8);
  L00368: vm.Ldloc(0x48, 8);
  L00369: vm.Brtrue(0x7F, -364); // branch target PC=5; relative
  L00370: vm.Ret(0xAD, 0);
}
