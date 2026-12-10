/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessLogicBase } from "gameframework";
import { appInstance } from "../../../MainApp.mjs";
import DimensionSystem from "./DimensionSystem.mjs";
import { UIEventId } from "../../Common/UIEventId.mjs";
import { bqlog } from "../../../Plugins/BqLog.mjs";

class DimensionLogic extends CBusinessLogicBase {
  static SetIsCreatingRole(state) {
    bqlog.SGameLog.info(` SetIsCreatingRole state :  ${state}`);
    N.CDimensionSystem.instance.IsCreatingRole = state;
  }
  static OpenCreateRoleForm(uievent) {
    if (N.CDimensionSystem.instance.IsCreatingRole) {
      bqlog.SGameLog.info(" OpenCreateRoleForm  N.CDimensionSystem.instance.IsCreatingRole");
      return;
    }
    DimensionLogic.SetIsCreatingRole(true);
    appInstance.StartLogic(DimensionLogic.CreateRoleFormLogic, uievent?.m_customizedParams);
  }
  static CloseCreateRoleForm() {
    DimensionLogic.SetIsCreatingRole(false);
    N.CUIManager.instance.CloseForm(DimensionLogic.DimensionFormPaths.DimensionCreateRolePath);
  }
  static OpenCreateRoleLowForm(uievent) {
    if (N.CDimensionSystem.instance.IsCreatingRole) {
      bqlog.SGameLog.info(" OpenCreateRoleLowForm  N.CDimensionSystem.instance.IsCreatingRole");
      return;
    }
    DimensionLogic.SetIsCreatingRole(true);
    appInstance.StartLogic(DimensionLogic.CreateRoleLowFormLogic, uievent?.m_customizedParams);
  }
  static CloseCreateRoleLowForm() {
    DimensionLogic.SetIsCreatingRole(false);
    N.CUIManager.instance.CloseForm(DimensionLogic.DimensionFormPaths.DimensionCreateRoleLowPath);
  }
  static OpenClosetForm(uievent) {
    appInstance.StartLogic(DimensionLogic.ClosetFormLogic, uievent?.m_customizedParams);
  }
  static OpenBattlePreviewForm(uievent) {
    appInstance.StartLogic(DimensionLogic.BattlePreviewFormLogic, uievent?.m_customizedParams);
  }
  static ShowReward(rewards) {
    appInstance.DispatchUIEvent(UIEventId.DimensionRewardPopEvent, rewards);
  }
  static OpenBannerForm(uievent) {
    appInstance.StartLogic(DimensionLogic.BannerFormLogic, uievent?.m_customizedParams);
  }
  GetCurentApp() {
    return appInstance;
  }
  DoStart() {
    N.console.log("[Dimension] DimensionLogic:DoStart");
    appInstance.RegistSystem(DimensionSystem);
    bqlog.SGameLog.info(" Dimension_LobbyEntryClick AddUIEventListener DimensionCreateRole_Begin");
    appInstance.AddUIEventListener(2124198658, this.OnDimensionCreateRoleBegin, this);
    appInstance.AddUIEventListener(-2040304331, this.OnDimensionCreateRoleOpen, this);
    appInstance.AddUIEventListener(861439088, this.OnDimensionCreateRoleLowOpen, this);
    appInstance.AddUIEventListener(395003787, this.OnDimensionClosetOpen, this);
    appInstance.AddUIEventListener(1649178911, this.OnDimensionClosetClose, this);
    appInstance.AddUIEventListener(-1971426653, this.OnDimensionBattlePreviewOpen, this);
    appInstance.AddUIEventListener(1304279303, this.OnDimensionBattlePreviewClose, this);
    appInstance.AddUIEventListener(194645979, this.OnDimensionBannerOpen, this);
    appInstance.AddUIEventListener(-266945841, this.OnDimensionBannerClose, this);
    appInstance.AddUIEventListener(-1003505006, this.OnDimensionSwitchGenderOpen, this);
    appInstance.AddUIEventListener(1245079288, this.OnDimensionSwitchGenderClose, this);
    appInstance.AddUIEventListener(1802515706, this.OnUseSwitchGenderCardItem, this);
  }
  DoStop() {
    N.console.log("[Dimension] DimensionLogic:DoStop");
    appInstance.RemoveUIEventListener(2124198658, this.OnDimensionCreateRoleBegin, this);
    appInstance.RemoveUIEventListener(-2040304331, this.OnDimensionCreateRoleOpen, this);
    appInstance.RemoveUIEventListener(861439088, this.OnDimensionCreateRoleLowOpen, this);
    appInstance.RemoveUIEventListener(395003787, this.OnDimensionClosetOpen, this);
    appInstance.RemoveUIEventListener(1649178911, this.OnDimensionClosetClose, this);
    appInstance.RemoveUIEventListener(-1971426653, this.OnDimensionBattlePreviewOpen, this);
    appInstance.RemoveUIEventListener(1304279303, this.OnDimensionBattlePreviewClose, this);
    appInstance.RemoveUIEventListener(194645979, this.OnDimensionBannerOpen, this);
    appInstance.RemoveUIEventListener(-266945841, this.OnDimensionBannerClose, this);
    appInstance.RemoveUIEventListener(1802515706, this.OnUseSwitchGenderCardItem, this);
  }
  OnDimensionCreateRoleBegin(_uievent) {
    const canCreateRole = N.CDimensionSystem.CanDimensionCreateRole(true);
    const isDimensionCreateRoleFormOpen = N.CDimensionUtility.IsDimensionCreateRoleFormOpen();
    bqlog.SGameLog.info("DimensionLogic:OnDimensionCreateRoleBegin canCreateRole: {0}  isDimensionCreateRoleFormOpen: {1}", canCreateRole, isDimensionCreateRoleFormOpen);
    if (!canCreateRole || (isDimensionCreateRoleFormOpen)) {
      return;
    }
    if (N.CUICommonSystem.GetCurrentDeviceIsLow()) {
      appInstance.DispatchUIEvent_NoParam(861439088);
      bqlog.SGameLog.info("DimensionLogic:OnDimensionCreateRoleBegin——Low Device");
      return;
    }
    appInstance.DispatchUIEvent_NoParam(-2040304331);
    bqlog.SGameLog.info("DimensionLogic:OnDimensionCreateRoleBegin——Normal Device");
  }
  OnDimensionCreateRoleOpen(uievent) {
    bqlog.SGameLog.info(" DimensionLogic:OnDimensionCreateRoleOpen ");
    DimensionLogic.OpenCreateRoleForm(uievent);
  }
  OnDimensionCreateRoleLowOpen(uievent) {
    DimensionLogic.OpenCreateRoleLowForm(uievent);
  }
  OnDimensionClosetOpen(uievent) {
    N.CLingBaoUtility.BeginSample("Dimension.Closet.Open");
    DimensionLogic.OpenClosetForm(uievent);
    N.CLingBaoUtility.EndSample("Dimension.Closet.Open");
  }
  OnDimensionClosetClose(_uievent) {
  }
  OnDimensionBattlePreviewOpen(uievent) {
    DimensionLogic.OpenBattlePreviewForm(uievent);
  }
  OnDimensionBattlePreviewClose(_uievent) {
  }
  OnDimensionBannerOpen(uievent) {
    DimensionLogic.OpenBannerForm(uievent);
  }
  OnDimensionBannerClose(_uievent) {
  }
  OnDimensionSwitchGenderOpen(uiEvent) {
    this.OpenSwitchGenderForm(uiEvent);
  }
  OnUseSwitchGenderCardItem(uiEvent) {
    this.OpenSwitchGenderForm(uiEvent, true);
  }
  OnDimensionSwitchGenderClose(_uievent) {
  }
  OpenSwitchGenderForm(_uiEvent, isFromUsingSwitchGenderCard) {
    if (!N.CDimensionHelper.IsDimensionOpened()) {
      N.CMessageBoxHelper.GetInstance().OpenTips("DimensionCloset_SystemNotOpen", true);
      return;
    }
    const dimensionSystem = N.CDimensionSystem.GetInstance();
    if (!N.CDimensionSystem.IsRoleCreated) {
      N.CMessageBoxHelper.GetInstance().OpenTips("DimensionCloset_PlayerNotCreate", true);
      return;
    }
    if (!N.CDimensionHelper.IsDimensionDlcDownloaded(true)) {
      return;
    }
    if (N.CDimensionSystem.IsSwitchGenderCooldown()) {
      return;
    }
    const isFormExisted = Boolean(N.CUIManager.GetInstance().GetForm(DimensionLogic.DimensionFormPaths.SwitchGenderFormPath));
    if (isFormExisted) {
      return;
    }
    N.CLingBaoUtility.BeginSample("Dimension.SwitchGender.Open");
    appInstance.StartLogic(DimensionLogic.SwitchGenderLowFormLogic, isFromUsingSwitchGenderCard);
    N.CLingBaoUtility.EndSample("Dimension.SwitchGender.Open");
    bqlog.SGameLog.info("DimensionLogic:SwitchGender——Low Device");
  }
}
DimensionLogic.DimensionFliterPrefabDir = "Dimension/Cinemachine/Fliter/";
DimensionLogic.Events = { Unload: "DimensionLogic_Event_Unload", Progress: "DimensionLogic_Event_Progress", SceneReady: "DimensionLogic_Event_SceneReady", UISCreenShot: "DimensionLogic_Event_UISCreenShot", CreateRoleRsp: "DimensionLogic_Event_CreateRoleRsp", LoadSquareRsp: "DimensionLogic_Event_LoadSquareRsp", EnterMapRsp: "DimensionLogic_Event_EnterMapRsp", EnterMapNtf: "DimensionLogic_Event_EnterMapNtf", CloseCreateRoleForm: "DimensionLogic_Event_CloseCreateRoleForm", ShowCreateRoleGener: "DimensionLogic_Event_ShowCreateRoleGener", ShowCreateRoleSkip: "DimensionLogic_Event_ShowCreateRoleSkip", OnCreateRoleSkipClick: "DimensionLogic_Event_OnCreateRoleSkipClick", CreateRoleGenerConfirm: "DimensionLogic_Event_CreateRoleGenerConfirm", ClearCreateRoleScene: "DimensionLogic_Event_ClearCreateRoleScene", CreateRoleFinished: "DimensionLogic_Event_CreateRoleFinished", TeleportBegin: "DimensionLogic_Event_TeleportBegin", TeleportLoadProgress: "DimensionLogic_Event_TeleportLoadProgess", TeleportLoadEnd: "DimensionLogic_Event_TeleportLoadEnd", OnClickShot: "DimensionLogic_Event_OnClickShot", HideChatInteractionPanel: "DimensionLogic_Event_HideChatInteractionPanel", EnterScreenShotMode: "DimensionLogic_Event_EnterScreenShotMode", UseCaptureAsSocialDisplay: "DimensionLogic_Event_UseCaptureAsSocialDisplay", CloseScreenShotShareForm: "DimensionLogic_Event_CloseScreenShotShareForm", ChangeGenderRsp: "DimensionLogic_Event_ChangeGenderRsp", SwitchGenderBtnRedDotRefresh: "DimensionLogic_Event_SwitchGenderBtnRedDotRefresh" };
DimensionLogic.CreateRoleFormLogic = "InGamePath:JS/GameScripts/GameSystem/Dimension/CreateRole/DimensionCreateRoleFormLogic.mjs";
DimensionLogic.CreateRoleLowFormLogic = "InGamePath:JS/GameScripts/GameSystem/Dimension/CreateRole/DimensionCreateRoleLowFormLogic.mjs";
DimensionLogic.ClosetFormLogic = "InGamePath:JS/GameScripts/GameSystem/Dimension/Closet/DimensionClosetFormLogic.mjs";
DimensionLogic.BattlePreviewFormLogic = "InGamePath:JS/GameScripts/GameSystem/Dimension/Closet/DimensionBattlePreviewFormLogic.mjs";
DimensionLogic.BannerFormLogic = "InGamePath:JS/GameScripts/GameSystem/Dimension/Guide/DimensionBannerFormLogic.mjs";
DimensionLogic.SwitchGenderFormLogic = "InGamePath:JS/GameScripts/GameSystem/Dimension/SwitchGender/DimensionSwitchGenderFormLogic.mjs";
DimensionLogic.SwitchGenderLowFormLogic = "InGamePath:JS/GameScripts/GameSystem/Dimension/SwitchGender/DimensionSwitchGenderLowFormLogic.mjs";
DimensionLogic.SwitchGenderConfirmFormLogic = "InGamePath:JS/GameScripts/GameSystem/Dimension/SwitchGender/DimensionSwitchGenderConfirmFormLogic.mjs";
DimensionLogic.DimensionFormPaths = { DimensionClosetPath: "UGUI/Form/HOK/151_Dimension/Form/Closet/Form_DimensionCloset.prefab", DimensionCreateRolePath: "UGUI/Form/HOK/151_Dimension/Form/CreateRole/Form_DimensionCreateRole.prefab", DimensionCreateRoleLowPath: "UGUI/Form/HOK/151_Dimension/Form/CreateRole/Form_DimensionCreateRole_Low.prefab", DimensionBannerPath: "UGUI/Form/HOK/151_Dimension/Form/Guide/Form_DimensionBanner.prefab", SwitchGenderFormPath: "UGUI/Form/HOK/151_Dimension/Form/Closet/Form_DimensionSwitchGender.prefab", SwitchGenderLowFormPath: "UGUI/Form/HOK/151_Dimension/Form/Closet/Form_DimensionSwitchGender_Low.prefab", SwitchGenderConfirmFormPath: "UGUI/Form/HOK/151_Dimension/Form/Closet/Form_DimensionSwitchGenderConfirm.prefab" };
let _default_ = DimensionLogic;
export { _default_ as default };

