/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessLogicBase } from "gameframework";
import { appInstance } from "../../../../MainApp.mjs";

class CLingBaoHomeFormBusinessLogic extends CBusinessLogicBase {
  GetCurentApp() {
    return appInstance;
  }
  DoStart() {
    appInstance.AddUIEventListener(-2014694459, this.OpenForm, this);
  }
  DoStop() {
    appInstance.RemoveUIEventListener(-2014694459, this.OpenForm, this);
  }
  OpenForm(uiEvent) {
    appInstance.StartLogic(CLingBaoHomeFormBusinessLogic.formLogicPath, uiEvent.m_customizedParams);
  }
}
CLingBaoHomeFormBusinessLogic.formLogicPath = "InGamePath:JS/GameScripts/GameSystem/LingBao/Logic/CLingBaoHomeFormLogic.mjs";
let _default_ = CLingBaoHomeFormBusinessLogic;
export { _default_ as default };

