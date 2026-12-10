// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: [[0, 14, 33, 37, 37, 40], [2, -1, 56, 88, 88, 97], [2, -1, 54, 97, 97, 106], [2, -1, 51, 106, 106, 115], [2, -1, 127, 162, 162, 171], [0, 14, 116, 173, 173, 176], [0, 42, 4, 115, 115, 191], [0, 14, 4, 115, 191, 199]]
void VM_00016(VmState vm) {
  L00000: vm.StackSpace(0x92, 851973);
  L00001: vm.Ldarg(0xA4, 3);
  L00002: vm.Ldstr(0x27, 4); // string[4] = ""
  L00003: vm.Stind_Ref(0x77, 0);
  L00004: vm.Ldarg(0xA4, 0);
  L00005: vm.Call(0x2D, 65553); // argc=1; VM_00017
  L00006: vm.CallExtern(0x7A, 65588); // argc=1; method[52] = System.Net.WebRequest::Create(System.String)
  L00007: vm.Castclass(0x58, 45); // type[45] = System.Net.HttpWebRequest, System, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00008: vm.Stloc(0x24, 0);
  L00009: vm.Ldloc(0x48, 0);
  L00010: vm.Ldstr(0x27, 34); // string[34] = "GET"
  L00011: vm.CallExtern(0x7A, 131125); // argc=2; method[53] = System.Net.WebRequest::set_Method(System.String)
  L00012: vm.Ldloc(0x48, 0);
  L00013: vm.Ldnull(0x75, 0);
  L00014: vm.CallExtern(0x7A, 131126); // argc=2; method[54] = System.Net.WebRequest::set_Proxy(System.Net.IWebProxy)
  L00015: vm.Ldloc(0x48, 0);
  L00016: vm.CallExtern(0x7A, 65591); // argc=1; method[55] = System.Net.WebRequest::get_Headers()
  L00017: vm.Ldstr(0x27, 35); // string[35] = "619ae635b8f0df7be4843048b5316359a966f4d24486e3907e47d7"
  L00018: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00019: vm.Ldarg(0xA4, 1);
  L00020: vm.CallExtern(0x7A, 196664); // argc=3; method[56] = System.Collections.Specialized.NameValueCollection::Add(System.String, System.String)
  L00021: vm.Ldloc(0x48, 0);
  L00022: vm.Ldnull(0x75, 0);
  L00023: vm.Ldnull(0x75, 0);
  L00024: vm.CallExtern(0x7A, 196665); // argc=3; method[57] = System.Net.WebRequest::BeginGetResponse(System.AsyncCallback, System.Object)
  L00025: vm.Stloc(0x24, 1);
  L00026: vm.Ldloc(0x48, 1);
  L00027: vm.CallExtern(0x7A, 65594); // argc=1; method[58] = System.IAsyncResult::get_AsyncWaitHandle()
  L00028: vm.Ldarg(0xA4, 2);
  L00029: vm.CallExtern(0x7A, 131131); // argc=2; method[59] = System.Threading.WaitHandle::WaitOne(System.Int32)
  L00030: vm.Stloc(0x24, 12);
  L00031: vm.Ldloc(0x48, 12);
  L00032: vm.Brtrue(0x7F, 15); // branch target PC=47; relative
  L00033: vm.Ldloc(0x48, 0);
  L00034: vm.CallExtern(0x7A, 65596); // argc=1; method[60] = System.Net.WebRequest::Abort()
  L00035: vm.Br(0x5D, 5); // branch target PC=40; relative
  L00036: vm.Nop(0x67, 0);
  L00037: vm.Pop(0x80, 0);
  L00038: vm.Br(0x5D, 2); // branch target PC=40; relative
  L00039: vm.Nop(0x67, 0);
  L00040: vm.Ldarg(0xA4, 3);
  L00041: vm.Ldstr(0x27, 36); // string[36] = "ERR:NETWORK_TIMEOUT"
  L00042: vm.Stind_Ref(0x77, 0);
  L00043: vm.Ldnull(0x75, 0);
  L00044: vm.Stloc(0x24, 11);
  L00045: vm.Br(0x5D, 154); // branch target PC=199; relative
  L00046: vm.Nop(0x67, 0);
  L00047: vm.Ldloc(0x48, 0);
  L00048: vm.Ldloc(0x48, 1);
  L00049: vm.CallExtern(0x7A, 131133); // argc=2; method[61] = System.Net.WebRequest::EndGetResponse(System.IAsyncResult)
  L00050: vm.Stloc(0x24, 2);
  L00051: vm.Ldloc(0x48, 2);
  L00052: vm.CallExtern(0x7A, 65598); // argc=1; method[62] = System.Net.WebResponse::GetResponseStream()
  L00053: vm.Stloc(0x24, 3);
  L00054: vm.Newobj(0x49, 63); // argc=0; method[63] = System.IO.MemoryStream::.ctor()
  L00055: vm.Stloc(0x24, 4);
  L00056: vm.Ldc_I4(0x8F, 8192);
  L00057: vm.Newarr(0x59, 15); // type[15] = System.Byte, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00058: vm.Stloc(0x24, 5);
  L00059: vm.Br(0x5D, 21); // branch target PC=80; relative
  L00060: vm.Ldloc(0x48, 3);
  L00061: vm.Ldloc(0x48, 5);
  L00062: vm.Ldc_I4(0x8F, 0);
  L00063: vm.Ldloc(0x48, 5);
  L00064: vm.Ldlen(0x8B, 0);
  L00065: vm.Conv_I4(0x45, 0);
  L00066: vm.CallExtern(0x7A, 262208); // argc=4; method[64] = System.IO.Stream::Read(System.Byte[], System.Int32, System.Int32)
  L00067: vm.Stloc(0x24, 6);
  L00068: vm.Ldloc(0x48, 6);
  L00069: vm.Ldc_I4(0x8F, 0);
  L00070: vm.Cgt(0x28, 0);
  L00071: vm.Stloc(0x24, 12);
  L00072: vm.Ldloc(0x48, 12);
  L00073: vm.Brtrue(0x7F, 2); // branch target PC=75; relative
  L00074: vm.Br(0x5D, 9); // branch target PC=83; relative
  L00075: vm.Ldloc(0x48, 4);
  L00076: vm.Ldloc(0x48, 5);
  L00077: vm.Ldc_I4(0x8F, 0);
  L00078: vm.Ldloc(0x48, 6);
  L00079: vm.CallExtern(0x7A, 262209); // argc=4; method[65] = System.IO.Stream::Write(System.Byte[], System.Int32, System.Int32)
  L00080: vm.Ldc_I4(0x8F, 1);
  L00081: vm.Stloc(0x24, 12);
  L00082: vm.Br(0x5D, -22); // branch target PC=60; relative
  L00083: vm.Ldloc(0x48, 4);
  L00084: vm.CallExtern(0x7A, 65602); // argc=1; method[66] = System.IO.MemoryStream::ToArray()
  L00085: vm.Stloc(0x24, 11);
  L00086: vm.Leave(0x99, 199); // branch target PC=199; Leave is absolute
  L00087: vm.Br(0x5D, 1); // branch target PC=88; relative
  L00088: vm.Ldloc(0x48, 4);
  L00089: vm.Ldnull(0x75, 0);
  L00090: vm.Ceq(0xA6, 0);
  L00091: vm.Stloc(0x24, 12);
  L00092: vm.Ldloc(0x48, 12);
  L00093: vm.Brtrue(0x7F, 3); // branch target PC=96; relative
  L00094: vm.Ldloc(0x48, 4);
  L00095: vm.CallExtern(0x7A, 65562); // argc=1; method[26] = System.IDisposable::Dispose()
  L00096: vm.Endfinally(0xB1, 2);
  L00097: vm.Ldloc(0x48, 3);
  L00098: vm.Ldnull(0x75, 0);
  L00099: vm.Ceq(0xA6, 0);
  L00100: vm.Stloc(0x24, 12);
  L00101: vm.Ldloc(0x48, 12);
  L00102: vm.Brtrue(0x7F, 3); // branch target PC=105; relative
  L00103: vm.Ldloc(0x48, 3);
  L00104: vm.CallExtern(0x7A, 65562); // argc=1; method[26] = System.IDisposable::Dispose()
  L00105: vm.Endfinally(0xB1, 3);
  L00106: vm.Ldloc(0x48, 2);
  L00107: vm.Ldnull(0x75, 0);
  L00108: vm.Ceq(0xA6, 0);
  L00109: vm.Stloc(0x24, 12);
  L00110: vm.Ldloc(0x48, 12);
  L00111: vm.Brtrue(0x7F, 3); // branch target PC=114; relative
  L00112: vm.Ldloc(0x48, 2);
  L00113: vm.CallExtern(0x7A, 65562); // argc=1; method[26] = System.IDisposable::Dispose()
  L00114: vm.Endfinally(0xB1, -1);
  L00115: vm.Stloc(0x24, 7);
  L00116: vm.Ldloc(0x48, 7);
  L00117: vm.CallExtern(0x7A, 65603); // argc=1; method[67] = System.Net.WebException::get_Response()
  L00118: vm.Ldnull(0x75, 0);
  L00119: vm.Ceq(0xA6, 0);
  L00120: vm.Stloc(0x24, 12);
  L00121: vm.Ldloc(0x48, 12);
  L00122: vm.Brtrue(0x7F, 49); // branch target PC=171; relative
  L00123: vm.Ldloc(0x48, 7);
  L00124: vm.CallExtern(0x7A, 65603); // argc=1; method[67] = System.Net.WebException::get_Response()
  L00125: vm.CallExtern(0x7A, 65598); // argc=1; method[62] = System.Net.WebResponse::GetResponseStream()
  L00126: vm.Stloc(0x24, 8);
  L00127: vm.Ldloc(0x48, 8);
  L00128: vm.Ldnull(0x75, 0);
  L00129: vm.Ceq(0xA6, 0);
  L00130: vm.Stloc(0x24, 12);
  L00131: vm.Ldloc(0x48, 12);
  L00132: vm.Brtrue(0x7F, 28); // branch target PC=160; relative
  L00133: vm.Ldc_I4(0x8F, 128);
  L00134: vm.Newarr(0x59, 15); // type[15] = System.Byte, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00135: vm.Stloc(0x24, 9);
  L00136: vm.Ldloc(0x48, 8);
  L00137: vm.Ldloc(0x48, 9);
  L00138: vm.Ldc_I4(0x8F, 0);
  L00139: vm.Ldloc(0x48, 9);
  L00140: vm.Ldlen(0x8B, 0);
  L00141: vm.Conv_I4(0x45, 0);
  L00142: vm.CallExtern(0x7A, 262208); // argc=4; method[64] = System.IO.Stream::Read(System.Byte[], System.Int32, System.Int32)
  L00143: vm.Stloc(0x24, 10);
  L00144: vm.Ldloc(0x48, 10);
  L00145: vm.Ldc_I4(0x8F, 0);
  L00146: vm.Cgt(0x28, 0);
  L00147: vm.Ldc_I4(0x8F, 0);
  L00148: vm.Ceq(0xA6, 0);
  L00149: vm.Stloc(0x24, 12);
  L00150: vm.Ldloc(0x48, 12);
  L00151: vm.Brtrue(0x7F, 9); // branch target PC=160; relative
  L00152: vm.Ldarg(0xA4, 3);
  L00153: vm.CallExtern(0x7A, 12); // argc=0; method[12] = System.Text.Encoding::get_UTF8()
  L00154: vm.Ldloc(0x48, 9);
  L00155: vm.Ldc_I4(0x8F, 0);
  L00156: vm.Ldloc(0x48, 10);
  L00157: vm.CallExtern(0x7A, 262212); // argc=4; method[68] = System.Text.Encoding::GetString(System.Byte[], System.Int32, System.Int32)
  L00158: vm.CallExtern(0x7A, 65558); // argc=1; method[22] = System.String::Trim()
  L00159: vm.Stind_Ref(0x77, 0);
  L00160: vm.Leave(0x99, 171); // branch target PC=171; Leave is absolute
  L00161: vm.Br(0x5D, 1); // branch target PC=162; relative
  L00162: vm.Ldloc(0x48, 8);
  L00163: vm.Ldnull(0x75, 0);
  L00164: vm.Ceq(0xA6, 0);
  L00165: vm.Stloc(0x24, 12);
  L00166: vm.Ldloc(0x48, 12);
  L00167: vm.Brtrue(0x7F, 3); // branch target PC=170; relative
  L00168: vm.Ldloc(0x48, 8);
  L00169: vm.CallExtern(0x7A, 65562); // argc=1; method[26] = System.IDisposable::Dispose()
  L00170: vm.Endfinally(0xB1, -1);
  L00171: vm.Br(0x5D, 5); // branch target PC=176; relative
  L00172: vm.Nop(0x67, 0);
  L00173: vm.Pop(0x80, 0);
  L00174: vm.Br(0x5D, 2); // branch target PC=176; relative
  L00175: vm.Nop(0x67, 0);
  L00176: vm.Ldarg(0xA4, 3);
  L00177: vm.Ldind_Ref(0x4D, 0);
  L00178: vm.CallExtern(0x7A, 65545); // argc=1; method[9] = System.String::IsNullOrEmpty(System.String)
  L00179: vm.Ldc_I4(0x8F, 0);
  L00180: vm.Ceq(0xA6, 0);
  L00181: vm.Stloc(0x24, 12);
  L00182: vm.Ldloc(0x48, 12);
  L00183: vm.Brtrue(0x7F, 4); // branch target PC=187; relative
  L00184: vm.Ldarg(0xA4, 3);
  L00185: vm.Ldstr(0x27, 37); // string[37] = "ERR:NETWORK"
  L00186: vm.Stind_Ref(0x77, 0);
  L00187: vm.Ldnull(0x75, 0);
  L00188: vm.Stloc(0x24, 11);
  L00189: vm.Br(0x5D, 10); // branch target PC=199; relative
  L00190: vm.Nop(0x67, 0);
  L00191: vm.Pop(0x80, 0);
  L00192: vm.Ldarg(0xA4, 3);
  L00193: vm.Ldstr(0x27, 37); // string[37] = "ERR:NETWORK"
  L00194: vm.Stind_Ref(0x77, 0);
  L00195: vm.Ldnull(0x75, 0);
  L00196: vm.Stloc(0x24, 11);
  L00197: vm.Br(0x5D, 2); // branch target PC=199; relative
  L00198: vm.Nop(0x67, 0);
  L00199: vm.Ldloc(0x48, 11);
  L00200: vm.Ret(0xAD, 1);
}
