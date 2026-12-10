/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessLogicBase } from "gameframework";
import { appInstance } from "../../../../MainApp.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CLingBaoWardrobeBusinessLogic extends CBusinessLogicBase {
  GetCurentApp() {
    return appInstance;
  }
  DoStart() {
    appInstance.AddUIEventListener(-158727800, this.OpenForm, this);
    appInstance.AddUIEventListener(-1356243081, this.OpenSuitFeatureForm, this);
    appInstance.AddUIEventListener(-1976330018, this.CloseForm, this);
  }
  DoStop() {
    appInstance.RemoveUIEventListener(-158727800, this.OpenForm, this);
    appInstance.RemoveUIEventListener(-1356243081, this.OpenSuitFeatureForm, this);
    appInstance.RemoveUIEventListener(-1976330018, this.CloseForm, this);
  }
  OpenForm(_uiEvent) {
    bqlog.SGameLog.info("[LingBao]CLingBaoWardrobeBusinessLogic  OpenForm");
    N.CLingBaoUtility.BeginSample("LingBaoWardrobe.DisPlay");
    bqlog.SGameLog.info("[LingBao]CLingBaoWardrobeBusinessLogic  OpenForm End");
    appInstance.StartLogic(CLingBaoWardrobeBusinessLogic.formLogicPath);
    N.CLingBaoUtility.EndSample("LingBaoWardrobe.DisPlay");
  }
  OpenSuitFeatureForm(_uiEvent) {
    const WardrobeFormName = "UGUI/Form/HOK/164_LingBao/LingBaoHome/Form/Form_LingBaoWardrobe.prefab";
    const WardrobeLogic = N.CUIManager.GetInstance().GetForm(WardrobeFormName);
    if (WardrobeLogic === null || (WardrobeLogic === undefined)) {
      bqlog.SGameLog.info("[LingBao] WardrobeFormName logic exist. no neeed to open");
      return;
    }
    bqlog.SGameLog.info("[LingBao]CLingBaoWardrobeBusinessLogic  OpenSuitFeatureForm");
    appInstance.StartLogic(CLingBaoWardrobeBusinessLogic.suitFeatureFormLogicPath, _uiEvent.m_customizedParams);
  }
  CloseForm(_uiEvent) {
    N.CUIManager.GetInstance().CloseForm(CLingBaoWardrobeBusinessLogic.suitFeaturePrefabPath);
  }
}
CLingBaoWardrobeBusinessLogic.formLogicPath = "InGamePath:JS/GameScripts/GameSystem/LingBao/Logic/CLingBaoWardrobeFormLogic.mjs";
CLingBaoWardrobeBusinessLogic.suitFeatureFormLogicPath = "InGamePath:JS/GameScripts/GameSystem/LingBao/Logic/CLingBaoSuitFeatureFormLogic.mjs";
CLingBaoWardrobeBusinessLogic.suitFeaturePrefabPath = "UGUI/Form/HOK/164_LingBao/LingBaoHome/Form/Form_LingBaoSuitFeatureDetail.prefab";
let _default_ = CLingBaoWardrobeBusinessLogic;
export { _default_ as default };

