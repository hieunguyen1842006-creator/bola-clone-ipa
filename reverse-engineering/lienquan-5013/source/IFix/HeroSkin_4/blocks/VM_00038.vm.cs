// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: [[0, 14, 75, 91, 91, 94], [0, 14, 1, 160, 160, 165]]
void VM_00038(VmState vm) {
  L00000: vm.StackSpace(0x92, 655365);
  L00001: vm.Ldarg(0xA4, 0);
  L00002: vm.Ldloca(0x0D, 0);
  L00003: vm.Call(0x2D, 131111); // argc=2; VM_00039
  L00004: vm.Stloc(0x24, 1);
  L00005: vm.Ldloc(0x48, 0);
  L00006: vm.Brtrue(0x7F, 6); // branch target PC=12; relative
  L00007: vm.Ldloc(0x48, 1);
  L00008: vm.CallExtern(0x7A, 65545); // argc=1; method[9] = System.String::IsNullOrEmpty(System.String)
  L00009: vm.Ldc_I4(0x8F, 0);
  L00010: vm.Ceq(0xA6, 0);
  L00011: vm.Br(0x5D, 2); // branch target PC=13; relative
  L00012: vm.Ldc_I4(0x8F, 1);
  L00013: vm.Stloc(0x24, 9);
  L00014: vm.Ldloc(0x48, 9);
  L00015: vm.Brtrue(0x7F, 5); // branch target PC=20; relative
  L00016: vm.Ldc_I4(0x8F, 0);
  L00017: vm.Stloc(0x24, 8);
  L00018: vm.Br(0x5D, 147); // branch target PC=165; relative
  L00019: vm.Nop(0x67, 0);
  L00020: vm.Ldloc(0x48, 0);
  L00021: vm.Brtrue(0x7F, 9); // branch target PC=30; relative
  L00022: vm.Ldstr(0x27, 3); // string[3] = "d21118bc4d134683230a929c3ee7bad255816c6683022e68f6ae3f7a29ba"
  L00023: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00024: vm.CallExtern(0x7A, 65551); // argc=1; method[15] = UnityEngine.GameObject::Find(System.String)
  L00025: vm.Ldnull(0x75, 0);
  L00026: vm.CallExtern(0x7A, 131076); // argc=2; method[4] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00027: vm.Ldc_I4(0x8F, 0);
  L00028: vm.Ceq(0xA6, 0);
  L00029: vm.Br(0x5D, 2); // branch target PC=31; relative
  L00030: vm.Ldc_I4(0x8F, 1);
  L00031: vm.Stloc(0x24, 9);
  L00032: vm.Ldloc(0x48, 9);
  L00033: vm.Brtrue(0x7F, 5); // branch target PC=38; relative
  L00034: vm.Ldc_I4(0x8F, 0);
  L00035: vm.Stloc(0x24, 8);
  L00036: vm.Br(0x5D, 129); // branch target PC=165; relative
  L00037: vm.Nop(0x67, 0);
  L00038: vm.Ldloc(0x48, 1);
  L00039: vm.CallExtern(0x7A, 65545); // argc=1; method[9] = System.String::IsNullOrEmpty(System.String)
  L00040: vm.Ldc_I4(0x8F, 0);
  L00041: vm.Ceq(0xA6, 0);
  L00042: vm.Stloc(0x24, 9);
  L00043: vm.Ldloc(0x48, 9);
  L00044: vm.Brtrue(0x7F, 9); // branch target PC=53; relative
  L00045: vm.Ldstr(0x27, 4); // string[4] = ""
  L00046: vm.Ldstr(0x27, 4); // string[4] = ""
  L00047: vm.Ldc_I4(0x8F, 0);
  L00048: vm.Call(0x2D, 196644); // argc=3; VM_00036
  L00049: vm.Ldc_I4(0x8F, 1);
  L00050: vm.Stloc(0x24, 8);
  L00051: vm.Br(0x5D, 114); // branch target PC=165; relative
  L00052: vm.Nop(0x67, 0);
  L00053: vm.Ldloc(0x48, 1);
  L00054: vm.Ldstr(0x27, 141); // string[141] = "off"
  L00055: vm.Ldc_I4(0x8F, 5);
  L00056: vm.CallExtern(0x7A, 196724); // argc=3; method[116] = System.String::Equals(System.String, System.String, System.StringComparison)
  L00057: vm.Brtrue(0x7F, 13); // branch target PC=70; relative
  L00058: vm.Ldloc(0x48, 1);
  L00059: vm.Ldstr(0x27, 142); // string[142] = "clear"
  L00060: vm.Ldc_I4(0x8F, 5);
  L00061: vm.CallExtern(0x7A, 196724); // argc=3; method[116] = System.String::Equals(System.String, System.String, System.StringComparison)
  L00062: vm.Brtrue(0x7F, 8); // branch target PC=70; relative
  L00063: vm.Ldloc(0x48, 1);
  L00064: vm.Ldstr(0x27, 143); // string[143] = "reset"
  L00065: vm.Ldc_I4(0x8F, 5);
  L00066: vm.CallExtern(0x7A, 196724); // argc=3; method[116] = System.String::Equals(System.String, System.String, System.StringComparison)
  L00067: vm.Ldc_I4(0x8F, 0);
  L00068: vm.Ceq(0xA6, 0);
  L00069: vm.Br(0x5D, 2); // branch target PC=71; relative
  L00070: vm.Ldc_I4(0x8F, 0);
  L00071: vm.Stloc(0x24, 9);
  L00072: vm.Ldloc(0x48, 9);
  L00073: vm.Brtrue(0x7F, 29); // branch target PC=102; relative
  L00074: vm.Call(0x2D, 28); // argc=0; VM_00028
  L00075: vm.Ldstr(0x27, 3); // string[3] = "d21118bc4d134683230a929c3ee7bad255816c6683022e68f6ae3f7a29ba"
  L00076: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00077: vm.CallExtern(0x7A, 65551); // argc=1; method[15] = UnityEngine.GameObject::Find(System.String)
  L00078: vm.Stloc(0x24, 2);
  L00079: vm.Ldloc(0x48, 2);
  L00080: vm.Ldnull(0x75, 0);
  L00081: vm.CallExtern(0x7A, 131076); // argc=2; method[4] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00082: vm.Ldc_I4(0x8F, 0);
  L00083: vm.Ceq(0xA6, 0);
  L00084: vm.Stloc(0x24, 9);
  L00085: vm.Ldloc(0x48, 9);
  L00086: vm.Brtrue(0x7F, 3); // branch target PC=89; relative
  L00087: vm.Ldloc(0x48, 2);
  L00088: vm.CallExtern(0x7A, 65640); // argc=1; method[104] = UnityEngine.Object::Destroy(UnityEngine.Object)
  L00089: vm.Br(0x5D, 5); // branch target PC=94; relative
  L00090: vm.Nop(0x67, 0);
  L00091: vm.Pop(0x80, 0);
  L00092: vm.Br(0x5D, 2); // branch target PC=94; relative
  L00093: vm.Nop(0x67, 0);
  L00094: vm.Ldstr(0x27, 144); // string[144] = "Đã xóa bản quyền cũ khỏi thiết bị. Vui lòng dán mã mới để kích hoạt."
  L00095: vm.Ldstr(0x27, 4); // string[4] = ""
  L00096: vm.Ldc_I4(0x8F, 0);
  L00097: vm.Call(0x2D, 196644); // argc=3; VM_00036
  L00098: vm.Ldc_I4(0x8F, 1);
  L00099: vm.Stloc(0x24, 8);
  L00100: vm.Br(0x5D, 65); // branch target PC=165; relative
  L00101: vm.Nop(0x67, 0);
  L00102: vm.CallExtern(0x7A, 16); // argc=0; method[16] = UnityEngine.SystemInfo::get_deviceUniqueIdentifier()
  L00103: vm.Stloc(0x24, 3);
  L00104: vm.Ldloc(0x48, 3);
  L00105: vm.CallExtern(0x7A, 65545); // argc=1; method[9] = System.String::IsNullOrEmpty(System.String)
  L00106: vm.Ldc_I4(0x8F, 0);
  L00107: vm.Ceq(0xA6, 0);
  L00108: vm.Stloc(0x24, 9);
  L00109: vm.Ldloc(0x48, 9);
  L00110: vm.Brtrue(0x7F, 9); // branch target PC=119; relative
  L00111: vm.Ldc_I4(0x8F, 0);
  L00112: vm.Ldstr(0x27, 145); // string[145] = "LỖI THIẾT BỊ"
  L00113: vm.Ldstr(0x27, 146); // string[146] = "Không thể đọc mã định danh thiết bị."
  L00114: vm.Call(0x2D, 196648); // argc=3; VM_00040
  L00115: vm.Ldc_I4(0x8F, 1);
  L00116: vm.Stloc(0x24, 8);
  L00117: vm.Br(0x5D, 48); // branch target PC=165; relative
  L00118: vm.Nop(0x67, 0);
  L00119: vm.CallExtern(0x7A, 17); // argc=0; method[17] = UnityEngine.SystemInfo::get_deviceModel()
  L00120: vm.Stloc(0x24, 4);
  L00121: vm.Ldloc(0x48, 4);
  L00122: vm.Ldnull(0x75, 0);
  L00123: vm.Ceq(0xA6, 0);
  L00124: vm.Ldc_I4(0x8F, 0);
  L00125: vm.Ceq(0xA6, 0);
  L00126: vm.Stloc(0x24, 9);
  L00127: vm.Ldloc(0x48, 9);
  L00128: vm.Brtrue(0x7F, 3); // branch target PC=131; relative
  L00129: vm.Ldstr(0x27, 4); // string[4] = ""
  L00130: vm.Stloc(0x24, 4);
  L00131: vm.Newobj(0x49, 18); // argc=0; method[18] = System.Security.Cryptography.RNGCryptoServiceProvider::.ctor()
  L00132: vm.Stloc(0x24, 5);
  L00133: vm.Ldloc(0x48, 1);
  L00134: vm.Ldloc(0x48, 3);
  L00135: vm.Ldloc(0x48, 4);
  L00136: vm.Ldloc(0x48, 5);
  L00137: vm.Ldloca(0x0D, 6);
  L00138: vm.Call(0x2D, 327687); // argc=5; VM_00007
  L00139: vm.Stloc(0x24, 7);
  L00140: vm.Ldloc(0x48, 7);
  L00141: vm.Ldc_I4(0x8F, 0);
  L00142: vm.Ceq(0xA6, 0);
  L00143: vm.Stloc(0x24, 9);
  L00144: vm.Ldloc(0x48, 9);
  L00145: vm.Brtrue(0x7F, 6); // branch target PC=151; relative
  L00146: vm.Ldc_I4(0x8F, 1);
  L00147: vm.Ldstr(0x27, 90); // string[90] = "KÍCH HOẠT THÀNH CÔNG"
  L00148: vm.Ldstr(0x27, 154); // string[154] = "Bản quyền đã được gắn vĩnh viễn cho thiết bị này.\nLần mở game tiếp theo hệ thống sẽ tự động đăng nhập."
  L00149: vm.Call(0x2D, 196648); // argc=3; VM_00040
  L00150: vm.Br(0x5D, 6); // branch target PC=156; relative
  L00151: vm.Ldc_I4(0x8F, 0);
  L00152: vm.Ldstr(0x27, 155); // string[155] = "XÁC THỰC THẤT BẠI"
  L00153: vm.Ldloc(0x48, 6);
  L00154: vm.Call(0x2D, 65571); // argc=1; VM_00035
  L00155: vm.Call(0x2D, 196648); // argc=3; VM_00040
  L00156: vm.Ldc_I4(0x8F, 1);
  L00157: vm.Stloc(0x24, 8);
  L00158: vm.Br(0x5D, 7); // branch target PC=165; relative
  L00159: vm.Nop(0x67, 0);
  L00160: vm.Pop(0x80, 0);
  L00161: vm.Ldc_I4(0x8F, 1);
  L00162: vm.Stloc(0x24, 8);
  L00163: vm.Br(0x5D, 2); // branch target PC=165; relative
  L00164: vm.Nop(0x67, 0);
  L00165: vm.Ldloc(0x48, 8);
  L00166: vm.Ret(0xAD, 1);
}
