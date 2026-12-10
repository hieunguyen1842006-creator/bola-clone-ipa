/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessLogicBase } from "gameframework";
import { appInstance } from "../../../../MainApp.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CLingBaoBeforeLobbyBusinessLogic extends CBusinessLogicBase {
  GetCurentApp() {
    return appInstance;
  }
  DoStart() {
    bqlog.SGameLog.info("[LingBao] CLingBaoBeforeLobbyBusinessLogic DoStart");
    appInstance.AddUIEventListener(-1903630640, this.OpenDispalyForm, this);
    appInstance.AddUIEventListener(1709793844, this.OnPrivacySetting, this);
  }
  DoStop() {
    appInstance.RemoveUIEventListener(-1903630640, this.OpenDispalyForm, this);
    appInstance.RemoveUIEventListener(1709793844, this.OnPrivacySetting, this);
  }
  OpenDispalyForm(uiEvent) {
    try {
      bqlog.SGameLog.info("[LingBao] CLingBaoBeforeLobbyBusinessLogic OpenDispalyForm");
      const formName = `${N.CUIStaticVarsHelper.s_SystemRes_Dir_LingBao}Accompany/Form/Form_LingBaoDisplay.prefab`;
      const logic = N.CUIManager.GetInstance().GetForm(formName);
      if (logic === null) {
        return;
      }
      const formPath = "InGamePath:JS/GameScripts/GameSystem/LingBao/Logic/CLingBaoDispalyLogic.mjs";
      bqlog.SGameLog.info("[LingBao] OpenDispalyForm OpenDispalyForm");
      appInstance.StartLogic(formPath, uiEvent.m_customizedParams);
      return;
    } catch (e) {
      bqlog.SGameLog.error("OpenDispalyForm{0}", e);
    }
  }
  OnPrivacySetting(uiEvent) {
    const formPath = "InGamePath:JS/GameScripts/GameSystem/LingBao/Logic/CLingBaoPrivacySettingFormLogic.mjs";
    appInstance.StartLogic(formPath, uiEvent.m_customizedParams);
  }
}
export { CLingBaoBeforeLobbyBusinessLogic as default };

