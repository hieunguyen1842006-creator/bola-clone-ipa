// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00025(VmState vm) {
  L00000: vm.StackSpace(0x92, 7);
  L00001: vm.Ldarg(0xA4, 0);
  L00002: vm.Ldfld(0xA7, 130); // field[130] = sSkillButtonSprite; declaringType=179
  L00003: vm.Brtrue(0x7F, 378); // branch target PC=381; relative
  L00004: vm.Ldarg(0xA4, 0);
  L00005: vm.Newobj(0x49, 345); // argc=0; method[345] = System.Collections.Generic.Dictionary`2[[System.Int32::.ctor()
  L00006: vm.Dup(0x90, 0);
  L00007: vm.Ldc_I4(0x8F, 0);
  L00008: vm.Newobj(0x49, 346); // argc=0; method[346] = System.Collections.Generic.List`1[[UnityEngine.Sprite::.ctor()
  L00009: vm.Dup(0x90, 0);
  L00010: vm.Ldnull(0x75, 0);
  L00011: vm.CallExtern(0x7A, 131419); // argc=2; method[347] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00012: vm.Dup(0x90, 0);
  L00013: vm.Ldnull(0x75, 0);
  L00014: vm.CallExtern(0x7A, 131420); // argc=2; method[348] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00015: vm.Dup(0x90, 0);
  L00016: vm.Ldnull(0x75, 0);
  L00017: vm.CallExtern(0x7A, 131421); // argc=2; method[349] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00018: vm.Dup(0x90, 0);
  L00019: vm.Ldnull(0x75, 0);
  L00020: vm.CallExtern(0x7A, 131422); // argc=2; method[350] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00021: vm.Dup(0x90, 0);
  L00022: vm.Ldnull(0x75, 0);
  L00023: vm.CallExtern(0x7A, 131423); // argc=2; method[351] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00024: vm.Dup(0x90, 0);
  L00025: vm.Ldnull(0x75, 0);
  L00026: vm.CallExtern(0x7A, 131424); // argc=2; method[352] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00027: vm.Dup(0x90, 0);
  L00028: vm.Ldnull(0x75, 0);
  L00029: vm.CallExtern(0x7A, 131425); // argc=2; method[353] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00030: vm.Dup(0x90, 0);
  L00031: vm.Ldnull(0x75, 0);
  L00032: vm.CallExtern(0x7A, 131426); // argc=2; method[354] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00033: vm.Dup(0x90, 0);
  L00034: vm.Ldnull(0x75, 0);
  L00035: vm.CallExtern(0x7A, 131427); // argc=2; method[355] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00036: vm.Dup(0x90, 0);
  L00037: vm.Ldnull(0x75, 0);
  L00038: vm.CallExtern(0x7A, 131428); // argc=2; method[356] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00039: vm.CallExtern(0x7A, 196965); // argc=3; method[357] = System.Collections.Generic.Dictionary`2[[System.Int32::Add(System.Int32, System.Collections.Generic.List`1[[UnityEngine.Sprite)
  L00040: vm.Dup(0x90, 0);
  L00041: vm.Ldc_I4(0x8F, 1);
  L00042: vm.Newobj(0x49, 346); // argc=0; method[346] = System.Collections.Generic.List`1[[UnityEngine.Sprite::.ctor()
  L00043: vm.Dup(0x90, 0);
  L00044: vm.Ldnull(0x75, 0);
  L00045: vm.CallExtern(0x7A, 131430); // argc=2; method[358] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00046: vm.Dup(0x90, 0);
  L00047: vm.Ldnull(0x75, 0);
  L00048: vm.CallExtern(0x7A, 131431); // argc=2; method[359] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00049: vm.Dup(0x90, 0);
  L00050: vm.Ldnull(0x75, 0);
  L00051: vm.CallExtern(0x7A, 131432); // argc=2; method[360] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00052: vm.Dup(0x90, 0);
  L00053: vm.Ldnull(0x75, 0);
  L00054: vm.CallExtern(0x7A, 131433); // argc=2; method[361] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00055: vm.Dup(0x90, 0);
  L00056: vm.Ldnull(0x75, 0);
  L00057: vm.CallExtern(0x7A, 131434); // argc=2; method[362] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00058: vm.Dup(0x90, 0);
  L00059: vm.Ldnull(0x75, 0);
  L00060: vm.CallExtern(0x7A, 131435); // argc=2; method[363] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00061: vm.Dup(0x90, 0);
  L00062: vm.Ldnull(0x75, 0);
  L00063: vm.CallExtern(0x7A, 131436); // argc=2; method[364] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00064: vm.Dup(0x90, 0);
  L00065: vm.Ldnull(0x75, 0);
  L00066: vm.CallExtern(0x7A, 131437); // argc=2; method[365] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00067: vm.Dup(0x90, 0);
  L00068: vm.Ldnull(0x75, 0);
  L00069: vm.CallExtern(0x7A, 131438); // argc=2; method[366] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00070: vm.Dup(0x90, 0);
  L00071: vm.Ldnull(0x75, 0);
  L00072: vm.CallExtern(0x7A, 131439); // argc=2; method[367] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00073: vm.CallExtern(0x7A, 196976); // argc=3; method[368] = System.Collections.Generic.Dictionary`2[[System.Int32::Add(System.Int32, System.Collections.Generic.List`1[[UnityEngine.Sprite)
  L00074: vm.Dup(0x90, 0);
  L00075: vm.Ldc_I4(0x8F, 2);
  L00076: vm.Newobj(0x49, 346); // argc=0; method[346] = System.Collections.Generic.List`1[[UnityEngine.Sprite::.ctor()
  L00077: vm.Dup(0x90, 0);
  L00078: vm.Ldnull(0x75, 0);
  L00079: vm.CallExtern(0x7A, 131441); // argc=2; method[369] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00080: vm.Dup(0x90, 0);
  L00081: vm.Ldnull(0x75, 0);
  L00082: vm.CallExtern(0x7A, 131442); // argc=2; method[370] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00083: vm.Dup(0x90, 0);
  L00084: vm.Ldnull(0x75, 0);
  L00085: vm.CallExtern(0x7A, 131443); // argc=2; method[371] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00086: vm.Dup(0x90, 0);
  L00087: vm.Ldnull(0x75, 0);
  L00088: vm.CallExtern(0x7A, 131444); // argc=2; method[372] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00089: vm.Dup(0x90, 0);
  L00090: vm.Ldnull(0x75, 0);
  L00091: vm.CallExtern(0x7A, 131445); // argc=2; method[373] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00092: vm.Dup(0x90, 0);
  L00093: vm.Ldnull(0x75, 0);
  L00094: vm.CallExtern(0x7A, 131446); // argc=2; method[374] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00095: vm.Dup(0x90, 0);
  L00096: vm.Ldnull(0x75, 0);
  L00097: vm.CallExtern(0x7A, 131447); // argc=2; method[375] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00098: vm.Dup(0x90, 0);
  L00099: vm.Ldnull(0x75, 0);
  L00100: vm.CallExtern(0x7A, 131448); // argc=2; method[376] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00101: vm.Dup(0x90, 0);
  L00102: vm.Ldnull(0x75, 0);
  L00103: vm.CallExtern(0x7A, 131449); // argc=2; method[377] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00104: vm.Dup(0x90, 0);
  L00105: vm.Ldnull(0x75, 0);
  L00106: vm.CallExtern(0x7A, 131450); // argc=2; method[378] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00107: vm.CallExtern(0x7A, 196987); // argc=3; method[379] = System.Collections.Generic.Dictionary`2[[System.Int32::Add(System.Int32, System.Collections.Generic.List`1[[UnityEngine.Sprite)
  L00108: vm.Dup(0x90, 0);
  L00109: vm.Ldc_I4(0x8F, 3);
  L00110: vm.Newobj(0x49, 346); // argc=0; method[346] = System.Collections.Generic.List`1[[UnityEngine.Sprite::.ctor()
  L00111: vm.Dup(0x90, 0);
  L00112: vm.Ldnull(0x75, 0);
  L00113: vm.CallExtern(0x7A, 131452); // argc=2; method[380] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00114: vm.Dup(0x90, 0);
  L00115: vm.Ldnull(0x75, 0);
  L00116: vm.CallExtern(0x7A, 131453); // argc=2; method[381] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00117: vm.Dup(0x90, 0);
  L00118: vm.Ldnull(0x75, 0);
  L00119: vm.CallExtern(0x7A, 131454); // argc=2; method[382] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00120: vm.Dup(0x90, 0);
  L00121: vm.Ldnull(0x75, 0);
  L00122: vm.CallExtern(0x7A, 131455); // argc=2; method[383] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00123: vm.Dup(0x90, 0);
  L00124: vm.Ldnull(0x75, 0);
  L00125: vm.CallExtern(0x7A, 131456); // argc=2; method[384] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00126: vm.Dup(0x90, 0);
  L00127: vm.Ldnull(0x75, 0);
  L00128: vm.CallExtern(0x7A, 131457); // argc=2; method[385] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00129: vm.Dup(0x90, 0);
  L00130: vm.Ldnull(0x75, 0);
  L00131: vm.CallExtern(0x7A, 131458); // argc=2; method[386] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00132: vm.Dup(0x90, 0);
  L00133: vm.Ldnull(0x75, 0);
  L00134: vm.CallExtern(0x7A, 131459); // argc=2; method[387] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00135: vm.Dup(0x90, 0);
  L00136: vm.Ldnull(0x75, 0);
  L00137: vm.CallExtern(0x7A, 131460); // argc=2; method[388] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00138: vm.Dup(0x90, 0);
  L00139: vm.Ldnull(0x75, 0);
  L00140: vm.CallExtern(0x7A, 131461); // argc=2; method[389] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00141: vm.CallExtern(0x7A, 196998); // argc=3; method[390] = System.Collections.Generic.Dictionary`2[[System.Int32::Add(System.Int32, System.Collections.Generic.List`1[[UnityEngine.Sprite)
  L00142: vm.Dup(0x90, 0);
  L00143: vm.Ldc_I4(0x8F, 13);
  L00144: vm.Newobj(0x49, 346); // argc=0; method[346] = System.Collections.Generic.List`1[[UnityEngine.Sprite::.ctor()
  L00145: vm.Dup(0x90, 0);
  L00146: vm.Ldnull(0x75, 0);
  L00147: vm.CallExtern(0x7A, 131463); // argc=2; method[391] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00148: vm.Dup(0x90, 0);
  L00149: vm.Ldnull(0x75, 0);
  L00150: vm.CallExtern(0x7A, 131464); // argc=2; method[392] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00151: vm.Dup(0x90, 0);
  L00152: vm.Ldnull(0x75, 0);
  L00153: vm.CallExtern(0x7A, 131465); // argc=2; method[393] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00154: vm.Dup(0x90, 0);
  L00155: vm.Ldnull(0x75, 0);
  L00156: vm.CallExtern(0x7A, 131466); // argc=2; method[394] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00157: vm.Dup(0x90, 0);
  L00158: vm.Ldnull(0x75, 0);
  L00159: vm.CallExtern(0x7A, 131467); // argc=2; method[395] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00160: vm.Dup(0x90, 0);
  L00161: vm.Ldnull(0x75, 0);
  L00162: vm.CallExtern(0x7A, 131468); // argc=2; method[396] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00163: vm.Dup(0x90, 0);
  L00164: vm.Ldnull(0x75, 0);
  L00165: vm.CallExtern(0x7A, 131469); // argc=2; method[397] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00166: vm.Dup(0x90, 0);
  L00167: vm.Ldnull(0x75, 0);
  L00168: vm.CallExtern(0x7A, 131470); // argc=2; method[398] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00169: vm.Dup(0x90, 0);
  L00170: vm.Ldnull(0x75, 0);
  L00171: vm.CallExtern(0x7A, 131471); // argc=2; method[399] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00172: vm.Dup(0x90, 0);
  L00173: vm.Ldnull(0x75, 0);
  L00174: vm.CallExtern(0x7A, 131472); // argc=2; method[400] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00175: vm.CallExtern(0x7A, 197009); // argc=3; method[401] = System.Collections.Generic.Dictionary`2[[System.Int32::Add(System.Int32, System.Collections.Generic.List`1[[UnityEngine.Sprite)
  L00176: vm.Dup(0x90, 0);
  L00177: vm.Ldc_I4(0x8F, 4);
  L00178: vm.Newobj(0x49, 346); // argc=0; method[346] = System.Collections.Generic.List`1[[UnityEngine.Sprite::.ctor()
  L00179: vm.Dup(0x90, 0);
  L00180: vm.Ldnull(0x75, 0);
  L00181: vm.CallExtern(0x7A, 131474); // argc=2; method[402] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00182: vm.Dup(0x90, 0);
  L00183: vm.Ldnull(0x75, 0);
  L00184: vm.CallExtern(0x7A, 131475); // argc=2; method[403] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00185: vm.Dup(0x90, 0);
  L00186: vm.Ldnull(0x75, 0);
  L00187: vm.CallExtern(0x7A, 131476); // argc=2; method[404] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00188: vm.Dup(0x90, 0);
  L00189: vm.Ldnull(0x75, 0);
  L00190: vm.CallExtern(0x7A, 131477); // argc=2; method[405] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00191: vm.Dup(0x90, 0);
  L00192: vm.Ldnull(0x75, 0);
  L00193: vm.CallExtern(0x7A, 131478); // argc=2; method[406] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00194: vm.Dup(0x90, 0);
  L00195: vm.Ldnull(0x75, 0);
  L00196: vm.CallExtern(0x7A, 131479); // argc=2; method[407] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00197: vm.Dup(0x90, 0);
  L00198: vm.Ldnull(0x75, 0);
  L00199: vm.CallExtern(0x7A, 131480); // argc=2; method[408] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00200: vm.Dup(0x90, 0);
  L00201: vm.Ldnull(0x75, 0);
  L00202: vm.CallExtern(0x7A, 131481); // argc=2; method[409] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00203: vm.Dup(0x90, 0);
  L00204: vm.Ldnull(0x75, 0);
  L00205: vm.CallExtern(0x7A, 131482); // argc=2; method[410] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00206: vm.Dup(0x90, 0);
  L00207: vm.Ldnull(0x75, 0);
  L00208: vm.CallExtern(0x7A, 131483); // argc=2; method[411] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00209: vm.CallExtern(0x7A, 197020); // argc=3; method[412] = System.Collections.Generic.Dictionary`2[[System.Int32::Add(System.Int32, System.Collections.Generic.List`1[[UnityEngine.Sprite)
  L00210: vm.Dup(0x90, 0);
  L00211: vm.Ldc_I4(0x8F, 5);
  L00212: vm.Newobj(0x49, 346); // argc=0; method[346] = System.Collections.Generic.List`1[[UnityEngine.Sprite::.ctor()
  L00213: vm.Dup(0x90, 0);
  L00214: vm.Ldnull(0x75, 0);
  L00215: vm.CallExtern(0x7A, 131485); // argc=2; method[413] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00216: vm.Dup(0x90, 0);
  L00217: vm.Ldnull(0x75, 0);
  L00218: vm.CallExtern(0x7A, 131486); // argc=2; method[414] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00219: vm.Dup(0x90, 0);
  L00220: vm.Ldnull(0x75, 0);
  L00221: vm.CallExtern(0x7A, 131487); // argc=2; method[415] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00222: vm.Dup(0x90, 0);
  L00223: vm.Ldnull(0x75, 0);
  L00224: vm.CallExtern(0x7A, 131488); // argc=2; method[416] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00225: vm.Dup(0x90, 0);
  L00226: vm.Ldnull(0x75, 0);
  L00227: vm.CallExtern(0x7A, 131489); // argc=2; method[417] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00228: vm.Dup(0x90, 0);
  L00229: vm.Ldnull(0x75, 0);
  L00230: vm.CallExtern(0x7A, 131490); // argc=2; method[418] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00231: vm.Dup(0x90, 0);
  L00232: vm.Ldnull(0x75, 0);
  L00233: vm.CallExtern(0x7A, 131491); // argc=2; method[419] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00234: vm.Dup(0x90, 0);
  L00235: vm.Ldnull(0x75, 0);
  L00236: vm.CallExtern(0x7A, 131492); // argc=2; method[420] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00237: vm.Dup(0x90, 0);
  L00238: vm.Ldnull(0x75, 0);
  L00239: vm.CallExtern(0x7A, 131493); // argc=2; method[421] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00240: vm.Dup(0x90, 0);
  L00241: vm.Ldnull(0x75, 0);
  L00242: vm.CallExtern(0x7A, 131494); // argc=2; method[422] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00243: vm.CallExtern(0x7A, 197031); // argc=3; method[423] = System.Collections.Generic.Dictionary`2[[System.Int32::Add(System.Int32, System.Collections.Generic.List`1[[UnityEngine.Sprite)
  L00244: vm.Dup(0x90, 0);
  L00245: vm.Ldc_I4(0x8F, 6);
  L00246: vm.Newobj(0x49, 346); // argc=0; method[346] = System.Collections.Generic.List`1[[UnityEngine.Sprite::.ctor()
  L00247: vm.Dup(0x90, 0);
  L00248: vm.Ldnull(0x75, 0);
  L00249: vm.CallExtern(0x7A, 131496); // argc=2; method[424] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00250: vm.Dup(0x90, 0);
  L00251: vm.Ldnull(0x75, 0);
  L00252: vm.CallExtern(0x7A, 131497); // argc=2; method[425] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00253: vm.Dup(0x90, 0);
  L00254: vm.Ldnull(0x75, 0);
  L00255: vm.CallExtern(0x7A, 131498); // argc=2; method[426] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00256: vm.Dup(0x90, 0);
  L00257: vm.Ldnull(0x75, 0);
  L00258: vm.CallExtern(0x7A, 131499); // argc=2; method[427] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00259: vm.Dup(0x90, 0);
  L00260: vm.Ldnull(0x75, 0);
  L00261: vm.CallExtern(0x7A, 131500); // argc=2; method[428] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00262: vm.Dup(0x90, 0);
  L00263: vm.Ldnull(0x75, 0);
  L00264: vm.CallExtern(0x7A, 131501); // argc=2; method[429] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00265: vm.Dup(0x90, 0);
  L00266: vm.Ldnull(0x75, 0);
  L00267: vm.CallExtern(0x7A, 131502); // argc=2; method[430] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00268: vm.Dup(0x90, 0);
  L00269: vm.Ldnull(0x75, 0);
  L00270: vm.CallExtern(0x7A, 131503); // argc=2; method[431] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00271: vm.Dup(0x90, 0);
  L00272: vm.Ldnull(0x75, 0);
  L00273: vm.CallExtern(0x7A, 131504); // argc=2; method[432] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00274: vm.Dup(0x90, 0);
  L00275: vm.Ldnull(0x75, 0);
  L00276: vm.CallExtern(0x7A, 131505); // argc=2; method[433] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00277: vm.CallExtern(0x7A, 197042); // argc=3; method[434] = System.Collections.Generic.Dictionary`2[[System.Int32::Add(System.Int32, System.Collections.Generic.List`1[[UnityEngine.Sprite)
  L00278: vm.Dup(0x90, 0);
  L00279: vm.Ldc_I4(0x8F, 9);
  L00280: vm.Newobj(0x49, 346); // argc=0; method[346] = System.Collections.Generic.List`1[[UnityEngine.Sprite::.ctor()
  L00281: vm.Dup(0x90, 0);
  L00282: vm.Ldnull(0x75, 0);
  L00283: vm.CallExtern(0x7A, 131507); // argc=2; method[435] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00284: vm.Dup(0x90, 0);
  L00285: vm.Ldnull(0x75, 0);
  L00286: vm.CallExtern(0x7A, 131508); // argc=2; method[436] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00287: vm.Dup(0x90, 0);
  L00288: vm.Ldnull(0x75, 0);
  L00289: vm.CallExtern(0x7A, 131509); // argc=2; method[437] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00290: vm.Dup(0x90, 0);
  L00291: vm.Ldnull(0x75, 0);
  L00292: vm.CallExtern(0x7A, 131510); // argc=2; method[438] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00293: vm.Dup(0x90, 0);
  L00294: vm.Ldnull(0x75, 0);
  L00295: vm.CallExtern(0x7A, 131511); // argc=2; method[439] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00296: vm.Dup(0x90, 0);
  L00297: vm.Ldnull(0x75, 0);
  L00298: vm.CallExtern(0x7A, 131512); // argc=2; method[440] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00299: vm.Dup(0x90, 0);
  L00300: vm.Ldnull(0x75, 0);
  L00301: vm.CallExtern(0x7A, 131513); // argc=2; method[441] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00302: vm.Dup(0x90, 0);
  L00303: vm.Ldnull(0x75, 0);
  L00304: vm.CallExtern(0x7A, 131514); // argc=2; method[442] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00305: vm.Dup(0x90, 0);
  L00306: vm.Ldnull(0x75, 0);
  L00307: vm.CallExtern(0x7A, 131515); // argc=2; method[443] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00308: vm.Dup(0x90, 0);
  L00309: vm.Ldnull(0x75, 0);
  L00310: vm.CallExtern(0x7A, 131516); // argc=2; method[444] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00311: vm.CallExtern(0x7A, 197053); // argc=3; method[445] = System.Collections.Generic.Dictionary`2[[System.Int32::Add(System.Int32, System.Collections.Generic.List`1[[UnityEngine.Sprite)
  L00312: vm.Dup(0x90, 0);
  L00313: vm.Ldc_I4(0x8F, 11);
  L00314: vm.Newobj(0x49, 346); // argc=0; method[346] = System.Collections.Generic.List`1[[UnityEngine.Sprite::.ctor()
  L00315: vm.Dup(0x90, 0);
  L00316: vm.Ldnull(0x75, 0);
  L00317: vm.CallExtern(0x7A, 131518); // argc=2; method[446] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00318: vm.Dup(0x90, 0);
  L00319: vm.Ldnull(0x75, 0);
  L00320: vm.CallExtern(0x7A, 131519); // argc=2; method[447] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00321: vm.Dup(0x90, 0);
  L00322: vm.Ldnull(0x75, 0);
  L00323: vm.CallExtern(0x7A, 131520); // argc=2; method[448] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00324: vm.Dup(0x90, 0);
  L00325: vm.Ldnull(0x75, 0);
  L00326: vm.CallExtern(0x7A, 131521); // argc=2; method[449] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00327: vm.Dup(0x90, 0);
  L00328: vm.Ldnull(0x75, 0);
  L00329: vm.CallExtern(0x7A, 131522); // argc=2; method[450] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00330: vm.Dup(0x90, 0);
  L00331: vm.Ldnull(0x75, 0);
  L00332: vm.CallExtern(0x7A, 131523); // argc=2; method[451] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00333: vm.Dup(0x90, 0);
  L00334: vm.Ldnull(0x75, 0);
  L00335: vm.CallExtern(0x7A, 131524); // argc=2; method[452] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00336: vm.Dup(0x90, 0);
  L00337: vm.Ldnull(0x75, 0);
  L00338: vm.CallExtern(0x7A, 131525); // argc=2; method[453] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00339: vm.Dup(0x90, 0);
  L00340: vm.Ldnull(0x75, 0);
  L00341: vm.CallExtern(0x7A, 131526); // argc=2; method[454] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00342: vm.Dup(0x90, 0);
  L00343: vm.Ldnull(0x75, 0);
  L00344: vm.CallExtern(0x7A, 131527); // argc=2; method[455] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00345: vm.CallExtern(0x7A, 197064); // argc=3; method[456] = System.Collections.Generic.Dictionary`2[[System.Int32::Add(System.Int32, System.Collections.Generic.List`1[[UnityEngine.Sprite)
  L00346: vm.Dup(0x90, 0);
  L00347: vm.Ldc_I4(0x8F, 15);
  L00348: vm.Newobj(0x49, 346); // argc=0; method[346] = System.Collections.Generic.List`1[[UnityEngine.Sprite::.ctor()
  L00349: vm.Dup(0x90, 0);
  L00350: vm.Ldnull(0x75, 0);
  L00351: vm.CallExtern(0x7A, 131529); // argc=2; method[457] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00352: vm.Dup(0x90, 0);
  L00353: vm.Ldnull(0x75, 0);
  L00354: vm.CallExtern(0x7A, 131530); // argc=2; method[458] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00355: vm.Dup(0x90, 0);
  L00356: vm.Ldnull(0x75, 0);
  L00357: vm.CallExtern(0x7A, 131531); // argc=2; method[459] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00358: vm.Dup(0x90, 0);
  L00359: vm.Ldnull(0x75, 0);
  L00360: vm.CallExtern(0x7A, 131532); // argc=2; method[460] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00361: vm.Dup(0x90, 0);
  L00362: vm.Ldnull(0x75, 0);
  L00363: vm.CallExtern(0x7A, 131533); // argc=2; method[461] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00364: vm.Dup(0x90, 0);
  L00365: vm.Ldnull(0x75, 0);
  L00366: vm.CallExtern(0x7A, 131534); // argc=2; method[462] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00367: vm.Dup(0x90, 0);
  L00368: vm.Ldnull(0x75, 0);
  L00369: vm.CallExtern(0x7A, 131535); // argc=2; method[463] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00370: vm.Dup(0x90, 0);
  L00371: vm.Ldnull(0x75, 0);
  L00372: vm.CallExtern(0x7A, 131536); // argc=2; method[464] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00373: vm.Dup(0x90, 0);
  L00374: vm.Ldnull(0x75, 0);
  L00375: vm.CallExtern(0x7A, 131537); // argc=2; method[465] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00376: vm.Dup(0x90, 0);
  L00377: vm.Ldnull(0x75, 0);
  L00378: vm.CallExtern(0x7A, 131538); // argc=2; method[466] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00379: vm.CallExtern(0x7A, 197075); // argc=3; method[467] = System.Collections.Generic.Dictionary`2[[System.Int32::Add(System.Int32, System.Collections.Generic.List`1[[UnityEngine.Sprite)
  L00380: vm.Stfld(0x4B, 130); // field[130] = sSkillButtonSprite; declaringType=179
  L00381: vm.Ldarg(0xA4, 0);
  L00382: vm.Ldfld(0xA7, 131); // field[131] = sAttackButtonSprite; declaringType=179
  L00383: vm.Brtrue(0x7F, 44); // branch target PC=427; relative
  L00384: vm.Ldarg(0xA4, 0);
  L00385: vm.Newobj(0x49, 345); // argc=0; method[345] = System.Collections.Generic.Dictionary`2[[System.Int32::.ctor()
  L00386: vm.Dup(0x90, 0);
  L00387: vm.Ldc_I4(0x8F, 8);
  L00388: vm.Newobj(0x49, 346); // argc=0; method[346] = System.Collections.Generic.List`1[[UnityEngine.Sprite::.ctor()
  L00389: vm.Dup(0x90, 0);
  L00390: vm.Ldnull(0x75, 0);
  L00391: vm.CallExtern(0x7A, 131540); // argc=2; method[468] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00392: vm.Dup(0x90, 0);
  L00393: vm.Ldnull(0x75, 0);
  L00394: vm.CallExtern(0x7A, 131541); // argc=2; method[469] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00395: vm.CallExtern(0x7A, 197078); // argc=3; method[470] = System.Collections.Generic.Dictionary`2[[System.Int32::Add(System.Int32, System.Collections.Generic.List`1[[UnityEngine.Sprite)
  L00396: vm.Dup(0x90, 0);
  L00397: vm.Ldc_I4(0x8F, 15);
  L00398: vm.Newobj(0x49, 346); // argc=0; method[346] = System.Collections.Generic.List`1[[UnityEngine.Sprite::.ctor()
  L00399: vm.Dup(0x90, 0);
  L00400: vm.Ldnull(0x75, 0);
  L00401: vm.CallExtern(0x7A, 131543); // argc=2; method[471] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00402: vm.Dup(0x90, 0);
  L00403: vm.Ldnull(0x75, 0);
  L00404: vm.CallExtern(0x7A, 131544); // argc=2; method[472] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00405: vm.CallExtern(0x7A, 197081); // argc=3; method[473] = System.Collections.Generic.Dictionary`2[[System.Int32::Add(System.Int32, System.Collections.Generic.List`1[[UnityEngine.Sprite)
  L00406: vm.Dup(0x90, 0);
  L00407: vm.Ldc_I4(0x8F, 16);
  L00408: vm.Newobj(0x49, 346); // argc=0; method[346] = System.Collections.Generic.List`1[[UnityEngine.Sprite::.ctor()
  L00409: vm.Dup(0x90, 0);
  L00410: vm.Ldnull(0x75, 0);
  L00411: vm.CallExtern(0x7A, 131546); // argc=2; method[474] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00412: vm.Dup(0x90, 0);
  L00413: vm.Ldnull(0x75, 0);
  L00414: vm.CallExtern(0x7A, 131547); // argc=2; method[475] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00415: vm.CallExtern(0x7A, 197084); // argc=3; method[476] = System.Collections.Generic.Dictionary`2[[System.Int32::Add(System.Int32, System.Collections.Generic.List`1[[UnityEngine.Sprite)
  L00416: vm.Dup(0x90, 0);
  L00417: vm.Ldc_I4(0x8F, 18);
  L00418: vm.Newobj(0x49, 346); // argc=0; method[346] = System.Collections.Generic.List`1[[UnityEngine.Sprite::.ctor()
  L00419: vm.Dup(0x90, 0);
  L00420: vm.Ldnull(0x75, 0);
  L00421: vm.CallExtern(0x7A, 131549); // argc=2; method[477] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00422: vm.Dup(0x90, 0);
  L00423: vm.Ldnull(0x75, 0);
  L00424: vm.CallExtern(0x7A, 131550); // argc=2; method[478] = System.Collections.Generic.List`1[[UnityEngine.Sprite::Add(UnityEngine.Sprite)
  L00425: vm.CallExtern(0x7A, 197087); // argc=3; method[479] = System.Collections.Generic.Dictionary`2[[System.Int32::Add(System.Int32, System.Collections.Generic.List`1[[UnityEngine.Sprite)
  L00426: vm.Stfld(0x4B, 131); // field[131] = sAttackButtonSprite; declaringType=179
  L00427: vm.Ldarg(0xA4, 0);
  L00428: vm.Ldc_I4(0x8F, 2);
  L00429: vm.Newarr(0x59, 182); // type[182] = UnityEngine.Sprite, UnityEngine.CoreModule, Version=0.0.0.0, Culture=neutral, PublicKeyToken=null
  L00430: vm.Stfld(0x4B, 132); // field[132] = sShopEntranceSprite; declaringType=179
  L00431: vm.Ret(0xAD, 0);
}
