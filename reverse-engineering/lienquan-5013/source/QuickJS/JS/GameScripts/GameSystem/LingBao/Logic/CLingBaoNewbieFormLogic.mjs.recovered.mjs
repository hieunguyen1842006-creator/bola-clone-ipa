/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import CLingBaoNewbieFormView from "../View/CLingBaoNewbieFormView.mjs";
import { CLingBaoNewbieFormViewData } from "../View/CLingBaoNewbieFormView.mjs";
import { appInstance } from "../../../../MainApp.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CLingBaoNewbieFormLogic extends CFormLogic {
  constructor() {
    this.m_data = new CLingBaoNewbieFormViewData();
  }
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return "UGUI/Form/HOK/164_LingBao/LingBaoHome/Form/Form_LingBaoNewbie.prefab";
  }
  SetView(cmp) {
    return new CLingBaoNewbieFormView(cmp);
  }
  DoStart() {
    bqlog.SGameLog.info("[CLingBaoNewbieFormLogic] DoStart");
    N.CSoundManager.GetInstance().LoadBank("SP_UI_3", N.CSoundManager.BankType.Lobby);
  }
  DoStop() {
  }
  OnEnter() {
    bqlog.SGameLog.info("[CLingBaoNewbieFormLogic] OnEnter");
    N.CSacredAnimalSystem.GetInstance().OnStartLingBaoNewbie();
    N.CSoundManager.GetInstance().PostEvent("Play_G111_Music_LingBaoNewBie");
    appInstance.AddUIEventListener(912169436, this.CloseForm, this);
    appInstance.AddUIEventListener(-1142437669, this.OnProcessEnd, this);
    this.m_data.isLowDevice = N.CUICommonSystem.GetCurrentDeviceIsLow() || (N.CUICommonSystem.IsLowMemoryDevice());
    bqlog.SGameLog.info(`[CLingBaoNewbieFormLogic][OnEnter]GetCurrentDeviceIsLow:${N.CUICommonSystem.GetCurrentDeviceIsLow()},IsLowMemoryDevice:${N.CUICommonSystem.IsLowMemoryDevice()},isLowDevice:${this.m_data.isLowDevice}`);
    if (this.m_data.autoFinishTime <= (this.m_data.intereactDelaytime + this.m_data.intereactAutoClickDelaytime)) {
      this.m_data.autoFinishTime = this.m_data.intereactDelaytime + this.m_data.intereactAutoClickDelaytime + 1;
    }
    this.m_view.SetData(this.m_data);
    this.ClickToReport();
  }
  OnLeave() {
    N.CSoundManager.GetInstance().PostEvent("Stop_G111_Music_LingBaoNewBie");
    appInstance.RemoveUIEventListener(912169436, this.CloseForm, this);
    appInstance.RemoveUIEventListener(-1142437669, this.OnProcessEnd, this);
  }
  OnProcessEnd(_uiEvent) {
    if (this.m_formScript !== undefined) {
      if (this.m_formScript !== null) {
        N.CUICommonSystem.SetObjActive(this.m_formScript.gameObject, false);
      }
    }
    this.CloseForm(_uiEvent);
  }
  CloseForm(_uiEvent) {
    this.Stop();
    N.CSacredAnimalSystem.GetInstance().OnStopLingBaoNewbie();
    N.CMessageBoxHelper.GetInstance().OpenTips(N.CTextManager.GetInstance().GetText("Lingbao_Newbie_Get_Lingbao_Tip"));
  }
  ClickToReport() {
    const roleInfo = N.CRoleInfoManager.GetInstance().GetMasterRoleInfo();
    if (!roleInfo) {
      return;
    }
    const key = this.GetFirstEnterTimeKey(roleInfo);
    const time = U.PlayerPrefs.GetInt(key);
    if (time === 0) {
      N.TLogReportMgr.instance.ReportCustomEvent(4853, time);
      U.PlayerPrefs.SetInt(key, N.CRoleInfo.GetCurrentUTCTime());
    }
  }
  GetFirstEnterTimeKey(roleInfo) {
    let key = "";
    if (roleInfo) {
      key = `Key_LingBao_Fisrt_Enter_Time_Local_worldID=${roleInfo.logicWorldID}_UID=${roleInfo.playerUllUID}`;
    }
    return key;
  }
}
export { CLingBaoNewbieFormLogic as default };

