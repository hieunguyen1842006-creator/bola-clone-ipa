// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00040(VmState vm) {
  L00000: vm.StackSpace(0x92, 8);
  L00001: vm.CallExtern(0x7A, 586); // argc=0; method[586] = Singleton`1[[Assets.Scripts.GameSystem.CRoleInfoManager::GetInstance()
  L00002: vm.Ldarg(0xA4, 2);
  L00003: vm.CallExtern(0x7A, 131695); // argc=2; method[623] = Assets.Scripts.GameSystem.CRoleInfoManager::SetMaterUUID(System.UInt64)
  L00004: vm.CallExtern(0x7A, 586); // argc=0; method[586] = Singleton`1[[Assets.Scripts.GameSystem.CRoleInfoManager::GetInstance()
  L00005: vm.Ldc_I4(0x8F, 1);
  L00006: vm.Ldarg(0xA4, 2);
  L00007: vm.Ldarg(0xA4, 3);
  L00008: vm.CallExtern(0x7A, 262768); // argc=4; method[624] = Assets.Scripts.GameSystem.CRoleInfoManager::CreateRoleInfo(Assets.Scripts.GameSystem.enROLEINFO_TYPE, System.UInt64, System.Int32)
  L00009: vm.Pop(0x80, 0);
  L00010: vm.Call(0x2D, 41); // argc=0; VM_00041
  L00011: vm.Ret(0xAD, 0);
}
