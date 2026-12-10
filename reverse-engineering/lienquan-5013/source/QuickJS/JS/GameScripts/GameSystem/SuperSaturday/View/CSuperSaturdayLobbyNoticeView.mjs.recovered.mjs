/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { bqlog } from "../../../../Plugins/BqLog.mjs";
import { appInstance } from "../../../../MainApp.mjs";

class CSuperSaturdayLobbyNoticeViewData {
  constructor() {
    this.m_isForcastStatus = false;
    this.m_hengfuShowTime = 3.26;
    this.m_closeTime = 4.27;
  }
}
class CSuperSaturdayLobbyNoticeView extends CBusinessViewController {
  constructor() {
    this.superSaturdayOpenStatus = N.UI_BINDING;
    this.uXChaoLiuhengfu = N.UI_BINDING;
    this.centerTimerAnim = N.UI_BINDING;
    this.timer = N.UI_BINDING;
    this.trail = N.UI_BINDING;
    this.closeTimer = N.UI_BINDING;
  }
  DoBusinessOpen() {
    N.CSoundManager.GetInstance().PostEvent("Play_B55_SuperSat_Main_tanchuang");
    appInstance.AddUIEventListener(466316164, this.OnHengfuTimeUp, this);
  }
  DoBusinessClose() {
    appInstance.RemoveUIEventListener(466316164, this.OnHengfuTimeUp, this);
  }
  RefreshUI() {
    this.closeTimer?.SetTotalTime(this.m_data.m_closeTime);
    this.closeTimer?.ReStartTimer();
    N.CUICommonSystem.SetObjActive(this.trail.gameObject, false);
    const sysForm = N.OLDSYS_CUIManager.GetInstance().GetForm(N.CLobbySystem.SYSENTRY_FORM_PATH);
    if (sysForm) {
      const targetTran = N.Utility.FindChild(sysForm.transform, "PlayerBtn/SuperSaturdayBtn")?.transform;
      if (targetTran) {
        const tweenAction = this.trail.GetComponent(puerts.$typeof(N.CUITweenAnimAction));
        if (tweenAction) {
          tweenAction.target = targetTran;
          bqlog.SGameLog.info("CSuperSaturdayLobbyNoticeView RefreshUI targetTran is null");
          bqlog.SGameLog.info("CSuperSaturdayLobbyNoticeView RefreshUI formLobby is null");
        }
      } else {
        bqlog.SGameLog.info("CSuperSaturdayLobbyNoticeView RefreshUI targetTran is null");
        bqlog.SGameLog.info("CSuperSaturdayLobbyNoticeView RefreshUI formLobby is null");
      }
    } else {
      bqlog.SGameLog.info("CSuperSaturdayLobbyNoticeView RefreshUI formLobby is null");
    }
    this.timer?.SetTotalTime(this.m_data.m_hengfuShowTime);
    this.timer?.ReStartTimer();
  }
  OnHengfuTimeUp() {
    N.CUICommonSystem.SetObjActive(this.trail.gameObject, true);
    N.CSoundManager.GetInstance().PostEvent("Play_B55_SuperSat_feixing");
  }
}
export { CSuperSaturdayLobbyNoticeViewData };
export { CSuperSaturdayLobbyNoticeView as default };

