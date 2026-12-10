// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.

// ──────────────────────────────────────────────────────────
// block 10 · 144 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    v0 = new System.Byte[256];
    v0[0] = 0;
    v0[1] = 2;
    v1 = (253 - ((I4)a0.Length));
    v2 = new System.Byte[v1];
    var call_23 = System.Security.Cryptography.RandomNumberGenerator.GetBytes(a1, v2); // external return type unresolved
    v3 = 0;
    goto L56;   // 56
L27:
    v4 = v2[v3];
    v14 = ((v4 == 0) == 0);
    if (v14) goto L46;
    v4 = ((U1)((v3 & 126) | 1));
L46:
    v0[(2 + v3)] = v4;
    v3 = (v3 + 1);
L56:
    v14 = (v3 < v1);
    if (v14) goto L27;
    v0[(2 + v1)] = 0;
    var call_77 = System.Buffer.BlockCopy(a0, 0, v0, (3 + v1), ((I4)a0.Length)); // external return type unresolved
    var call_79 = VM_00011(v0); // VM call; return arity not inferred here
    v5 = call_79;
    var call_82 = VM_00003("5c83d533aaa99f31b6872e3db2663d0af976b1cd33d9e8dc2b0791a3c71609b40dd38c64feadcf3de6842836b23e6f5daa2ce59b36d0ebd0220b92a2c14108e701d48465fdaac83eb4d07864e16a325bad70e2cf64d0eedc2d0697a3901e54b45bd58564afac983ce3852564b56e6f0cf570b29b378fbfdc2c06c2f5c31408e10ad68c68adaa9c3bb6847867e33b685aad76b5cc61d0b8d3280896a49a1709e75c868d67a9fbcc6db5832432e73b3909fb23b6cc358ce9d62b59c7f5911351b75d838c68fefa936ab3837e63ec6b390efc76b6cd618fb580285d94f7924151b00bd5d066afa99c31b1832d3db1673d0bff77e5ce368fb8812c0a90f2954403e400848233faa9cf6cb2d57c61e33a3e0efa22e4c965d1bb80285e90f5971053b35fd5d162fdae983ab6d67960e66d330baa70e2cc64d0badc225dc0ae941553e20b878365fba6933ebfd12a34ec3c6f06fe26b7c961daeed42a09c7a3c71655e05b86d261fba9986ce3d67830ec673c09af70b69b35d0ebd67f0bc0f7c61152b45bd68467a9accb30b1d07f36b2673b0daf70b69932dbee812f09c7a5971305b658d58269f3f99d6ae5d57c63e06f6b0ffc71b5c8348abed77d5cc5f0901105e75f84d235fafa9831e1d12437e268690ffc25b2cb368cb4d1280a9ba6c11f56e60f828363ada7cf6db3d42f61e36a3c0dad26b7ca62d1b8d4235e91a1c34152e0"); // VM call; return arity not inferred here
    var call_83 = VM_00012(call_82); // VM call; return arity not inferred here
    v6 = call_83;
    var call_86 = VM_00003("088e8266fffc9f6ae1d32a61e3663906fe26e4c837d9ecdd7d07c6a0954154b75cd18c32fdfdcc39be837963e13a680cf924b0c863d1bbd27d5a92f4921455e10cd58735f2fdc868e6852d37ed3a690da926b39d37d8ecd27f0695a7941000e00b878661f8f99c3db6d92d61e26e6e0cf527b59d368cbcd72e59c1a49b1f04b35cd68432f8af996ce6d42530b069330faf2de3ca37d1e8dd295c94af944352ed5c8fd532f3a79b6bb7d57e3db03b380df826b89b61dfbadc220e94a1c61356b60cd5d065adad9c3ab2d42967e23b3c0bf526e3cc64dab9d37e0f94a09b1609e00c8f8769aefec831b1877c33e46f3b5afa73e1c766dfecdc780e90f4901e51ed01838069aef9c96bb6d32a63ec6f3f07af24b99e64d8b5817808c0a49b1406b10d80d135aeaacf6dbf822d60ed6b6c0bff26b4c832dbeb867d0893a2914309b05cd1d664a8a8c96ce4d92f35e3663809af71b89b618db482785dc0a6901408e558838163fbfecc68e4d67c32b73c695cad73e3cf348becd07f0890f3c01605b40cd28c36f2accf6ab6d02a64b0676c0fa873b09d658ce8872b5e97a7c64406e20883d567a8a8933ee2d17f37b76f330af422b0cd61dde8d67d5e96a5c74202b10f858164adfd9b31bf837c63ed393207af23e49c638cbed22a0e96f4911154b45f8e8634f2fe9d6fe6877f3ce6696e0efd2cb99e61daec872c0fc2a69b1355e6"); // VM call; return arity not inferred here
    var call_87 = VM_00012(call_86); // VM call; return arity not inferred here
    v7 = call_87;
    v8 = new System.UInt32[64];
    v8[0] = 1;
    var call_100 = VM_00013(v5, v7, v6, 230750563); // VM call; return arity not inferred here
    v9 = call_100;
    v10 = v9;
    v3 = 0;
    goto L117;   // 117
L107:
    var call_111 = VM_00013(v10, v10, v6, 230750563); // VM call; return arity not inferred here
    v10 = call_111;
    v3 = (v3 + 1);
L117:
    v14 = (v3 < 16);
    if (v14) goto L107;
    var call_127 = VM_00013(v10, v9, v6, 230750563); // VM call; return arity not inferred here
    v10 = call_127;
    var call_133 = VM_00013(v10, v8, v6, 230750563); // VM call; return arity not inferred here
    v11 = call_133;
    var call_136 = VM_00014(v11); // VM call; return arity not inferred here
    v12 = call_136;
    var call_139 = VM_00009(v12); // VM call; return arity not inferred here
    v13 = call_139;
    goto L142;   // 142
L142:
return v13;
