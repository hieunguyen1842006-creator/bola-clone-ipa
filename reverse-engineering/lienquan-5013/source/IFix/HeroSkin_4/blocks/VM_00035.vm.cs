// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00035(VmState vm) {
  L00000: vm.StackSpace(0x92, 131075);
  L00001: vm.Ldarg(0xA4, 0);
  L00002: vm.CallExtern(0x7A, 65545); // argc=1; method[9] = System.String::IsNullOrEmpty(System.String)
  L00003: vm.Ldc_I4(0x8F, 0);
  L00004: vm.Ceq(0xA6, 0);
  L00005: vm.Stloc(0x24, 1);
  L00006: vm.Ldloc(0x48, 1);
  L00007: vm.Brtrue(0x7F, 4); // branch target PC=11; relative
  L00008: vm.Ldstr(0x27, 101); // string[101] = "Không thể kết nối máy chủ. Vui lòng kiểm tra mạng và thử lại."
  L00009: vm.Stloc(0x24, 0);
  L00010: vm.Br(0x5D, 117); // branch target PC=127; relative
  L00011: vm.Ldarg(0xA4, 0);
  L00012: vm.Ldstr(0x27, 102); // string[102] = "INVALID_KEY"
  L00013: vm.Ldc_I4(0x8F, 5);
  L00014: vm.CallExtern(0x7A, 196688); // argc=3; method[80] = System.String::IndexOf(System.String, System.StringComparison)
  L00015: vm.Ldc_I4(0x8F, 0);
  L00016: vm.Clt(0x6D, 0);
  L00017: vm.Stloc(0x24, 1);
  L00018: vm.Ldloc(0x48, 1);
  L00019: vm.Brtrue(0x7F, 4); // branch target PC=23; relative
  L00020: vm.Ldstr(0x27, 103); // string[103] = "Mã bản quyền không hợp lệ hoặc không tồn tại. Vui lòng kiểm tra lại."
  L00021: vm.Stloc(0x24, 0);
  L00022: vm.Br(0x5D, 105); // branch target PC=127; relative
  L00023: vm.Ldarg(0xA4, 0);
  L00024: vm.Ldstr(0x27, 104); // string[104] = "KEY_EXPIRED"
  L00025: vm.Ldc_I4(0x8F, 5);
  L00026: vm.CallExtern(0x7A, 196688); // argc=3; method[80] = System.String::IndexOf(System.String, System.StringComparison)
  L00027: vm.Ldc_I4(0x8F, 0);
  L00028: vm.Clt(0x6D, 0);
  L00029: vm.Stloc(0x24, 1);
  L00030: vm.Ldloc(0x48, 1);
  L00031: vm.Brtrue(0x7F, 4); // branch target PC=35; relative
  L00032: vm.Ldstr(0x27, 105); // string[105] = "Mã bản quyền đã hết hạn sử dụng. Vui lòng liên hệ Admin để gia hạn."
  L00033: vm.Stloc(0x24, 0);
  L00034: vm.Br(0x5D, 93); // branch target PC=127; relative
  L00035: vm.Ldarg(0xA4, 0);
  L00036: vm.Ldstr(0x27, 106); // string[106] = "KEY_DISABLED"
  L00037: vm.Ldc_I4(0x8F, 5);
  L00038: vm.CallExtern(0x7A, 196688); // argc=3; method[80] = System.String::IndexOf(System.String, System.StringComparison)
  L00039: vm.Ldc_I4(0x8F, 0);
  L00040: vm.Clt(0x6D, 0);
  L00041: vm.Stloc(0x24, 1);
  L00042: vm.Ldloc(0x48, 1);
  L00043: vm.Brtrue(0x7F, 4); // branch target PC=47; relative
  L00044: vm.Ldstr(0x27, 107); // string[107] = "Mã bản quyền đang bị tạm khóa. Vui lòng liên hệ Admin để hỗ trợ."
  L00045: vm.Stloc(0x24, 0);
  L00046: vm.Br(0x5D, 81); // branch target PC=127; relative
  L00047: vm.Ldarg(0xA4, 0);
  L00048: vm.Ldstr(0x27, 108); // string[108] = "DEVICE_LIMIT"
  L00049: vm.Ldc_I4(0x8F, 5);
  L00050: vm.CallExtern(0x7A, 196688); // argc=3; method[80] = System.String::IndexOf(System.String, System.StringComparison)
  L00051: vm.Ldc_I4(0x8F, 0);
  L00052: vm.Bge(0x7D, 14); // branch target PC=66; relative
  L00053: vm.Ldarg(0xA4, 0);
  L00054: vm.Ldstr(0x27, 109); // string[109] = "ACTIVATION_ALREADY_USED"
  L00055: vm.Ldc_I4(0x8F, 5);
  L00056: vm.CallExtern(0x7A, 196688); // argc=3; method[80] = System.String::IndexOf(System.String, System.StringComparison)
  L00057: vm.Ldc_I4(0x8F, 0);
  L00058: vm.Bge(0x7D, 8); // branch target PC=66; relative
  L00059: vm.Ldarg(0xA4, 0);
  L00060: vm.Ldstr(0x27, 110); // string[110] = "DEVICE_MISMATCH"
  L00061: vm.Ldc_I4(0x8F, 5);
  L00062: vm.CallExtern(0x7A, 196688); // argc=3; method[80] = System.String::IndexOf(System.String, System.StringComparison)
  L00063: vm.Ldc_I4(0x8F, 0);
  L00064: vm.Clt(0x6D, 0);
  L00065: vm.Br(0x5D, 2); // branch target PC=67; relative
  L00066: vm.Ldc_I4(0x8F, 0);
  L00067: vm.Stloc(0x24, 1);
  L00068: vm.Ldloc(0x48, 1);
  L00069: vm.Brtrue(0x7F, 4); // branch target PC=73; relative
  L00070: vm.Ldstr(0x27, 111); // string[111] = "Mã này đã gắn với thiết bị khác. Vui lòng báo Admin đặt lại thiết bị."
  L00071: vm.Stloc(0x24, 0);
  L00072: vm.Br(0x5D, 55); // branch target PC=127; relative
  L00073: vm.Ldarg(0xA4, 0);
  L00074: vm.Ldstr(0x27, 112); // string[112] = "TOKEN_REUSE"
  L00075: vm.Ldc_I4(0x8F, 5);
  L00076: vm.CallExtern(0x7A, 196688); // argc=3; method[80] = System.String::IndexOf(System.String, System.StringComparison)
  L00077: vm.Ldc_I4(0x8F, 0);
  L00078: vm.Clt(0x6D, 0);
  L00079: vm.Stloc(0x24, 1);
  L00080: vm.Ldloc(0x48, 1);
  L00081: vm.Brtrue(0x7F, 4); // branch target PC=85; relative
  L00082: vm.Ldstr(0x27, 113); // string[113] = "Phát hiện đăng nhập bất thường — mã đã bị tạm khóa. Liên hệ Admin để mở lại."
  L00083: vm.Stloc(0x24, 0);
  L00084: vm.Br(0x5D, 43); // branch target PC=127; relative
  L00085: vm.Ldarg(0xA4, 0);
  L00086: vm.Ldstr(0x27, 114); // string[114] = "TOKEN_REVOKED"
  L00087: vm.Ldc_I4(0x8F, 5);
  L00088: vm.CallExtern(0x7A, 196688); // argc=3; method[80] = System.String::IndexOf(System.String, System.StringComparison)
  L00089: vm.Ldc_I4(0x8F, 0);
  L00090: vm.Clt(0x6D, 0);
  L00091: vm.Stloc(0x24, 1);
  L00092: vm.Ldloc(0x48, 1);
  L00093: vm.Brtrue(0x7F, 4); // branch target PC=97; relative
  L00094: vm.Ldstr(0x27, 115); // string[115] = "Phiên thiết bị đã được đặt lại. Vui lòng dán mã bản quyền để kích hoạt lại."
  L00095: vm.Stloc(0x24, 0);
  L00096: vm.Br(0x5D, 31); // branch target PC=127; relative
  L00097: vm.Ldarg(0xA4, 0);
  L00098: vm.Ldstr(0x27, 116); // string[116] = "PLATFORM_MISMATCH"
  L00099: vm.Ldc_I4(0x8F, 5);
  L00100: vm.CallExtern(0x7A, 196688); // argc=3; method[80] = System.String::IndexOf(System.String, System.StringComparison)
  L00101: vm.Ldc_I4(0x8F, 0);
  L00102: vm.Clt(0x6D, 0);
  L00103: vm.Stloc(0x24, 1);
  L00104: vm.Ldloc(0x48, 1);
  L00105: vm.Brtrue(0x7F, 4); // branch target PC=109; relative
  L00106: vm.Ldstr(0x27, 117); // string[117] = "Mã này chỉ dùng cho hệ điều hành khác (iOS / Android)."
  L00107: vm.Stloc(0x24, 0);
  L00108: vm.Br(0x5D, 19); // branch target PC=127; relative
  L00109: vm.Ldarg(0xA4, 0);
  L00110: vm.Ldstr(0x27, 118); // string[118] = "RATE_LIMIT"
  L00111: vm.Ldc_I4(0x8F, 5);
  L00112: vm.CallExtern(0x7A, 196688); // argc=3; method[80] = System.String::IndexOf(System.String, System.StringComparison)
  L00113: vm.Ldc_I4(0x8F, 0);
  L00114: vm.Clt(0x6D, 0);
  L00115: vm.Stloc(0x24, 1);
  L00116: vm.Ldloc(0x48, 1);
  L00117: vm.Brtrue(0x7F, 4); // branch target PC=121; relative
  L00118: vm.Ldstr(0x27, 119); // string[119] = "Thao tác quá nhanh. Vui lòng chờ 1 phút rồi thử lại."
  L00119: vm.Stloc(0x24, 0);
  L00120: vm.Br(0x5D, 7); // branch target PC=127; relative
  L00121: vm.Ldstr(0x27, 120); // string[120] = "Xác thực không thành công ("
  L00122: vm.Ldarg(0xA4, 0);
  L00123: vm.Ldstr(0x27, 121); // string[121] = "). Vui lòng thử lại hoặc báo Admin."
  L00124: vm.CallExtern(0x7A, 196653); // argc=3; method[45] = System.String::Concat(System.String, System.String, System.String)
  L00125: vm.Stloc(0x24, 0);
  L00126: vm.Br(0x5D, 1); // branch target PC=127; relative
  L00127: vm.Ldloc(0x48, 0);
  L00128: vm.Ret(0xAD, 1);
}
