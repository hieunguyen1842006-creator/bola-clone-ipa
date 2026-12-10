// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 35 · 129 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_2 = System.String.IsNullOrEmpty(a0); // external return type unresolved
    v1 = (call_2 == 0);
    if (v1) goto L11;
    v0 = "Không thể kết nối máy chủ. Vui lòng kiểm tra mạng và thử lại.";
    goto L127;   // 127
L11:
    var call_14 = System.String.IndexOf(a0, "INVALID_KEY", 5); // external return type unresolved
    v1 = (call_14 < 0);
    if (v1) goto L23;
    v0 = "Mã bản quyền không hợp lệ hoặc không tồn tại. Vui lòng kiểm tra lại.";
    goto L127;   // 127
L23:
    var call_26 = System.String.IndexOf(a0, "KEY_EXPIRED", 5); // external return type unresolved
    v1 = (call_26 < 0);
    if (v1) goto L35;
    v0 = "Mã bản quyền đã hết hạn sử dụng. Vui lòng liên hệ Admin để gia hạn.";
    goto L127;   // 127
L35:
    var call_38 = System.String.IndexOf(a0, "KEY_DISABLED", 5); // external return type unresolved
    v1 = (call_38 < 0);
    if (v1) goto L47;
    v0 = "Mã bản quyền đang bị tạm khóa. Vui lòng liên hệ Admin để hỗ trợ.";
    goto L127;   // 127
L47:
    var call_50 = System.String.IndexOf(a0, "DEVICE_LIMIT", 5); // external return type unresolved
    if (call_50 >= 0) goto L66;
    var call_56 = System.String.IndexOf(a0, "ACTIVATION_ALREADY_USED", 5); // external return type unresolved
    if (call_56 >= 0) goto L66;
    var call_62 = System.String.IndexOf(a0, "DEVICE_MISMATCH", 5); // external return type unresolved
    goto L67;   // 67
L66:
L67:
    v1 = 0;
    if (v1) goto L73;
    v0 = "Mã này đã gắn với thiết bị khác. Vui lòng báo Admin đặt lại thiết bị.";
    goto L127;   // 127
L73:
    var call_76 = System.String.IndexOf(a0, "TOKEN_REUSE", 5); // external return type unresolved
    v1 = (call_76 < 0);
    if (v1) goto L85;
    v0 = "Phát hiện đăng nhập bất thường — mã đã bị tạm khóa. Liên hệ Admin để mở lại.";
    goto L127;   // 127
L85:
    var call_88 = System.String.IndexOf(a0, "TOKEN_REVOKED", 5); // external return type unresolved
    v1 = (call_88 < 0);
    if (v1) goto L97;
    v0 = "Phiên thiết bị đã được đặt lại. Vui lòng dán mã bản quyền để kích hoạt lại.";
    goto L127;   // 127
L97:
    var call_100 = System.String.IndexOf(a0, "PLATFORM_MISMATCH", 5); // external return type unresolved
    v1 = (call_100 < 0);
    if (v1) goto L109;
    v0 = "Mã này chỉ dùng cho hệ điều hành khác (iOS / Android).";
    goto L127;   // 127
L109:
    var call_112 = System.String.IndexOf(a0, "RATE_LIMIT", 5); // external return type unresolved
    v1 = (call_112 < 0);
    if (v1) goto L121;
    v0 = "Thao tác quá nhanh. Vui lòng chờ 1 phút rồi thử lại.";
    goto L127;   // 127
L121:
    var call_124 = System.String.Concat("Xác thực không thành công (", a0, "). Vui lòng thử lại hoặc báo Admin."); // external return type unresolved
    v0 = call_124;
    goto L127;   // 127
L127:
return v0;
