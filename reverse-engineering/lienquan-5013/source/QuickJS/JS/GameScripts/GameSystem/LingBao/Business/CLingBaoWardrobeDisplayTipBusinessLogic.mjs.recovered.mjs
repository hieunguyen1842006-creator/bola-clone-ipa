/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessLogicBase } from "gameframework";
import { appInstance } from "../../../../MainApp.mjs";

class CLingBaoWardrobeDisplayTipBusinessLogic extends CBusinessLogicBase {
  GetCurentApp() {
    return appInstance;
  }
  DoStart() {
    appInstance.AddUIEventListener(1939071177, this.OpenForm, this);
  }
  DoStop() {
    appInstance.RemoveUIEventListener(1939071177, this.OpenForm, this);
  }
  OpenForm(_uiEvent) {
    appInstance.StartLogic(CLingBaoWardrobeDisplayTipBusinessLogic.formLogicPath, _uiEvent.m_eventParams);
  }
}
CLingBaoWardrobeDisplayTipBusinessLogic.formLogicPath = "InGamePath:JS/GameScripts/GameSystem/LingBao/Logic/ClingBaoWardrobeDisplayTipFormLogic.mjs";
let _default_ = CLingBaoWardrobeDisplayTipBusinessLogic;
export { _default_ as default };

