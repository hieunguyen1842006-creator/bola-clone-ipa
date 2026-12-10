// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 25 · 371 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_2 = System.String.get_Length(a0); // external return type unresolved
    v0 = call_2;
    goto L364;   // 364
L5:
    goto L10;   // 10
L6:
    a1 = (a1 + 1);
L10:
    if (a1 >= v0) goto L41;
    var call_15 = System.String.get_Chars(a0, a1); // external return type unresolved
    if (call_15 == 32) goto L39;
    var call_20 = System.String.get_Chars(a0, a1); // external return type unresolved
    if (call_20 == 9) goto L39;
    var call_25 = System.String.get_Chars(a0, a1); // external return type unresolved
    if (call_25 == 13) goto L39;
    var call_30 = System.String.get_Chars(a0, a1); // external return type unresolved
    if (call_30 == 10) goto L39;
    var call_35 = System.String.get_Chars(a0, a1); // external return type unresolved
    goto L40;   // 40
L39:
L40:
    goto L42;   // 42
L41:
L42:
    v8 = 0;
    if (v8) goto L6;
    if (a1 >= v0) goto L56;
    var call_50 = System.String.get_Chars(a0, a1); // external return type unresolved
    goto L57;   // 57
L56:
L57:
    v8 = 0;
    if (v8) goto L61;
    goto L370;   // 370
L61:
    var call_63 = System.String.get_Chars(a0, a1); // external return type unresolved
    v8 = (call_63 == 34);
    if (v8) goto L70;
    goto L370;   // 370
L70:
    var call_72 = VM_00022(a0, &a1); // VM call; return arity not inferred here
    v1 = call_72;
    goto L79;   // 79
L75:
    a1 = (a1 + 1);
L79:
    if (a1 >= v0) goto L90;
    var call_84 = System.String.get_Chars(a0, a1); // external return type unresolved
    goto L91;   // 91
L90:
L91:
    v8 = 0;
    if (v8) goto L75;
    v8 = (a1 < v0);
    if (v8) goto L101;
    goto L370;   // 370
L101:
    a1 = (a1 + 1);
    goto L110;   // 110
L106:
    a1 = (a1 + 1);
L110:
    if (a1 >= v0) goto L136;
    var call_115 = System.String.get_Chars(a0, a1); // external return type unresolved
    if (call_115 == 32) goto L134;
    var call_120 = System.String.get_Chars(a0, a1); // external return type unresolved
    if (call_120 == 9) goto L134;
    var call_125 = System.String.get_Chars(a0, a1); // external return type unresolved
    if (call_125 == 13) goto L134;
    var call_130 = System.String.get_Chars(a0, a1); // external return type unresolved
    goto L135;   // 135
L134:
L135:
    goto L137;   // 137
L136:
L137:
    v8 = 0;
    if (v8) goto L106;
    v8 = (a1 < v0);
    if (v8) goto L147;
    goto L370;   // 370
L147:
    var call_149 = System.String.get_Chars(a0, a1); // external return type unresolved
    v8 = ((call_149 == 34) == 0);
    if (v8) goto L170;
    var call_159 = VM_00022(a0, &a1); // VM call; return arity not inferred here
    v2 = call_159;
    var call_162 = System.String.IsNullOrEmpty(v1); // external return type unresolved
    v8 = call_162;
    if (v8) goto L169;
    var call_168 = UnityEngine.PlayerPrefs.SetString(v1, v2); // external return type unresolved
L169:
    goto L364;   // 364
L170:
    v3 = a1;
    goto L177;   // 177
L173:
    a1 = (a1 + 1);
L177:
    if (a1 >= v0) goto L208;
    var call_182 = System.String.get_Chars(a0, a1); // external return type unresolved
    if (call_182 == 44) goto L208;
    var call_187 = System.String.get_Chars(a0, a1); // external return type unresolved
    if (call_187 == 125) goto L208;
    var call_192 = System.String.get_Chars(a0, a1); // external return type unresolved
    if (call_192 == 32) goto L208;
    var call_197 = System.String.get_Chars(a0, a1); // external return type unresolved
    if (call_197 == 13) goto L208;
    var call_202 = System.String.get_Chars(a0, a1); // external return type unresolved
    goto L209;   // 209
