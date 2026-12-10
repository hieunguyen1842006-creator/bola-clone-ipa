// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: [[0, 14, 102, 118, 118, 121], [0, 14, 141, 145, 145, 148], [0, 14, 172, 179, 179, 182], [0, 14, 1, 196, 196, 199]]
void VM_00002(VmState vm) {
  L00000: vm.StackSpace(0x92, 786437);
  L00001: vm.Ldstr(0x27, 3); // string[3] = "d21118bc4d134683230a929c3ee7bad255816c6683022e68f6ae3f7a29ba"
  L00002: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00003: vm.CallExtern(0x7A, 65551); // argc=1; method[15] = UnityEngine.GameObject::Find(System.String)
  L00004: vm.Ldnull(0x75, 0);
  L00005: vm.CallExtern(0x7A, 131076); // argc=2; method[4] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00006: vm.Ldc_I4(0x8F, 0);
  L00007: vm.Ceq(0xA6, 0);
  L00008: vm.Stloc(0x24, 11);
  L00009: vm.Ldloc(0x48, 11);
  L00010: vm.Brtrue(0x7F, 3); // branch target PC=13; relative
  L00011: vm.Br(0x5D, 188); // branch target PC=199; relative
  L00012: vm.Nop(0x67, 0);
  L00013: vm.CallExtern(0x7A, 16); // argc=0; method[16] = UnityEngine.SystemInfo::get_deviceUniqueIdentifier()
  L00014: vm.Stloc(0x24, 0);
  L00015: vm.Ldloc(0x48, 0);
  L00016: vm.CallExtern(0x7A, 65545); // argc=1; method[9] = System.String::IsNullOrEmpty(System.String)
  L00017: vm.Ldc_I4(0x8F, 0);
  L00018: vm.Ceq(0xA6, 0);
  L00019: vm.Stloc(0x24, 11);
  L00020: vm.Ldloc(0x48, 11);
  L00021: vm.Brtrue(0x7F, 3); // branch target PC=24; relative
  L00022: vm.Br(0x5D, 177); // branch target PC=199; relative
  L00023: vm.Nop(0x67, 0);
  L00024: vm.CallExtern(0x7A, 17); // argc=0; method[17] = UnityEngine.SystemInfo::get_deviceModel()
  L00025: vm.Stloc(0x24, 1);
  L00026: vm.Ldloc(0x48, 1);
  L00027: vm.Ldnull(0x75, 0);
  L00028: vm.Ceq(0xA6, 0);
  L00029: vm.Ldc_I4(0x8F, 0);
  L00030: vm.Ceq(0xA6, 0);
  L00031: vm.Stloc(0x24, 11);
  L00032: vm.Ldloc(0x48, 11);
  L00033: vm.Brtrue(0x7F, 3); // branch target PC=36; relative
  L00034: vm.Ldstr(0x27, 4); // string[4] = ""
  L00035: vm.Stloc(0x24, 1);
  L00036: vm.Newobj(0x49, 18); // argc=0; method[18] = System.Security.Cryptography.RNGCryptoServiceProvider::.ctor()
  L00037: vm.Stloc(0x24, 2);
  L00038: vm.Ldstr(0x27, 4); // string[4] = ""
  L00039: vm.Stloc(0x24, 3);
  L00040: vm.Ldloc(0x48, 0);
  L00041: vm.Call(0x2D, 65541); // argc=1; VM_00005
  L00042: vm.Stloc(0x24, 4);
  L00043: vm.Ldloc(0x48, 4);
  L00044: vm.CallExtern(0x7A, 65545); // argc=1; method[9] = System.String::IsNullOrEmpty(System.String)
  L00045: vm.Stloc(0x24, 11);
  L00046: vm.Ldloc(0x48, 11);
  L00047: vm.Brtrue(0x7F, 34); // branch target PC=81; relative
  L00048: vm.Ldloc(0x48, 4);
  L00049: vm.Ldloc(0x48, 0);
  L00050: vm.Ldloc(0x48, 1);
  L00051: vm.Ldloc(0x48, 2);
  L00052: vm.Ldloca(0x0D, 3);
  L00053: vm.Call(0x2D, 327687); // argc=5; VM_00007
  L00054: vm.Ldc_I4(0x8F, 0);
  L00055: vm.Ceq(0xA6, 0);
  L00056: vm.Stloc(0x24, 11);
  L00057: vm.Ldloc(0x48, 11);
  L00058: vm.Brtrue(0x7F, 3); // branch target PC=61; relative
  L00059: vm.Br(0x5D, 140); // branch target PC=199; relative
  L00060: vm.Nop(0x67, 0);
  L00061: vm.Ldloc(0x48, 3);
  L00062: vm.CallExtern(0x7A, 65545); // argc=1; method[9] = System.String::IsNullOrEmpty(System.String)
  L00063: vm.Brtrue(0x7F, 10); // branch target PC=73; relative
  L00064: vm.Ldloc(0x48, 3);
  L00065: vm.Ldstr(0x27, 72); // string[72] = "NETWORK"
  L00066: vm.Ldc_I4(0x8F, 5);
  L00067: vm.CallExtern(0x7A, 196688); // argc=3; method[80] = System.String::IndexOf(System.String, System.StringComparison)
  L00068: vm.Ldc_I4(0x8F, 0);
  L00069: vm.Clt(0x6D, 0);
  L00070: vm.Ldc_I4(0x8F, 0);
  L00071: vm.Ceq(0xA6, 0);
  L00072: vm.Br(0x5D, 2); // branch target PC=74; relative
  L00073: vm.Ldc_I4(0x8F, 1);
  L00074: vm.Stloc(0x24, 11);
  L00075: vm.Ldloc(0x48, 11);
  L00076: vm.Brtrue(0x7F, 3); // branch target PC=79; relative
  L00077: vm.Call(0x2D, 28); // argc=0; VM_00028
  L00078: vm.Br(0x5D, 3); // branch target PC=81; relative
  L00079: vm.Br(0x5D, 120); // branch target PC=199; relative
  L00080: vm.Nop(0x67, 0);
  L00081: vm.Ldnull(0x75, 0);
  L00082: vm.Stloc(0x24, 5);
  L00083: vm.Ldloca(0x0D, 5);
  L00084: vm.Call(0x2D, 65565); // argc=1; VM_00029
  L00085: vm.Stloc(0x24, 6);
  L00086: vm.Ldloc(0x48, 6);
  L00087: vm.CallExtern(0x7A, 65545); // argc=1; method[9] = System.String::IsNullOrEmpty(System.String)
  L00088: vm.Stloc(0x24, 11);
  L00089: vm.Ldloc(0x48, 11);
  L00090: vm.Brtrue(0x7F, 33); // branch target PC=123; relative
  L00091: vm.Ldloc(0x48, 6);
  L00092: vm.Ldloc(0x48, 0);
  L00093: vm.Ldloc(0x48, 1);
  L00094: vm.Ldloc(0x48, 2);
  L00095: vm.Ldloca(0x0D, 3);
  L00096: vm.Call(0x2D, 327687); // argc=5; VM_00007
  L00097: vm.Ldc_I4(0x8F, 0);
  L00098: vm.Ceq(0xA6, 0);
  L00099: vm.Stloc(0x24, 11);
  L00100: vm.Ldloc(0x48, 11);
  L00101: vm.Brtrue(0x7F, 22); // branch target PC=123; relative
  L00102: vm.Ldloc(0x48, 5);
  L00103: vm.CallExtern(0x7A, 65545); // argc=1; method[9] = System.String::IsNullOrEmpty(System.String)
  L00104: vm.Brtrue(0x7F, 6); // branch target PC=110; relative
  L00105: vm.Ldloc(0x48, 5);
  L00106: vm.CallExtern(0x7A, 65643); // argc=1; method[107] = System.IO.File::Exists(System.String)
  L00107: vm.Ldc_I4(0x8F, 0);
  L00108: vm.Ceq(0xA6, 0);
  L00109: vm.Br(0x5D, 2); // branch target PC=111; relative
  L00110: vm.Ldc_I4(0x8F, 1);
  L00111: vm.Stloc(0x24, 11);
  L00112: vm.Ldloc(0x48, 11);
  L00113: vm.Brtrue(0x7F, 3); // branch target PC=116; relative
  L00114: vm.Ldloc(0x48, 5);
  L00115: vm.CallExtern(0x7A, 65646); // argc=1; method[110] = System.IO.File::Delete(System.String)
  L00116: vm.Br(0x5D, 5); // branch target PC=121; relative
  L00117: vm.Nop(0x67, 0);
  L00118: vm.Pop(0x80, 0);
  L00119: vm.Br(0x5D, 2); // branch target PC=121; relative
  L00120: vm.Nop(0x67, 0);
  L00121: vm.Br(0x5D, 78); // branch target PC=199; relative
  L00122: vm.Nop(0x67, 0);
  L00123: vm.Call(0x2D, 31); // argc=0; VM_00031
  L00124: vm.Stloc(0x24, 7);
  L00125: vm.Ldloc(0x48, 7);
  L00126: vm.CallExtern(0x7A, 65545); // argc=1; method[9] = System.String::IsNullOrEmpty(System.String)
  L00127: vm.Stloc(0x24, 11);
  L00128: vm.Ldloc(0x48, 11);
  L00129: vm.Brtrue(0x7F, 31); // branch target PC=160; relative
  L00130: vm.Ldloc(0x48, 7);
  L00131: vm.Ldloc(0x48, 0);
  L00132: vm.Ldloc(0x48, 1);
  L00133: vm.Ldloc(0x48, 2);
  L00134: vm.Ldloca(0x0D, 3);
  L00135: vm.Call(0x2D, 327687); // argc=5; VM_00007
  L00136: vm.Ldc_I4(0x8F, 0);
  L00137: vm.Ceq(0xA6, 0);
  L00138: vm.Stloc(0x24, 11);
  L00139: vm.Ldloc(0x48, 11);
  L00140: vm.Brtrue(0x7F, 13); // branch target PC=153; relative
  L00141: vm.Ldstr(0x27, 4); // string[4] = ""
  L00142: vm.CallExtern(0x7A, 65650); // argc=1; method[114] = Assets.Scripts.UI.ClipboardManager::CopyToClipboard(System.String)
  L00143: vm.Br(0x5D, 5); // branch target PC=148; relative
  L00144: vm.Nop(0x67, 0);
  L00145: vm.Pop(0x80, 0);
  L00146: vm.Br(0x5D, 2); // branch target PC=148; relative
  L00147: vm.Nop(0x67, 0);
  L00148: vm.Ldstr(0x27, 90); // string[90] = "KÍCH HOẠT THÀNH CÔNG"
  L00149: vm.Ldstr(0x27, 91); // string[91] = "Đã tự động kích hoạt bản quyền cho thiết bị này.\nLần mở game tiếp theo hệ thống sẽ tự động đăng nhập."
  L00150: vm.Call(0x2D, 131105); // argc=2; VM_00033
  L00151: vm.Br(0x5D, 48); // branch target PC=199; relative
  L00152: vm.Nop(0x67, 0);
  L00153: vm.Ldloc(0x48, 3);
  L00154: vm.Call(0x2D, 65571); // argc=1; VM_00035
  L00155: vm.Ldloc(0x48, 7);
  L00156: vm.Ldc_I4(0x8F, 1200);
  L00157: vm.Call(0x2D, 196644); // argc=3; VM_00036
  L00158: vm.Br(0x5D, 41); // branch target PC=199; relative
  L00159: vm.Nop(0x67, 0);
  L00160: vm.Ldstr(0x27, 135); // string[135] = "d52a0cbc6d02469c0f0a9fb139ce96d347896c6683022e68f6ae3f7a29ba"
  L00161: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00162: vm.Stloc(0x24, 8);
  L00163: vm.Ldloc(0x48, 8);
  L00164: vm.CallExtern(0x7A, 65551); // argc=1; method[15] = UnityEngine.GameObject::Find(System.String)
  L00165: vm.Ldnull(0x75, 0);
  L00166: vm.CallExtern(0x7A, 131167); // argc=2; method[95] = UnityEngine.Object::op_Equality(UnityEngine.Object, UnityEngine.Object)
  L00167: vm.Ldc_I4(0x8F, 0);
  L00168: vm.Ceq(0xA6, 0);
  L00169: vm.Stloc(0x24, 11);
  L00170: vm.Ldloc(0x48, 11);
  L00171: vm.Brtrue(0x7F, 23); // branch target PC=194; relative
  L00172: vm.Ldloc(0x48, 8);
  L00173: vm.Newobj(0x49, 65632); // argc=1; method[96] = UnityEngine.GameObject::.ctor(System.String)
  L00174: vm.Stloc(0x24, 9);
  L00175: vm.Ldloc(0x48, 9);
  L00176: vm.CallExtern(0x7A, 65633); // argc=1; method[97] = UnityEngine.Object::DontDestroyOnLoad(UnityEngine.Object)
  L00177: vm.Br(0x5D, 5); // branch target PC=182; relative
  L00178: vm.Nop(0x67, 0);
  L00179: vm.Pop(0x80, 0);
  L00180: vm.Br(0x5D, 2); // branch target PC=182; relative
  L00181: vm.Nop(0x67, 0);
  L00182: vm.Ldloc(0x48, 3);
  L00183: vm.CallExtern(0x7A, 65545); // argc=1; method[9] = System.String::IsNullOrEmpty(System.String)
  L00184: vm.Brfalse(0x86, 3); // branch target PC=187; relative
  L00185: vm.Ldstr(0x27, 4); // string[4] = ""
  L00186: vm.Br(0x5D, 3); // branch target PC=189; relative
  L00187: vm.Ldloc(0x48, 3);
  L00188: vm.Call(0x2D, 65571); // argc=1; VM_00035
  L00189: vm.Stloc(0x24, 10);
  L00190: vm.Ldloc(0x48, 10);
  L00191: vm.Ldstr(0x27, 4); // string[4] = ""
  L00192: vm.Ldc_I4(0x8F, 1200);
  L00193: vm.Call(0x2D, 196644); // argc=3; VM_00036
  L00194: vm.Br(0x5D, 5); // branch target PC=199; relative
  L00195: vm.Nop(0x67, 0);
  L00196: vm.Pop(0x80, 0);
  L00197: vm.Br(0x5D, 2); // branch target PC=199; relative
  L00198: vm.Nop(0x67, 0);
  L00199: vm.Ret(0xAD, 0);
}
