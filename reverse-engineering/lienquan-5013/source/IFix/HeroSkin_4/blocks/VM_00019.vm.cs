// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: [[2, -1, 154, 160, 160, 169], [2, -1, 252, 260, 260, 269], [2, -1, 231, 269, 269, 278]]
void VM_00019(VmState vm) {
  L00000: vm.StackSpace(0x92, 983045);
  L00001: vm.Ldarg(0xA4, 8);
  L00002: vm.Ldc_I4(0x8F, 0);
  L00003: vm.Stind_I1(0x2C, 0);
  L00004: vm.Ldarg(0xA4, 0);
  L00005: vm.Brfalse(0x86, 9); // branch target PC=14; relative
  L00006: vm.Ldarg(0xA4, 0);
  L00007: vm.Ldlen(0x8B, 0);
  L00008: vm.Conv_I4(0x45, 0);
  L00009: vm.Ldc_I4(0x8F, 57);
  L00010: vm.Clt(0x6D, 0);
  L00011: vm.Ldc_I4(0x8F, 0);
  L00012: vm.Ceq(0xA6, 0);
  L00013: vm.Br(0x5D, 2); // branch target PC=15; relative
  L00014: vm.Ldc_I4(0x8F, 0);
  L00015: vm.Stloc(0x24, 13);
  L00016: vm.Ldloc(0x48, 13);
  L00017: vm.Brtrue(0x7F, 4); // branch target PC=21; relative
  L00018: vm.Ldnull(0x75, 0);
  L00019: vm.Stloc(0x24, 12);
  L00020: vm.Br(0x5D, 258); // branch target PC=278; relative
  L00021: vm.Ldarg(0xA4, 0);
  L00022: vm.Ldc_I4(0x8F, 0);
  L00023: vm.Ldelem_U1(0x7B, 0);
  L00024: vm.Ldarg(0xA4, 1);
  L00025: vm.Bne_Un(0x2B, 17); // branch target PC=42; relative
  L00026: vm.Ldarg(0xA4, 0);
  L00027: vm.Ldc_I4(0x8F, 1);
  L00028: vm.Ldelem_U1(0x7B, 0);
  L00029: vm.Ldarg(0xA4, 2);
  L00030: vm.Bne_Un(0x2B, 12); // branch target PC=42; relative
  L00031: vm.Ldarg(0xA4, 0);
  L00032: vm.Ldc_I4(0x8F, 2);
  L00033: vm.Ldelem_U1(0x7B, 0);
  L00034: vm.Ldarg(0xA4, 3);
  L00035: vm.Bne_Un(0x2B, 7); // branch target PC=42; relative
  L00036: vm.Ldarg(0xA4, 0);
  L00037: vm.Ldc_I4(0x8F, 3);
  L00038: vm.Ldelem_U1(0x7B, 0);
  L00039: vm.Ldarg(0xA4, 4);
  L00040: vm.Ceq(0xA6, 0);
  L00041: vm.Br(0x5D, 2); // branch target PC=43; relative
  L00042: vm.Ldc_I4(0x8F, 0);
  L00043: vm.Stloc(0x24, 13);
  L00044: vm.Ldloc(0x48, 13);
  L00045: vm.Brtrue(0x7F, 4); // branch target PC=49; relative
  L00046: vm.Ldnull(0x75, 0);
  L00047: vm.Stloc(0x24, 12);
  L00048: vm.Br(0x5D, 230); // branch target PC=278; relative
  L00049: vm.Ldarg(0xA4, 8);
  L00050: vm.Ldarg(0xA4, 0);
  L00051: vm.Ldc_I4(0x8F, 4);
  L00052: vm.Ldelem_U1(0x7B, 0);
  L00053: vm.Stind_I1(0x2C, 0);
  L00054: vm.Ldarg(0xA4, 0);
  L00055: vm.Ldc_I4(0x8F, 21);
  L00056: vm.CallExtern(0x7A, 131141); // argc=2; method[69] = System.BitConverter::ToInt32(System.Byte[], System.Int32)
  L00057: vm.Stloc(0x24, 0);
  L00058: vm.Ldloc(0x48, 0);
  L00059: vm.Ldc_I4(0x8F, 0);
  L00060: vm.Ble(0x11, 15); // branch target PC=75; relative
  L00061: vm.Ldloc(0x48, 0);
  L00062: vm.Ldc_I4(0x8F, 15);
  L00063: vm.And(0x94, 0);
  L00064: vm.Brtrue(0x7F, 11); // branch target PC=75; relative
  L00065: vm.Ldc_I4(0x8F, 25);
  L00066: vm.Ldloc(0x48, 0);
  L00067: vm.Add(0x50, 0);
  L00068: vm.Ldc_I4(0x8F, 32);
  L00069: vm.Add(0x50, 0);
  L00070: vm.Ldarg(0xA4, 0);
  L00071: vm.Ldlen(0x8B, 0);
  L00072: vm.Conv_I4(0x45, 0);
  L00073: vm.Ceq(0xA6, 0);
  L00074: vm.Br(0x5D, 2); // branch target PC=76; relative
  L00075: vm.Ldc_I4(0x8F, 0);
  L00076: vm.Stloc(0x24, 13);
  L00077: vm.Ldloc(0x48, 13);
  L00078: vm.Brtrue(0x7F, 4); // branch target PC=82; relative
  L00079: vm.Ldnull(0x75, 0);
  L00080: vm.Stloc(0x24, 12);
  L00081: vm.Br(0x5D, 197); // branch target PC=278; relative
  L00082: vm.Ldc_I4(0x8F, 5);
  L00083: vm.Newarr(0x59, 6); // type[6] = System.String, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00084: vm.Stloc(0x24, 14);
  L00085: vm.Ldloc(0x48, 14);
  L00086: vm.Ldc_I4(0x8F, 0);
  L00087: vm.Ldarg(0xA4, 5);
  L00088: vm.Stelem_Ref(0xAF, 0);
  L00089: vm.Ldloc(0x48, 14);
  L00090: vm.Ldc_I4(0x8F, 1);
  L00091: vm.Ldstr(0x27, 38); // string[38] = "45fce60f8ee3"
  L00092: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00093: vm.Stelem_Ref(0xAF, 0);
  L00094: vm.Ldloc(0x48, 14);
  L00095: vm.Ldc_I4(0x8F, 2);
  L00096: vm.Ldarg(0xA4, 6);
  L00097: vm.Stelem_Ref(0xAF, 0);
  L00098: vm.Ldloc(0x48, 14);
  L00099: vm.Ldc_I4(0x8F, 3);
  L00100: vm.Ldstr(0x27, 14); // string[14] = "|"
  L00101: vm.Stelem_Ref(0xAF, 0);
  L00102: vm.Ldloc(0x48, 14);
  L00103: vm.Ldc_I4(0x8F, 4);
  L00104: vm.Ldarg(0xA4, 7);
  L00105: vm.Stelem_Ref(0xAF, 0);
  L00106: vm.Ldloc(0x48, 14);
  L00107: vm.CallExtern(0x7A, 65582); // argc=1; method[46] = System.String::Concat(System.String[])
  L00108: vm.Call(0x2D, 65556); // argc=1; VM_00020
  L00109: vm.Stloc(0x24, 1);
  L00110: vm.Ldc_I4(0x8F, 5);
  L00111: vm.Newarr(0x59, 6); // type[6] = System.String, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00112: vm.Stloc(0x24, 14);
  L00113: vm.Ldloc(0x48, 14);
  L00114: vm.Ldc_I4(0x8F, 0);
  L00115: vm.Ldarg(0xA4, 5);
  L00116: vm.Stelem_Ref(0xAF, 0);
  L00117: vm.Ldloc(0x48, 14);
  L00118: vm.Ldc_I4(0x8F, 1);
  L00119: vm.Ldstr(0x27, 39); // string[39] = "45fce60f86e3"
  L00120: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00121: vm.Stelem_Ref(0xAF, 0);
  L00122: vm.Ldloc(0x48, 14);
  L00123: vm.Ldc_I4(0x8F, 2);
  L00124: vm.Ldarg(0xA4, 6);
  L00125: vm.Stelem_Ref(0xAF, 0);
  L00126: vm.Ldloc(0x48, 14);
  L00127: vm.Ldc_I4(0x8F, 3);
  L00128: vm.Ldstr(0x27, 14); // string[14] = "|"
  L00129: vm.Stelem_Ref(0xAF, 0);
  L00130: vm.Ldloc(0x48, 14);
  L00131: vm.Ldc_I4(0x8F, 4);
  L00132: vm.Ldarg(0xA4, 7);
  L00133: vm.Stelem_Ref(0xAF, 0);
  L00134: vm.Ldloc(0x48, 14);
  L00135: vm.CallExtern(0x7A, 65582); // argc=1; method[46] = System.String::Concat(System.String[])
  L00136: vm.Call(0x2D, 65556); // argc=1; VM_00020
  L00137: vm.Stloc(0x24, 2);
  L00138: vm.Ldc_I4(0x8F, 25);
  L00139: vm.Ldloc(0x48, 0);
  L00140: vm.Add(0x50, 0);
  L00141: vm.Stloc(0x24, 3);
  L00142: vm.Ldloc(0x48, 3);
  L00143: vm.Newarr(0x59, 15); // type[15] = System.Byte, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00144: vm.Stloc(0x24, 4);
  L00145: vm.Ldarg(0xA4, 0);
  L00146: vm.Ldc_I4(0x8F, 0);
  L00147: vm.Ldloc(0x48, 4);
  L00148: vm.Ldc_I4(0x8F, 0);
  L00149: vm.Ldloc(0x48, 3);
  L00150: vm.CallExtern(0x7A, 327714); // argc=5; method[34] = System.Buffer::BlockCopy(System.Array, System.Int32, System.Array, System.Int32, System.Int32)
  L00151: vm.Ldloc(0x48, 2);
  L00152: vm.Newobj(0x49, 65583); // argc=1; method[47] = System.Security.Cryptography.HMACSHA256::.ctor(System.Byte[])
  L00153: vm.Stloc(0x24, 6);
  L00154: vm.Ldloc(0x48, 6);
  L00155: vm.Ldloc(0x48, 4);
  L00156: vm.CallExtern(0x7A, 131097); // argc=2; method[25] = System.Security.Cryptography.HashAlgorithm::ComputeHash(System.Byte[])
  L00157: vm.Stloc(0x24, 5);
  L00158: vm.Leave(0x99, 169); // branch target PC=169; Leave is absolute
  L00159: vm.Br(0x5D, 1); // branch target PC=160; relative
  L00160: vm.Ldloc(0x48, 6);
  L00161: vm.Ldnull(0x75, 0);
  L00162: vm.Ceq(0xA6, 0);
  L00163: vm.Stloc(0x24, 13);
  L00164: vm.Ldloc(0x48, 13);
  L00165: vm.Brtrue(0x7F, 3); // branch target PC=168; relative
  L00166: vm.Ldloc(0x48, 6);
  L00167: vm.CallExtern(0x7A, 65562); // argc=1; method[26] = System.IDisposable::Dispose()
  L00168: vm.Endfinally(0xB1, -1);
  L00169: vm.Ldloc(0x48, 5);
  L00170: vm.Brfalse(0x86, 7); // branch target PC=177; relative
  L00171: vm.Ldloc(0x48, 5);
  L00172: vm.Ldlen(0x8B, 0);
  L00173: vm.Conv_I4(0x45, 0);
  L00174: vm.Ldc_I4(0x8F, 32);
  L00175: vm.Ceq(0xA6, 0);
  L00176: vm.Br(0x5D, 2); // branch target PC=178; relative
  L00177: vm.Ldc_I4(0x8F, 0);
  L00178: vm.Stloc(0x24, 13);
  L00179: vm.Ldloc(0x48, 13);
  L00180: vm.Brtrue(0x7F, 4); // branch target PC=184; relative
  L00181: vm.Ldnull(0x75, 0);
  L00182: vm.Stloc(0x24, 12);
  L00183: vm.Br(0x5D, 95); // branch target PC=278; relative
  L00184: vm.Ldc_I4(0x8F, 0);
  L00185: vm.Stloc(0x24, 7);
  L00186: vm.Ldc_I4(0x8F, 0);
  L00187: vm.Stloc(0x24, 8);
  L00188: vm.Br(0x5D, 17); // branch target PC=205; relative
  L00189: vm.Ldloc(0x48, 7);
  L00190: vm.Ldloc(0x48, 5);
  L00191: vm.Ldloc(0x48, 8);
  L00192: vm.Ldelem_U1(0x7B, 0);
  L00193: vm.Ldarg(0xA4, 0);
  L00194: vm.Ldloc(0x48, 3);
  L00195: vm.Ldloc(0x48, 8);
  L00196: vm.Add(0x50, 0);
  L00197: vm.Ldelem_U1(0x7B, 0);
  L00198: vm.Xor(0x5A, 0);
  L00199: vm.Or(0x4F, 0);
  L00200: vm.Stloc(0x24, 7);
  L00201: vm.Ldloc(0x48, 8);
  L00202: vm.Ldc_I4(0x8F, 1);
  L00203: vm.Add(0x50, 0);
  L00204: vm.Stloc(0x24, 8);
  L00205: vm.Ldloc(0x48, 8);
  L00206: vm.Ldc_I4(0x8F, 32);
  L00207: vm.Clt(0x6D, 0);
  L00208: vm.Stloc(0x24, 13);
  L00209: vm.Ldloc(0x48, 13);
  L00210: vm.Brtrue(0x7F, -21); // branch target PC=189; relative
  L00211: vm.Ldloc(0x48, 7);
  L00212: vm.Ldc_I4(0x8F, 0);
  L00213: vm.Ceq(0xA6, 0);
  L00214: vm.Stloc(0x24, 13);
  L00215: vm.Ldloc(0x48, 13);
  L00216: vm.Brtrue(0x7F, 4); // branch target PC=220; relative
  L00217: vm.Ldnull(0x75, 0);
  L00218: vm.Stloc(0x24, 12);
  L00219: vm.Br(0x5D, 59); // branch target PC=278; relative
  L00220: vm.Ldc_I4(0x8F, 16);
  L00221: vm.Newarr(0x59, 15); // type[15] = System.Byte, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00222: vm.Stloc(0x24, 9);
  L00223: vm.Ldarg(0xA4, 0);
  L00224: vm.Ldc_I4(0x8F, 5);
  L00225: vm.Ldloc(0x48, 9);
  L00226: vm.Ldc_I4(0x8F, 0);
  L00227: vm.Ldc_I4(0x8F, 16);
  L00228: vm.CallExtern(0x7A, 327714); // argc=5; method[34] = System.Buffer::BlockCopy(System.Array, System.Int32, System.Array, System.Int32, System.Int32)
  L00229: vm.Newobj(0x49, 70); // argc=0; method[70] = System.Security.Cryptography.RijndaelManaged::.ctor()
  L00230: vm.Stloc(0x24, 10);
  L00231: vm.Ldloc(0x48, 10);
  L00232: vm.Ldc_I4(0x8F, 256);
  L00233: vm.CallExtern(0x7A, 131143); // argc=2; method[71] = System.Security.Cryptography.SymmetricAlgorithm::set_KeySize(System.Int32)
  L00234: vm.Ldloc(0x48, 10);
  L00235: vm.Ldc_I4(0x8F, 128);
  L00236: vm.CallExtern(0x7A, 131144); // argc=2; method[72] = System.Security.Cryptography.SymmetricAlgorithm::set_BlockSize(System.Int32)
  L00237: vm.Ldloc(0x48, 10);
  L00238: vm.Ldc_I4(0x8F, 1);
  L00239: vm.CallExtern(0x7A, 131145); // argc=2; method[73] = System.Security.Cryptography.SymmetricAlgorithm::set_Mode(System.Security.Cryptography.CipherMode)
  L00240: vm.Ldloc(0x48, 10);
  L00241: vm.Ldc_I4(0x8F, 2);
  L00242: vm.CallExtern(0x7A, 131146); // argc=2; method[74] = System.Security.Cryptography.SymmetricAlgorithm::set_Padding(System.Security.Cryptography.PaddingMode)
  L00243: vm.Ldloc(0x48, 10);
  L00244: vm.Ldloc(0x48, 1);
  L00245: vm.CallExtern(0x7A, 131147); // argc=2; method[75] = System.Security.Cryptography.SymmetricAlgorithm::set_Key(System.Byte[])
  L00246: vm.Ldloc(0x48, 10);
  L00247: vm.Ldloc(0x48, 9);
  L00248: vm.CallExtern(0x7A, 131148); // argc=2; method[76] = System.Security.Cryptography.SymmetricAlgorithm::set_IV(System.Byte[])
  L00249: vm.Ldloc(0x48, 10);
  L00250: vm.CallExtern(0x7A, 65613); // argc=1; method[77] = System.Security.Cryptography.SymmetricAlgorithm::CreateDecryptor()
  L00251: vm.Stloc(0x24, 11);
  L00252: vm.Ldloc(0x48, 11);
  L00253: vm.Ldarg(0xA4, 0);
  L00254: vm.Ldc_I4(0x8F, 25);
  L00255: vm.Ldloc(0x48, 0);
  L00256: vm.CallExtern(0x7A, 262222); // argc=4; method[78] = System.Security.Cryptography.ICryptoTransform::TransformFinalBlock(System.Byte[], System.Int32, System.Int32)
  L00257: vm.Stloc(0x24, 12);
  L00258: vm.Leave(0x99, 278); // branch target PC=278; Leave is absolute
  L00259: vm.Br(0x5D, 1); // branch target PC=260; relative
  L00260: vm.Ldloc(0x48, 11);
  L00261: vm.Ldnull(0x75, 0);
  L00262: vm.Ceq(0xA6, 0);
  L00263: vm.Stloc(0x24, 13);
  L00264: vm.Ldloc(0x48, 13);
  L00265: vm.Brtrue(0x7F, 3); // branch target PC=268; relative
  L00266: vm.Ldloc(0x48, 11);
  L00267: vm.CallExtern(0x7A, 65562); // argc=1; method[26] = System.IDisposable::Dispose()
  L00268: vm.Endfinally(0xB1, 2);
  L00269: vm.Ldloc(0x48, 10);
  L00270: vm.Ldnull(0x75, 0);
  L00271: vm.Ceq(0xA6, 0);
  L00272: vm.Stloc(0x24, 13);
  L00273: vm.Ldloc(0x48, 13);
  L00274: vm.Brtrue(0x7F, 3); // branch target PC=277; relative
  L00275: vm.Ldloc(0x48, 10);
  L00276: vm.CallExtern(0x7A, 65562); // argc=1; method[26] = System.IDisposable::Dispose()
  L00277: vm.Endfinally(0xB1, -1);
  L00278: vm.Ldloc(0x48, 12);
  L00279: vm.Ret(0xAD, 1);
}
