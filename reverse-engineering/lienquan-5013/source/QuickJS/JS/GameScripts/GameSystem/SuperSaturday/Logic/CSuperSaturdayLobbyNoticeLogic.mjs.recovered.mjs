/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import { appInstance } from "../../../../MainApp.mjs";
import CSuperSaturdayLobbyNoticeView from "../View/CSuperSaturdayLobbyNoticeView.mjs";
import { CSuperSaturdayLobbyNoticeViewData } from "../View/CSuperSaturdayLobbyNoticeView.mjs";

class CSuperSaturdayLobbyNoticeLogic extends CFormLogic {
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return "UGUI/Form/HOK/178_SuperSaturday/Form/Form_SuperSaturday_LobbyNotice.prefab";
  }
  SetView(cmp) {
    return new CSuperSaturdayLobbyNoticeView(cmp);
  }
  DoStart() {
    appInstance.AddUIEventListener(-1386038980, this.OnCloseClick, this);
  }
  DoStop() {
    appInstance.RemoveUIEventListener(-1386038980, this.OnCloseClick, this);
  }
  OnEnter() {
    N.CSuperSaturdaySystem.instance.SetLobbyShowSuperSaturday();
    this.m_viewData = new CSuperSaturdayLobbyNoticeViewData();
    this.m_viewData.m_isForcastStatus = this.m_startParam;
    this.m_viewData.m_hengfuShowTime = 3;
    this.m_view.SetData(this.m_viewData);
  }
  OnLeave() {
    this.Stop();
  }
  OnCloseClick(_uiEvt) {
    this.Stop();
  }
}
export { CSuperSaturdayLobbyNoticeLogic as default };

