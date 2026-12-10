/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import { appInstance } from "../../../../MainApp.mjs";
import CTestView from "./CTestView.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CTestLogic extends CFormLogic {
  SetView(cmp) {
    return new CTestView(cmp);
  }
  m_formPath() {
    return "UGUI/Form/HOK/164_LingBao/LingBaoHome/Form/Form_LingBaoWardrobe.prefab";
  }
  OnEnter() {
    bqlog.SGameLog.error("[LingBao] CTestLogic OnEnter");
  }
  OnLeave() {
    bqlog.SGameLog.error("[LingBao] CTestLogic OnLeave");
  }
  GetCurentApp() {
    return appInstance;
  }
}
export { CTestLogic as default };

