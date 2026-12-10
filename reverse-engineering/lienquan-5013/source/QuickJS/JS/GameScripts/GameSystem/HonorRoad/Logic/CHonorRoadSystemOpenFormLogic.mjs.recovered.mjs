/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import CHonorRoadSystemOpenFormView from "../View/CHonorRoadSystemOpenFormView.mjs";
import { CHonorRoadSystemOpenFormViewData } from "../View/CHonorRoadSystemOpenFormView.mjs";
import { appInstance } from "../../../../MainApp.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CHonorRoadSystemOpenFormLogic extends CFormLogic {
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return "UGUI/Form/HOK/166_HonorRoad/Form/Form_HonorRoadSystemOpen.prefab";
  }
  SetView(cmp) {
    return new CHonorRoadSystemOpenFormView(cmp);
  }
  OnEnter() {
    bqlog.SGameLog.info("[CHonorRoadSystemOpenFormLogic] OnEnter");
    const viewData = new CHonorRoadSystemOpenFormViewData();
    viewData.rewardInfos = N.CHonorRoadSystem.GetCurSeasonRewardInfos();
    this.m_view.SetData(viewData);
    bqlog.SGameLog.info("[CHonorRoadSystemOpenFormLogic] OnLeave");
    N.CHonorRoadSystem.ShowSystemOpenTip(N.CHonorRoadSystem.enShowSystemOpenTipScene.LADDER);
  }
  OnLeave() {
  }
}
export { CHonorRoadSystemOpenFormLogic as default };

