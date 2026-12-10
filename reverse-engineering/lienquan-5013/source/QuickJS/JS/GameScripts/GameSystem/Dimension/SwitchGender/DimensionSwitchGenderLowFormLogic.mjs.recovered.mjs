/* ===== Module: <prebuilt-mod> ===== */
import DimensionSwitchGenderLowFormView from "./DimensionSwitchGenderLowFormView.mjs";
import { DimensionSwitchGenderLowFormViewData } from "./DimensionSwitchGenderLowFormView.mjs";
import { appInstance } from "../../../../MainApp.mjs";
import DimensionLogic from "../DimensionLogic.mjs";
import DimensionSwitchGenderBaseFormLogic from "./DimensionSwitchGenderBaseFormLogic.mjs";

class DimensionSwitchGenderLowFormLogic extends DimensionSwitchGenderBaseFormLogic {
  constructor() {
    this.viewData = new DimensionSwitchGenderLowFormViewData();
  }
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return DimensionLogic.DimensionFormPaths.SwitchGenderLowFormPath;
  }
  SetView(cmp) {
    return new DimensionSwitchGenderLowFormView(cmp);
  }
  OnRegisterEvent() {
    super.OnRegisterEvent();
  }
  OnUnregisterEvent() {
    super.OnUnregisterEvent();
  }
  OnBegin() {
    super.OnBegin();
    this.m_view.SetData(this.viewData);
  }
  BuildFormViewData() {
    super.BuildFormViewData();
  }
  OnChangeGender(_uiEvent) {
    super.OnChangeGender(_uiEvent);
    this.m_view.Refresh2DPreview();
  }
  OnSkinItemClick(uiEvent) {
    super.OnSkinItemClick(uiEvent);
    this.m_view.Refresh2DPreview();
  }
  OnNextStepClick(uiEvent) {
    super.OnNextStepClick(uiEvent);
    if (this.IsOutfitChanged()) {
      this.m_view.SetConfirmBtnInteractable(true);
      return;
    }
    this.m_view.SetConfirmBtnInteractable(false);
  }
}
export { DimensionSwitchGenderLowFormLogic as default };

