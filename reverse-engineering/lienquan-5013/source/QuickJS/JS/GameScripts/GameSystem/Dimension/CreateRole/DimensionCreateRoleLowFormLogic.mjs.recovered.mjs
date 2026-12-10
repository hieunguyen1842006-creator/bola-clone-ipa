/* ===== Module: <prebuilt-mod> ===== */
import DimensionCreateRoleLowFormView from "./DimensionCreateRoleLowFormView.mjs";
import { DimensionCreateRoleLowFormViewData } from "./DimensionCreateRoleLowFormView.mjs";
import { appInstance } from "../../../../MainApp.mjs";
import DimensionLogic from "../DimensionLogic.mjs";
import DimensionCreateRoleBaseFormLogic from "./DimensionCreateRoleBaseFormLogic.mjs";
import { EnCreateRoleUIState } from "./DimensionCreateRoleBaseFormLogic.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class DimensionCreateRoleLowFormLogic extends DimensionCreateRoleBaseFormLogic {
  constructor() {
    this.viewData = new DimensionCreateRoleLowFormViewData();
  }
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return DimensionLogic.DimensionFormPaths.DimensionCreateRoleLowPath;
  }
  SetView(cmp) {
    return new DimensionCreateRoleLowFormView(cmp);
  }
  OnEnter() {
    this.OnRegisterEvent();
    this.OnBegin();
  }
  OnLeave() {
    this.OnUnregisterEvent();
    this.OnEnd();
  }
  OnRegisterEvent() {
    super.OnRegisterEvent();
    appInstance.AddUIEventListener(-1071195911, this.OnDimensionCreateRoleClose, this);
    appInstance.AddUIEventListener(1636855171, this.OnPlayerComeAnimEnd, this);
  }
  OnUnregisterEvent() {
    super.OnUnregisterEvent();
    appInstance.RemoveUIEventListener(-1071195911, this.OnDimensionCreateRoleClose, this);
    appInstance.RemoveUIEventListener(1636855171, this.OnPlayerComeAnimEnd, this);
  }
  OnBegin() {
    N.CLingBaoUtility.BeginSample("DimensionCreateRoleLowFormLogicOnBegin1");
    super.OnBegin();
    N.CLingBaoUtility.EndSample("DimensionCreateRoleLowFormLogicOnBegin1");
    N.CLingBaoUtility.BeginSample("DimensionCreateRoleLowFormLogicOnBegin2");
    this.m_view.SetStep1FemaleToggleListener(function (value) {
      const selectedGender = (value ? 2 : 1);
      this.viewData.gender = selectedGender;
      this.viewData.closetUsableList = this.GetClosetList(false);
      this.viewData.closetSelectUsable = this.GetDefaultClosetUsable();
    });
    N.CLingBaoUtility.EndSample("DimensionCreateRoleLowFormLogicOnBegin2");
    N.CLingBaoUtility.BeginSample("DimensionCreateRoleLowFormLogicOnBegin3");
    this.InitFormViewData();
    N.CLingBaoUtility.EndSample("DimensionCreateRoleLowFormLogicOnBegin3");
    N.CLingBaoUtility.BeginSample("DimensionCreateRoleLowFormLogicOnBegin4");
    this.m_view.SetData(this.viewData);
    N.CLingBaoUtility.EndSample("DimensionCreateRoleLowFormLogicOnBegin4");
    N.CLingBaoUtility.BeginSample("DimensionCreateRoleLowFormLogicOnBegin5");
    this.m_view.PlayUIAnimByStep(this.viewData.uiState);
    N.CLingBaoUtility.EndSample("DimensionCreateRoleLowFormLogicOnBegin5");
  }
  OnEnd() {
    super.OnEnd();
    bqlog.SGameLog.info("DimensionCreateRoleLowFormLogic end");
  }
  OnDimensionCreateRoleLowClose(_uievent) {
    this.Stop();
  }
  OnSkinItemClick(uiEvent) {
    super.OnSkinItemClick(uiEvent);
    this.m_view.Refresh2DPreview();
  }
  OnClosetItemClick(uiEvent) {
    super.OnClosetItemClick(uiEvent);
    this.m_view.Refresh2DPreview();
  }
  OnChangeGender(_uiEvent) {
    super.OnChangeGender(_uiEvent);
    this.m_view.Refresh2DPreview();
  }
  OnPlayerComeAnimEnd(_uievent) {
    this.MoveToTargetStep(EnCreateRoleUIState.EN_Gender);
    this.TryOpenSyncMessageBox();
    bqlog.SGameLog.info("DimensionCreateRoleLowFormLogic OnPlayerComeAnimEnd");
  }
  MoveToNextStep() {
    let targetStep = EnCreateRoleUIState.EN_None;
    if (this.viewData.uiState === EnCreateRoleUIState.EN_PlayerCome) {
      targetStep = EnCreateRoleUIState.EN_Gender;
    } else {
      if (this.viewData.uiState === EnCreateRoleUIState.EN_Gender) {
        targetStep = EnCreateRoleUIState.EN_Base;
      } else {
        if (this.viewData.uiState === EnCreateRoleUIState.EN_Base) {
          targetStep = EnCreateRoleUIState.EN_Closet;
        } else {
          if (this.viewData.uiState === EnCreateRoleUIState.EN_Closet) {
            targetStep = EnCreateRoleUIState.EN_UGC;
          } else {
            if (this.viewData.uiState === EnCreateRoleUIState.EN_UGC) {
              this.OnFinish();
              return;
            }
          }
        }
      }
    }
    this.MoveToTargetStep(targetStep);
  }
  MoveToTargetStep(_targetStep) {
    if (_targetStep !== EnCreateRoleUIState.EN_None) {
      N.CLingBaoUtility.BeginSample("DimensionCreateRoleLowFormLogicMoveToTargetStep1");
      this.viewData.uiState = _targetStep;
      N.CLingBaoUtility.EndSample("DimensionCreateRoleLowFormLogicMoveToTargetStep1");
      N.CLingBaoUtility.BeginSample("DimensionCreateRoleLowFormLogicMoveToTargetStep2");
      this.m_view.SetData(this.viewData);
      N.CLingBaoUtility.EndSample("DimensionCreateRoleLowFormLogicMoveToTargetStep2");
      N.CLingBaoUtility.BeginSample("DimensionCreateRoleLowFormLogicMoveToTargetStep3");
      this.m_view.PlayUIAnimByStep(this.viewData.uiState);
      N.CLingBaoUtility.EndSample("DimensionCreateRoleLowFormLogicMoveToTargetStep3");
      bqlog.SGameLog.info("DimensionCreateRoleLowFormLogic MoveToTargetStep——step:{0}", this.viewData.uiState);
    }
  }
  InitFormViewData() {
    N.CLingBaoUtility.BeginSample("DimensionCreateRoleLowFormLogicInitFormViewData1");
    this.viewData.gender = N.CDimensionSystem.GetDimensionHeroGender();
    N.CLingBaoUtility.EndSample("DimensionCreateRoleLowFormLogicInitFormViewData1");
    N.CLingBaoUtility.BeginSample("DimensionCreateRoleLowFormLogicInitFormViewData2");
    this.viewData.skinColorID = N.CDimensionSystem.GetDimensionHeroSkinColorID();
    N.CLingBaoUtility.EndSample("DimensionCreateRoleLowFormLogicInitFormViewData2");
    N.CLingBaoUtility.BeginSample("DimensionCreateRoleLowFormLogicInitFormViewData3");
    this.viewData.skinColorList = this.GetSkinColorList();
    N.CLingBaoUtility.EndSample("DimensionCreateRoleLowFormLogicInitFormViewData3");
    N.CLingBaoUtility.BeginSample("DimensionCreateRoleLowFormLogicInitFormViewData4");
    this.viewData.closetUsableList = this.GetClosetList(false);
    N.CLingBaoUtility.EndSample("DimensionCreateRoleLowFormLogicInitFormViewData4");
    N.CLingBaoUtility.BeginSample("DimensionCreateRoleLowFormLogicInitFormViewData5");
    this.viewData.closetSelectUsable = this.GetDefaultClosetUsable();
    N.CLingBaoUtility.EndSample("DimensionCreateRoleLowFormLogicInitFormViewData5");
    N.CLingBaoUtility.BeginSample("DimensionCreateRoleLowFormLogicInitFormViewData6");
    this.GetUGCData();
    N.CLingBaoUtility.EndSample("DimensionCreateRoleLowFormLogicInitFormViewData6");
    N.CLingBaoUtility.BeginSample("DimensionCreateRoleLowFormLogicInitFormViewData7");
    this.InitOutfitSetData();
    N.CLingBaoUtility.EndSample("DimensionCreateRoleLowFormLogicInitFormViewData7");
    this.viewData.uiState = EnCreateRoleUIState.EN_PlayerCome;
  }
}
export { DimensionCreateRoleLowFormLogic as default };

