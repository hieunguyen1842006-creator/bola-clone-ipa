// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00000(VmState vm) {
  L00000: vm.StackSpace(0x92, 5);
  L00001: vm.Ldarg(0xA4, 0);
  L00002: vm.Ldfld(0xA7, 0); // field[0] = textRect; declaringType=1
  L00003: vm.Ldnull(0x75, 0);
  L00004: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = UnityEngine.Object::op_Equality(UnityEngine.Object, UnityEngine.Object)
  L00005: vm.Brfalse(0x86, 5); // branch target PC=10; relative
  L00006: vm.Ldarg(0xA4, 0);
  L00007: vm.Ldarg(0xA4, 0);
  L00008: vm.CallExtern(0x7A, 65537); // argc=1; method[1] = UnityEngine.Component::GetComponent()
  L00009: vm.Stfld(0x4B, 0); // field[0] = textRect; declaringType=1
  L00010: vm.Ldsfld(0x3C, 1); // field[1] = SGameLog; declaringType=6
  L00011: vm.Ldstr(0x27, 0); // string[0] = " SetRectTransform : {0} | {1}"
  L00012: vm.Ldc_I4(0x8F, 0);
  L00013: vm.Box(0xA1, 7); // type[7] = System.Int32, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00014: vm.Ldc_I4(0x8F, 1);
  L00015: vm.Box(0xA1, 7); // type[7] = System.Int32, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00016: vm.CallExtern(0x7A, 196610); // argc=3; method[2] = System.String::Format(System.String, System.Object, System.Object)
  L00017: vm.Ldarg(0xA4, 0);
  L00018: vm.Ldfld(0xA7, 2); // field[2] = parentTextRect; declaringType=1
  L00019: vm.Ldnull(0x75, 0);
  L00020: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = UnityEngine.Object::op_Equality(UnityEngine.Object, UnityEngine.Object)
  L00021: vm.CallExtern(0x7A, 65539); // argc=1; method[3] = bq.impl.param_wrapper::op_Implicit(System.Boolean)
  L00022: vm.Ldarg(0xA4, 0);
  L00023: vm.CallExtern(0x7A, 65540); // argc=1; method[4] = UnityEngine.Component::get_transform()
  L00024: vm.CallExtern(0x7A, 65541); // argc=1; method[5] = UnityEngine.Transform::get_parent()
  L00025: vm.Ldnull(0x75, 0);
  L00026: vm.CallExtern(0x7A, 131078); // argc=2; method[6] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00027: vm.CallExtern(0x7A, 65539); // argc=1; method[3] = bq.impl.param_wrapper::op_Implicit(System.Boolean)
  L00028: vm.CallExtern(0x7A, 262151); // argc=4; method[7] = bq.log::info(System.String, bq.impl.param_wrapper, bq.impl.param_wrapper)
  L00029: vm.Pop(0x80, 0);
  L00030: vm.Ldarg(0xA4, 0);
  L00031: vm.Ldfld(0xA7, 2); // field[2] = parentTextRect; declaringType=1
  L00032: vm.Ldnull(0x75, 0);
  L00033: vm.CallExtern(0x7A, 131072); // argc=2; method[0] = UnityEngine.Object::op_Equality(UnityEngine.Object, UnityEngine.Object)
  L00034: vm.Brfalse(0x86, 13); // branch target PC=47; relative
  L00035: vm.Ldarg(0xA4, 0);
  L00036: vm.CallExtern(0x7A, 65540); // argc=1; method[4] = UnityEngine.Component::get_transform()
  L00037: vm.CallExtern(0x7A, 65541); // argc=1; method[5] = UnityEngine.Transform::get_parent()
  L00038: vm.Ldnull(0x75, 0);
  L00039: vm.CallExtern(0x7A, 131078); // argc=2; method[6] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00040: vm.Brfalse(0x86, 7); // branch target PC=47; relative
  L00041: vm.Ldarg(0xA4, 0);
  L00042: vm.Ldarg(0xA4, 0);
  L00043: vm.CallExtern(0x7A, 65540); // argc=1; method[4] = UnityEngine.Component::get_transform()
  L00044: vm.CallExtern(0x7A, 65541); // argc=1; method[5] = UnityEngine.Transform::get_parent()
  L00045: vm.CallExtern(0x7A, 65544); // argc=1; method[8] = UnityEngine.Component::GetComponent()
  L00046: vm.Stfld(0x4B, 2); // field[2] = parentTextRect; declaringType=1
  L00047: vm.Ldsfld(0x3C, 1); // field[1] = SGameLog; declaringType=6
  L00048: vm.Ldstr(0x27, 1); // string[1] = " SetRectTransform end"
  L00049: vm.CallExtern(0x7A, 131081); // argc=2; method[9] = bq.log::info(System.String)
  L00050: vm.Pop(0x80, 0);
  L00051: vm.Ret(0xAD, 0);
}
