// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 18 · 463 instructions · handlers=[[0, 14, 197, 216, 216, 219], [0, 14, 231, 235, 235, 238], [0, 14, 295, 303, 303, 306], [2, -1, 281, 295, 295, 325], [0, 14, 238, 327, 327, 330], [2, -1, 358, 364, 364, 373], [2, -1, 354, 375, 375, 382], [2, -1, 404, 410, 410, 419], [2, -1, 400, 421, 421, 428], [0, 14, 446, 450, 450, 453], [2, -1, 219, 434, 434, 454], [2, -1, 35, 454, 454, 461]]
// ──────────────────────────────────────────────────────────
    &&v26 ▸ default(System.TimeSpan);
    var call_12 = VM_00019(a0, 75, 82, 88, 49, a1, a2, a3, &v0); // VM call; return arity not inferred here
    v1 = call_12;
    if (!v1) goto L28;
    if (v0 == 1) goto L26;
    if (v0 == 2) goto L26;
    goto L27;   // 27
L26:
L27:
    goto L29;   // 29
L28:
L29:
    v25 = 0;
    if (v25) goto L35;
    v24 = 0;
    goto L461;   // 461
L35:
    if (v0 == 3) goto L45;
    if (v0 == 2) goto L43;
    goto L44;   // 44
L43:
L44:
    goto L46;   // 46
L45:
L46:
    v2 = 20;
    v25 = ((((I4)v1.Length) < v2) == 0);
    if (v25) goto L61;
    v24 = 0;
    goto L461; /* Leave operand is absolute; finally handlers apply */
    goto L454;   // 454
L61:
    var call_63 = System.BitConverter.ToUInt32(v1, 0); // external return type unresolved
    v3 = call_63;
    v25 = ((v3 >u 0) == 0);
    if (v25) goto L104;
    var call_73 = System.DateTime.get_UtcNow(); // external return type unresolved
    var call_82 = System.DateTime.op_Subtraction(call_73, new System.DateTime..ctor(1970, 1, 1, 0, 0, 0, 1)); // external return type unresolved
    v26 = call_82;
    var call_85 = System.TimeSpan.get_TotalSeconds(&v26); // external return type unresolved
    v4 = ((I8)call_85);
    v25 = ((v4 > (((U8)v3) + ((I8)60))) == 0);
    if (v25) goto L104;
    v24 = 0;
    goto L461; /* Leave operand is absolute; finally handlers apply */
    goto L454;   // 454
L104:
    if (v0 >= 2) goto L109;
    goto L112;   // 112
L109:
    var call_111 = System.BitConverter.ToUInt32(v1, 4); // external return type unresolved
L112:
    v5 = call_111;
    if (v0 == 3) goto L118;
    goto L121;   // 121
L118:
    var call_120 = System.BitConverter.ToUInt32(v1, 8); // external return type unresolved
L121:
    v6 = call_120;
    if (v0 == 3) goto L133;
    if (v0 == 2) goto L131;
    goto L132;   // 132
L131:
L132:
    goto L134;   // 134
L133:
L134:
    var call_134 = System.BitConverter.ToUInt32(8, 12); // external return type unresolved
    v7 = call_134;
    if (v0 == 3) goto L147;
    if (v0 == 2) goto L145;
    goto L146;   // 146
L145:
L146:
    goto L148;   // 148
L147:
L148:
    var call_148 = System.BitConverter.ToUInt32(12, 16); // external return type unresolved
    v8 = call_148;
    v25 = (((((((I8)v2) + ((U8)v5)) + ((U8)v6)) + ((U8)v7)) + ((U8)v8)) == ((I8)((I4)v1.Length)));
    if (v25) goto L176;
    v24 = 0;
    goto L461; /* Leave operand is absolute; finally handlers apply */
    goto L454;   // 454
L176:
    v25 = ((v5 >u 0) == 0);
    if (v25) goto L193;
    var call_184 = System.Text.Encoding.get_UTF8(); // external return type unresolved
    var call_188 = System.Text.Encoding.GetString(call_184, v1, v2, v5); // external return type unresolved
    v9 = call_188;
    var call_192 = VM_00021(v9, a3); // VM call; return arity not inferred here
L193:
    v10 = null;
    v11 = 0;
    var call_198 = VM_00003("d21118bc4d134683230a929c3ee7bad255816c6683022e68f6ae3f7a29ba"); // VM call; return arity not inferred here
    v12 = call_198;
    var call_201 = UnityEngine.GameObject.Find(v12); // external return type unresolved
    var call_203 = UnityEngine.Object.op_Equality(call_201, null); // external return type unresolved
    v25 = (call_203 == 0);
    if (v25) goto L214;
    v10 = new UnityEngine.GameObject..ctor(v12);
    var call_213 = UnityEngine.Object.DontDestroyOnLoad(v10); // external return type unresolved
L214:
    goto L219;   // 219
L216:
    /*pop*/ caughtException_216;
    goto L219;   // 219
L219:
    v13 = (v2 + v5);
    v25 = ((v6 >u 0) == 0);
    if (v25) goto L330;
    var call_232 = Assets.LuaAdapter.LuaRoot.set_GcloudEnableUnloadLua(0); // external return type unresolved
    goto L238;   // 238
L235:
    /*pop*/ caughtException_235;
    goto L238;   // 238
