// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00026(VmState vm) {
  L00000: vm.StackSpace(0x92, 65538);
  L00001: vm.Ldarg(0xA4, 0);
  L00002: vm.Ldstr(0x27, 51); // string[51] = "공간인덱스엔진.전장가시성동기화.활성화"
  L00003: vm.CallExtern(0x7A, 131159); // argc=2; method[87] = System.String::op_Equality(System.String, System.String)
  L00004: vm.Brtrue(0x7F, 53); // branch target PC=57; relative
  L00005: vm.Ldarg(0xA4, 0);
  L00006: vm.Ldstr(0x27, 52); // string[52] = "공간인덱스엔진.스킬재사용주기추적.활성화"
  L00007: vm.CallExtern(0x7A, 131159); // argc=2; method[87] = System.String::op_Equality(System.String, System.String)
  L00008: vm.Brtrue(0x7F, 49); // branch target PC=57; relative
  L00009: vm.Ldarg(0xA4, 0);
  L00010: vm.Ldstr(0x27, 53); // string[53] = "공간인덱스엔진.경계볼륨투영프레임.활성화"
  L00011: vm.CallExtern(0x7A, 131159); // argc=2; method[87] = System.String::op_Equality(System.String, System.String)
  L00012: vm.Brtrue(0x7F, 45); // branch target PC=57; relative
  L00013: vm.Ldarg(0xA4, 0);
  L00014: vm.Ldstr(0x27, 54); // string[54] = "공간인덱스엔진.중립오브젝트미니맵.표시모드"
  L00015: vm.CallExtern(0x7A, 131159); // argc=2; method[87] = System.String::op_Equality(System.String, System.String)
  L00016: vm.Brtrue(0x7F, 41); // branch target PC=57; relative
  L00017: vm.Ldarg(0xA4, 0);
  L00018: vm.Ldstr(0x27, 55); // string[55] = "전투보조알고리즘.정글오브젝트판정.활성화"
  L00019: vm.CallExtern(0x7A, 131159); // argc=2; method[87] = System.String::op_Equality(System.String, System.String)
  L00020: vm.Brtrue(0x7F, 37); // branch target PC=57; relative
  L00021: vm.Ldarg(0xA4, 0);
  L00022: vm.Ldstr(0x27, 56); // string[56] = "전투보조알고리즘.정글오브젝트판정.대상정책"
  L00023: vm.CallExtern(0x7A, 131159); // argc=2; method[87] = System.String::op_Equality(System.String, System.String)
  L00024: vm.Brtrue(0x7F, 33); // branch target PC=57; relative
  L00025: vm.Ldarg(0xA4, 0);
  L00026: vm.Ldstr(0x27, 57); // string[57] = "전투보조알고리즘.마무리임계치판정.활성화"
  L00027: vm.CallExtern(0x7A, 131159); // argc=2; method[87] = System.String::op_Equality(System.String, System.String)
  L00028: vm.Brtrue(0x7F, 29); // branch target PC=57; relative
  L00029: vm.Ldarg(0xA4, 0);
  L00030: vm.Ldstr(0x27, 58); // string[58] = "전투보조알고리즘.연계시퀀스모듈가.활성화"
  L00031: vm.CallExtern(0x7A, 131159); // argc=2; method[87] = System.String::op_Equality(System.String, System.String)
  L00032: vm.Brtrue(0x7F, 25); // branch target PC=57; relative
  L00033: vm.Ldarg(0xA4, 0);
  L00034: vm.Ldstr(0x27, 59); // string[59] = "전투보조알고리즘.연계시퀀스모듈나.활성화"
  L00035: vm.CallExtern(0x7A, 131159); // argc=2; method[87] = System.String::op_Equality(System.String, System.String)
  L00036: vm.Brtrue(0x7F, 21); // branch target PC=57; relative
  L00037: vm.Ldarg(0xA4, 0);
  L00038: vm.Ldstr(0x27, 60); // string[60] = "전투보조알고리즘.연계시퀀스모듈다.활성화"
  L00039: vm.CallExtern(0x7A, 131159); // argc=2; method[87] = System.String::op_Equality(System.String, System.String)
  L00040: vm.Brtrue(0x7F, 17); // branch target PC=57; relative
  L00041: vm.Ldarg(0xA4, 0);
  L00042: vm.Ldstr(0x27, 61); // string[61] = "전투보조알고리즘.탄도예측벡터연산.활성화"
  L00043: vm.CallExtern(0x7A, 131159); // argc=2; method[87] = System.String::op_Equality(System.String, System.String)
  L00044: vm.Brtrue(0x7F, 13); // branch target PC=57; relative
  L00045: vm.Ldarg(0xA4, 0);
  L00046: vm.Ldstr(0x27, 62); // string[62] = "전투보조알고리즘.탄도예측벡터연산.시각화모드"
  L00047: vm.CallExtern(0x7A, 131159); // argc=2; method[87] = System.String::op_Equality(System.String, System.String)
  L00048: vm.Brtrue(0x7F, 9); // branch target PC=57; relative
  L00049: vm.Ldarg(0xA4, 0);
  L00050: vm.Ldstr(0x27, 63); // string[63] = "전투보조알고리즘.탄도예측벡터연산.표적선택정책"
  L00051: vm.CallExtern(0x7A, 131159); // argc=2; method[87] = System.String::op_Equality(System.String, System.String)
  L00052: vm.Brtrue(0x7F, 5); // branch target PC=57; relative
  L00053: vm.Ldarg(0xA4, 0);
  L00054: vm.Ldstr(0x27, 64); // string[64] = "카메라투영행렬.시야거리배율.계수"
  L00055: vm.CallExtern(0x7A, 131159); // argc=2; method[87] = System.String::op_Equality(System.String, System.String)
  L00056: vm.Br(0x5D, 2); // branch target PC=58; relative
  L00057: vm.Ldc_I4(0x8F, 1);
  L00058: vm.Stloc(0x24, 0);
  L00059: vm.Br(0x5D, 1); // branch target PC=60; relative
  L00060: vm.Ldloc(0x48, 0);
  L00061: vm.Ret(0xAD, 1);
}
