// APPROXIMATE symbolic rendering. Call return types and stack joins are unresolved.
// Consult matching .vm.cs and .il.txt; never treat this as buildable source.
// HOOK: Text2::SetRectTransform()
// ──────────────────────────────────────────────────────────
// block 0 · 52 instructions · handlers=none
// ──────────────────────────────────────────────────────────
    var call_4 = UnityEngine.Object.op_Equality(a0.textRect, null); // external return type unresolved
    if (!call_4) goto L10;
    var call_8 = UnityEngine.Component.GetComponent(a0); // external return type unresolved
    a0.textRect = call_8;
L10:
    var call_16 = System.String.Format(" SetRectTransform : {0} | {1}", (object)0, (object)1); // external return type unresolved
    var call_20 = UnityEngine.Object.op_Equality(a0.parentTextRect, null); // external return type unresolved
    var call_21 = bq.impl.param_wrapper.op_Implicit(call_20); // external return type unresolved
    var call_23 = UnityEngine.Component.get_transform(a0); // external return type unresolved
    var call_24 = UnityEngine.Transform.get_parent(call_23); // external return type unresolved
    var call_26 = UnityEngine.Object.op_Inequality(call_24, null); // external return type unresolved
    var call_27 = bq.impl.param_wrapper.op_Implicit(call_26); // external return type unresolved
    var call_28 = bq.log.info(SGameLog/*static*/, call_16, call_21, call_27); // external return type unresolved
    /*pop*/ call_28;
    var call_33 = UnityEngine.Object.op_Equality(a0.parentTextRect, null); // external return type unresolved
    if (!call_33) goto L47;
    var call_36 = UnityEngine.Component.get_transform(a0); // external return type unresolved
    var call_37 = UnityEngine.Transform.get_parent(call_36); // external return type unresolved
    var call_39 = UnityEngine.Object.op_Inequality(call_37, null); // external return type unresolved
    if (!call_39) goto L47;
    var call_43 = UnityEngine.Component.get_transform(a0); // external return type unresolved
    var call_44 = UnityEngine.Transform.get_parent(call_43); // external return type unresolved
    var call_45 = UnityEngine.Component.GetComponent(call_44); // external return type unresolved
    a0.parentTextRect = call_45;
L47:
    var call_49 = bq.log.info(SGameLog/*static*/, " SetRectTransform end"); // external return type unresolved
    /*pop*/ call_49;
return;
