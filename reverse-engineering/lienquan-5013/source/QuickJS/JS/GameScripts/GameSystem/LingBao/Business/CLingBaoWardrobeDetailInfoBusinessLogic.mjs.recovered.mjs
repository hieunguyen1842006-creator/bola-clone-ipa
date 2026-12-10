/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessLogicBase } from "gameframework";
import { appInstance } from "../../../../MainApp.mjs";
import { CLingBaoClothes } from "../View/CLingBaoWardrobeFormView.mjs";

class CLingBaoWardrobeDetailInfoBusinessLogic extends CBusinessLogicBase {
  GetCurentApp() {
    return appInstance;
  }
  DoStart() {
    appInstance.AddUIEventListener(-311503186, this.OpenForm, this);
  }
  DoStop() {
    appInstance.RemoveUIEventListener(-311503186, this.OpenForm, this);
  }
  OpenForm(_uiEvent) {
    if (_uiEvent.m_customizedParams instanceof CLingBaoClothes) {
      appInstance.StartLogic(CLingBaoWardrobeDetailInfoBusinessLogic.formLogicPath, _uiEvent.m_customizedParams);
    }
  }
}
CLingBaoWardrobeDetailInfoBusinessLogic.formLogicPath = "InGamePath:JS/GameScripts/GameSystem/LingBao/Logic/CLingBaoWardrobeDetailInfoFormLogic.mjs";
let _default_ = CLingBaoWardrobeDetailInfoBusinessLogic;
export { _default_ as default };

