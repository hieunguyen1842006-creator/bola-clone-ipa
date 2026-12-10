/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import CLingBaoNewbieEntranceFormView from "../View/CLingBaoNewbieEntranceFormView.mjs";
import { appInstance } from "../../../../MainApp.mjs";

class CLingBaoNewbieEntranceFormLogic extends CFormLogic {
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return "UGUI/Form/HOK/164_LingBao/LingBaoHome/Form/LingBaoNewbieEntrance.prefab";
  }
  SetView(cmp) {
    return new CLingBaoNewbieEntranceFormView(cmp);
  }
  OnEnter() {
  }
  OnLeave() {
  }
}
export { CLingBaoNewbieEntranceFormLogic as default };

