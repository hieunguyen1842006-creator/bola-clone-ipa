/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import { appInstance } from "../../../../MainApp.mjs";
import CBuyTalentFormView from "../View/CBuyTalentFormView.mjs";
import { CBuyTalentFormViewData } from "../View/CBuyTalentFormView.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CBuyTalentFormLogic extends CFormLogic {
  constructor() {
    this.m_data = new CBuyTalentFormViewData();
  }
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return "UGUI/Form/HOK/205_RandomTalent/Form/Form_BuyTalent.prefab";
  }
  SetView(cmp) {
    return new CBuyTalentFormView(cmp);
  }
  OnEnter() {
    bqlog.SGameLog.info("[CBuyTalentFormLogic] OnEnter");
    appInstance.AddUIEventListener(1044095900, this.RandomTalentAlbum_Talent_Buy_Click_Confirm, this);
    const randomTalentAlbumData = this.m_startParam;
    this.m_data.data = randomTalentAlbumData;
    this.m_view.SetData(this.m_data);
  }
  OnLeave() {
    bqlog.SGameLog.info("[CBuyTalentFormLogic] OnLeave");
    appInstance.RemoveUIEventListener(1044095900, this.RandomTalentAlbum_Talent_Buy_Click_Confirm, this);
  }
  RandomTalentAlbum_Talent_Buy_Click_Confirm(_uiEvent) {
    bqlog.SGameLog.info("[CBuyTalentFormLogic] RandomTalentAlbum_Talent_Buy_Click_Confirm");
    this.Stop();
  }
}
CBuyTalentFormLogic.s_formLogicPath = "InGamePath:JS/GameScripts/GameSystem/RandomTalent/Logic/CBuyTalentFormLogic.mjs";
let _default_ = CBuyTalentFormLogic;
export { _default_ as default };

