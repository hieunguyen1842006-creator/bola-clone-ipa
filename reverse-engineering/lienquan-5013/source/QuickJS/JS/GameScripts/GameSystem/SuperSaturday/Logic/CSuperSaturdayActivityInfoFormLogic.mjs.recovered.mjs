/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import CSuperSaturdayActivityInfoFormView from "../View/CSuperSaturdayActivityInfoFormView.mjs";
import { CSuperSaturdayActivityInfoFormViewData } from "../View/CSuperSaturdayActivityInfoFormView.mjs";
import { appInstance } from "../../../../MainApp.mjs";

class CSuperSaturdayActivityInfoFormLogic extends CFormLogic {
  constructor() {
    this.m_data = new CSuperSaturdayActivityInfoFormViewData();
  }
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return "UGUI/Form/HOK/178_SuperSaturday/Form/Form_ActivityInfo_SuperSaturday.prefab";
  }
  SetView(cmp) {
    return new CSuperSaturdayActivityInfoFormView(cmp);
  }
  DoStart() {
    appInstance.AddUIEventListener(-1310913224, this.OnCloseClick, this);
  }
  DoStop() {
    appInstance.RemoveUIEventListener(-1310913224, this.OnCloseClick, this);
  }
  OnEnter() {
    const key = 567;
    const ruleText = N.GameDataMgr.s_ruleTextDatabin.GetDataByKey(key);
    this.m_data.title = N.CTextManager.GetInstance().GetText(ruleText.szTitle);
    this.m_data.msg = N.CTextManager.GetInstance().GetText(ruleText.szContent);
    this.m_view.SetData(this.m_data);
  }
  OnLeave() {
  }
  OnCloseClick(_uiEvt) {
    this.Stop();
  }
}
export { CSuperSaturdayActivityInfoFormLogic as default };

