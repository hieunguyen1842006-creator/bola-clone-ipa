/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessLogicBase } from "gameframework";
import { appInstance } from "../../../../MainApp.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CLingBaoNewbieEntranceBussinessLogic extends CBusinessLogicBase {
  GetCurentApp() {
    return appInstance;
  }
  DoStart() {
    appInstance.AddUIEventListener(-1567710665, this.OpenForm, this);
  }
  DoStop() {
  }
  OpenForm(_uiEvent) {
    bqlog.SGameLog.info("[CLingBaoNewbieEntranceBussinessLogic] OpenForm");
    appInstance.StartLogic(CLingBaoNewbieEntranceBussinessLogic.formLogicPath, _uiEvent.m_customizedParams);
  }
}
CLingBaoNewbieEntranceBussinessLogic.formLogicPath = "InGamePath:JS/GameScripts/GameSystem/LingBao/Logic/CLingBaoNewbieEntranceFormLogic.mjs";
let _default_ = CLingBaoNewbieEntranceBussinessLogic;
export { _default_ as default };

