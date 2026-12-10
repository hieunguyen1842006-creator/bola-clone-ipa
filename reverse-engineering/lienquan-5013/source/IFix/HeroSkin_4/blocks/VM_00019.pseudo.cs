// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 19 · 280 instructions · handlers=[[2, -1, 154, 160, 160, 169], [2, -1, 252, 260, 260, 269], [2, -1, 231, 269, 269, 278]]
// ──────────────────────────────────────────────────────────
    *(a8) = 0;
    if (!a0) goto L14;
    goto L15;   // 15
L14:
L15:
    v13 = 0;
    if (v13) goto L21;
    v12 = null;
    goto L278;   // 278
L21:
    if (a0[0] !=u a1) goto L42;
    if (a0[1] !=u a2) goto L42;
    if (a0[2] !=u a3) goto L42;
    goto L43;   // 43
L42:
L43:
    v13 = 0;
    if (v13) goto L49;
    v12 = null;
    goto L278;   // 278
L49:
    *(a8) = a0[4];
    var call_56 = System.BitConverter.ToInt32(a0, 21); // external return type unresolved
    v0 = call_56;
    if (v0 <= 0) goto L75;
    if ((v0 & 15)) goto L75;
    goto L76;   // 76
L75:
L76:
    v13 = 0;
    if (v13) goto L82;
    v12 = null;
    goto L278;   // 278
L82:
    v14 = new System.String[5];
    v14[0] = a5;
    var call_92 = VM_00003("45fce60f8ee3"); // VM call; return arity not inferred here
    v14[1] = call_92;
    v14[2] = a6;
    v14[3] = "|";
    v14[4] = a7;
    var call_107 = System.String.Concat(v14); // external return type unresolved
    var call_108 = VM_00020(call_107); // VM call; return arity not inferred here
    v1 = call_108;
    v14 = new System.String[5];
    v14[0] = a5;
    var call_120 = VM_00003("45fce60f86e3"); // VM call; return arity not inferred here
    v14[1] = call_120;
    v14[2] = a6;
    v14[3] = "|";
    v14[4] = a7;
    var call_135 = System.String.Concat(v14); // external return type unresolved
    var call_136 = VM_00020(call_135); // VM call; return arity not inferred here
    v2 = call_136;
    v3 = (25 + v0);
    v4 = new System.Byte[v3];
    var call_150 = System.Buffer.BlockCopy(a0, 0, v4, 0, v3); // external return type unresolved
    v6 = new System.Security.Cryptography.HMACSHA256..ctor(v2);
    var call_156 = System.Security.Cryptography.HashAlgorithm.ComputeHash(v6, v4); // external return type unresolved
    v5 = call_156;
    goto L169; /* Leave operand is absolute; finally handlers apply */
    goto L160;   // 160
L160:
    v13 = (v6 == null);
    if (v13) goto L168;
    var call_167 = System.IDisposable.Dispose(v6); // external return type unresolved
L168:
/* endfinally */
L169:
    if (!v5) goto L177;
    goto L178;   // 178
L177:
L178:
    v13 = 0;
    if (v13) goto L184;
    v12 = null;
    goto L278;   // 278
L184:
    v7 = 0;
    v8 = 0;
    goto L205;   // 205
L189:
    v7 = (v7 | (v5[v8] ^ a0[(v3 + v8)]));
    v8 = (v8 + 1);
L205:
    v13 = (v8 < 32);
    if (v13) goto L189;
    v13 = (v7 == 0);
    if (v13) goto L220;
    v12 = null;
    goto L278;   // 278
L220:
    v9 = new System.Byte[16];
    var call_228 = System.Buffer.BlockCopy(a0, 5, v9, 0, 16); // external return type unresolved
    v10 = new System.Security.Cryptography.RijndaelManaged..ctor();
    var call_233 = System.Security.Cryptography.SymmetricAlgorithm.set_KeySize(v10, 256); // external return type unresolved
    var call_236 = System.Security.Cryptography.SymmetricAlgorithm.set_BlockSize(v10, 128); // external return type unresolved
    var call_239 = System.Security.Cryptography.SymmetricAlgorithm.set_Mode(v10, 1); // external return type unresolved
    var call_242 = System.Security.Cryptography.SymmetricAlgorithm.set_Padding(v10, 2); // external return type unresolved
    var call_245 = System.Security.Cryptography.SymmetricAlgorithm.set_Key(v10, v1); // external return type unresolved
    var call_248 = System.Security.Cryptography.SymmetricAlgorithm.set_IV(v10, v9); // external return type unresolved
    var call_250 = System.Security.Cryptography.SymmetricAlgorithm.CreateDecryptor(v10); // external return type unresolved
    v11 = call_250;
    var call_256 = System.Security.Cryptography.ICryptoTransform.TransformFinalBlock(v11, a0, 25, v0); // external return type unresolved
    v12 = call_256;
    goto L278; /* Leave operand is absolute; finally handlers apply */
    goto L260;   // 260
L260:
    v13 = (v11 == null);
    if (v13) goto L268;
    var call_267 = System.IDisposable.Dispose(v11); // external return type unresolved
L268:
/* endfinally */
    v13 = (v10 == null);
    if (v13) goto L277;
    var call_276 = System.IDisposable.Dispose(v10); // external return type unresolved
L277:
/* endfinally */
L278:
return v12;
    // handler table: [[2, -1, 154, 160, 160, 169], [2, -1, 252, 260, 260, 269], [2, -1, 231, 269, 269, 278]]
