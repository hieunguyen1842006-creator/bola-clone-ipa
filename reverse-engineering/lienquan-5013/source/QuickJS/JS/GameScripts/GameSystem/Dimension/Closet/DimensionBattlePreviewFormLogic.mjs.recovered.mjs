/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import DimensionBattlePreviewFormView from "./DimensionBattlePreviewFormView.mjs";
import { DimensionBattlePreviewFormViewData } from "./DimensionBattlePreviewFormView.mjs";
import { appInstance } from "../../../../MainApp.mjs";

class DimensionBattlePreviewFormLogic extends CFormLogic {
  constructor() {
    this.viewData = new DimensionBattlePreviewFormViewData();
  }
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return "UGUI/Form/HOK/151_Dimension/Form/Closet/Form_DimensionBattlePreview.prefab";
  }
  SetView(cmp) {
    return new DimensionBattlePreviewFormView(cmp);
  }
  OnEnter() {
    this.OnRegisterEvent();
    this.OnBegin();
  }
  OnLeave() {
    this.OnEnd();
  }
  OnRegisterEvent() {
  }
  OnBegin() {
    this.BuildFormViewData();
    this.m_view.SetData(this.viewData);
  }
  OnEnd() {
  }
  BuildFormViewData() {
  }
}
export { DimensionBattlePreviewFormLogic as default };

