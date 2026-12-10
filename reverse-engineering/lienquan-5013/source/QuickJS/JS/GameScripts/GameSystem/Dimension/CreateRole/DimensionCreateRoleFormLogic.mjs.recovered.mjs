/* ===== Module: <prebuilt-mod> ===== */
import DimensionCreateRoleFormView from "./DimensionCreateRoleFormView.mjs";
import { DimensionCreateRoleFormViewData } from "./DimensionCreateRoleFormView.mjs";
import { appInstance } from "../../../../MainApp.mjs";
import DimensionLogic from "../DimensionLogic.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";
import DimensionCreateRoleBaseFormLogic from "./DimensionCreateRoleBaseFormLogic.mjs";
import { EnCreateRoleUIState } from "./DimensionCreateRoleBaseFormLogic.mjs";
import DimensionCreateRoleVideoPartLogic from "./DimensionCreateRoleVideoPartLogic.mjs";
import CachableBinder from "../../../../GameScripts/Util/cachableBinder.mjs";

class DimensionCreateRoleFormLogic extends DimensionCreateRoleBaseFormLogic {
  constructor() {
    this.viewData = new DimensionCreateRoleFormViewData();
  }
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return DimensionLogic.DimensionFormPaths.DimensionCreateRolePath;
  }
  SetView(cmp) {
    return new DimensionCreateRoleFormView(cmp);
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
    appInstance.AddUIEventListener(-830928715, this.OnDimensionCreateRoleClose, this);
    appInstance.AddUIEventListener(-1027751959, this.OnFullScreenEffectEnd, this);
    appInstance.AddUIEventListener(2137238495, this.OnStep1VideoEnd, this);
    appInstance.AddUIEventListener(888793774, this.OnSecondVideoBegin, this);
    appInstance.AddUIEventListener(-128330233, this.OnSkipVideoBtnClick, this);
  }
  OnUnregisterEvent() {
    super.OnUnregisterEvent();
    appInstance.RemoveUIEventListener(-830928715, this.OnDimensionCreateRoleClose, this);
    appInstance.RemoveUIEventListener(-1027751959, this.OnFullScreenEffectEnd, this);
    appInstance.RemoveUIEventListener(2137238495, this.OnStep1VideoEnd, this);
    appInstance.RemoveUIEventListener(888793774, this.OnSecondVideoBegin, this);
    appInstance.RemoveUIEventListener(-128330233, this.OnSkipVideoBtnClick, this);
  }
  setCanClick() {
    if (!this.m_view) {
      bqlog.SGameLog.warning("DimensionCreateRoleFormLogic setCanClick: m_view is undefined, form may already be closed, skip");
      return;
    }
    this.m_view.SetStep1ToggleCanClick(true);
    bqlog.SGameLog.info(" SetStep1FemaleToggleListener SetStep1ToggleCanClick true ");
  }
  OnBegin() {
    super.OnBegin();
    N.CLingBaoUtility.BeginSample("DimensionCreateRoleFormLogicOnBegin1");
    this.m_view.SetStep1FemaleToggleListener(function (value) {
      const selectedGender = (value ? 2 : 1);
      if (this.viewData.gender === selectedGender) {
        return;
      }
      this.m_view.SetStep1ToggleCanClick(false);
      N.CTimerManager.GetInstance().AddTimer(2000, 1, CachableBinder.bind(this.setCanClick, this));
      this.viewData.gender = selectedGender;
      this.viewData.closetUsableList = this.GetClosetList(false);
      this.viewData.closetSelectUsable = this.GetDefaultClosetUsable();
      this.m_view.RefreshGenderSelectState();
      this.videoPartLogic?.PlayChangeGenderVideo(this.viewData.gender);
      this.m_view.RefreshActorDisplay();
    });
    N.CLingBaoUtility.EndSample("DimensionCreateRoleFormLogicOnBegin1");
    N.CLingBaoUtility.BeginSample("DimensionCreateRoleFormLogicOnBegin2");
    this.InitFormViewData();
    N.CLingBaoUtility.EndSample("DimensionCreateRoleFormLogicOnBegin2");
    N.CLingBaoUtility.BeginSample("DimensionCreateRoleFormLogicOnBegin3");
    this.m_view.SetData(this.viewData);
    N.CLingBaoUtility.EndSample("DimensionCreateRoleFormLogicOnBegin3");
    N.CLingBaoUtility.BeginSample("DimensionCreateRoleFormLogicOnBegin4");
    this.m_view.PlayUIAnimByStep(this.viewData.uiState);
    N.CLingBaoUtility.EndSample("DimensionCreateRoleFormLogicOnBegin4");
    N.CLingBaoUtility.BeginSample("DimensionCreateRoleFormLogicOnBegin5");
    this.m_view.RefreshActorDisplay();
    N.CLingBaoUtility.EndSample("DimensionCreateRoleFormLogicOnBegin5");
    N.CLingBaoUtility.BeginSample("DimensionCreateRoleFormLogicOnBegin6");
    this.videoPartLogic = this.StartPartLogic(DimensionCreateRoleVideoPartLogic, this.m_view.GetVideoPartRoot(), this.viewData.gender);
    N.CLingBaoUtility.EndSample("DimensionCreateRoleFormLogicOnBegin6");
    N.CLingBaoUtility.BeginSample("DimensionCreateRoleFormLogicOnBegin7");
    bqlog.SGameLog.info(" PlayVideoByStep OnBegin{0}|{1}", this.viewData.uiState, this.viewData.gender);
    this.videoPartLogic.PlayVideoByStep(this.viewData.uiState, this.viewData.gender);
    N.CLingBaoUtility.EndSample("DimensionCreateRoleFormLogicOnBegin7");
  }
  OnEnd() {
    super.OnEnd();
    bqlog.SGameLog.info("DimensionCreateRoleFormLogic end");
  }
  OnSkinItemClick(uiEvent) {
    super.OnSkinItemClick(uiEvent);
    this.m_view.RefreshActorDisplay();
  }
  OnClosetItemClick(uiEvent) {
    super.OnClosetItemClick(uiEvent);
    this.m_view.RefreshActorDisplay();
  }
  OnFullScreenEffectEnd(_uievent) {
    this.MoveToTargetStep(EnCreateRoleUIState.EN_PlayerCome);
    bqlog.SGameLog.info("DimensionCreateRoleFormLogic OnFullScreenEffectEnd");
  }
  OnSecondVideoBegin(_uievent) {
    bqlog.SGameLog.info("DimensionCreateRoleFormLogic OnSecondVideoBegin 1");
    const state = this.viewData.uiState;
    const isFamle = this.viewData.gender === 2;
    let eventID = 0;
    const settings = this.videoPartLogic?.BuildSecondVideoSettting(state, this.viewData.gender);
    if (state === EnCreateRoleUIState.EN_PlayerCome) {
      eventID = 2137238495;
    } else {
      if (state === EnCreateRoleUIState.EN_Gender) {
        eventID = 0;
      }
    }
    if (settings) {
      this.videoPartLogic?.PlaySecondVideo(isFamle, eventID, settings);
    }
    bqlog.SGameLog.info("DimensionCreateRoleFormLogic OnSecondVideoBegin PlaySecondVideo isFamle : {0}", isFamle);
  }
  OnStep1VideoEnd(_uievent) {
    this.MoveToTargetStep(EnCreateRoleUIState.EN_Gender);
    this.TryOpenSyncMessageBox();
    bqlog.SGameLog.info("DimensionCreateRoleFormLogic OnStep1VideoEnd");
  }
  OnSkipVideoBtnClick(_uievent) {
    this.videoPartLogic?.StopVideoBySkip();
    this.MoveToTargetStep(EnCreateRoleUIState.EN_Gender);
    this.TryOpenSyncMessageBox();
    bqlog.SGameLog.info("DimensionCreateRoleFormLogic OnSkipVideoBtnClick");
  }
  OnChangeGender(_uiEvent) {
    super.OnChangeGender(_uiEvent);
    this.m_view.PlayChangeGenderAnim(this.viewData.gender === 2);
    this.m_view.RefreshActorDisplay();
  }
  MoveToNextStep() {
    let targetStep = EnCreateRoleUIState.EN_None;
    if (this.viewData.uiState === EnCreateRoleUIState.EN_FullScreenEffect) {
      targetStep = EnCreateRoleUIState.EN_PlayerCome;
    } else {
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
    }
    this.MoveToTargetStep(targetStep);
  }
  MoveToTargetStep(_targetStep) {
    if (_targetStep !== EnCreateRoleUIState.EN_None) {
      this.viewData.uiState = _targetStep;
      this.m_view.SetData(this.viewData);
      this.videoPartLogic?.PlayVideoByStep(this.viewData.uiState, this.viewData.gender);
      this.m_view.PlayUIAnimByStep(this.viewData.uiState);
      bqlog.SGameLog.info("DimensionCreateRoleFormLogic MoveToTargetStep——step:{0}", this.viewData.uiState);
    }
    if (this.viewData.uiState !== EnCreateRoleUIState.EN_FullScreenEffect) {
      this.m_view.SetHideUnderForm();
    }
  }
  InitFormViewData() {
    this.viewData.gender = N.CDimensionSystem.GetDimensionHeroGender();
    this.viewData.skinColorID = N.CDimensionSystem.GetDimensionHeroSkinColorID();
    this.viewData.skinColorList = this.GetSkinColorList();
    this.viewData.closetUsableList = this.GetClosetList(false);
    this.viewData.closetSelectUsable = this.GetDefaultClosetUsable();
    this.GetUGCData();
    this.InitOutfitSetData();
    this.viewData.uiState = EnCreateRoleUIState.EN_PlayerCome;
  }
}
export { DimensionCreateRoleFormLogic as default };

