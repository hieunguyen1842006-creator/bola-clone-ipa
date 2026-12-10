/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import { appInstance } from "../../../../MainApp.mjs";
import CSuperSaturdayInfoView from "../View/CSuperSaturdayInfoView.mjs";
import { CSuperSaturdayInfoViewData } from "../View/CSuperSaturdayInfoView.mjs";
import CachableBinder from "../../../Util/cachableBinder.mjs";

class CSuperSaturdayInfoLogic extends CFormLogic {
  constructor() {
    this.m_viewData = new CSuperSaturdayInfoViewData();
  }
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return "UGUI/Form/HOK/178_SuperSaturday/Form/Form_Info_SuperSaturday.prefab";
  }
  SetView(cmp) {
    return new CSuperSaturdayInfoView(cmp);
  }
  DoStart() {
    N.OLDSYS_CUIEventManager.GetInstance().AddUIEventListener(9060, CachableBinder.bind(this.OnLadderEntryClosed, this));
    appInstance.AddUIEventListener(1039569938, this.OnCloseClick, this);
  }
  DoStop() {
    N.OLDSYS_CUIEventManager.GetInstance().RemoveUIEventListener(9060, CachableBinder.bind(this.OnLadderEntryClosed, this));
    appInstance.RemoveUIEventListener(1039569938, this.OnCloseClick, this);
  }
  OnEnter() {
    const data = this.m_startParam;
    if (data == null) {
      this.Stop();
      return;
    }
    const system = N.CSuperSaturdaySystem.instance;
    this.m_viewData.m_scoreNum = system.GetScoreByHitType(data.m_mapType, data.m_hitType);
    this.m_viewData.m_hitType = data.m_hitType;
    this.m_view.SetData(this.m_viewData);
  }
  OnLeave() {
  }
  OnLadderEntryClosed(_evt) {
    this.Stop();
  }
  OnCloseClick(_uiEvent) {
    this.Stop();
  }
}
export { CSuperSaturdayInfoLogic as default };

