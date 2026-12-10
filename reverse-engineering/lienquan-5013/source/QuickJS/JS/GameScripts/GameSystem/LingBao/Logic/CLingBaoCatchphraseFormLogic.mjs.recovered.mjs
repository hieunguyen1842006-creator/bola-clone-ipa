/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import { appInstance } from "../../../../MainApp.mjs";
import CLingBaoCatchphraseFormView from "../View/CLingBaoCatchphraseFormView.mjs";

class CLingBaoCatchphraseFormLogic extends CFormLogic {
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return "UGUI/Form/HOK/164_LingBao/LingBaoHome/Form/Form_LingBaoCatchphrase.prefab";
  }
  SetView(cmp) {
    return new CLingBaoCatchphraseFormView(cmp);
  }
  OnEnter() {
    this.m_view.SetData(this.m_startParam);
  }
  OnLeave() {
  }
}
CLingBaoCatchphraseFormLogic.formLogicPath = "InGamePath:JS/GameScripts/GameSystem/LingBao/Logic/CLingBaoCatchphraseFormLogic.mjs";
let _default_ = CLingBaoCatchphraseFormLogic;
export { _default_ as default };