L238:
    var call_238 = Assets.LuaAdapter.LuaRoot.get_LuaEnv(); // external return type unresolved
    v14 = call_238;
    v25 = (v14 == null);
    if (v25) goto L325;
    v15 = new System.Byte[((U)v6)];
    var call_255 = System.Buffer.BlockCopy(v1, v13, v15, 0, v6); // external return type unresolved
    var call_258 = VM_00003("52c5eb37fae3"); // VM call; return arity not inferred here
    var call_262 = System.String.Concat(call_258, a2, "|", a3); // external return type unresolved
    var call_263 = VM_00015(a1, call_262); // VM call; return arity not inferred here
    var call_266 = System.String.Substring(call_263, 0, 32); // external return type unresolved
    v16 = call_266;
    var call_268 = System.Text.Encoding.get_UTF8(); // external return type unresolved
    var call_270 = VM_00003("66f0ef77203906e5016df18f70b3819b21830914ae7d664eb3d4053a4893b03e950f930df6e4de34a0"); // VM call; return arity not inferred here
    var call_273 = System.String.Concat(call_270, v16, "'}"); // external return type unresolved
    var call_274 = System.Text.Encoding.GetBytes(call_268, call_273); // external return type unresolved
    v17 = call_274;
    var call_276 = System.Text.Encoding.get_UTF8(); // external return type unresolved
    var call_278 = VM_00003("66f0ef77203906e5016df18f70b3819b21830914ae7d664eb3d4053a4893b03e950f930df6f1c365"); // VM call; return arity not inferred here
    var call_279 = System.Text.Encoding.GetBytes(call_276, call_278); // external return type unresolved
    v18 = call_279;
    var call_285 = XLua.LuaEnv.DoString(v14, v17, "@리소스모듈", null); // external return type unresolved
    /*pop*/ call_285;
    var call_291 = XLua.LuaEnv.DoString(v14, v15, "@리소스모듈", null); // external return type unresolved
    /*pop*/ call_291;
    goto L325; /* Leave operand is absolute; finally handlers apply */
    goto L295;   // 295
L295:
    var call_299 = XLua.LuaEnv.DoString(v14, v18, "@리소스모듈", null); // external return type unresolved
    /*pop*/ call_299;
    goto L306;   // 306
L303:
    /*pop*/ caughtException_303;
    goto L306;   // 306
L306:
    var call_311 = System.Array.Clear(v17, 0, ((I4)v17.Length)); // external return type unresolved
    var call_317 = System.Array.Clear(v18, 0, ((I4)v18.Length)); // external return type unresolved
    var call_323 = System.Array.Clear(v15, 0, ((I4)v15.Length)); // external return type unresolved
/* endfinally */
L325:
    goto L330;   // 330
L327:
    /*pop*/ caughtException_327;
    goto L330;   // 330
L330:
    v19 = (v13 + v6);
    v25 = ((v8 >u 0) == 0);
    if (v25) goto L382;
    v20 = new System.Byte[((U)v8)];
    var call_353 = System.Buffer.BlockCopy(v1, (v19 + v7), v20, 0, v8); // external return type unresolved
    v21 = new System.IO.MemoryStream..ctor(v20, 0);
    var call_360 = IFix.Core.PatchManager.Load(v21, 0); // external return type unresolved
    /*pop*/ call_360;
    goto L373; /* Leave operand is absolute; finally handlers apply */
    goto L364;   // 364
L364:
    v25 = (v21 == null);
    if (v25) goto L372;
    var call_371 = System.IDisposable.Dispose(v21); // external return type unresolved
L372:
/* endfinally */
L373:
    goto L382; /* Leave operand is absolute; finally handlers apply */
    goto L375;   // 375
L375:
    var call_380 = System.Array.Clear(v20, 0, ((I4)v20.Length)); // external return type unresolved
/* endfinally */
L382:
    v25 = ((v7 >u 0) == 0);
    if (v25) goto L428;
    v22 = new System.Byte[((U)v7)];
    var call_399 = System.Buffer.BlockCopy(v1, v19, v22, 0, v7); // external return type unresolved
    v23 = new System.IO.MemoryStream..ctor(v22, 0);
    var call_406 = IFix.Core.PatchManager.Load(v23, 0); // external return type unresolved
    /*pop*/ call_406;
    goto L419; /* Leave operand is absolute; finally handlers apply */
    goto L410;   // 410
L410:
    v25 = (v23 == null);
    if (v25) goto L418;
    var call_417 = System.IDisposable.Dispose(v23); // external return type unresolved
L418:
/* endfinally */
L419:
    goto L428; /* Leave operand is absolute; finally handlers apply */
    goto L421;   // 421
L421:
    var call_426 = System.Array.Clear(v22, 0, ((I4)v22.Length)); // external return type unresolved
/* endfinally */
L428:
    v11 = 1;
    v24 = 1;
    goto L461; /* Leave operand is absolute; finally handlers apply */
    goto L434;   // 434
L434:
    if (v11) goto L442;
    var call_438 = UnityEngine.Object.op_Inequality(v10, null); // external return type unresolved
    goto L443;   // 443
L442:
L443:
    v25 = 1;
    if (v25) goto L453;
    var call_447 = UnityEngine.Object.Destroy(v10); // external return type unresolved
    goto L453;   // 453
L450:
    /*pop*/ caughtException_450;
    goto L453;   // 453
L453:
/* endfinally */
L454:
    var call_459 = System.Array.Clear(v1, 0, ((I4)v1.Length)); // external return type unresolved
/* endfinally */
L461:
return v24;
    // handler table: [[0, 14, 197, 216, 216, 219], [0, 14, 231, 235, 235, 238], [0, 14, 295, 303, 303, 306], [2, -1, 281, 295, 295, 325], [0, 14, 238, 327, 327, 330], [2, -1, 358, 364, 364, 373], [2, -1, 354, 375, 375, 382], [2, -1, 404, 410, 410, 419], [2, -1, 400, 421, 421, 428], [0, 14, 446, 450, 450, 453], [2, -1, 219, 434, 434, 454], [2, -1, 35, 454, 454, 461]]
