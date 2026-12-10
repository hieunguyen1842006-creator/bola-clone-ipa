/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessLogicBase } from "gameframework";
import { appInstance } from "../../../../MainApp.mjs";

class CLingBaoNewbieBussinessLogic extends CBusinessLogicBase {
  GetCurentApp() {
    return appInstance;
  }
  DoStart() {
    appInstance.AddUIEventListener(-247308826, this.OpenForm, this);
  }
  DoStop() {
  }
  OpenForm(_uiEvent) {
    appInstance.StartLogic(CLingBaoNewbieBussinessLogic.formLogicPath, _uiEvent.m_customizedParams);
  }
}
CLingBaoNewbieBussinessLogic.formLogicPath = "InGamePath:JS/GameScripts/GameSystem/LingBao/Logic/CLingBaoNewbieFormLogic.mjs";
let _default_ = CLingBaoNewbieBussinessLogic;
export { _default_ as default };

