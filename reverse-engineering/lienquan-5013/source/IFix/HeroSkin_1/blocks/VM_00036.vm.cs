// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00036(VmState vm) {
  L00000: vm.StackSpace(0x92, 65539);
  L00001: vm.Ldarg(0xA4, 0);
  L00002: vm.Ldarg(0xA4, 1);
  L00003: vm.CallExtern(0x7A, 131668); // argc=2; method[596] = Assets.Scripts.GameSystem.VoiceSys::FindVoiceRoom(System.String)
  L00004: vm.Stloc(0x24, 0);
  L00005: vm.Ldloc(0x48, 0);
  L00006: vm.Brtrue(0x7F, 9); // branch target PC=15; relative
  L00007: vm.Ldsfld(0x3C, 0); // field[0] = SGameLog; declaringType=1
  L00008: vm.Ldstr(0x27, 134); // string[134] = "[VoiceSys] JoinRoom failed, room:{0} is null"
  L00009: vm.Ldarg(0xA4, 1);
  L00010: vm.CallExtern(0x7A, 65743); // argc=1; method[207] = bq.impl.param_wrapper::op_Implicit(System.String)
  L00011: vm.CallExtern(0x7A, 196652); // argc=3; method[44] = bq.log::info(System.String, bq.impl.param_wrapper)
  L00012: vm.Pop(0x80, 0);
  L00013: vm.Ldc_I4(0x8F, 0);
  L00014: vm.Ret(0xAD, 1);
  L00015: vm.Ldloc(0x48, 0);
  L00016: vm.Ldarg(0xA4, 1);
  L00017: vm.CallExtern(0x7A, 131669); // argc=2; method[597] = Assets.Scripts.GameSystem.VoiceRoom::EnterRoomInternal(System.String)
  L00018: vm.Ldc_I4(0x8F, 0);
  L00019: vm.Ceq(0xA6, 0);
  L00020: vm.Ret(0xAD, 1);
}
