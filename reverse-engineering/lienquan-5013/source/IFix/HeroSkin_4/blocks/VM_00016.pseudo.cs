// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 16 · 201 instructions · handlers=[[0, 14, 33, 37, 37, 40], [2, -1, 56, 88, 88, 97], [2, -1, 54, 97, 97, 106], [2, -1, 51, 106, 106, 115], [2, -1, 127, 162, 162, 171], [0, 14, 116, 173, 173, 176], [0, 42, 4, 115, 115, 191], [0, 14, 4, 115, 191, 199]]
// ──────────────────────────────────────────────────────────
    *(a3) = "";
    var call_5 = VM_00017(a0); // VM call; return arity not inferred here
    var call_6 = System.Net.WebRequest.Create(call_5); // external return type unresolved
    v0 = (System.Net.HttpWebRequest)call_6;
    var call_11 = System.Net.WebRequest.set_Method(v0, "GET"); // external return type unresolved
    var call_14 = System.Net.WebRequest.set_Proxy(v0, null); // external return type unresolved
    var call_16 = System.Net.WebRequest.get_Headers(v0); // external return type unresolved
    var call_18 = VM_00003("619ae635b8f0df7be4843048b5316359a966f4d24486e3907e47d7"); // VM call; return arity not inferred here
    var call_20 = System.Collections.Specialized.NameValueCollection.Add(call_16, call_18, a1); // external return type unresolved
    var call_24 = System.Net.WebRequest.BeginGetResponse(v0, null, null); // external return type unresolved
    v1 = call_24;
    var call_27 = System.IAsyncResult.get_AsyncWaitHandle(v1); // external return type unresolved
    var call_29 = System.Threading.WaitHandle.WaitOne(call_27, a2); // external return type unresolved
    v12 = call_29;
    if (v12) goto L47;
    var call_34 = System.Net.WebRequest.Abort(v0); // external return type unresolved
    goto L40;   // 40
L37:
    /*pop*/ caughtException_37;
    goto L40;   // 40
L40:
    *(a3) = "ERR:NETWORK_TIMEOUT";
    v11 = null;
    goto L199;   // 199
L47:
    var call_49 = System.Net.WebRequest.EndGetResponse(v0, v1); // external return type unresolved
    v2 = call_49;
    var call_52 = System.Net.WebResponse.GetResponseStream(v2); // external return type unresolved
    v3 = call_52;
    v4 = new System.IO.MemoryStream..ctor();
    v5 = new System.Byte[8192];
    goto L80;   // 80
L60:
    var call_66 = System.IO.Stream.Read(v3, v5, 0, ((I4)v5.Length)); // external return type unresolved
    v6 = call_66;
    v12 = (v6 > 0);
    if (v12) goto L75;
    goto L83;   // 83
L75:
    var call_79 = System.IO.Stream.Write(v4, v5, 0, v6); // external return type unresolved
L80:
    v12 = 1;
    goto L60;   // 60
L83:
    var call_84 = System.IO.MemoryStream.ToArray(v4); // external return type unresolved
    v11 = call_84;
    goto L199; /* Leave operand is absolute; finally handlers apply */
    goto L88;   // 88
L88:
    v12 = (v4 == null);
    if (v12) goto L96;
    var call_95 = System.IDisposable.Dispose(v4); // external return type unresolved
L96:
/* endfinally */
    v12 = (v3 == null);
    if (v12) goto L105;
    var call_104 = System.IDisposable.Dispose(v3); // external return type unresolved
L105:
/* endfinally */
    v12 = (v2 == null);
    if (v12) goto L114;
    var call_113 = System.IDisposable.Dispose(v2); // external return type unresolved
L114:
/* endfinally */
L115:
    v7 = caughtException_115;
    var call_117 = System.Net.WebException.get_Response(v7); // external return type unresolved
    v12 = (call_117 == null);
    if (v12) goto L171;
    var call_124 = System.Net.WebException.get_Response(v7); // external return type unresolved
    var call_125 = System.Net.WebResponse.GetResponseStream(call_124); // external return type unresolved
    v8 = call_125;
    v12 = (v8 == null);
    if (v12) goto L160;
    v9 = new System.Byte[128];
    var call_142 = System.IO.Stream.Read(v8, v9, 0, ((I4)v9.Length)); // external return type unresolved
    v10 = call_142;
    v12 = ((v10 > 0) == 0);
    if (v12) goto L160;
    var call_153 = System.Text.Encoding.get_UTF8(); // external return type unresolved
    var call_157 = System.Text.Encoding.GetString(call_153, v9, 0, v10); // external return type unresolved
    var call_158 = System.String.Trim(call_157); // external return type unresolved
    *(a3) = call_158;
L160:
    goto L171; /* Leave operand is absolute; finally handlers apply */
    goto L162;   // 162
L162:
    v12 = (v8 == null);
    if (v12) goto L170;
    var call_169 = System.IDisposable.Dispose(v8); // external return type unresolved
L170:
/* endfinally */
L171:
    goto L176;   // 176
L173:
    /*pop*/ caughtException_173;
    goto L176;   // 176
L176:
    var call_178 = System.String.IsNullOrEmpty(*(a3)); // external return type unresolved
    v12 = (call_178 == 0);
    if (v12) goto L187;
    *(a3) = "ERR:NETWORK";
L187:
    v11 = null;
    goto L199;   // 199
L191:
    /*pop*/ caughtException_191;
    *(a3) = "ERR:NETWORK";
    v11 = null;
    goto L199;   // 199
L199:
return v11;
    // handler table: [[0, 14, 33, 37, 37, 40], [2, -1, 56, 88, 88, 97], [2, -1, 54, 97, 97, 106], [2, -1, 51, 106, 106, 115], [2, -1, 127, 162, 162, 171], [0, 14, 116, 173, 173, 176], [0, 42, 4, 115, 115, 191], [0, 14, 4, 115, 191, 199]]
