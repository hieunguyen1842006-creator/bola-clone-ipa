/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import CSuperSaturdayFormView from "../View/CSuperSaturdayFormView.mjs";
import { CSuperSaturdayFormViewData } from "../View/CSuperSaturdayFormView.mjs";
import { appInstance } from "../../../../MainApp.mjs";
import CSuperSaturdayHomePagePartLogic from "./CSuperSaturdayHomePagePartLogic.mjs";
import CSuperSaturdayJumpActivityPartLogic from "./CSuperSaturdayJumpActivityPartLogic.mjs";
import CSuperSaturdayFreeResPartLogic from "./CSuperSaturdayFreeResPartLogic.mjs";
import CSuperSaturdayPreviewBonusPartLogic from "./CSuperSaturdayPreviewBonusPartLogic.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CSuperSaturdayFormLogic extends CFormLogic {
  constructor() {
    this.curTabType = 0;
    this.viewData = new CSuperSaturdayFormViewData();
  }
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return "UGUI/Form/HOK/178_SuperSaturday/Form/Form_SuperSaturday.prefab";
  }
  SetView(cmp) {
    return new CSuperSaturdayFormView(cmp);
  }
  OnEnter() {
    this.system = N.CSuperSaturdaySystem.instance;
    this.system.RefreshSuperSaturdayDateInfo();
    this.FillAndSetViewData();
    this.OpenHomePagePart();
    this.AddEventListener();
    N.TLogReportMgr.GetInstance().ReportCustomEvent(5232);
  }
  OnLeave() {
    this.homePartLogic?.Stop();
    this.pandoraActivityPartLogic?.Stop();
    this.freeResPartLogic?.Stop();
    this.previewBounsPartLogic?.Stop();
    this.RemoveEventListener();
  }
  FillAndSetViewData() {
    const curTime = N.Utility.ToUtcTime2Svr(BigInt(N.CRoleInfo.GetCurrentUTCTime()));
    const nextOpenTime = this.system.GetNextOpenDateTime();
    const curEndTime = this.system.GetCurCloseDateTime();
    bqlog.SGameLog.info(`CSuperSaturdayFormLogic.FillAndSetViewData, curTime: ${curTime}, nextOpenTime: ${nextOpenTime}, curEndTime: ${curEndTime}`);
    this.viewData.m_isInOpenDuration = this.system.IsInOpenDuration();
    this.viewData.m_isInForcastDuration = this.system.IsInForcastDuration();
    if (this.system.IsInForcastDuration()) {
      this.viewData.m_timeToEndSeconds = 0n;
      this.viewData.m_timeToOpenSeconds = (nextOpenTime > curTime ? BigInt(nextOpenTime.Subtract(curTime).TotalSeconds) : 0n);
    } else {
      if (this.system.IsInOpenDuration()) {
        this.viewData.m_timeToOpenSeconds = 0n;
        this.viewData.m_timeToEndSeconds = (curEndTime > curTime ? BigInt(curEndTime.Subtract(curTime).TotalSeconds) : 0n);
      } else {
        this.viewData.m_timeToEndSeconds = 0n;
        this.viewData.m_timeToOpenSeconds = 0n;
      }
    }
    this.m_view.SetData(this.viewData);
  }
  AddEventListener() {
    appInstance.AddUIEventListener(-55166546, this.OnClickBack, this);
    appInstance.AddUIEventListener(-1778484094, this.OnClickJumpActivity, this);
    appInstance.AddUIEventListener(1987073605, this.OnClickFreeRes, this);
    appInstance.AddUIEventListener(604776296, this.OnClickPreviewBonus, this);
    appInstance.AddUIEventListener(-820845109, this.OnClickCustomCompetition, this);
    appInstance.AddEventHandler(N.EventIDNew.SCID_SUPERSATURDAY_INFO_NTF, this.OnSuperSaturdayInfoNtf, this);
  }
  RemoveEventListener() {
    appInstance.RemoveUIEventListener(-55166546, this.OnClickBack, this);
    appInstance.RemoveUIEventListener(-1778484094, this.OnClickJumpActivity, this);
    appInstance.RemoveUIEventListener(1987073605, this.OnClickFreeRes, this);
    appInstance.RemoveUIEventListener(604776296, this.OnClickPreviewBonus, this);
    appInstance.RemoveUIEventListener(-820845109, this.OnClickCustomCompetition, this);
    appInstance.RemoveEventHandler(N.EventIDNew.SCID_SUPERSATURDAY_INFO_NTF, this.OnSuperSaturdayInfoNtf, this);
  }
  OnSuperSaturdayInfoNtf() {
    this.FillAndSetViewData();
    bqlog.SGameLog.info("CSuperSaturdayFormLogic.OnSuperSaturdayInfoNtf 收到超级星期六信息");
  }
  OpenHomePagePart() {
    const trans = this.m_view.GetAndShowHomePagePart();
    if (!this.homePartLogic) {
      this.homePartLogic = this.StartPartLogic(CSuperSaturdayHomePagePartLogic, trans);
    } else {
      try {
        this.homePartLogic.Restart();
      } catch (error) {
        bqlog.SGameLog.info("CSuperSaturdayHomePagePartLogic not is ISuperSaturday");
      }
    }
    this.curTabType = 0;
  }
  OnClickBack(_uiEvent) {
    N.CUIEventManager.GetInstance().DispatchUIEvent(11801125);
    if (this.curTabType === 0) {
      this.Stop();
      return;
    }
    this.OpenHomePagePart();
  }
  OnClickCustomCompetition(_uiEvent) {
    this.system?.JumpPvpEntryForm(4, 25000);
    N.TLogReportMgr.GetInstance().ReportCustomEvent(5236);
  }
  OnClickJumpActivity(_uiEvent) {
    const activityDatas = this.system.GetSuper6ActivityData();
    const activityCount = activityDatas.Count;
    if (activityCount === 1) {
      const actData = activityDatas.get_Item(0);
      const urlObj = { name: actData.m_name, Form: actData.m_form, param1: actData.m_param1, param2: actData.m_param2 };
      const jumpActionStr = JSON.stringify(urlObj);
      const urlAction = N.UrlAction.CreateOneFromJsonString(jumpActionStr);
      urlAction.Execute();
      N.TLogReportMgr.GetInstance().ReportCustomEvent(5237, 0, 0, 0, actData.m_param2);
    } else {
      const trans = this.m_view.GetAndShowJumpActivityart();
      if (!this.pandoraActivityPartLogic) {
        this.pandoraActivityPartLogic = this.StartPartLogic(CSuperSaturdayJumpActivityPartLogic, trans);
      } else {
        try {
          this.pandoraActivityPartLogic.Restart();
        } catch (error) {
          bqlog.SGameLog.info("CSuperSaturdayJumpActivityPartLogic not is ISuperSaturday");
        }
      }
      this.curTabType = 1;
    }
    N.TLogReportMgr.GetInstance().ReportCustomEvent(5233);
  }
  OnClickFreeRes(_uiEvent) {
    const trans = this.m_view.GetAndShowFreeResPart();
    if (!this.freeResPartLogic) {
      this.freeResPartLogic = this.StartPartLogic(CSuperSaturdayFreeResPartLogic, trans);
    } else {
      try {
        this.freeResPartLogic.Restart();
      } catch (error) {
        bqlog.SGameLog.info("CSuperSaturdayFreeResPartLogic not is ISuperSaturday");
      }
    }
    this.curTabType = 2;
    N.TLogReportMgr.GetInstance().ReportCustomEvent(5234);
  }
  OnClickPreviewBonus(_uiEvent) {
    const trans = this.m_view.GetAndShowPreviewBonusPart();
    if (!this.previewBounsPartLogic) {
      this.previewBounsPartLogic = this.StartPartLogic(CSuperSaturdayPreviewBonusPartLogic, trans);
    } else {
      try {
        this.previewBounsPartLogic.Restart();
      } catch (error) {
        bqlog.SGameLog.info("CSuperSaturdayPreviewBonusPartLogic not is ISuperSaturday");
      }
    }
    this.curTabType = 3;
    N.TLogReportMgr.GetInstance().ReportCustomEvent(5235);
  }
}
export { CSuperSaturdayFormLogic as default };

