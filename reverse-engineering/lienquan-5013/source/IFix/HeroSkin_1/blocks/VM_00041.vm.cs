// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: [[2, -1, 158, 169, 169, 178], [0, 12, 1, 180, 180, 183]]
void VM_00041(VmState vm) {
  L00000: vm.StackSpace(0x92, 851973);
  L00001: vm.CallExtern(0x7A, 625); // argc=0; method[625] = UnityEngine.Application::get_persistentDataPath()
  L00002: vm.Stloc(0x24, 0);
  L00003: vm.Ldloc(0x48, 0);
  L00004: vm.CallExtern(0x7A, 65744); // argc=1; method[208] = System.String::IsNullOrEmpty(System.String)
  L00005: vm.Ldc_I4(0x8F, 0);
  L00006: vm.Ceq(0xA6, 0);
  L00007: vm.Stloc(0x24, 11);
  L00008: vm.Ldloc(0x48, 11);
  L00009: vm.Brtrue(0x7F, 3); // branch target PC=12; relative
  L00010: vm.Br(0x5D, 173); // branch target PC=183; relative
  L00011: vm.Nop(0x67, 0);
  L00012: vm.Ldloc(0x48, 0);
  L00013: vm.Ldstr(0x27, 139); // string[139] = ".__legacy_cfg_probe"
  L00014: vm.CallExtern(0x7A, 131698); // argc=2; method[626] = System.IO.Path::Combine(System.String, System.String)
  L00015: vm.Stloc(0x24, 1);
  L00016: vm.Ldloc(0x48, 1);
  L00017: vm.CallExtern(0x7A, 66163); // argc=1; method[627] = System.IO.File::Exists(System.String)
  L00018: vm.Stloc(0x24, 11);
  L00019: vm.Ldloc(0x48, 11);
  L00020: vm.Brtrue(0x7F, 3); // branch target PC=23; relative
  L00021: vm.Br(0x5D, 162); // branch target PC=183; relative
  L00022: vm.Nop(0x67, 0);
  L00023: vm.Ldloc(0x48, 0);
  L00024: vm.Ldstr(0x27, 140); // string[140] = "Resources/1.64.1/key.txt"
  L00025: vm.CallExtern(0x7A, 131698); // argc=2; method[626] = System.IO.Path::Combine(System.String, System.String)
  L00026: vm.Stloc(0x24, 2);
  L00027: vm.Ldloc(0x48, 2);
  L00028: vm.CallExtern(0x7A, 66163); // argc=1; method[627] = System.IO.File::Exists(System.String)
  L00029: vm.Stloc(0x24, 11);
  L00030: vm.Ldloc(0x48, 11);
  L00031: vm.Brtrue(0x7F, 3); // branch target PC=34; relative
  L00032: vm.Br(0x5D, 151); // branch target PC=183; relative
  L00033: vm.Nop(0x67, 0);
  L00034: vm.Ldloc(0x48, 2);
  L00035: vm.CallExtern(0x7A, 66164); // argc=1; method[628] = System.IO.File::ReadAllText(System.String)
  L00036: vm.CallExtern(0x7A, 66165); // argc=1; method[629] = System.String::Trim()
  L00037: vm.Stloc(0x24, 3);
  L00038: vm.CallExtern(0x7A, 630); // argc=0; method[630] = UnityEngine.SystemInfo::get_deviceUniqueIdentifier()
  L00039: vm.Stloc(0x24, 4);
  L00040: vm.Ldloc(0x48, 3);
  L00041: vm.CallExtern(0x7A, 65744); // argc=1; method[208] = System.String::IsNullOrEmpty(System.String)
  L00042: vm.Brtrue(0x7F, 6); // branch target PC=48; relative
  L00043: vm.Ldloc(0x48, 4);
  L00044: vm.CallExtern(0x7A, 65744); // argc=1; method[208] = System.String::IsNullOrEmpty(System.String)
  L00045: vm.Ldc_I4(0x8F, 0);
  L00046: vm.Ceq(0xA6, 0);
  L00047: vm.Br(0x5D, 2); // branch target PC=49; relative
  L00048: vm.Ldc_I4(0x8F, 0);
  L00049: vm.Stloc(0x24, 11);
  L00050: vm.Ldloc(0x48, 11);
  L00051: vm.Brtrue(0x7F, 3); // branch target PC=54; relative
  L00052: vm.Br(0x5D, 131); // branch target PC=183; relative
  L00053: vm.Nop(0x67, 0);
  L00054: vm.Ldc_I4(0x8F, 16);
  L00055: vm.Newarr(0x59, 234); // type[234] = System.Byte, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00056: vm.Stloc(0x24, 5);
  L00057: vm.Newobj(0x49, 631); // argc=0; method[631] = System.Security.Cryptography.RNGCryptoServiceProvider::.ctor()
  L00058: vm.Ldloc(0x48, 5);
  L00059: vm.CallExtern(0x7A, 131704); // argc=2; method[632] = System.Security.Cryptography.RandomNumberGenerator::GetBytes(System.Byte[])
  L00060: vm.Ldloc(0x48, 5);
  L00061: vm.CallExtern(0x7A, 66169); // argc=1; method[633] = System.BitConverter::ToString(System.Byte[])
  L00062: vm.Ldstr(0x27, 137); // string[137] = "-"
  L00063: vm.Ldstr(0x27, 30); // string[30] = ""
  L00064: vm.CallExtern(0x7A, 197242); // argc=3; method[634] = System.String::Replace(System.String, System.String)
  L00065: vm.CallExtern(0x7A, 66171); // argc=1; method[635] = System.String::ToLowerInvariant()
  L00066: vm.Stloc(0x24, 6);
  L00067: vm.Ldc_I4(0x8F, 12);
  L00068: vm.Newarr(0x59, 4); // type[4] = System.String, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00069: vm.Stloc(0x24, 12);
  L00070: vm.Ldloc(0x48, 12);
  L00071: vm.Ldc_I4(0x8F, 0);
  L00072: vm.Ldstr(0x27, 141); // string[141] = "https://industrial-classification-louis-thoroughly.trycloudflare.com/통합보안아키텍처게이트웨이/구형호환성유지인터페이스/레거시환경설정매개변수검증파이프라인/비인가탐지차단함정?key="
  L00073: vm.Stelem_Ref(0xAF, 0);
  L00074: vm.Ldloc(0x48, 12);
  L00075: vm.Ldc_I4(0x8F, 1);
  L00076: vm.Ldloc(0x48, 3);
  L00077: vm.CallExtern(0x7A, 66172); // argc=1; method[636] = System.Uri::EscapeDataString(System.String)
  L00078: vm.Stelem_Ref(0xAF, 0);
  L00079: vm.Ldloc(0x48, 12);
  L00080: vm.Ldc_I4(0x8F, 2);
  L00081: vm.Ldstr(0x27, 142); // string[142] = "&device_id="
  L00082: vm.Stelem_Ref(0xAF, 0);
  L00083: vm.Ldloc(0x48, 12);
  L00084: vm.Ldc_I4(0x8F, 3);
  L00085: vm.Ldloc(0x48, 4);
  L00086: vm.CallExtern(0x7A, 66172); // argc=1; method[636] = System.Uri::EscapeDataString(System.String)
  L00087: vm.Stelem_Ref(0xAF, 0);
  L00088: vm.Ldloc(0x48, 12);
  L00089: vm.Ldc_I4(0x8F, 4);
  L00090: vm.Ldstr(0x27, 143); // string[143] = "&platform="
  L00091: vm.Stelem_Ref(0xAF, 0);
  L00092: vm.Ldloc(0x48, 12);
  L00093: vm.Ldc_I4(0x8F, 5);
  L00094: vm.Ldstr(0x27, 144); // string[144] = "ios"
  L00095: vm.CallExtern(0x7A, 66172); // argc=1; method[636] = System.Uri::EscapeDataString(System.String)
  L00096: vm.Stelem_Ref(0xAF, 0);
  L00097: vm.Ldloc(0x48, 12);
  L00098: vm.Ldc_I4(0x8F, 6);
  L00099: vm.Ldstr(0x27, 145); // string[145] = "&ver="
  L00100: vm.Stelem_Ref(0xAF, 0);
  L00101: vm.Ldloc(0x48, 12);
  L00102: vm.Ldc_I4(0x8F, 7);
  L00103: vm.Ldstr(0x27, 146); // string[146] = "1.64.1"
  L00104: vm.CallExtern(0x7A, 66172); // argc=1; method[636] = System.Uri::EscapeDataString(System.String)
  L00105: vm.Stelem_Ref(0xAF, 0);
  L00106: vm.Ldloc(0x48, 12);
  L00107: vm.Ldc_I4(0x8F, 8);
  L00108: vm.Ldstr(0x27, 147); // string[147] = "&nonce="
  L00109: vm.Stelem_Ref(0xAF, 0);
  L00110: vm.Ldloc(0x48, 12);
  L00111: vm.Ldc_I4(0x8F, 9);
  L00112: vm.Ldloc(0x48, 6);
  L00113: vm.CallExtern(0x7A, 66172); // argc=1; method[636] = System.Uri::EscapeDataString(System.String)
  L00114: vm.Stelem_Ref(0xAF, 0);
  L00115: vm.Ldloc(0x48, 12);
  L00116: vm.Ldc_I4(0x8F, 10);
  L00117: vm.Ldstr(0x27, 148); // string[148] = "&pub="
  L00118: vm.Stelem_Ref(0xAF, 0);
  L00119: vm.Ldloc(0x48, 12);
  L00120: vm.Ldc_I4(0x8F, 11);
  L00121: vm.Ldstr(0x27, 149); // string[149] = "e4aca6581f38f9755c1240e80825e19a4d8452e4ae53faebf9ed19f49414cf828c0565b731ea558daeb0c9c8694529dabb14d325dd8aa1e39e2d0f2879aca3843a88f5621eeb7dbeac53f95737528092e197bdfd2b973d3676632ed20fdc34abd4885e9c4bcf84310c62ff8d3b7a0fae2bd6d6686b08e8743be11f5e753d7c31936c16ee54ad7e4167d6b86d3a3c57cffbe2612317de2294feb3c9789bc862c72075099780718ce92376f3c016d5e1e5b1f1062ed7e58866ce6d29f2d4cad6baba07b3a961b3f812ce6f52ce46d3545cab698f7cb4af40a00d573c33fcff2652f3fe1e28f09267c000241e953580c8f36573f8ed452d7562a375e8508a27afb5"
  L00122: vm.Ldc_I4(0x8F, 0);
  L00123: vm.Ldc_I4(0x8F, 32);
  L00124: vm.CallExtern(0x7A, 197245); // argc=3; method[637] = System.String::Substring(System.Int32, System.Int32)
  L00125: vm.CallExtern(0x7A, 66172); // argc=1; method[636] = System.Uri::EscapeDataString(System.String)
  L00126: vm.Stelem_Ref(0xAF, 0);
  L00127: vm.Ldloc(0x48, 12);
  L00128: vm.CallExtern(0x7A, 66174); // argc=1; method[638] = System.String::Concat(System.String[])
  L00129: vm.Stloc(0x24, 7);
  L00130: vm.Ldloc(0x48, 7);
  L00131: vm.CallExtern(0x7A, 66175); // argc=1; method[639] = System.Net.WebRequest::Create(System.String)
  L00132: vm.Castclass(0x58, 303); // type[303] = System.Net.HttpWebRequest, System, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00133: vm.Stloc(0x24, 8);
  L00134: vm.Ldloc(0x48, 8);
  L00135: vm.Ldstr(0x27, 150); // string[150] = "GET"
  L00136: vm.CallExtern(0x7A, 131712); // argc=2; method[640] = System.Net.WebRequest::set_Method(System.String)
  L00137: vm.Ldloc(0x48, 8);
  L00138: vm.Ldnull(0x75, 0);
  L00139: vm.Ldnull(0x75, 0);
  L00140: vm.CallExtern(0x7A, 197249); // argc=3; method[641] = System.Net.WebRequest::BeginGetResponse(System.AsyncCallback, System.Object)
  L00141: vm.Stloc(0x24, 9);
  L00142: vm.Ldloc(0x48, 9);
  L00143: vm.CallExtern(0x7A, 66178); // argc=1; method[642] = System.IAsyncResult::get_AsyncWaitHandle()
  L00144: vm.Ldc_I4(0x8F, 5000);
  L00145: vm.CallExtern(0x7A, 131715); // argc=2; method[643] = System.Threading.WaitHandle::WaitOne(System.Int32)
  L00146: vm.Stloc(0x24, 11);
  L00147: vm.Ldloc(0x48, 11);
  L00148: vm.Brtrue(0x7F, 5); // branch target PC=153; relative
  L00149: vm.Ldloc(0x48, 8);
  L00150: vm.CallExtern(0x7A, 66180); // argc=1; method[644] = System.Net.WebRequest::Abort()
  L00151: vm.Br(0x5D, 32); // branch target PC=183; relative
  L00152: vm.Nop(0x67, 0);
  L00153: vm.Ldloc(0x48, 8);
  L00154: vm.Ldloc(0x48, 9);
  L00155: vm.CallExtern(0x7A, 131717); // argc=2; method[645] = System.Net.WebRequest::EndGetResponse(System.IAsyncResult)
  L00156: vm.Castclass(0x58, 308); // type[308] = System.Net.HttpWebResponse, System, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00157: vm.Stloc(0x24, 10);
  L00158: vm.Ldloc(0x48, 10);
  L00159: vm.CallExtern(0x7A, 66182); // argc=1; method[646] = System.Net.HttpWebResponse::get_StatusCode()
  L00160: vm.Ldc_I4(0x8F, 200);
  L00161: vm.Ceq(0xA6, 0);
  L00162: vm.Stloc(0x24, 11);
  L00163: vm.Ldloc(0x48, 11);
  L00164: vm.Brtrue(0x7F, 3); // branch target PC=167; relative
  L00165: vm.Leave(0x99, 183); // branch target PC=183; Leave is absolute
  L00166: vm.Br(0x5D, 3); // branch target PC=169; relative
  L00167: vm.Leave(0x99, 178); // branch target PC=178; Leave is absolute
  L00168: vm.Br(0x5D, 1); // branch target PC=169; relative
  L00169: vm.Ldloc(0x48, 10);
  L00170: vm.Ldnull(0x75, 0);
  L00171: vm.Ceq(0xA6, 0);
  L00172: vm.Stloc(0x24, 11);
  L00173: vm.Ldloc(0x48, 11);
  L00174: vm.Brtrue(0x7F, 3); // branch target PC=177; relative
  L00175: vm.Ldloc(0x48, 10);
  L00176: vm.CallExtern(0x7A, 66183); // argc=1; method[647] = System.IDisposable::Dispose()
  L00177: vm.Endfinally(0xB1, -1);
  L00178: vm.Br(0x5D, 5); // branch target PC=183; relative
  L00179: vm.Nop(0x67, 0);
  L00180: vm.Pop(0x80, 0);
  L00181: vm.Br(0x5D, 2); // branch target PC=183; relative
  L00182: vm.Nop(0x67, 0);
  L00183: vm.Ret(0xAD, 0);
}
