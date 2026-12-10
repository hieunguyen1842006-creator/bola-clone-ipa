/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessLogicBase } from "gameframework";
import { appInstance } from "../../../MainApp.mjs";
import { bqlog } from "../../../Plugins/BqLog.mjs";

class SettlementLuckyDrawBusinessLogic extends CBusinessLogicBase {
  GetCurentApp() {
    return appInstance;
  }
  DoStart() {
    appInstance.AddUIEventListener(-443557850, this.OpenForm, this);
  }
  DoStop() {
    appInstance.RemoveUIEventListener(-443557850, this.OpenForm, this);
  }
  OpenForm(uiEvent) {
    bqlog.SGameLog.info("[Settlement] [LuckyDraw] OpenForm");
    appInstance.StartLogic(SettlementLuckyDrawBusinessLogic.formLogicPath, uiEvent.m_customizedParams);
  }
}
SettlementLuckyDrawBusinessLogic.formLogicPath = "InGamePath:JS/GameScripts/GameSystem/SettlementLuckyDraw/SettlementLuckyDrawLogic.mjs";
let _default_ = SettlementLuckyDrawBusinessLogic;
export { _default_ as default };

