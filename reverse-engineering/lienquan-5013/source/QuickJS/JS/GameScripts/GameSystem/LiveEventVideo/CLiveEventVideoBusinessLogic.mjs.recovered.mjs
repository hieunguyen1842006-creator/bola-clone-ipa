/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessLogicBase } from "gameframework";
import { appInstance } from "../../../MainApp.mjs";

class CLiveEventVideoBusinessLogic extends CBusinessLogicBase {
  GetCurentApp() {
    return appInstance;
  }
  DoStart() {
    appInstance.AddUIEventListener(1566655011, this.OpenForm, this);
  }
  DoStop() {
  }
  OpenForm(_uiEvent) {
    appInstance.StartLogic(CLiveEventVideoBusinessLogic.formLogicPath, _uiEvent.m_customizedParams);
  }
}
CLiveEventVideoBusinessLogic.formLogicPath = "InGamePath:JS/GameScripts/GameSystem/LiveEventVideo/CLiveEventVideoFormLogic.mjs";
let _default_ = CLiveEventVideoBusinessLogic;
export { _default_ as default };

