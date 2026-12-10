// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00004(VmState vm) {
  L00000: vm.StackSpace(0x92, 458757);
  L00001: vm.Ldloca(0x0D, 1);
  L00002: vm.Initobj(0x97, 46); // type[46] = VInt3, Project.Plugins_d, Version=1.0.0.0, Culture=neutral, PublicKeyToken=null
  L00003: vm.Ldloca(0x0D, 2);
  L00004: vm.Initobj(0x97, 46); // type[46] = VInt3, Project.Plugins_d, Version=1.0.0.0, Culture=neutral, PublicKeyToken=null
  L00005: vm.Ldloca(0x0D, 3);
  L00006: vm.Initobj(0x97, 47); // type[47] = VInt, Project.Plugins_d, Version=1.0.0.0, Culture=neutral, PublicKeyToken=null
  L00007: vm.Ldloca(0x0D, 4);
  L00008: vm.Initobj(0x97, 46); // type[46] = VInt3, Project.Plugins_d, Version=1.0.0.0, Culture=neutral, PublicKeyToken=null
  L00009: vm.Ldarg(0xA4, 0);
  L00010: vm.Ldfld(0xA7, 18); // field[18] = moveActor; declaringType=48
  L00011: vm.CallExtern(0x7A, 65580); // argc=1; method[44] = PoolObjHandle`1[[NucleusDrive.Logic.LActorRoot::op_Implicit(PoolObjHandle`1[[NucleusDrive.Logic.LActorRoot)
  L00012: vm.Brfalse(0x86, 4); // branch target PC=16; relative
  L00013: vm.Ldarg(0xA4, 0);
  L00014: vm.Ldfld(0xA7, 19); // field[19] = skillContext; declaringType=48
  L00015: vm.Brtrue(0x7F, 14); // branch target PC=29; relative
  L00016: vm.Ldc_I4(0x8F, 13942848);
  L00017: vm.CallExtern(0x7A, 65581); // argc=1; method[45] = NucleusDrive.Logic.SnakeTrack::Trace(System.UInt32)
  L00018: vm.Ldarg(0xA4, 0);
  L00019: vm.Ldc_I4(0x8F, 1);
  L00020: vm.Stfld(0x4B, 20); // field[20] = stopCondtion; declaringType=48
  L00021: vm.Ldarg(0xA4, 0);
  L00022: vm.Ldc_I4(0x8F, 1);
  L00023: vm.Stfld(0x4B, 21); // field[21] = stopLerpCondtion; declaringType=48
  L00024: vm.Ldarg(0xA4, 0);
  L00025: vm.Ldc_I4(0x8F, 0);
  L00026: vm.Stfld(0x4B, 22); // field[22] = destActorObjId; declaringType=48
  L00027: vm.Ldc_I4(0x8F, 0);
  L00028: vm.Ret(0xAD, 1);
  L00029: vm.Ldarg(0xA4, 0);
  L00030: vm.Ldc_I4(0x8F, 1);
  L00031: vm.Stfld(0x4B, 23); // field[23] = bIsDynDataDirty; declaringType=48
  L00032: vm.Ldarg(0xA4, 0);
  L00033: vm.Ldc_I4(0x8F, 0);
  L00034: vm.Stfld(0x4B, 24); // field[24] = lastTime; declaringType=48
  L00035: vm.Ldarg(0xA4, 0);
  L00036: vm.CallExtern(0x7A, 65582); // argc=1; method[46] = NucleusDrive.Logic.LAGE.MoveBulletDurationContext::UpdateVelocity()
  L00037: vm.Ldarg(0xA4, 0);
  L00038: vm.Ldsfld(0x3C, 25); // field[25] = zero; declaringType=46
  L00039: vm.Stfld(0x4B, 26); // field[26] = lerpDirection; declaringType=48
  L00040: vm.Ldarg(0xA4, 0);
  L00041: vm.Ldc_I4(0x8F, 0);
  L00042: vm.Stfld(0x4B, 20); // field[20] = stopCondtion; declaringType=48
  L00043: vm.Ldarg(0xA4, 0);
  L00044: vm.Ldc_I4(0x8F, 0);
  L00045: vm.Stfld(0x4B, 21); // field[21] = stopLerpCondtion; declaringType=48
  L00046: vm.Ldarg(0xA4, 0);
  L00047: vm.Ldc_I4(0x8F, 0);
  L00048: vm.Stfld(0x4B, 27); // field[27] = bArrived; declaringType=48
  L00049: vm.Ldarg(0xA4, 0);
  L00050: vm.Ldc_I4(0x8F, 0);
  L00051: vm.Stfld(0x4B, 28); // field[28] = readyToStop; declaringType=48
  L00052: vm.Ldarg(0xA4, 0);
  L00053: vm.Ldc_I4(0x8F, 0);
  L00054: vm.Stfld(0x4B, 22); // field[22] = destActorObjId; declaringType=48
  L00055: vm.Ldarg(0xA4, 0);
  L00056: vm.Ldflda(0x22, 29); // field[29] = tarActor; declaringType=48
  L00057: vm.CallExtern(0x7A, 65583); // argc=1; method[47] = PoolObjHandle`1[[NucleusDrive.Logic.LActorRoot::get_HasValue()
  L00058: vm.Brfalse(0x86, 9); // branch target PC=67; relative
  L00059: vm.Ldarg(0xA4, 0);
  L00060: vm.Ldflda(0x22, 29); // field[29] = tarActor; declaringType=48
  L00061: vm.CallExtern(0x7A, 65584); // argc=1; method[48] = PoolObjHandle`1[[NucleusDrive.Logic.LActorRoot::get_handle()
  L00062: vm.Dup(0x90, 0);
  L00063: vm.Ldfld(0xA7, 30); // field[30] = SyncActorModelPosition; declaringType=51
  L00064: vm.Ldc_I4(0x8F, 1);
  L00065: vm.Sub(0x7E, 0);
  L00066: vm.Stfld(0x4B, 30); // field[30] = SyncActorModelPosition; declaringType=51
  L00067: vm.Ldarg(0xA4, 0);
  L00068: vm.Ldarg(0xA4, 2);
  L00069: vm.Stfld(0x4B, 29); // field[29] = tarActor; declaringType=48
  L00070: vm.Ldarg(0xA4, 0);
  L00071: vm.Ldfld(0xA7, 29); // field[29] = tarActor; declaringType=48
  L00072: vm.CallExtern(0x7A, 65585); // argc=1; method[49] = PoolObjHandle`1[[NucleusDrive.Logic.LActorRoot::op_Implicit(PoolObjHandle`1[[NucleusDrive.Logic.LActorRoot)
  L00073: vm.Brtrue(0x7F, 3); // branch target PC=76; relative
  L00074: vm.Ldc_I4(0x8F, 0);
  L00075: vm.Ret(0xAD, 1);
  L00076: vm.Ldarg(0xA4, 0);
  L00077: vm.Ldflda(0x22, 29); // field[29] = tarActor; declaringType=48
  L00078: vm.CallExtern(0x7A, 65586); // argc=1; method[50] = PoolObjHandle`1[[NucleusDrive.Logic.LActorRoot::get_handle()
  L00079: vm.Dup(0x90, 0);
  L00080: vm.Ldfld(0xA7, 30); // field[30] = SyncActorModelPosition; declaringType=51
  L00081: vm.Ldc_I4(0x8F, 1);
  L00082: vm.Add(0x50, 0);
  L00083: vm.Stfld(0x4B, 30); // field[30] = SyncActorModelPosition; declaringType=51
  L00084: vm.Ldarg(0xA4, 0);
  L00085: vm.Ldarg(0xA4, 2);
  L00086: vm.Ldfld(0xA7, 31); // field[31] = _handleObj; declaringType=49
  L00087: vm.CallExtern(0x7A, 65587); // argc=1; method[51] = NucleusDrive.Logic.LActorRoot::get_ObjID()
  L00088: vm.Stfld(0x4B, 22); // field[22] = destActorObjId; declaringType=48
  L00089: vm.Ldarg(0xA4, 0);
  L00090: vm.Ldfld(0xA7, 32); // field[32] = MoveType; declaringType=48
  L00091: vm.Brtrue(0x7F, 56); // branch target PC=147; relative
  L00092: vm.Ldarg(0xA4, 0);
  L00093: vm.Ldarg(0xA4, 0);
  L00094: vm.Ldflda(0x22, 29); // field[29] = tarActor; declaringType=48
  L00095: vm.CallExtern(0x7A, 65588); // argc=1; method[52] = PoolObjHandle`1[[NucleusDrive.Logic.LActorRoot::get_handle()
  L00096: vm.CallExtern(0x7A, 65589); // argc=1; method[53] = NucleusDrive.Logic.LActorRoot::get_location()
  L00097: vm.Stfld(0x4B, 33); // field[33] = destPosition; declaringType=48
  L00098: vm.Ldarg(0xA4, 0);
  L00099: vm.Ldflda(0x22, 29); // field[29] = tarActor; declaringType=48
  L00100: vm.CallExtern(0x7A, 65590); // argc=1; method[54] = PoolObjHandle`1[[NucleusDrive.Logic.LActorRoot::get_handle()
  L00101: vm.Ldfld(0xA7, 34); // field[34] = CharInfo; declaringType=51
  L00102: vm.Stloc(0x24, 0);
  L00103: vm.Ldloc(0x48, 0);
  L00104: vm.Brfalse(0x86, 33); // branch target PC=137; relative
  L00105: vm.Ldarg(0xA4, 0);
  L00106: vm.Ldloc(0x48, 0);
  L00107: vm.Ldfld(0xA7, 35); // field[35] = iBulletHeight; declaringType=52
  L00108: vm.Stfld(0x4B, 36); // field[36] = hitHeight; declaringType=48
  L00109: vm.Ldarg(0xA4, 0);
  L00110: vm.Ldflda(0x22, 18); // field[18] = moveActor; declaringType=48
  L00111: vm.CallExtern(0x7A, 65591); // argc=1; method[55] = PoolObjHandle`1[[NucleusDrive.Logic.LActorRoot::get_handle()
  L00112: vm.CallExtern(0x7A, 65589); // argc=1; method[53] = NucleusDrive.Logic.LActorRoot::get_location()
  L00113: vm.Ldarg(0xA4, 0);
  L00114: vm.Ldfld(0xA7, 33); // field[33] = destPosition; declaringType=48
  L00115: vm.CallExtern(0x7A, 131128); // argc=2; method[56] = VInt3::op_Subtraction(VInt3, VInt3)
  L00116: vm.Stloc(0x24, 1);
  L00117: vm.Ldloca(0x0D, 1);
  L00118: vm.Ldc_I4(0x8F, 0);
  L00119: vm.Stfld(0x4B, 37); // field[37] = y; declaringType=46
  L00120: vm.Ldloca(0x0D, 1);
  L00121: vm.Ldc_I4(0x8F, 1000);
  L00122: vm.CallExtern(0x7A, 131129); // argc=2; method[57] = VInt3::NormalizeTo(System.Int32)
  L00123: vm.Stloc(0x24, 1);
  L00124: vm.Ldarg(0xA4, 0);
  L00125: vm.Ldarg(0xA4, 0);
  L00126: vm.Ldfld(0xA7, 33); // field[33] = destPosition; declaringType=48
  L00127: vm.Ldloc(0x48, 1);
  L00128: vm.Ldloc(0x48, 0);
  L00129: vm.Ldflda(0x22, 38); // field[38] = iCollisionSize; declaringType=52
  L00130: vm.Ldfld(0xA7, 39); // field[39] = x; declaringType=46
  L00131: vm.Conv_I8(0x07, 0);
  L00132: vm.Ldc_I4(0x8F, 1000);
  L00133: vm.Conv_I8(0x07, 0);
  L00134: vm.CallExtern(0x7A, 196666); // argc=3; method[58] = IntMath::Divide(VInt3, System.Int64, System.Int64)
  L00135: vm.CallExtern(0x7A, 131131); // argc=2; method[59] = VInt3::op_Addition(VInt3, VInt3)
  L00136: vm.Stfld(0x4B, 33); // field[33] = destPosition; declaringType=48
  L00137: vm.Ldarg(0xA4, 0);
  L00138: vm.Ldflda(0x22, 33); // field[33] = destPosition; declaringType=48
  L00139: vm.Ldflda(0x22, 37); // field[37] = y; declaringType=46
  L00140: vm.Dup(0x90, 0);
  L00141: vm.Ldind_I4(0x0F, 0);
  L00142: vm.Ldarg(0xA4, 0);
  L00143: vm.Ldfld(0xA7, 36); // field[36] = hitHeight; declaringType=48
  L00144: vm.Add(0x50, 0);
  L00145: vm.Stind_I4(0x9E, 0);
  L00146: vm.Br(0x5D, 66); // branch target PC=212; relative
  L00147: vm.Ldarg(0xA4, 0);
  L00148: vm.Ldfld(0xA7, 32); // field[32] = MoveType; declaringType=48
  L00149: vm.Ldc_I4(0x8F, 1);
  L00150: vm.Bne_Un(0x2B, 62); // branch target PC=212; relative
  L00151: vm.Ldarg(0xA4, 0);
  L00152: vm.Ldarg(0xA4, 0);
  L00153: vm.Ldflda(0x22, 29); // field[29] = tarActor; declaringType=48
  L00154: vm.CallExtern(0x7A, 65596); // argc=1; method[60] = PoolObjHandle`1[[NucleusDrive.Logic.LActorRoot::get_handle()
  L00155: vm.CallExtern(0x7A, 65589); // argc=1; method[53] = NucleusDrive.Logic.LActorRoot::get_location()
  L00156: vm.Stfld(0x4B, 40); // field[40] = targetPosition; declaringType=48
  L00157: vm.Ldarg(0xA4, 0);
  L00158: vm.Ldfld(0xA7, 41); // field[41] = bReachDestStop; declaringType=48
  L00159: vm.Brfalse(0x86, 6); // branch target PC=165; relative
  L00160: vm.Ldarg(0xA4, 0);
  L00161: vm.Ldarg(0xA4, 0);
  L00162: vm.Ldfld(0xA7, 40); // field[40] = targetPosition; declaringType=48
  L00163: vm.Stfld(0x4B, 33); // field[33] = destPosition; declaringType=48
  L00164: vm.Br(0x5D, 48); // branch target PC=212; relative
  L00165: vm.Ldarg(0xA4, 0);
  L00166: vm.Ldfld(0xA7, 40); // field[40] = targetPosition; declaringType=48
  L00167: vm.Ldarg(0xA4, 0);
  L00168: vm.Ldflda(0x22, 18); // field[18] = moveActor; declaringType=48
  L00169: vm.CallExtern(0x7A, 65597); // argc=1; method[61] = PoolObjHandle`1[[NucleusDrive.Logic.LActorRoot::get_handle()
  L00170: vm.CallExtern(0x7A, 65589); // argc=1; method[53] = NucleusDrive.Logic.LActorRoot::get_location()
  L00171: vm.CallExtern(0x7A, 131128); // argc=2; method[56] = VInt3::op_Subtraction(VInt3, VInt3)
  L00172: vm.Stloc(0x24, 2);
  L00173: vm.Ldloca(0x0D, 2);
  L00174: vm.Ldc_I4(0x8F, 0);
  L00175: vm.Stfld(0x4B, 37); // field[37] = y; declaringType=46
  L00176: vm.Ldloca(0x0D, 2);
  L00177: vm.Ldc_I4(0x8F, 1000);
  L00178: vm.CallExtern(0x7A, 131129); // argc=2; method[57] = VInt3::NormalizeTo(System.Int32)
  L00179: vm.Stloc(0x24, 2);
  L00180: vm.Ldarg(0xA4, 0);
  L00181: vm.Ldarg(0xA4, 0);
  L00182: vm.Ldflda(0x22, 18); // field[18] = moveActor; declaringType=48
  L00183: vm.CallExtern(0x7A, 65598); // argc=1; method[62] = PoolObjHandle`1[[NucleusDrive.Logic.LActorRoot::get_handle()
  L00184: vm.CallExtern(0x7A, 65589); // argc=1; method[53] = NucleusDrive.Logic.LActorRoot::get_location()
  L00185: vm.Ldloc(0x48, 2);
  L00186: vm.Ldarg(0xA4, 0);
  L00187: vm.Ldfld(0xA7, 42); // field[42] = length; declaringType=48
  L00188: vm.Ldarg(0xA4, 0);
  L00189: vm.Ldfld(0xA7, 43); // field[43] = velocity; declaringType=48
  L00190: vm.Mul(0xB3, 0);
  L00191: vm.Ldc_I4(0x8F, 1000);
  L00192: vm.Div(0x54, 0);
  L00193: vm.CallExtern(0x7A, 131135); // argc=2; method[63] = VInt3::op_Multiply(VInt3, System.Int32)
  L00194: vm.CallExtern(0x7A, 131131); // argc=2; method[59] = VInt3::op_Addition(VInt3, VInt3)
  L00195: vm.Stfld(0x4B, 33); // field[33] = destPosition; declaringType=48
  L00196: vm.Ldarg(0xA4, 0);
  L00197: vm.CallExtern(0x7A, 65600); // argc=1; method[64] = NucleusDrive.Logic.BattleObjectBase::get_battleLogic()
  L00198: vm.Callvirt(0x8A, 65541); // argc=1; VM_00005
  L00199: vm.Ldarg(0xA4, 0);
  L00200: vm.Ldfld(0xA7, 33); // field[33] = destPosition; declaringType=48
  L00201: vm.Ldloca(0x0D, 3);
  L00202: vm.CallExtern(0x7A, 196673); // argc=3; method[65] = NucleusDrive.Logic.LPathfindingUtility::GetGroundY(VInt3, VInt&)
  L00203: vm.Brfalse(0x86, 9); // branch target PC=212; relative
  L00204: vm.Ldarg(0xA4, 0);
  L00205: vm.Ldflda(0x22, 33); // field[33] = destPosition; declaringType=48
  L00206: vm.Ldloc(0x48, 3);
  L00207: vm.Ldfld(0xA7, 45); // field[45] = i; declaringType=47
  L00208: vm.Ldarg(0xA4, 0);
  L00209: vm.Ldfld(0xA7, 46); // field[46] = groundOffset; declaringType=48
  L00210: vm.Add(0x50, 0);
  L00211: vm.Stfld(0x4B, 37); // field[37] = y; declaringType=46
  L00212: vm.Ldarg(0xA4, 0);
  L00213: vm.Ldfld(0xA7, 47); // field[47] = bAdjustSpeed; declaringType=48
  L00214: vm.Brfalse(0x86, 42); // branch target PC=256; relative
  L00215: vm.Ldarg(0xA4, 0);
  L00216: vm.Ldfld(0xA7, 33); // field[33] = destPosition; declaringType=48
  L00217: vm.Ldarg(0xA4, 0);
  L00218: vm.Ldflda(0x22, 18); // field[18] = moveActor; declaringType=48
  L00219: vm.CallExtern(0x7A, 65602); // argc=1; method[66] = PoolObjHandle`1[[NucleusDrive.Logic.LActorRoot::get_handle()
  L00220: vm.CallExtern(0x7A, 65589); // argc=1; method[53] = NucleusDrive.Logic.LActorRoot::get_location()
  L00221: vm.CallExtern(0x7A, 131128); // argc=2; method[56] = VInt3::op_Subtraction(VInt3, VInt3)
  L00222: vm.Stloc(0x24, 4);
  L00223: vm.Ldarg(0xA4, 0);
  L00224: vm.Ldfld(0xA7, 42); // field[42] = length; declaringType=48
  L00225: vm.Ldc_I4(0x8F, 100);
  L00226: vm.Sub(0x7E, 0);
  L00227: vm.Stloc(0x24, 5);
  L00228: vm.Ldloc(0x48, 5);
  L00229: vm.Ldc_I4(0x8F, 0);
  L00230: vm.Ble(0x11, 3); // branch target PC=233; relative
  L00231: vm.Ldloc(0x48, 5);
  L00232: vm.Br(0x5D, 3); // branch target PC=235; relative
  L00233: vm.Ldarg(0xA4, 0);
  L00234: vm.Ldfld(0xA7, 42); // field[42] = length; declaringType=48
  L00235: vm.Stloc(0x24, 5);
  L00236: vm.Ldarg(0xA4, 0);
  L00237: vm.Ldfld(0xA7, 48); // field[48] = bIgnoreHeight; declaringType=48
  L00238: vm.Brtrue(0x7F, 4); // branch target PC=242; relative
  L00239: vm.Ldloca(0x0D, 4);
  L00240: vm.CallExtern(0x7A, 65603); // argc=1; method[67] = VInt3::get_magnitude()
  L00241: vm.Br(0x5D, 3); // branch target PC=244; relative
  L00242: vm.Ldloca(0x0D, 4);
  L00243: vm.CallExtern(0x7A, 65604); // argc=1; method[68] = VInt3::get_magnitude2D()
  L00244: vm.Stloc(0x24, 6);
  L00245: vm.Ldarg(0xA4, 0);
  L00246: vm.Ldloc(0x48, 6);
  L00247: vm.Conv_I8(0x07, 0);
  L00248: vm.Ldc_I4(0x8F, 1000);
  L00249: vm.Conv_I8(0x07, 0);
  L00250: vm.Mul(0xB3, 0);
  L00251: vm.Ldloc(0x48, 5);
  L00252: vm.Conv_I8(0x07, 0);
  L00253: vm.CallExtern(0x7A, 131141); // argc=2; method[69] = IntMath::Divide(System.Int64, System.Int64)
  L00254: vm.Conv_I4(0x45, 0);
  L00255: vm.Stfld(0x4B, 43); // field[43] = velocity; declaringType=48
  L00256: vm.Ldarg(0xA4, 0);
  L00257: vm.Ldfld(0xA7, 49); // field[49] = gravity; declaringType=48
  L00258: vm.Ldc_I4(0x8F, 0);
  L00259: vm.Bge(0x7D, 7); // branch target PC=266; relative
  L00260: vm.Ldarg(0xA4, 0);
  L00261: vm.Ldfld(0xA7, 50); // field[50] = gravityControler; declaringType=48
  L00262: vm.Brfalse(0x86, 4); // branch target PC=266; relative
  L00263: vm.Ldarg(0xA4, 0);
  L00264: vm.Ldfld(0xA7, 50); // field[50] = gravityControler; declaringType=48
  L00265: vm.CallExtern(0x7A, 65606); // argc=1; method[70] = NucleusDrive.Logic.SpecialMotionControler::Reset()
  L00266: vm.Ldarg(0xA4, 0);
  L00267: vm.Ldfld(0xA7, 51); // field[51] = xControler; declaringType=48
  L00268: vm.Brfalse(0x86, 4); // branch target PC=272; relative
  L00269: vm.Ldarg(0xA4, 0);
  L00270: vm.Ldfld(0xA7, 51); // field[51] = xControler; declaringType=48
  L00271: vm.CallExtern(0x7A, 65606); // argc=1; method[70] = NucleusDrive.Logic.SpecialMotionControler::Reset()
  L00272: vm.Ldc_I4(0x8F, 1);
  L00273: vm.Ret(0xAD, 1);
}
