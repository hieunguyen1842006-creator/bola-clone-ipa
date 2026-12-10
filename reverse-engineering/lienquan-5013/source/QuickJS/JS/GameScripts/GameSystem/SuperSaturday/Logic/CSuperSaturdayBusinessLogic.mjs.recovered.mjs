/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessLogicBase } from "gameframework";
import { appInstance } from "../../../../MainApp.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CSuperSaturdayBusinessLogic extends CBusinessLogicBase {
  constructor() {
    this.superSaturdayFormLogicPath = "InGamePath:JS/GameScripts/GameSystem/SuperSaturday/Logic/CSuperSaturdayFormLogic.mjs";
    this.superSaturdayLobbyNoticeLogic = "InGamePath:JS/GameScripts/GameSystem/SuperSaturday/Logic/CSuperSaturdayLobbyNoticeLogic.mjs";
    this.superSaturdayFirstWinLogic = "InGamePath:JS/GameScripts/GameSystem/SuperSaturday/Logic/CSuperSaturdayFirstWinLogic.mjs";
    this.superSaturdayInfoLogic = "InGamePath:JS/GameScripts/GameSystem/SuperSaturday/Logic/CSuperSaturdayInfoLogic.mjs";
    this.superSaturdayActivityInfoLogic = "InGamePath:JS/GameScripts/GameSystem/SuperSaturday/Logic/CSuperSaturdayActivityInfoFormLogic.mjs";
    this.superSaturdayFormInstance = undefined;
  }
  GetCurentApp() {
    return appInstance;
  }
  OpenSuperSaturdayForm(uiEvent) {
    bqlog.SGameLog.info("[SuperSaturday][CSuperSaturdayBusinessLogic] OpenSuperSaturdayForm");
    if (!this.CheckSuperSaturdayDLC()) {
      bqlog.SGameLog.info("[SuperSaturday][CSuperSaturdayBusinessLogic] OpenSuperSaturdayForm DLC not ready");
      N.TLogReportMgr.GetInstance().ReportCustomEvent(5231, 0);
      return;
    }
    N.TLogReportMgr.GetInstance().ReportCustomEvent(5231, 1);
    this.superSaturdayFormInstance?.Stop();
    this.superSaturdayFormInstance = undefined;
    this.superSaturdayFormInstance = appInstance.StartLogic(this.superSaturdayFormLogicPath, uiEvent.m_customizedParams);
  }
  CloseSuperSaturdayForm(_uiEvent) {
    bqlog.SGameLog.info("[SuperSaturday][CSuperSaturdayBusinessLogic] CloseSuperSaturdayForm");
    this.superSaturdayFormInstance?.Stop();
    this.superSaturdayFormInstance = undefined;
  }
  OnSuper6ActivityReady(data) {
  }
  DoStart() {
    bqlog.SGameLog.info("[SuperSaturday][CSuperSaturdayBusinessLogic] DoStart");
    appInstance.AddUIEventListener(919706951, this.OnClickUnlimitRule, this);
    appInstance.AddUIEventListener(1737093480, this.OnClickHomePageRule, this);
    appInstance.AddUIEventListener(-123547143, this.OpenSuperSaturdayForm, this);
    appInstance.AddUIEventListener(-1540998031, this.CloseSuperSaturdayForm, this);
    appInstance.AddUIEventListener(-1269456790, this.OnSuperSaturdayLobbyNoticeOpenForm, this);
    appInstance.AddEventHandler1(N.EventIDNew.SuperSaturday_Info_Start, this.OnSuperSaturdayInfoOpenForm, this, N.CSuperSaturdayFirstWinData);
    appInstance.AddEventHandler1(N.EventIDNew.SuperSaturday_FirstWin_Start, this.OnSaturdayFirstWinOpenForm, this, N.CSuperSaturdayFirstWinData);
  }
  DoStop() {
    bqlog.SGameLog.info("[SuperSaturday][CSuperSaturdayBusinessLogic] DoStop");
    appInstance.RemoveUIEventListener(919706951, this.OnClickUnlimitRule, this);
    appInstance.RemoveUIEventListener(1737093480, this.OnClickHomePageRule, this);
    appInstance.RemoveUIEventListener(-123547143, this.OpenSuperSaturdayForm, this);
    appInstance.RemoveUIEventListener(-1540998031, this.CloseSuperSaturdayForm, this);
    appInstance.RemoveEventHandler1(N.EventIDNew.SuperSaturday_Info_Start, this.OnSuperSaturdayInfoOpenForm, this, N.CSuperSaturdayFirstWinData);
    appInstance.RemoveUIEventListener(-1269456790, this.OnSuperSaturdayLobbyNoticeOpenForm, this);
    appInstance.RemoveEventHandler1(N.EventIDNew.SuperSaturday_FirstWin_Start, this.OnSaturdayFirstWinOpenForm, this, N.CSuperSaturdayFirstWinData);
  }
  OnClickUnlimitRule(_uiEvent) {
    bqlog.SGameLog.info("[SuperSaturday][CSuperSaturdayBusinessLogic] OnClickUnlimitRule");
  }
  OnClickHomePageRule(_uiEvent) {
    bqlog.SGameLog.info("[SuperSaturday][CSuperSaturdayBusinessLogic] OnClickHomePageRule");
    appInstance.StartLogic(this.superSaturdayActivityInfoLogic, _uiEvent);
  }
  CheckSuperSaturdayDLC() {
    return N.CSuperSaturdaySystem.IsDLCDownloaded(true);
  }
  OnSuperSaturdayLobbyNoticeOpenForm(uiEvent) {
    bqlog.SGameLog.info("[SuperSaturday][CSuperSaturdayBusinessLogic] OnSuperSaturdayLobbyNoticeOpenForm");
    if (!this.CheckSuperSaturdayDLC()) {
      bqlog.SGameLog.info("[SuperSaturday][CSuperSaturdayBusinessLogic] OnSuperSaturdayLobbyNoticeOpenForm DLC not ready");
      return;
    }
    appInstance.StartLogic(this.superSaturdayLobbyNoticeLogic, uiEvent.m_customizedParams);
  }
  OnSaturdayFirstWinOpenForm(startParam) {
    bqlog.SGameLog.info("[SuperSaturday][CSuperSaturdayBusinessLogic] OnSaturdayFirstWinOpenForm");
    if (!this.CheckSuperSaturdayDLC()) {
      bqlog.SGameLog.info("[SuperSaturday][CSuperSaturdayBusinessLogic] OnSaturdayFirstWinOpenForm DLC not ready");
      return;
    }
    appInstance.StartLogic(this.superSaturdayFirstWinLogic, startParam);
  }
  OnSuperSaturdayInfoOpenForm(startParam) {
    bqlog.SGameLog.info("[SuperSaturday][CSuperSaturdayBusinessLogic] OnSuperSaturdayInfoOpenForm");
    if (!this.CheckSuperSaturdayDLC()) {
      bqlog.SGameLog.info("[SuperSaturday][CSuperSaturdayBusinessLogic] OnSuperSaturdayInfoOpenForm DLC not ready");
      return;
    }
    appInstance.StartLogic(this.superSaturdayInfoLogic, startParam);
  }
}
export { CSuperSaturdayBusinessLogic as default };

