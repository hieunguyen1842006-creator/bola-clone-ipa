// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00032(VmState vm) {
  L00000: vm.StackSpace(0x92, 131076);
  L00001: vm.Ldc_I4(0x8F, 24851);
  L00002: vm.CallExtern(0x7A, 65540); // argc=1; method[4] = bq.TsHotfixCommonHelper::CheckNeedHot(System.Int32)
  L00003: vm.Brfalse(0x86, 10); // branch target PC=13; relative
  L00004: vm.Ldc_I4(0x8F, 24851);
  L00005: vm.Ldloca(0x0D, 0);
  L00006: vm.Ldloca(0x0D, 1);
  L00007: vm.Ldarg(0xA4, 0);
  L00008: vm.CallExtern(0x7A, 262192); // argc=4; method[48] = bq.TsHotfixCommonHelper::TryExecuteHotUpdateUnsafe(System.Int32, System.Boolean&, System.Object&, System.Object)
  L00009: vm.Brfalse(0x86, 4); // branch target PC=13; relative
  L00010: vm.Ldloc(0x48, 0);
  L00011: vm.Brfalse(0x86, 2); // branch target PC=13; relative
  L00012: vm.Ret(0xAD, 0);
  L00013: vm.Ldarg(0xA4, 0);
  L00014: vm.Ldarg(0xA4, 0);
  L00015: vm.Ldfld(0xA7, 163); // field[163] = m_startParam; declaringType=228
  L00016: vm.Isinst(0x18, 4); // type[4] = System.String, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00017: vm.Brtrue(0x7F, 3); // branch target PC=20; relative
  L00018: vm.Ldsfld(0x3C, 143); // field[143] = Empty; declaringType=4
  L00019: vm.Br(0x5D, 4); // branch target PC=23; relative
  L00020: vm.Ldarg(0xA4, 0);
  L00021: vm.Ldfld(0xA7, 163); // field[163] = m_startParam; declaringType=228
  L00022: vm.Castclass(0x58, 4); // type[4] = System.String, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00023: vm.Stfld(0x4B, 164); // field[164] = m_email; declaringType=229
  L00024: vm.Ldarg(0xA4, 0);
  L00025: vm.CallExtern(0x7A, 66099); // argc=1; method[563] = Assets.Scripts.GameSystem.CLogicWaitEmailLogic::InitViewData()
  L00026: vm.Ldsfld(0x3C, 165); // field[165] = PLAYER_JOIN_TEAM; declaringType=40
  L00027: vm.Ldarg(0xA4, 0);
  L00028: vm.Ldftn(0x06, 564);
  L00029: vm.Newobj(0x49, 131270); // argc=2; method[198] = System.Action::.ctor(System.Object, System.IntPtr)
  L00030: vm.CallExtern(0x7A, 131637); // argc=2; method[565] = FEventRegister::AddEventHandler(System.Action)
  L00031: vm.CallExtern(0x7A, 566); // argc=0; method[566] = Singleton`1[[Assets.Scripts.UI.CUIEventManager::GetInstance()
  L00032: vm.Ldc_I4(0x8F, 92661);
  L00033: vm.Ldarg(0xA4, 0);
  L00034: vm.Ldftn(0x06, 567);
  L00035: vm.Newobj(0x49, 131640); // argc=2; method[568] = System.Action`1[[Assets.Scripts.UI.CUIEvent::.ctor(System.Object, System.IntPtr)
  L00036: vm.CallExtern(0x7A, 197177); // argc=3; method[569] = Assets.Scripts.UI.CUIEventManager::AddUIEventListener(Assets.Scripts.UI.enUIEventID, System.Action`1[[Assets.Scripts.UI.CUIEvent)
  L00037: vm.CallExtern(0x7A, 570); // argc=0; method[570] = Singleton`1[[Assets.Scripts.UI.CUIEventManager::GetInstance()
  L00038: vm.Ldc_I4(0x8F, 92662);
  L00039: vm.Ldarg(0xA4, 0);
  L00040: vm.Ldftn(0x06, 571);
  L00041: vm.Newobj(0x49, 131640); // argc=2; method[568] = System.Action`1[[Assets.Scripts.UI.CUIEvent::.ctor(System.Object, System.IntPtr)
  L00042: vm.CallExtern(0x7A, 197177); // argc=3; method[569] = Assets.Scripts.UI.CUIEventManager::AddUIEventListener(Assets.Scripts.UI.enUIEventID, System.Action`1[[Assets.Scripts.UI.CUIEvent)
  L00043: vm.Ret(0xAD, 0);
}
