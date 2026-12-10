/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import SettlementComplaintByVoiceView from "./SettlementComplaintByVoiceView.mjs";
import { SettlementComplaintByVoiceViewData } from "./SettlementComplaintByVoiceView.mjs";
import SettlementComplaintByVoiceCellView from "./SettlementComplaintByVoiceCellView.mjs";
import { appInstance } from "../../../MainApp.mjs";
import { bqlog } from "../../../Plugins/BqLog.mjs";

class SettlementComplaintByVoiceLogic extends CFormLogic {
  constructor() {
    this.viewData = new SettlementComplaintByVoiceViewData();
    this.isGMMode = false;
    this.hasAdvancedSettle = false;
  }
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return "UGUI/Form/System/Player/PlayerReport/Form_ComplaintByVoice.prefab";
  }
  SetView(cmp) {
    return new SettlementComplaintByVoiceView(cmp);
  }
  OnEnter() {
    SettlementComplaintByVoiceLogic.activeInstance = this;
    this.hasAdvancedSettle = false;
    const param = this.m_startParam;
    if (param?.cellData) {
      this.isGMMode = param.isGM === true;
      this.viewData.cellData = param.cellData;
      bqlog.SGameLog.info("[SettlementSystem] Logic OnEnter (isGM={0})", this.isGMMode);
    } else {
      bqlog.SGameLog.info("[SettlementSystem] Logic OnEnter (no cellData)");
    }
    this.m_view.SetData(this.viewData);
    this.OnRegisterEvent();
  }
  OnLeave() {
    bqlog.SGameLog.info("[SettlementSystem] Logic OnLeave (hasAdvancedSettle={0})", this.hasAdvancedSettle);
    if (!this.isGMMode) {
      if (!this.hasAdvancedSettle) {
        bqlog.SGameLog.info("[SettlementSystem] Logic OnLeave -> fallback ExcuteNextProcessWraper");
        N.SettlementSystem.GetInstance().ExcuteNextProcessWraper();
      }
    }
    SettlementComplaintByVoiceLogic.activeInstance = null;
    this.OnUnregisterEvent();
  }
  OnRegisterEvent() {
    appInstance.AddUIEventListener(-1923847502, this.OnNextStep, this);
  }
  OnUnregisterEvent() {
    appInstance.RemoveUIEventListener(-1923847502, this.OnNextStep, this);
  }
  OnNextStep(_uiEvent) {
    try {
      SettlementComplaintByVoiceCellView.activeInstance?.PlayExitAnimation();
    } catch (e) {
      bqlog.SGameLog.error("[SettlementSystem] OnNextStep PlayExitAnimation failed: {0}", String(e));
    }
    N.CTimerManager.GetInstance().AddTimer(180, 1, function () {
      if (!this.isGMMode) {
        bqlog.SGameLog.info("[SettlementSystem] OnNextStep -> ExcuteNextProcessWraper");
        this.hasAdvancedSettle = true;
        N.SettlementSystem.GetInstance().ExcuteNextProcessWraper();
      } else {
        bqlog.SGameLog.info("[SettlementSystem] GM mode -> 仅关闭界面，不推进结算");
      }
      this.Stop();
    });
  }
}
SettlementComplaintByVoiceLogic.activeInstance = null;
let _default_ = SettlementComplaintByVoiceLogic;
export { _default_ as default };

