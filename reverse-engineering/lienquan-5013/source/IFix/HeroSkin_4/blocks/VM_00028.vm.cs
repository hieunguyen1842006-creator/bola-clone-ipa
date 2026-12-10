// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: [[0, 14, 1, 15, 15, 18]]
void VM_00028(VmState vm) {
  L00000: vm.StackSpace(0x92, 1);
  L00001: vm.Ldstr(0x27, 6); // string[6] = "d52a0cbc6d024697170bafac38ff8ad352b06c798bc7675cabd51b264e87b439a31e5ff7437320ad6a65ade852ffe7be7c"
  L00002: vm.Call(0x2D, 65539); // argc=1; VM_00003
  L00003: vm.CallExtern(0x7A, 65621); // argc=1; method[85] = UnityEngine.PlayerPrefs::DeleteKey(System.String)
  L00004: vm.Ldstr(0x27, 73); // string[73] = "라이선스상태저장소.표시코드"
  L00005: vm.CallExtern(0x7A, 65621); // argc=1; method[85] = UnityEngine.PlayerPrefs::DeleteKey(System.String)
  L00006: vm.Ldstr(0x27, 74); // string[74] = "라이선스상태저장소.만료시각"
  L00007: vm.CallExtern(0x7A, 65621); // argc=1; method[85] = UnityEngine.PlayerPrefs::DeleteKey(System.String)
  L00008: vm.Ldstr(0x27, 75); // string[75] = "라이선스상태저장소.패키지명"
  L00009: vm.CallExtern(0x7A, 65621); // argc=1; method[85] = UnityEngine.PlayerPrefs::DeleteKey(System.String)
  L00010: vm.Ldstr(0x27, 76); // string[76] = "라이선스상태저장소.활성기능수"
  L00011: vm.CallExtern(0x7A, 65621); // argc=1; method[85] = UnityEngine.PlayerPrefs::DeleteKey(System.String)
  L00012: vm.CallExtern(0x7A, 84); // argc=0; method[84] = UnityEngine.PlayerPrefs::Save()
  L00013: vm.Br(0x5D, 5); // branch target PC=18; relative
  L00014: vm.Nop(0x67, 0);
  L00015: vm.Pop(0x80, 0);
  L00016: vm.Br(0x5D, 2); // branch target PC=18; relative
  L00017: vm.Nop(0x67, 0);
  L00018: vm.Ret(0xAD, 0);
}
