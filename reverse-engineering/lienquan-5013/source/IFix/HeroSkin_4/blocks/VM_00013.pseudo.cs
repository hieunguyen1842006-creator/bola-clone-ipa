// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 13 · 279 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    v0 = new System.UInt32[66];
    v1 = 0;
    goto L167;   // 167
L7:
    v2 = ((I8)0);
    v3 = ((U8)a0[v1]);
    v4 = 0;
    goto L45;   // 45
L18:
    v5 = ((((U8)v0[v4]) + (v3 * ((U8)a1[v4]))) + v2);
    v0[v4] = ((U4)v5);
    v2 = (v5 >>> 32);
    v4 = (v4 + 1);
L45:
    v17 = (v4 < 64);
    if (v17) goto L18;
    v6 = (((U8)v0[64]) + v2);
    v0[64] = ((U4)v6);
    v0[65] = ((U4)(v6 >>> 32));
    v7 = ((U4)(((U8)v0[0]) * ((U8)a3)));
    v8 = (((U8)v0[0]) + (((U8)v7) * ((U8)a2[0])));
    v9 = (v8 >>> 32);
    v4 = 1;
    goto L129;   // 129
L99:
    v10 = ((((U8)v0[v4]) + (((U8)v7) * ((U8)a2[v4]))) + v9);
    v0[(v4 - 1)] = ((U4)v10);
    v9 = (v10 >>> 32);
    v4 = (v4 + 1);
L129:
    v17 = (v4 < 64);
    if (v17) goto L99;
    v11 = (((U8)v0[64]) + v9);
    v0[63] = ((U4)v11);
    v0[64] = ((U4)(((U8)v0[65]) + (v11 >>> 32)));
    v0[65] = 0;
    v1 = (v1 + 1);
L167:
    v17 = (v1 < 64);
    if (v17) goto L7;
    v12 = new System.UInt32[64];
    v13 = ((I8)0);
    v1 = 0;
    goto L227;   // 227
L182:
    v14 = ((((U8)v0[v1]) - ((U8)a2[v1])) - v13);
    v17 = ((v14 < ((I8)0)) == 0);
    if (v17) goto L215;
    v12[v1] = ((U4)(v14 + 4294967296L));
    v13 = ((I8)1);
    goto L223;   // 223
L215:
    v12[v1] = ((U4)v14);
    v13 = ((I8)0);
L223:
    v1 = (v1 + 1);
L227:
    v17 = (v1 < 64);
    if (v17) goto L182;
    if (v0[64] >u 0) goto L245;
    goto L246;   // 246
L245:
L246:
    v17 = 0;
    if (v17) goto L252;
    v16 = v12;
    goto L277;   // 277
L252:
    v15 = new System.UInt32[64];
    v1 = 0;
    goto L268;   // 268
L258:
    v15[v1] = v0[v1];
    v1 = (v1 + 1);
L268:
    v17 = (v1 < 64);
    if (v17) goto L258;
    v16 = v15;
    goto L277;   // 277
L277:
return v16;
