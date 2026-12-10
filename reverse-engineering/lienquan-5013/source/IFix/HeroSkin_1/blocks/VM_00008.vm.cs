// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: []
void VM_00008(VmState vm) {
  L00000: vm.StackSpace(0x92, 393233);
  L00001: vm.Ldloca(0x0D, 0);
  L00002: vm.Initobj(0x97, 47); // type[47] = ResData.RES_LANE_TYPE, AovTdr, Version=0.0.0.0, Culture=neutral, PublicKeyToken=null
  L00003: vm.Ldc_I4(0x8F, 17512);
  L00004: vm.CallExtern(0x7A, 65540); // argc=1; method[4] = bq.TsHotfixCommonHelper::CheckNeedHot(System.Int32)
  L00005: vm.Brfalse(0x86, 23); // branch target PC=28; relative
  L00006: vm.Ldc_I4(0x8F, 17512);
  L00007: vm.Ldloca(0x0D, 4);
  L00008: vm.Ldloca(0x0D, 5);
  L00009: vm.Ldarg(0xA4, 0);
  L00010: vm.Ldstr(0x27, 3); // string[3] = "o"
  L00011: vm.Ldarg(0xA4, 1);
  L00012: vm.Ldnull(0x75, 0);
  L00013: vm.Ldnull(0x75, 0);
  L00014: vm.Ldnull(0x75, 0);
  L00015: vm.Ldnull(0x75, 0);
  L00016: vm.Ldnull(0x75, 0);
  L00017: vm.Ldnull(0x75, 0);
  L00018: vm.Ldnull(0x75, 0);
  L00019: vm.Ldnull(0x75, 0);
  L00020: vm.Ldnull(0x75, 0);
  L00021: vm.Ldnull(0x75, 0);
  L00022: vm.Ldnull(0x75, 0);
  L00023: vm.CallExtern(0x7A, 1114126); // argc=17; method[14] = bq.TsHotfixCommonHelper::TryExecuteHotUpdateUnsafe(System.Int32, System.Boolean&, System.Object&, System.Object, System.String, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object, System.Object)
  L00024: vm.Brfalse(0x86, 4); // branch target PC=28; relative
  L00025: vm.Ldloc(0x48, 4);
  L00026: vm.Brfalse(0x86, 2); // branch target PC=28; relative
  L00027: vm.Ret(0xAD, 0);
  L00028: vm.CallExtern(0x7A, 59); // argc=0; method[59] = Singleton`1[[Assets.Scripts.GameSystem.CHeroSelectNormalSystem::get_instance()
  L00029: vm.Ldarg(0xA4, 1);
  L00030: vm.CallExtern(0x7A, 131132); // argc=2; method[60] = Assets.Scripts.GameSystem.CHeroSelectNormalSystem::GetMemberRoadType(Assets.Scripts.GameSystem.MemberInfo)
  L00031: vm.Stloc(0x24, 0);
  L00032: vm.Ldarg(0xA4, 1);
  L00033: vm.Ldfld(0xA7, 33); // field[33] = ChoiceHero; declaringType=50
  L00034: vm.Ldc_I4(0x8F, 0);
  L00035: vm.Ldelem_Ref(0x81, 0);
  L00036: vm.Ldfld(0xA7, 34); // field[34] = stBaseInfo; declaringType=51
  L00037: vm.Ldfld(0xA7, 35); // field[35] = stCommonInfo; declaringType=52
  L00038: vm.Ldfld(0xA7, 36); // field[36] = dwHeroID; declaringType=53
  L00039: vm.Stloc(0x24, 1);
  L00040: vm.Ldarg(0xA4, 0);
  L00041: vm.Ldfld(0xA7, 37); // field[37] = questionIcon; declaringType=54
  L00042: vm.Ldnull(0x75, 0);
  L00043: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00044: vm.Brfalse(0x86, 7); // branch target PC=51; relative
  L00045: vm.Ldarg(0xA4, 0);
  L00046: vm.Ldfld(0xA7, 37); // field[37] = questionIcon; declaringType=54
  L00047: vm.Ldloc(0x48, 1);
  L00048: vm.Ldc_I4(0x8F, 0);
  L00049: vm.Ceq(0xA6, 0);
  L00050: vm.CallExtern(0x7A, 131133); // argc=2; method[61] = GameObjectExtension::CustomSetActive(UnityEngine.GameObject, System.Boolean)
  L00051: vm.Ldarg(0xA4, 0);
  L00052: vm.Ldfld(0xA7, 38); // field[38] = LaneGo; declaringType=54
  L00053: vm.Ldnull(0x75, 0);
  L00054: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00055: vm.Brfalse(0x86, 5); // branch target PC=60; relative
  L00056: vm.Ldarg(0xA4, 0);
  L00057: vm.Ldfld(0xA7, 38); // field[38] = LaneGo; declaringType=54
  L00058: vm.Ldc_I4(0x8F, 0);
  L00059: vm.CallExtern(0x7A, 131133); // argc=2; method[61] = GameObjectExtension::CustomSetActive(UnityEngine.GameObject, System.Boolean)
  L00060: vm.Ldarg(0xA4, 0);
  L00061: vm.Ldfld(0xA7, 39); // field[39] = LaneWithoutHeroGo; declaringType=54
  L00062: vm.Ldnull(0x75, 0);
  L00063: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00064: vm.Brfalse(0x86, 5); // branch target PC=69; relative
  L00065: vm.Ldarg(0xA4, 0);
  L00066: vm.Ldfld(0xA7, 39); // field[39] = LaneWithoutHeroGo; declaringType=54
  L00067: vm.Ldc_I4(0x8F, 0);
  L00068: vm.CallExtern(0x7A, 131133); // argc=2; method[61] = GameObjectExtension::CustomSetActive(UnityEngine.GameObject, System.Boolean)
  L00069: vm.Ldarg(0xA4, 0);
  L00070: vm.Ldfld(0xA7, 40); // field[40] = HeroIconImage; declaringType=54
  L00071: vm.Ldnull(0x75, 0);
  L00072: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00073: vm.Brfalse(0x86, 8); // branch target PC=81; relative
  L00074: vm.Ldarg(0xA4, 0);
  L00075: vm.Ldfld(0xA7, 40); // field[40] = HeroIconImage; declaringType=54
  L00076: vm.CallExtern(0x7A, 65598); // argc=1; method[62] = UnityEngine.Component::get_gameObject()
  L00077: vm.Ldloc(0x48, 1);
  L00078: vm.Ldc_I4(0x8F, 0);
  L00079: vm.Cgt_Un(0x02, 0);
  L00080: vm.CallExtern(0x7A, 131133); // argc=2; method[61] = GameObjectExtension::CustomSetActive(UnityEngine.GameObject, System.Boolean)
  L00081: vm.Ldarg(0xA4, 0);
  L00082: vm.Ldarg(0xA4, 1);
  L00083: vm.CallExtern(0x7A, 131135); // argc=2; method[63] = Assets.Scripts.GameSystem.PlayerSelectHeroItemView::RefreshIsPrepare(Assets.Scripts.GameSystem.MemberInfo)
  L00084: vm.Ldloc(0x48, 1);
  L00085: vm.Brfalse(0x86, 19); // branch target PC=104; relative
  L00086: vm.Ldarg(0xA4, 0);
  L00087: vm.Ldarg(0xA4, 1);
  L00088: vm.CallExtern(0x7A, 131136); // argc=2; method[64] = Assets.Scripts.GameSystem.PlayerSelectHeroItemView::SetMowen(Assets.Scripts.GameSystem.MemberInfo)
  L00089: vm.Pop(0x80, 0);
  L00090: vm.Ldarg(0xA4, 0);
  L00091: vm.Ldarg(0xA4, 0);
  L00092: vm.Ldfld(0xA7, 38); // field[38] = LaneGo; declaringType=54
  L00093: vm.Ldarg(0xA4, 0);
  L00094: vm.Ldfld(0xA7, 41); // field[41] = LaneImage; declaringType=54
  L00095: vm.Ldloc(0x48, 0);
  L00096: vm.CallExtern(0x7A, 262209); // argc=4; method[65] = Assets.Scripts.GameSystem.PlayerSelectHeroItemView::RefreshSelectRoadType(UnityEngine.GameObject, UnityEngine.UI.Image, ResData.RES_LANE_TYPE)
  L00097: vm.Ldarg(0xA4, 0);
  L00098: vm.Ldfld(0xA7, 40); // field[40] = HeroIconImage; declaringType=54
  L00099: vm.Ldarg(0xA4, 1);
  L00100: vm.Ldarg(0xA4, 0);
  L00101: vm.Ldfld(0xA7, 4); // field[4] = m_belongedFormScript; declaringType=21
  L00102: vm.CallExtern(0x7A, 196674); // argc=3; method[66] = Assets.Scripts.GameSystem.CHeroSelectBaseSystem::setHeroSkinImage(UnityEngine.UI.Image, Assets.Scripts.GameSystem.MemberInfo, Assets.Scripts.UI.OLDSYS_CUIFormScript)
  L00103: vm.Br(0x5D, 63); // branch target PC=166; relative
  L00104: vm.Ldarg(0xA4, 0);
  L00105: vm.Ldfld(0xA7, 42); // field[42] = MowenItem; declaringType=54
  L00106: vm.CallExtern(0x7A, 65603); // argc=1; method[67] = UnityEngine.Object::op_Implicit(UnityEngine.Object)
  L00107: vm.Brfalse(0x86, 6); // branch target PC=113; relative
  L00108: vm.Ldarg(0xA4, 0);
  L00109: vm.Ldfld(0xA7, 42); // field[42] = MowenItem; declaringType=54
  L00110: vm.CallExtern(0x7A, 65598); // argc=1; method[62] = UnityEngine.Component::get_gameObject()
  L00111: vm.Ldc_I4(0x8F, 0);
  L00112: vm.CallExtern(0x7A, 131133); // argc=2; method[61] = GameObjectExtension::CustomSetActive(UnityEngine.GameObject, System.Boolean)
  L00113: vm.CallExtern(0x7A, 68); // argc=0; method[68] = Singleton`1[[Assets.Scripts.GameSystem.CHeroSelectBaseSystem::get_instance()
  L00114: vm.CallExtern(0x7A, 65605); // argc=1; method[69] = Assets.Scripts.GameSystem.CHeroSelectBaseSystem::IsMobaMode()
  L00115: vm.Brfalse(0x86, 51); // branch target PC=166; relative
  L00116: vm.Ldstr(0x27, 26); // string[26] = "TNPC_ComputerHead"
  L00117: vm.Ldc_I4(0x8F, 0);
  L00118: vm.Ldc_I4(0x8F, 0);
  L00119: vm.CallExtern(0x7A, 196628); // argc=3; method[20] = bq.ccs::get_settings_value_bool(System.String, System.Boolean, System.Boolean)
  L00120: vm.Brtrue(0x7F, 9); // branch target PC=129; relative
  L00121: vm.Ldarg(0xA4, 0);
  L00122: vm.Ldarg(0xA4, 0);
  L00123: vm.Ldfld(0xA7, 39); // field[39] = LaneWithoutHeroGo; declaringType=54
  L00124: vm.Ldarg(0xA4, 0);
  L00125: vm.Ldfld(0xA7, 43); // field[43] = LaneWithoutHeroImage; declaringType=54
  L00126: vm.Ldloc(0x48, 0);
  L00127: vm.CallExtern(0x7A, 262209); // argc=4; method[65] = Assets.Scripts.GameSystem.PlayerSelectHeroItemView::RefreshSelectRoadType(UnityEngine.GameObject, UnityEngine.UI.Image, ResData.RES_LANE_TYPE)
  L00128: vm.Br(0x5D, 38); // branch target PC=166; relative
  L00129: vm.Ldarg(0xA4, 1);
  L00130: vm.Ldfld(0xA7, 44); // field[44] = RoomMemberType; declaringType=50
  L00131: vm.Ldc_I4(0x8F, 2);
  L00132: vm.Bne_Un(0x2B, 27); // branch target PC=159; relative
  L00133: vm.CallExtern(0x7A, 70); // argc=0; method[70] = Singleton`1[[Assets.Scripts.GameSystem.CHeroSelectBaseSystem::get_instance()
  L00134: vm.CallExtern(0x7A, 65607); // argc=1; method[71] = Assets.Scripts.GameSystem.CHeroSelectBaseSystem::get_roomInfo()
  L00135: vm.Ldfld(0xA7, 45); // field[45] = roomAttrib; declaringType=62
  L00136: vm.Ldfld(0xA7, 46); // field[46] = bWarmBattle; declaringType=63
  L00137: vm.Brtrue(0x7F, 22); // branch target PC=159; relative
  L00138: vm.Ldarg(0xA4, 0);
  L00139: vm.Ldfld(0xA7, 40); // field[40] = HeroIconImage; declaringType=54
  L00140: vm.Ldsfld(0x3C, 47); // field[47] = s_Sprite_System_HeroSelect_Dir; declaringType=64
  L00141: vm.Ldstr(0x27, 27); // string[27] = "Img_ComputerHead"
  L00142: vm.CallExtern(0x7A, 131118); // argc=2; method[46] = System.String::Concat(System.String, System.String)
  L00143: vm.CallExtern(0x7A, 131144); // argc=2; method[72] = Assets.Scripts.UI.ImageExtension::SetSprite(UnityEngine.UI.Image, System.String)
  L00144: vm.Ldarg(0xA4, 0);
  L00145: vm.Ldfld(0xA7, 40); // field[40] = HeroIconImage; declaringType=54
  L00146: vm.Ldnull(0x75, 0);
  L00147: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00148: vm.Brfalse(0x86, 6); // branch target PC=154; relative
  L00149: vm.Ldarg(0xA4, 0);
  L00150: vm.Ldfld(0xA7, 40); // field[40] = HeroIconImage; declaringType=54
  L00151: vm.CallExtern(0x7A, 65598); // argc=1; method[62] = UnityEngine.Component::get_gameObject()
  L00152: vm.Ldc_I4(0x8F, 1);
  L00153: vm.CallExtern(0x7A, 131133); // argc=2; method[61] = GameObjectExtension::CustomSetActive(UnityEngine.GameObject, System.Boolean)
  L00154: vm.Ldarg(0xA4, 0);
  L00155: vm.Ldfld(0xA7, 37); // field[37] = questionIcon; declaringType=54
  L00156: vm.Ldc_I4(0x8F, 0);
  L00157: vm.CallExtern(0x7A, 131133); // argc=2; method[61] = GameObjectExtension::CustomSetActive(UnityEngine.GameObject, System.Boolean)
  L00158: vm.Br(0x5D, 8); // branch target PC=166; relative
  L00159: vm.Ldarg(0xA4, 0);
  L00160: vm.Ldarg(0xA4, 0);
  L00161: vm.Ldfld(0xA7, 39); // field[39] = LaneWithoutHeroGo; declaringType=54
  L00162: vm.Ldarg(0xA4, 0);
  L00163: vm.Ldfld(0xA7, 43); // field[43] = LaneWithoutHeroImage; declaringType=54
  L00164: vm.Ldloc(0x48, 0);
  L00165: vm.CallExtern(0x7A, 262209); // argc=4; method[65] = Assets.Scripts.GameSystem.PlayerSelectHeroItemView::RefreshSelectRoadType(UnityEngine.GameObject, UnityEngine.UI.Image, ResData.RES_LANE_TYPE)
  L00166: vm.Ldarg(0xA4, 0);
  L00167: vm.Ldfld(0xA7, 38); // field[38] = LaneGo; declaringType=54
  L00168: vm.Ldnull(0x75, 0);
  L00169: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00170: vm.Brfalse(0x86, 5); // branch target PC=175; relative
  L00171: vm.Ldarg(0xA4, 0);
  L00172: vm.Ldfld(0xA7, 38); // field[38] = LaneGo; declaringType=54
  L00173: vm.CallExtern(0x7A, 65609); // argc=1; method[73] = UnityEngine.GameObject::get_activeSelf()
  L00174: vm.Br(0x5D, 2); // branch target PC=176; relative
  L00175: vm.Ldc_I4(0x8F, 0);
  L00176: vm.Stloc(0x24, 2);
  L00177: vm.Ldarg(0xA4, 0);
  L00178: vm.Ldfld(0xA7, 39); // field[39] = LaneWithoutHeroGo; declaringType=54
  L00179: vm.Ldnull(0x75, 0);
  L00180: vm.CallExtern(0x7A, 131087); // argc=2; method[15] = UnityEngine.Object::op_Inequality(UnityEngine.Object, UnityEngine.Object)
  L00181: vm.Brfalse(0x86, 5); // branch target PC=186; relative
  L00182: vm.Ldarg(0xA4, 0);
  L00183: vm.Ldfld(0xA7, 39); // field[39] = LaneWithoutHeroGo; declaringType=54
  L00184: vm.CallExtern(0x7A, 65609); // argc=1; method[73] = UnityEngine.GameObject::get_activeSelf()
  L00185: vm.Br(0x5D, 2); // branch target PC=187; relative
  L00186: vm.Ldc_I4(0x8F, 0);
  L00187: vm.Stloc(0x24, 3);
  L00188: vm.Ldarg(0xA4, 0);
  L00189: vm.Ldfld(0xA7, 48); // field[48] = last_afterShow; declaringType=54
  L00190: vm.Ldloc(0x48, 2);
  L00191: vm.Beq(0x6E, 9); // branch target PC=200; relative
  L00192: vm.Ldarg(0xA4, 0);
  L00193: vm.Ldfld(0xA7, 49); // field[49] = last_beforeShow; declaringType=54
  L00194: vm.Ldloc(0x48, 3);
  L00195: vm.Beq(0x6E, 5); // branch target PC=200; relative
  L00196: vm.Ldarg(0xA4, 0);
  L00197: vm.Ldc_I4(0x8F, 1);
  L00198: vm.Stfld(0x4B, 50); // field[50] = replayRoadConflictTag; declaringType=54
  L00199: vm.Br(0x5D, 4); // branch target PC=203; relative
  L00200: vm.Ldarg(0xA4, 0);
  L00201: vm.Ldc_I4(0x8F, 0);
  L00202: vm.Stfld(0x4B, 50); // field[50] = replayRoadConflictTag; declaringType=54
  L00203: vm.Ldarg(0xA4, 0);
  L00204: vm.Ldloc(0x48, 2);
  L00205: vm.Stfld(0x4B, 48); // field[48] = last_afterShow; declaringType=54
  L00206: vm.Ldarg(0xA4, 0);
  L00207: vm.Ldloc(0x48, 3);
  L00208: vm.Stfld(0x4B, 49); // field[49] = last_beforeShow; declaringType=54
  L00209: vm.Ldarg(0xA4, 0);
  L00210: vm.Ldarg(0xA4, 1);
  L00211: vm.CallExtern(0x7A, 131146); // argc=2; method[74] = Assets.Scripts.GameSystem.PlayerSelectHeroItemView::SetHeroName(Assets.Scripts.GameSystem.MemberInfo)
  L00212: vm.Ldarg(0xA4, 0);
  L00213: vm.Ldfld(0xA7, 51); // field[51] = needRefreshBattleGuessIcon; declaringType=54
  L00214: vm.Brfalse(0x86, 3); // branch target PC=217; relative
  L00215: vm.Ldarg(0xA4, 0);
  L00216: vm.CallExtern(0x7A, 65611); // argc=1; method[75] = Assets.Scripts.GameSystem.PlayerSelectHeroItemView::SetBattleGuessIconImg()
  L00217: vm.Ret(0xAD, 0);
}