L208:
L209:
    v8 = 0;
    if (v8) goto L173;
    var call_217 = System.String.Substring(a0, v3, (a1 - v3)); // external return type unresolved
    v4 = call_217;
    var call_220 = System.String.IsNullOrEmpty(v1); // external return type unresolved
    if (call_220) goto L225;
    var call_223 = System.String.IsNullOrEmpty(v4); // external return type unresolved
    goto L226;   // 226
L225:
L226:
    v8 = 1;
    if (v8) goto L364;
    var call_230 = VM_00026(v1); // VM call; return arity not inferred here
    v5 = call_230;
    var call_234 = System.String.op_Equality(v4, "true"); // external return type unresolved
    v8 = (call_234 == 0);
    if (v8) goto L253;
    if (!v5) goto L245;
    var call_243 = VM_00027(v1); // VM call; return arity not inferred here
    goto L246;   // 246
L245:
L246:
    v8 = 0;
    if (v8) goto L252;
    var call_251 = UnityEngine.PlayerPrefs.SetInt(v1, 1); // external return type unresolved
L252:
    goto L364;   // 364
L253:
    var call_255 = System.String.op_Equality(v4, "false"); // external return type unresolved
    v8 = (call_255 == 0);
    if (v8) goto L273;
    var call_263 = UnityEngine.PlayerPrefs.SetInt(v1, 0); // external return type unresolved
    v8 = (v5 == 0);
    if (v8) goto L272;
    var call_271 = VM_00024(v1); // VM call; return arity not inferred here
L272:
    goto L364;   // 364
L273:
    var call_275 = System.String.IndexOf(v4, 46); // external return type unresolved
    v8 = (call_275 < 0);
    if (v8) goto L322;
    var call_283 = System.Globalization.CultureInfo.get_InvariantCulture(); // external return type unresolved
    var call_285 = System.Single.TryParse(v4, 167, call_283, &v6); // external return type unresolved
    v8 = (call_285 == 0);
    if (v8) goto L321;
    v8 = (v6 >u 0f);
    if (v8) goto L309;
    var call_299 = UnityEngine.PlayerPrefs.SetFloat(v1, v6); // external return type unresolved
    v8 = (v5 == 0);
    if (v8) goto L308;
    var call_307 = VM_00024(v1); // VM call; return arity not inferred here
L308:
    goto L321;   // 321
L309:
    if (!v5) goto L314;
    var call_312 = VM_00027(v1); // VM call; return arity not inferred here
    goto L315;   // 315
L314:
L315:
    v8 = 0;
    if (v8) goto L321;
    var call_320 = UnityEngine.PlayerPrefs.SetFloat(v1, v6); // external return type unresolved
L321:
    goto L364;   // 364
L322:
    var call_324 = System.Globalization.CultureInfo.get_InvariantCulture(); // external return type unresolved
    var call_326 = System.Int32.TryParse(v4, 7, call_324, &v7); // external return type unresolved
    v8 = (call_326 == 0);
    if (v8) goto L364;
    v8 = ((v7 == 0) == 0);
    if (v8) goto L352;
    var call_342 = UnityEngine.PlayerPrefs.SetInt(v1, 0); // external return type unresolved
    v8 = (v5 == 0);
    if (v8) goto L351;
    var call_350 = VM_00024(v1); // VM call; return arity not inferred here
L351:
    goto L364;   // 364
L352:
    if (!v5) goto L357;
    var call_355 = VM_00027(v1); // VM call; return arity not inferred here
    goto L358;   // 358
L357:
L358:
    v8 = 0;
    if (v8) goto L364;
    var call_363 = UnityEngine.PlayerPrefs.SetInt(v1, v7); // external return type unresolved
L364:
    v8 = (a1 < v0);
    if (v8) goto L5;
L370:
return;
