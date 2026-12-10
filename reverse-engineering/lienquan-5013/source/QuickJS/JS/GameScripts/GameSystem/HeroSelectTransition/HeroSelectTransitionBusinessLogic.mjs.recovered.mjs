/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessLogicBase } from "gameframework";
import { appInstance } from "../../../MainApp.mjs";
import { bqlog } from "../../../Plugins/BqLog.mjs";

class HeroSelectTransitionBusinessLogic extends CBusinessLogicBase {
  GetCurentApp() {
    return appInstance;
  }
  DoStart() {
    appInstance.AddUIEventListener(-908513575, this.PreOpenForm, this);
  }
  DoStop() {
    appInstance.RemoveUIEventListener(-908513575, this.PreOpenForm, this);
  }
  PreOpenForm(uiEvent) {
    bqlog.SGameLog.info("[HeroSelectTransition] PreOpenForm");
    if (!this.IsCanOpen()) {
      bqlog.SGameLog.info("[HeroSelectTransition] 不能打开");
      return;
    }
    appInstance.StartLogic(HeroSelectTransitionBusinessLogic.formLogicPath, uiEvent.m_eventParams);
  }
  IsCanOpen() {
    if (N.ccs.get_settings_value_bool("HeroSelectTransitionSwitchOpen", true)) {
      if (N.CLobbyBackdropSystem.instance.GetEffectiveLobbyDeviceLevel() != N.SGameRenderQuality.HDD) {
        return false;
      }
    }
    return true;
  }
}
HeroSelectTransitionBusinessLogic.formLogicPath = "InGamePath:JS/GameScripts/GameSystem/HeroSelectTransition/HeroSelectTransitionLogic.mjs";
let _default_ = HeroSelectTransitionBusinessLogic;
export { _default_ as default };

