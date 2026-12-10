/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessLogicBase } from "gameframework";
import { appInstance } from "../../../MainApp.mjs";
import LobbyBackdropLogic from "./LobbyBackdropLogic.mjs";

class LobbyBackdropBusinessLogic extends CBusinessLogicBase {
  GetCurentApp() {
    return appInstance;
  }
  DoStart() {
    appInstance.AddUIEventListener(343873281, this.OpenForm, this);
    appInstance.AddUIEventListener(64133225, this.CloseForm, this);
  }
  DoStop() {
    appInstance.RemoveUIEventListener(343873281, this.OpenForm, this);
    appInstance.RemoveUIEventListener(64133225, this.CloseForm, this);
  }
  OpenForm(uiEvent) {
    const formPath = LobbyBackdropLogic.LobbyBackdropFormPath;
    if (N.CUIManager.GetInstance().GetForm(formPath) === null) {
      return;
    }
    appInstance.StartLogic(LobbyBackdropLogic.LobbyBackdropFormLogicPath, uiEvent?.m_customizedParams);
  }
  CloseForm() {
    N.CUIManager.GetInstance().CloseForm(LobbyBackdropLogic.LobbyBackdropFormPath);
  }
}
export { LobbyBackdropBusinessLogic as default };

