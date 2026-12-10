// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00024(VmState vm) {
  L00000: vm.StackSpace(0x92, 7);
  L00001: vm.Ldarg(0xA4, 0);
  L00002: vm.Ldfld(0xA7, 126); // field[126] = sSkillButtonSpriteName; declaringType=179
  L00003: vm.Brtrue(0x7F, 213); // branch target PC=216; relative
  L00004: vm.Ldarg(0xA4, 0);
  L00005: vm.Newobj(0x49, 261); // argc=0; method[261] = System.Collections.Generic.Dictionary`2[[System.Int32::.ctor()
  L00006: vm.Dup(0x90, 0);
  L00007: vm.Ldc_I4(0x8F, 0);
  L00008: vm.Newobj(0x49, 262); // argc=0; method[262] = System.Collections.Generic.List`1[[System.String::.ctor()
  L00009: vm.Dup(0x90, 0);
  L00010: vm.Ldstr(0x27, 84); // string[84] = "CustomJoyStick_AttackBtn"
  L00011: vm.CallExtern(0x7A, 131335); // argc=2; method[263] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00012: vm.Dup(0x90, 0);
  L00013: vm.Ldstr(0x27, 30); // string[30] = ""
  L00014: vm.CallExtern(0x7A, 131336); // argc=2; method[264] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00015: vm.Dup(0x90, 0);
  L00016: vm.Ldstr(0x27, 30); // string[30] = ""
  L00017: vm.CallExtern(0x7A, 131337); // argc=2; method[265] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00018: vm.Dup(0x90, 0);
  L00019: vm.Ldstr(0x27, 30); // string[30] = ""
  L00020: vm.CallExtern(0x7A, 131338); // argc=2; method[266] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00021: vm.Dup(0x90, 0);
  L00022: vm.Ldstr(0x27, 30); // string[30] = ""
  L00023: vm.CallExtern(0x7A, 131339); // argc=2; method[267] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00024: vm.CallExtern(0x7A, 196876); // argc=3; method[268] = System.Collections.Generic.Dictionary`2[[System.Int32::Add(System.Int32, System.Collections.Generic.List`1[[System.String)
  L00025: vm.Dup(0x90, 0);
  L00026: vm.Ldc_I4(0x8F, 1);
  L00027: vm.Newobj(0x49, 262); // argc=0; method[262] = System.Collections.Generic.List`1[[System.String::.ctor()
  L00028: vm.Dup(0x90, 0);
  L00029: vm.Ldstr(0x27, 30); // string[30] = ""
  L00030: vm.CallExtern(0x7A, 131341); // argc=2; method[269] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00031: vm.Dup(0x90, 0);
  L00032: vm.Ldstr(0x27, 30); // string[30] = ""
  L00033: vm.CallExtern(0x7A, 131342); // argc=2; method[270] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00034: vm.Dup(0x90, 0);
  L00035: vm.Ldstr(0x27, 85); // string[85] = "CustomJoyStick_Skill_FrameBg_Six"
  L00036: vm.CallExtern(0x7A, 131343); // argc=2; method[271] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00037: vm.Dup(0x90, 0);
  L00038: vm.Ldstr(0x27, 85); // string[85] = "CustomJoyStick_Skill_FrameBg_Six"
  L00039: vm.CallExtern(0x7A, 131344); // argc=2; method[272] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00040: vm.Dup(0x90, 0);
  L00041: vm.Ldstr(0x27, 86); // string[86] = "CustomJoyStick_Skill_Projress_Small_{0}"
  L00042: vm.CallExtern(0x7A, 131345); // argc=2; method[273] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00043: vm.CallExtern(0x7A, 196882); // argc=3; method[274] = System.Collections.Generic.Dictionary`2[[System.Int32::Add(System.Int32, System.Collections.Generic.List`1[[System.String)
  L00044: vm.Dup(0x90, 0);
  L00045: vm.Ldc_I4(0x8F, 2);
  L00046: vm.Newobj(0x49, 262); // argc=0; method[262] = System.Collections.Generic.List`1[[System.String::.ctor()
  L00047: vm.Dup(0x90, 0);
  L00048: vm.Ldstr(0x27, 30); // string[30] = ""
  L00049: vm.CallExtern(0x7A, 131347); // argc=2; method[275] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00050: vm.Dup(0x90, 0);
  L00051: vm.Ldstr(0x27, 30); // string[30] = ""
  L00052: vm.CallExtern(0x7A, 131348); // argc=2; method[276] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00053: vm.Dup(0x90, 0);
  L00054: vm.Ldstr(0x27, 85); // string[85] = "CustomJoyStick_Skill_FrameBg_Six"
  L00055: vm.CallExtern(0x7A, 131349); // argc=2; method[277] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00056: vm.Dup(0x90, 0);
  L00057: vm.Ldstr(0x27, 85); // string[85] = "CustomJoyStick_Skill_FrameBg_Six"
  L00058: vm.CallExtern(0x7A, 131350); // argc=2; method[278] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00059: vm.Dup(0x90, 0);
  L00060: vm.Ldstr(0x27, 86); // string[86] = "CustomJoyStick_Skill_Projress_Small_{0}"
  L00061: vm.CallExtern(0x7A, 131351); // argc=2; method[279] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00062: vm.CallExtern(0x7A, 196888); // argc=3; method[280] = System.Collections.Generic.Dictionary`2[[System.Int32::Add(System.Int32, System.Collections.Generic.List`1[[System.String)
  L00063: vm.Dup(0x90, 0);
  L00064: vm.Ldc_I4(0x8F, 3);
  L00065: vm.Newobj(0x49, 262); // argc=0; method[262] = System.Collections.Generic.List`1[[System.String::.ctor()
  L00066: vm.Dup(0x90, 0);
  L00067: vm.Ldstr(0x27, 30); // string[30] = ""
  L00068: vm.CallExtern(0x7A, 131353); // argc=2; method[281] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00069: vm.Dup(0x90, 0);
  L00070: vm.Ldstr(0x27, 30); // string[30] = ""
  L00071: vm.CallExtern(0x7A, 131354); // argc=2; method[282] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00072: vm.Dup(0x90, 0);
  L00073: vm.Ldstr(0x27, 87); // string[87] = "CustomJoyStick_Skill_FrameBg_xi"
  L00074: vm.CallExtern(0x7A, 131355); // argc=2; method[283] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00075: vm.Dup(0x90, 0);
  L00076: vm.Ldstr(0x27, 30); // string[30] = ""
  L00077: vm.CallExtern(0x7A, 131356); // argc=2; method[284] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00078: vm.Dup(0x90, 0);
  L00079: vm.Ldstr(0x27, 88); // string[88] = "CustomJoyStick_Skill_Projress_Big_{0}"
  L00080: vm.CallExtern(0x7A, 131357); // argc=2; method[285] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00081: vm.CallExtern(0x7A, 196894); // argc=3; method[286] = System.Collections.Generic.Dictionary`2[[System.Int32::Add(System.Int32, System.Collections.Generic.List`1[[System.String)
  L00082: vm.Dup(0x90, 0);
  L00083: vm.Ldc_I4(0x8F, 13);
  L00084: vm.Newobj(0x49, 262); // argc=0; method[262] = System.Collections.Generic.List`1[[System.String::.ctor()
  L00085: vm.Dup(0x90, 0);
  L00086: vm.Ldstr(0x27, 30); // string[30] = ""
  L00087: vm.CallExtern(0x7A, 131359); // argc=2; method[287] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00088: vm.Dup(0x90, 0);
  L00089: vm.Ldstr(0x27, 30); // string[30] = ""
  L00090: vm.CallExtern(0x7A, 131360); // argc=2; method[288] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00091: vm.Dup(0x90, 0);
  L00092: vm.Ldstr(0x27, 87); // string[87] = "CustomJoyStick_Skill_FrameBg_xi"
  L00093: vm.CallExtern(0x7A, 131361); // argc=2; method[289] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00094: vm.Dup(0x90, 0);
  L00095: vm.Ldstr(0x27, 30); // string[30] = ""
  L00096: vm.CallExtern(0x7A, 131362); // argc=2; method[290] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00097: vm.Dup(0x90, 0);
  L00098: vm.Ldstr(0x27, 88); // string[88] = "CustomJoyStick_Skill_Projress_Big_{0}"
  L00099: vm.CallExtern(0x7A, 131363); // argc=2; method[291] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00100: vm.CallExtern(0x7A, 196900); // argc=3; method[292] = System.Collections.Generic.Dictionary`2[[System.Int32::Add(System.Int32, System.Collections.Generic.List`1[[System.String)
  L00101: vm.Dup(0x90, 0);
  L00102: vm.Ldc_I4(0x8F, 4);
  L00103: vm.Newobj(0x49, 262); // argc=0; method[262] = System.Collections.Generic.List`1[[System.String::.ctor()
  L00104: vm.Dup(0x90, 0);
  L00105: vm.Ldstr(0x27, 30); // string[30] = ""
  L00106: vm.CallExtern(0x7A, 131365); // argc=2; method[293] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00107: vm.Dup(0x90, 0);
  L00108: vm.Ldstr(0x27, 89); // string[89] = "CustomJoyStick_Skill_FrameBg"
  L00109: vm.CallExtern(0x7A, 131366); // argc=2; method[294] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00110: vm.Dup(0x90, 0);
  L00111: vm.Ldstr(0x27, 30); // string[30] = ""
  L00112: vm.CallExtern(0x7A, 131367); // argc=2; method[295] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00113: vm.Dup(0x90, 0);
  L00114: vm.Ldstr(0x27, 30); // string[30] = ""
  L00115: vm.CallExtern(0x7A, 131368); // argc=2; method[296] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00116: vm.Dup(0x90, 0);
  L00117: vm.Ldstr(0x27, 30); // string[30] = ""
  L00118: vm.CallExtern(0x7A, 131369); // argc=2; method[297] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00119: vm.CallExtern(0x7A, 196906); // argc=3; method[298] = System.Collections.Generic.Dictionary`2[[System.Int32::Add(System.Int32, System.Collections.Generic.List`1[[System.String)
  L00120: vm.Dup(0x90, 0);
  L00121: vm.Ldc_I4(0x8F, 5);
  L00122: vm.Newobj(0x49, 262); // argc=0; method[262] = System.Collections.Generic.List`1[[System.String::.ctor()
  L00123: vm.Dup(0x90, 0);
  L00124: vm.Ldstr(0x27, 30); // string[30] = ""
  L00125: vm.CallExtern(0x7A, 131371); // argc=2; method[299] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00126: vm.Dup(0x90, 0);
  L00127: vm.Ldstr(0x27, 89); // string[89] = "CustomJoyStick_Skill_FrameBg"
  L00128: vm.CallExtern(0x7A, 131372); // argc=2; method[300] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00129: vm.Dup(0x90, 0);
  L00130: vm.Ldstr(0x27, 30); // string[30] = ""
  L00131: vm.CallExtern(0x7A, 131373); // argc=2; method[301] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00132: vm.Dup(0x90, 0);
  L00133: vm.Ldstr(0x27, 30); // string[30] = ""
  L00134: vm.CallExtern(0x7A, 131374); // argc=2; method[302] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00135: vm.Dup(0x90, 0);
  L00136: vm.Ldstr(0x27, 30); // string[30] = ""
  L00137: vm.CallExtern(0x7A, 131375); // argc=2; method[303] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00138: vm.CallExtern(0x7A, 196912); // argc=3; method[304] = System.Collections.Generic.Dictionary`2[[System.Int32::Add(System.Int32, System.Collections.Generic.List`1[[System.String)
  L00139: vm.Dup(0x90, 0);
  L00140: vm.Ldc_I4(0x8F, 6);
  L00141: vm.Newobj(0x49, 262); // argc=0; method[262] = System.Collections.Generic.List`1[[System.String::.ctor()
  L00142: vm.Dup(0x90, 0);
  L00143: vm.Ldstr(0x27, 30); // string[30] = ""
  L00144: vm.CallExtern(0x7A, 131377); // argc=2; method[305] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00145: vm.Dup(0x90, 0);
  L00146: vm.Ldstr(0x27, 89); // string[89] = "CustomJoyStick_Skill_FrameBg"
  L00147: vm.CallExtern(0x7A, 131378); // argc=2; method[306] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00148: vm.Dup(0x90, 0);
  L00149: vm.Ldstr(0x27, 30); // string[30] = ""
  L00150: vm.CallExtern(0x7A, 131379); // argc=2; method[307] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00151: vm.Dup(0x90, 0);
  L00152: vm.Ldstr(0x27, 30); // string[30] = ""
  L00153: vm.CallExtern(0x7A, 131380); // argc=2; method[308] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00154: vm.Dup(0x90, 0);
  L00155: vm.Ldstr(0x27, 30); // string[30] = ""
  L00156: vm.CallExtern(0x7A, 131381); // argc=2; method[309] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00157: vm.CallExtern(0x7A, 196918); // argc=3; method[310] = System.Collections.Generic.Dictionary`2[[System.Int32::Add(System.Int32, System.Collections.Generic.List`1[[System.String)
  L00158: vm.Dup(0x90, 0);
  L00159: vm.Ldc_I4(0x8F, 9);
  L00160: vm.Newobj(0x49, 262); // argc=0; method[262] = System.Collections.Generic.List`1[[System.String::.ctor()
  L00161: vm.Dup(0x90, 0);
  L00162: vm.Ldstr(0x27, 30); // string[30] = ""
  L00163: vm.CallExtern(0x7A, 131383); // argc=2; method[311] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00164: vm.Dup(0x90, 0);
  L00165: vm.Ldstr(0x27, 89); // string[89] = "CustomJoyStick_Skill_FrameBg"
  L00166: vm.CallExtern(0x7A, 131384); // argc=2; method[312] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00167: vm.Dup(0x90, 0);
  L00168: vm.Ldstr(0x27, 30); // string[30] = ""
  L00169: vm.CallExtern(0x7A, 131385); // argc=2; method[313] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00170: vm.Dup(0x90, 0);
  L00171: vm.Ldstr(0x27, 30); // string[30] = ""
  L00172: vm.CallExtern(0x7A, 131386); // argc=2; method[314] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00173: vm.Dup(0x90, 0);
  L00174: vm.Ldstr(0x27, 30); // string[30] = ""
  L00175: vm.CallExtern(0x7A, 131387); // argc=2; method[315] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00176: vm.CallExtern(0x7A, 196924); // argc=3; method[316] = System.Collections.Generic.Dictionary`2[[System.Int32::Add(System.Int32, System.Collections.Generic.List`1[[System.String)
  L00177: vm.Dup(0x90, 0);
  L00178: vm.Ldc_I4(0x8F, 11);
  L00179: vm.Newobj(0x49, 262); // argc=0; method[262] = System.Collections.Generic.List`1[[System.String::.ctor()
  L00180: vm.Dup(0x90, 0);
  L00181: vm.Ldstr(0x27, 30); // string[30] = ""
  L00182: vm.CallExtern(0x7A, 131389); // argc=2; method[317] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00183: vm.Dup(0x90, 0);
  L00184: vm.Ldstr(0x27, 89); // string[89] = "CustomJoyStick_Skill_FrameBg"
  L00185: vm.CallExtern(0x7A, 131390); // argc=2; method[318] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00186: vm.Dup(0x90, 0);
  L00187: vm.Ldstr(0x27, 30); // string[30] = ""
  L00188: vm.CallExtern(0x7A, 131391); // argc=2; method[319] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00189: vm.Dup(0x90, 0);
  L00190: vm.Ldstr(0x27, 30); // string[30] = ""
  L00191: vm.CallExtern(0x7A, 131392); // argc=2; method[320] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00192: vm.Dup(0x90, 0);
  L00193: vm.Ldstr(0x27, 30); // string[30] = ""
  L00194: vm.CallExtern(0x7A, 131393); // argc=2; method[321] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00195: vm.CallExtern(0x7A, 196930); // argc=3; method[322] = System.Collections.Generic.Dictionary`2[[System.Int32::Add(System.Int32, System.Collections.Generic.List`1[[System.String)
  L00196: vm.Dup(0x90, 0);
  L00197: vm.Ldc_I4(0x8F, 15);
  L00198: vm.Newobj(0x49, 262); // argc=0; method[262] = System.Collections.Generic.List`1[[System.String::.ctor()
  L00199: vm.Dup(0x90, 0);
  L00200: vm.Ldstr(0x27, 30); // string[30] = ""
  L00201: vm.CallExtern(0x7A, 131395); // argc=2; method[323] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00202: vm.Dup(0x90, 0);
  L00203: vm.Ldstr(0x27, 89); // string[89] = "CustomJoyStick_Skill_FrameBg"
  L00204: vm.CallExtern(0x7A, 131396); // argc=2; method[324] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00205: vm.Dup(0x90, 0);
  L00206: vm.Ldstr(0x27, 30); // string[30] = ""
  L00207: vm.CallExtern(0x7A, 131397); // argc=2; method[325] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00208: vm.Dup(0x90, 0);
  L00209: vm.Ldstr(0x27, 30); // string[30] = ""
  L00210: vm.CallExtern(0x7A, 131398); // argc=2; method[326] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00211: vm.Dup(0x90, 0);
  L00212: vm.Ldstr(0x27, 30); // string[30] = ""
  L00213: vm.CallExtern(0x7A, 131399); // argc=2; method[327] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00214: vm.CallExtern(0x7A, 196936); // argc=3; method[328] = System.Collections.Generic.Dictionary`2[[System.Int32::Add(System.Int32, System.Collections.Generic.List`1[[System.String)
  L00215: vm.Stfld(0x4B, 126); // field[126] = sSkillButtonSpriteName; declaringType=179
  L00216: vm.Ldarg(0xA4, 0);
  L00217: vm.Ldfld(0xA7, 127); // field[127] = sAttackButtonSpriteName; declaringType=179
  L00218: vm.Brtrue(0x7F, 44); // branch target PC=262; relative
  L00219: vm.Ldarg(0xA4, 0);
  L00220: vm.Newobj(0x49, 261); // argc=0; method[261] = System.Collections.Generic.Dictionary`2[[System.Int32::.ctor()
  L00221: vm.Dup(0x90, 0);
  L00222: vm.Ldc_I4(0x8F, 8);
  L00223: vm.Newobj(0x49, 262); // argc=0; method[262] = System.Collections.Generic.List`1[[System.String::.ctor()
  L00224: vm.Dup(0x90, 0);
  L00225: vm.Ldstr(0x27, 90); // string[90] = "CustomJoyStick_LockBtnBg"
  L00226: vm.CallExtern(0x7A, 131401); // argc=2; method[329] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00227: vm.Dup(0x90, 0);
  L00228: vm.Ldstr(0x27, 91); // string[91] = "CustomJoyStick_LockSoldier"
  L00229: vm.CallExtern(0x7A, 131402); // argc=2; method[330] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00230: vm.CallExtern(0x7A, 196939); // argc=3; method[331] = System.Collections.Generic.Dictionary`2[[System.Int32::Add(System.Int32, System.Collections.Generic.List`1[[System.String)
  L00231: vm.Dup(0x90, 0);
  L00232: vm.Ldc_I4(0x8F, 15);
  L00233: vm.Newobj(0x49, 262); // argc=0; method[262] = System.Collections.Generic.List`1[[System.String::.ctor()
  L00234: vm.Dup(0x90, 0);
  L00235: vm.Ldstr(0x27, 90); // string[90] = "CustomJoyStick_LockBtnBg"
  L00236: vm.CallExtern(0x7A, 131404); // argc=2; method[332] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00237: vm.Dup(0x90, 0);
  L00238: vm.Ldstr(0x27, 92); // string[92] = "CustomJoyStick_LockHero"
  L00239: vm.CallExtern(0x7A, 131405); // argc=2; method[333] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00240: vm.CallExtern(0x7A, 196942); // argc=3; method[334] = System.Collections.Generic.Dictionary`2[[System.Int32::Add(System.Int32, System.Collections.Generic.List`1[[System.String)
  L00241: vm.Dup(0x90, 0);
  L00242: vm.Ldc_I4(0x8F, 16);
  L00243: vm.Newobj(0x49, 262); // argc=0; method[262] = System.Collections.Generic.List`1[[System.String::.ctor()
  L00244: vm.Dup(0x90, 0);
  L00245: vm.Ldstr(0x27, 93); // string[93] = "CustomJoyStick_SoldierAttackBtn"
  L00246: vm.CallExtern(0x7A, 131407); // argc=2; method[335] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00247: vm.Dup(0x90, 0);
  L00248: vm.Ldstr(0x27, 30); // string[30] = ""
  L00249: vm.CallExtern(0x7A, 131408); // argc=2; method[336] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00250: vm.CallExtern(0x7A, 196945); // argc=3; method[337] = System.Collections.Generic.Dictionary`2[[System.Int32::Add(System.Int32, System.Collections.Generic.List`1[[System.String)
  L00251: vm.Dup(0x90, 0);
  L00252: vm.Ldc_I4(0x8F, 18);
  L00253: vm.Newobj(0x49, 262); // argc=0; method[262] = System.Collections.Generic.List`1[[System.String::.ctor()
  L00254: vm.Dup(0x90, 0);
  L00255: vm.Ldstr(0x27, 94); // string[94] = "CustomJoyStick_OrganAttackBtn"
  L00256: vm.CallExtern(0x7A, 131410); // argc=2; method[338] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00257: vm.Dup(0x90, 0);
  L00258: vm.Ldstr(0x27, 30); // string[30] = ""
  L00259: vm.CallExtern(0x7A, 131411); // argc=2; method[339] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00260: vm.CallExtern(0x7A, 196948); // argc=3; method[340] = System.Collections.Generic.Dictionary`2[[System.Int32::Add(System.Int32, System.Collections.Generic.List`1[[System.String)
  L00261: vm.Stfld(0x4B, 127); // field[127] = sAttackButtonSpriteName; declaringType=179
  L00262: vm.Ldarg(0xA4, 0);
  L00263: vm.Ldfld(0xA7, 128); // field[128] = sJoyStickSpriteName; declaringType=179
  L00264: vm.Brtrue(0x7F, 16); // branch target PC=280; relative
  L00265: vm.Ldarg(0xA4, 0);
  L00266: vm.Newobj(0x49, 262); // argc=0; method[262] = System.Collections.Generic.List`1[[System.String::.ctor()
  L00267: vm.Dup(0x90, 0);
  L00268: vm.Ldstr(0x27, 30); // string[30] = ""
  L00269: vm.CallExtern(0x7A, 131413); // argc=2; method[341] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00270: vm.Dup(0x90, 0);
  L00271: vm.Ldstr(0x27, 95); // string[95] = "CustomJoyStick_RockingBg"
  L00272: vm.CallExtern(0x7A, 131414); // argc=2; method[342] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00273: vm.Dup(0x90, 0);
  L00274: vm.Ldstr(0x27, 96); // string[96] = "CustomJoyStick_RockingBar"
  L00275: vm.CallExtern(0x7A, 131415); // argc=2; method[343] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00276: vm.Dup(0x90, 0);
  L00277: vm.Ldstr(0x27, 97); // string[97] = "CustomJoyStick_RockingArrow"
  L00278: vm.CallExtern(0x7A, 131416); // argc=2; method[344] = System.Collections.Generic.List`1[[System.String::Add(System.String)
  L00279: vm.Stfld(0x4B, 128); // field[128] = sJoyStickSpriteName; declaringType=179
  L00280: vm.Ldarg(0xA4, 0);
  L00281: vm.Ldfld(0xA7, 129); // field[129] = sJoyStickSprite; declaringType=179
  L00282: vm.Brtrue(0x7F, 5); // branch target PC=287; relative
  L00283: vm.Ldarg(0xA4, 0);
  L00284: vm.Ldc_I4(0x8F, 4);
  L00285: vm.Newarr(0x59, 182); // type[182] = UnityEngine.Sprite, UnityEngine.CoreModule, Version=0.0.0.0, Culture=neutral, PublicKeyToken=null
  L00286: vm.Stfld(0x4B, 129); // field[129] = sJoyStickSprite; declaringType=179
  L00287: vm.Ret(0xAD, 0);
}
