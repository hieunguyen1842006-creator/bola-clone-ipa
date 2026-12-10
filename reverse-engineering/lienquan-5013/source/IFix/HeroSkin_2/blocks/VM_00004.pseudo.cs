// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: NucleusDrive.Logic.LAGE.MoveBulletDurationContext::Resume(NucleusDrive.Logic.LAGE.Action, PoolObjHandle`1[[NucleusDrive.Logic.LActorRoot)
// ──────────────────────────────────────────────────────────
// block 4 · 274 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    &&v1 ▸ default(VInt3);
    &&v2 ▸ default(VInt3);
    &&v3 ▸ default(VInt);
    &&v4 ▸ default(VInt3);
    var call_11 = PoolObjHandle`1[[NucleusDrive.Logic.LActorRoot.op_Implicit(a0.moveActor); // external return type unresolved
    if (!call_11) goto L16;
    if (a0.skillContext) goto L29;
L16:
    var call_17 = NucleusDrive.Logic.SnakeTrack.Trace(13942848); // external return type unresolved
    a0.stopCondtion = 1;
    a0.stopLerpCondtion = 1;
    a0.destActorObjId = 0;
return 0;
L29:
    a0.bIsDynDataDirty = 1;
    a0.lastTime = 0;
    var call_36 = NucleusDrive.Logic.LAGE.MoveBulletDurationContext.UpdateVelocity(a0); // external return type unresolved
    a0.lerpDirection = zero/*static*/;
    a0.stopCondtion = 0;
    a0.stopLerpCondtion = 0;
    a0.bArrived = 0;
    a0.readyToStop = 0;
    a0.destActorObjId = 0;
    var call_57 = PoolObjHandle`1[[NucleusDrive.Logic.LActorRoot.get_HasValue(&a0.tarActor); // external return type unresolved
    if (!call_57) goto L67;
    var call_61 = PoolObjHandle`1[[NucleusDrive.Logic.LActorRoot.get_handle(&a0.tarActor); // external return type unresolved
    call_61.SyncActorModelPosition = (call_61.SyncActorModelPosition - 1);
L67:
    a0.tarActor = a2;
    var call_72 = PoolObjHandle`1[[NucleusDrive.Logic.LActorRoot.op_Implicit(a0.tarActor); // external return type unresolved
    if (call_72) goto L76;
return 0;
L76:
    var call_78 = PoolObjHandle`1[[NucleusDrive.Logic.LActorRoot.get_handle(&a0.tarActor); // external return type unresolved
    call_78.SyncActorModelPosition = (call_78.SyncActorModelPosition + 1);
    var call_87 = NucleusDrive.Logic.LActorRoot.get_ObjID(a2._handleObj); // external return type unresolved
    a0.destActorObjId = call_87;
    if (a0.MoveType) goto L147;
    var call_95 = PoolObjHandle`1[[NucleusDrive.Logic.LActorRoot.get_handle(&a0.tarActor); // external return type unresolved
    var call_96 = NucleusDrive.Logic.LActorRoot.get_location(call_95); // external return type unresolved
    a0.destPosition = call_96;
    var call_100 = PoolObjHandle`1[[NucleusDrive.Logic.LActorRoot.get_handle(&a0.tarActor); // external return type unresolved
    v0 = call_100.CharInfo;
    if (!v0) goto L137;
    a0.hitHeight = v0.iBulletHeight;
    var call_111 = PoolObjHandle`1[[NucleusDrive.Logic.LActorRoot.get_handle(&a0.moveActor); // external return type unresolved
    var call_112 = NucleusDrive.Logic.LActorRoot.get_location(call_111); // external return type unresolved
    var call_115 = VInt3.op_Subtraction(call_112, a0.destPosition); // external return type unresolved
    v1 = call_115;
    &v1.y = 0;
    var call_122 = VInt3.NormalizeTo(&v1, 1000); // external return type unresolved
    v1 = call_122;
    var call_134 = IntMath.Divide(v1, ((I8)&v0.iCollisionSize.x), ((I8)1000)); // external return type unresolved
    var call_135 = VInt3.op_Addition(a0.destPosition, call_134); // external return type unresolved
    a0.destPosition = call_135;
L137:
    *(&&a0.destPosition.y) = (*(&&a0.destPosition.y) + a0.hitHeight);
    goto L212;   // 212
L147:
    if (a0.MoveType !=u 1) goto L212;
    var call_154 = PoolObjHandle`1[[NucleusDrive.Logic.LActorRoot.get_handle(&a0.tarActor); // external return type unresolved
    var call_155 = NucleusDrive.Logic.LActorRoot.get_location(call_154); // external return type unresolved
    a0.targetPosition = call_155;
    if (!a0.bReachDestStop) goto L165;
    a0.destPosition = a0.targetPosition;
    goto L212;   // 212
L165:
    var call_169 = PoolObjHandle`1[[NucleusDrive.Logic.LActorRoot.get_handle(&a0.moveActor); // external return type unresolved
    var call_170 = NucleusDrive.Logic.LActorRoot.get_location(call_169); // external return type unresolved
    var call_171 = VInt3.op_Subtraction(a0.targetPosition, call_170); // external return type unresolved
    v2 = call_171;
    &v2.y = 0;
    var call_178 = VInt3.NormalizeTo(&v2, 1000); // external return type unresolved
    v2 = call_178;
    var call_183 = PoolObjHandle`1[[NucleusDrive.Logic.LActorRoot.get_handle(&a0.moveActor); // external return type unresolved
    var call_184 = NucleusDrive.Logic.LActorRoot.get_location(call_183); // external return type unresolved
    var call_193 = VInt3.op_Multiply(v2, ((a0.length * a0.velocity) / 1000)); // external return type unresolved
    var call_194 = VInt3.op_Addition(call_184, call_193); // external return type unresolved
    a0.destPosition = call_194;
    var call_197 = NucleusDrive.Logic.BattleObjectBase.get_battleLogic(a0); // external return type unresolved
    var call_198 = VM_00005(call_197); // VM call; return arity not inferred here
    var call_202 = NucleusDrive.Logic.LPathfindingUtility.GetGroundY(call_198, a0.destPosition, &v3); // external return type unresolved
    if (!call_202) goto L212;
    &a0.destPosition.y = (v3.i + a0.groundOffset);
L212:
    if (!a0.bAdjustSpeed) goto L256;
    var call_219 = PoolObjHandle`1[[NucleusDrive.Logic.LActorRoot.get_handle(&a0.moveActor); // external return type unresolved
    var call_220 = NucleusDrive.Logic.LActorRoot.get_location(call_219); // external return type unresolved
    var call_221 = VInt3.op_Subtraction(a0.destPosition, call_220); // external return type unresolved
    v4 = call_221;
    v5 = (a0.length - 100);
    if (v5 <= 0) goto L233;
    goto L235;   // 235
L233:
L235:
    v5 = a0.length;
    if (a0.bIgnoreHeight) goto L242;
    var call_240 = VInt3.get_magnitude(&v4); // external return type unresolved
    goto L244;   // 244
L242:
    var call_243 = VInt3.get_magnitude2D(&v4); // external return type unresolved
L244:
    v6 = call_243;
    var call_253 = IntMath.Divide((((I8)v6) * ((I8)1000)), ((I8)v5)); // external return type unresolved
    a0.velocity = ((I4)call_253);
L256:
    if (a0.gravity >= 0) goto L266;
    if (!a0.gravityControler) goto L266;
    var call_265 = NucleusDrive.Logic.SpecialMotionControler.Reset(a0.gravityControler); // external return type unresolved
L266:
    if (!a0.xControler) goto L272;
    var call_271 = NucleusDrive.Logic.SpecialMotionControler.Reset(a0.xControler); // external return type unresolved
L272:
return 1;
