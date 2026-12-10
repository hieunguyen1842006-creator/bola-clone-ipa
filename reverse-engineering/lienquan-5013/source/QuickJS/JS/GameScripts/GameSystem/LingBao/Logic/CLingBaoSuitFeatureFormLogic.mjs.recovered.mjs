/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import { appInstance } from "../../../../MainApp.mjs";
import CLingBaoSuitFeatureFormView from "../View/CLingBaoSuitFeatureFormView.mjs";
import { CLingBaoSuitFeatureFormViewData } from "../View/CLingBaoSuitFeatureFormView.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CLingBaoSuitFeatureFormLogic extends CFormLogic {
  constructor() {
    this.viewData = new CLingBaoSuitFeatureFormViewData();
  }
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return "UGUI/Form/HOK/164_LingBao/LingBaoHome/Form/Form_LingBaoSuitFeatureDetail.prefab";
  }
  SetView(cmp) {
    return new CLingBaoSuitFeatureFormView(cmp);
  }
  OnEnter() {
    const params = this.m_startParam;
    if (params === null || (params === undefined)) {
      bqlog.SGameLog.info("[LingBao] error CLingBaoSuitFeatureFormLogic OnEnter params is null");
      return;
    }
    this.viewData.suitId = params.m_value;
    if (this.m_view) {
      this.m_view.SetData(this.viewData);
      this.ReportInfo();
    }
  }
  ReportInfo() {
    const uid = N.CRoleInfoManager.GetInstance().masterUUID;
    bqlog.SGameLog.info("[LingBao] CLingBaoSuitFeatureFormLogic ReportInfo uid:{0}", uid);
    N.TLogReportMgr.instance.ReportCustomEvent(4860, 0, 0, 0, uid.toString());
  }
  OnLeave() {
  }
}
CLingBaoSuitFeatureFormLogic.formPrefabPath = "UGUI/Form/HOK/164_LingBao/LingBaoHome/Form/Form_LingBaoSuitFeatureDetail.prefab";
let _default_ = CLingBaoSuitFeatureFormLogic;
export { _default_ as default };

