// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00010(VmState vm) {
  L00000: vm.StackSpace(0x92, 983045);
  L00001: vm.Ldc_I4(0x8F, 256);
  L00002: vm.Newarr(0x59, 15); // type[15] = System.Byte, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00003: vm.Stloc(0x24, 0);
  L00004: vm.Ldloc(0x48, 0);
  L00005: vm.Ldc_I4(0x8F, 0);
  L00006: vm.Ldc_I4(0x8F, 0);
  L00007: vm.Stelem_I1(0x71, 0);
  L00008: vm.Ldloc(0x48, 0);
  L00009: vm.Ldc_I4(0x8F, 1);
  L00010: vm.Ldc_I4(0x8F, 2);
  L00011: vm.Stelem_I1(0x71, 0);
  L00012: vm.Ldc_I4(0x8F, 253);
  L00013: vm.Ldarg(0xA4, 0);
  L00014: vm.Ldlen(0x8B, 0);
  L00015: vm.Conv_I4(0x45, 0);
  L00016: vm.Sub(0x7E, 0);
  L00017: vm.Stloc(0x24, 1);
  L00018: vm.Ldloc(0x48, 1);
  L00019: vm.Newarr(0x59, 15); // type[15] = System.Byte, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00020: vm.Stloc(0x24, 2);
  L00021: vm.Ldarg(0xA4, 1);
  L00022: vm.Ldloc(0x48, 2);
  L00023: vm.CallExtern(0x7A, 131102); // argc=2; method[30] = System.Security.Cryptography.RandomNumberGenerator::GetBytes(System.Byte[])
  L00024: vm.Ldc_I4(0x8F, 0);
  L00025: vm.Stloc(0x24, 3);
  L00026: vm.Br(0x5D, 30); // branch target PC=56; relative
  L00027: vm.Ldloc(0x48, 2);
  L00028: vm.Ldloc(0x48, 3);
  L00029: vm.Ldelem_U1(0x7B, 0);
  L00030: vm.Stloc(0x24, 4);
  L00031: vm.Ldloc(0x48, 4);
  L00032: vm.Ldc_I4(0x8F, 0);
  L00033: vm.Ceq(0xA6, 0);
  L00034: vm.Ldc_I4(0x8F, 0);
  L00035: vm.Ceq(0xA6, 0);
  L00036: vm.Stloc(0x24, 14);
  L00037: vm.Ldloc(0x48, 14);
  L00038: vm.Brtrue(0x7F, 8); // branch target PC=46; relative
  L00039: vm.Ldloc(0x48, 3);
  L00040: vm.Ldc_I4(0x8F, 126);
  L00041: vm.And(0x94, 0);
  L00042: vm.Ldc_I4(0x8F, 1);
  L00043: vm.Or(0x4F, 0);
  L00044: vm.Conv_U1(0x83, 0);
  L00045: vm.Stloc(0x24, 4);
  L00046: vm.Ldloc(0x48, 0);
  L00047: vm.Ldc_I4(0x8F, 2);
  L00048: vm.Ldloc(0x48, 3);
  L00049: vm.Add(0x50, 0);
  L00050: vm.Ldloc(0x48, 4);
  L00051: vm.Stelem_I1(0x71, 0);
  L00052: vm.Ldloc(0x48, 3);
  L00053: vm.Ldc_I4(0x8F, 1);
  L00054: vm.Add(0x50, 0);
  L00055: vm.Stloc(0x24, 3);
  L00056: vm.Ldloc(0x48, 3);
  L00057: vm.Ldloc(0x48, 1);
  L00058: vm.Clt(0x6D, 0);
  L00059: vm.Stloc(0x24, 14);
  L00060: vm.Ldloc(0x48, 14);
  L00061: vm.Brtrue(0x7F, -34); // branch target PC=27; relative
  L00062: vm.Ldloc(0x48, 0);
  L00063: vm.Ldc_I4(0x8F, 2);
  L00064: vm.Ldloc(0x48, 1);
  L00065: vm.Add(0x50, 0);
  L00066: vm.Ldc_I4(0x8F, 0);
  L00067: vm.Stelem_I1(0x71, 0);
  L00068: vm.Ldarg(0xA4, 0);
  L00069: vm.Ldc_I4(0x8F, 0);
  L00070: vm.Ldloc(0x48, 0);
  L00071: vm.Ldc_I4(0x8F, 3);
  L00072: vm.Ldloc(0x48, 1);
  L00073: vm.Add(0x50, 0);
  L00074: vm.Ldarg(0xA4, 0);
  L00075: vm.Ldlen(0x8B, 0);
  L00076: vm.Conv_I4(0x45, 0);
  L00077: vm.CallExtern(0x7A, 327714); // argc=5; method[34] = System.Buffer::BlockCopy(System.Array, System.Int32, System.Array, System.Int32, System.Int32)
  L00078: vm.Ldloc(0x48, 0);
  L00079: vm.Call(0x2D, 65547); // argc=1; VM_00011
  L00080: vm.Stloc(0x24, 5);
  L00081: vm.Ldstr(0x27, 11); // string[11] = "5c83d533aaa99f31b6872e3db2663d0af976b1cd33d9e8dc2b0791a3c71609b40dd38c64feadcf3de6842836b23e6f5daa2ce59b36d0ebd0220b92a2c14108e701d48465fdaac83eb4d07864e16a325bad70e2cf64d0eedc2d0697a3901e54b45bd58564afac983ce3852564b56e6f0cf570b29b378fbfdc2c06c2f5c31408e10ad68c68adaa9c3bb6847867e33b685aad76b5cc61d0b8d3280896a49a1709e75c868d67a9fbcc6db5832432e73b3909fb23b6cc358ce9d62b59c7f5911351b75d838c68fefa936ab3837e63ec6b390efc76b6cd618fb580285d94f7924151b00bd5d066afa99c31b1832d3db1673d0bff77e5ce368fb8812c0a90f2954403e400848233faa9cf6cb2d57c61e33a3e0efa22e4c965d1bb80285e90f5971053b35fd5d162fdae983ab6d67960e66d330baa70e2cc64d0badc225dc0ae941553e20b878365fba6933ebfd12a34ec3c6f06fe26b7c961daeed42a09c7a3c71655e05b86d261fba9986ce3d67830ec673c09af70b69b35d0ebd67f0bc0f7c61152b45bd68467a9accb30b1d07f36b2673b0daf70b69932dbee812f09c7a5971305b658d58269f3f99d6ae5d57c63e06f6b0ffc71b5c8348abed77d5cc5f0901105e75f84d235fafa9831e1d12437e268690ffc25b2cb368cb4d1280a9ba6c11f56e60f828363ada7cf6db3d42f61e36a3c0dad26b7ca62d1b8d4235e91a1c34152e0"
  L00082: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00083: vm.Call(0x2D, 65548); // argc=1; VM_00012
  L00084: vm.Stloc(0x24, 6);
  L00085: vm.Ldstr(0x27, 12); // string[12] = "088e8266fffc9f6ae1d32a61e3663906fe26e4c837d9ecdd7d07c6a0954154b75cd18c32fdfdcc39be837963e13a680cf924b0c863d1bbd27d5a92f4921455e10cd58735f2fdc868e6852d37ed3a690da926b39d37d8ecd27f0695a7941000e00b878661f8f99c3db6d92d61e26e6e0cf527b59d368cbcd72e59c1a49b1f04b35cd68432f8af996ce6d42530b069330faf2de3ca37d1e8dd295c94af944352ed5c8fd532f3a79b6bb7d57e3db03b380df826b89b61dfbadc220e94a1c61356b60cd5d065adad9c3ab2d42967e23b3c0bf526e3cc64dab9d37e0f94a09b1609e00c8f8769aefec831b1877c33e46f3b5afa73e1c766dfecdc780e90f4901e51ed01838069aef9c96bb6d32a63ec6f3f07af24b99e64d8b5817808c0a49b1406b10d80d135aeaacf6dbf822d60ed6b6c0bff26b4c832dbeb867d0893a2914309b05cd1d664a8a8c96ce4d92f35e3663809af71b89b618db482785dc0a6901408e558838163fbfecc68e4d67c32b73c695cad73e3cf348becd07f0890f3c01605b40cd28c36f2accf6ab6d02a64b0676c0fa873b09d658ce8872b5e97a7c64406e20883d567a8a8933ee2d17f37b76f330af422b0cd61dde8d67d5e96a5c74202b10f858164adfd9b31bf837c63ed393207af23e49c638cbed22a0e96f4911154b45f8e8634f2fe9d6fe6877f3ce6696e0efd2cb99e61daec872c0fc2a69b1355e6"
  L00086: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00087: vm.Call(0x2D, 65548); // argc=1; VM_00012
  L00088: vm.Stloc(0x24, 7);
  L00089: vm.Ldc_I4(0x8F, 64);
  L00090: vm.Newarr(0x59, 33); // type[33] = System.UInt32, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00091: vm.Stloc(0x24, 8);
  L00092: vm.Ldloc(0x48, 8);
  L00093: vm.Ldc_I4(0x8F, 0);
  L00094: vm.Ldc_I4(0x8F, 1);
  L00095: vm.Stelem_I4(0x19, 0);
  L00096: vm.Ldloc(0x48, 5);
  L00097: vm.Ldloc(0x48, 7);
  L00098: vm.Ldloc(0x48, 6);
  L00099: vm.Ldc_I4(0x8F, 230750563);
  L00100: vm.Call(0x2D, 262157); // argc=4; VM_00013
  L00101: vm.Stloc(0x24, 9);
  L00102: vm.Ldloc(0x48, 9);
  L00103: vm.Stloc(0x24, 10);
  L00104: vm.Ldc_I4(0x8F, 0);
  L00105: vm.Stloc(0x24, 3);
  L00106: vm.Br(0x5D, 11); // branch target PC=117; relative
  L00107: vm.Ldloc(0x48, 10);
  L00108: vm.Ldloc(0x48, 10);
  L00109: vm.Ldloc(0x48, 6);
  L00110: vm.Ldc_I4(0x8F, 230750563);
  L00111: vm.Call(0x2D, 262157); // argc=4; VM_00013
  L00112: vm.Stloc(0x24, 10);
  L00113: vm.Ldloc(0x48, 3);
  L00114: vm.Ldc_I4(0x8F, 1);
  L00115: vm.Add(0x50, 0);
  L00116: vm.Stloc(0x24, 3);
  L00117: vm.Ldloc(0x48, 3);
  L00118: vm.Ldc_I4(0x8F, 16);
  L00119: vm.Clt(0x6D, 0);
  L00120: vm.Stloc(0x24, 14);
  L00121: vm.Ldloc(0x48, 14);
  L00122: vm.Brtrue(0x7F, -15); // branch target PC=107; relative
  L00123: vm.Ldloc(0x48, 10);
  L00124: vm.Ldloc(0x48, 9);
  L00125: vm.Ldloc(0x48, 6);
  L00126: vm.Ldc_I4(0x8F, 230750563);
  L00127: vm.Call(0x2D, 262157); // argc=4; VM_00013
  L00128: vm.Stloc(0x24, 10);
  L00129: vm.Ldloc(0x48, 10);
  L00130: vm.Ldloc(0x48, 8);
  L00131: vm.Ldloc(0x48, 6);
  L00132: vm.Ldc_I4(0x8F, 230750563);
  L00133: vm.Call(0x2D, 262157); // argc=4; VM_00013
  L00134: vm.Stloc(0x24, 11);
  L00135: vm.Ldloc(0x48, 11);
  L00136: vm.Call(0x2D, 65550); // argc=1; VM_00014
  L00137: vm.Stloc(0x24, 12);
  L00138: vm.Ldloc(0x48, 12);
  L00139: vm.Call(0x2D, 65545); // argc=1; VM_00009
  L00140: vm.Stloc(0x24, 13);
  L00141: vm.Br(0x5D, 1); // branch target PC=142; relative
  L00142: vm.Ldloc(0x48, 13);
  L00143: vm.Ret(0xAD, 1);
}
