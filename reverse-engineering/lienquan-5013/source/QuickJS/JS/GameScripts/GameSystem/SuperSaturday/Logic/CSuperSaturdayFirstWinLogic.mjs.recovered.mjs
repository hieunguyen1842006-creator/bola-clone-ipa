/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import { appInstance } from "../../../../MainApp.mjs";
import CSuperSaturdayFirstWinView from "../View/CSuperSaturdayFirstWinView.mjs";
import { CSuperSaturdayFirstWinViewData } from "../View/CSuperSaturdayFirstWinView.mjs";

class CSuperSaturdayFirstWinLogic extends CFormLogic {
  constructor() {
    this.m_viewData = new CSuperSaturdayFirstWinViewData();
    this.m_Data = undefined;
  }
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return "UGUI/Form/HOK/178_SuperSaturday/Form/Form_SuperSaturday_FirstWin.prefab";
  }
  SetView(cmp) {
    return new CSuperSaturdayFirstWinView(cmp);
  }
  DoStart() {
    appInstance.AddUIEventListener(2047733029, this.OnCloseClick, this);
  }
  DoStop() {
    appInstance.RemoveUIEventListener(2047733029, this.OnCloseClick, this);
  }
  OnEnter() {
    this.m_Data = this.m_startParam;
    if (!this.m_Data) {
      this.Stop();
      return;
    }
    this.m_viewData.m_hitType = this.m_Data.m_hitType;
    this.m_viewData.m_isShwoTrail = this.m_Data.m_ShowFlyEffect;
    const system = N.CSuperSaturdaySystem.instance;
    system.SetLadderEntryShowSuperSaturday(this.m_Data.m_mapType);
    this.m_viewData.m_scoreNum = system.GetScoreByHitType(this.m_Data.m_mapType, this.m_Data.m_hitType);
    this.m_view.SetData(this.m_viewData);
  }
  OnCloseClick(_uiEvent) {
    this.Stop();
  }
  OnLeave() {
  }
}
export { CSuperSaturdayFirstWinLogic as default };

