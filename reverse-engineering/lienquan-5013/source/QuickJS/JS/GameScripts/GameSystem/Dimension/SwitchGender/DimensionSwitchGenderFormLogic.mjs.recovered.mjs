/* ===== Module: <prebuilt-mod> ===== */
import DimensionSwitchGenderFormView from "./DimensionSwitchGenderFormView.mjs";
import { DimensionSwitchGenderFormViewData } from "./DimensionSwitchGenderFormView.mjs";
import { appInstance } from "../../../../MainApp.mjs";
import DimensionLogic from "../DimensionLogic.mjs";
import { Utils } from "../../../Util/Util.mjs";
import DimensionModel from "../DimensionModel.mjs";
import DimensionSwitchGenderBaseFormLogic from "./DimensionSwitchGenderBaseFormLogic.mjs";

class DimensionSwitchGenderFormLogic extends DimensionSwitchGenderBaseFormLogic {
  constructor() {
    this.viewData = new DimensionSwitchGenderFormViewData();
  }
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return DimensionLogic.DimensionFormPaths.SwitchGenderFormPath;
  }
  SetView(cmp) {
    return new DimensionSwitchGenderFormView(cmp);
  }
  OnRegisterEvent() {
    super.OnRegisterEvent();
    appInstance.AddUIEventListener(-482054921, this.OnModelLoaded, this);
    appInstance.AddUIEventListener(-453919341, this.OnCloseBtnClick, this);
    this.m_view?.GetmodelNested()?.OnWidgetLoaded.AddListener(this.SetSwitchGenderAnimation.bind(this));
  }
  OnUnregisterEvent() {
    super.OnUnregisterEvent();
    appInstance.RemoveUIEventListener(-482054921, this.OnModelLoaded, this);
    appInstance.RemoveUIEventListener(-453919341, this.OnCloseBtnClick, this);
    this.m_view?.GetmodelNested()?.OnWidgetLoaded.RemoveAllListeners();
  }
  OnBegin() {
    super.OnBegin();
    this.m_view.SetData(this.viewData);
    this.m_view.DisplayTwoPlayer();
    N.CDimensionSystem.SaveSwitchGenderBtnRedDot();
    Utils.TsDispatchEvent(DimensionLogic.Events.SwitchGenderBtnRedDotRefresh);
  }
  OnModelLoaded(uiEvent) {
    if (!uiEvent) {
      return;
    }
    const modelGo = uiEvent.m_customizedParams;
    if (!modelGo || (modelGo.IsNull())) {
      return;
    }
    N.CUIUtility.SetGameObjectLayer(modelGo, N.CUIUtility.c_hideLayer);
    this.m_view?.OnModelLoadFinish();
  }
  BuildFormViewData() {
    super.BuildFormViewData();
    this.viewData.currentGenderOutfitData = new N.CDimensionOutfitSetData(N.CDimensionSystem.GetDimensionHeroGender(), this.viewData.ChangeData.skinColorID);
    this.viewData.modelLoadedEventId = -482054921;
    this.viewData.ruleTexts = DimensionModel.GetLocalRules("Dimension_SwitchGender_Rule");
  }
  OnSkinItemClick(uiEvent) {
    super.OnSkinItemClick(uiEvent);
    this.m_view.RefreshActorSkin();
  }
  OnChangeGender(_uiEvent) {
    super.OnChangeGender(_uiEvent);
    this.m_view.PlayChangeGenderAnim(this.viewData.ChangeData.gender === 2);
    this.m_view.SwitchGender();
  }
  OnCloseBtnClick(_uiEvent) {
    if (this.viewData.curStep > 0) {
      this.viewData.curStep = this.viewData.curStep - 1;
      this.m_view?.RefreshStep();
      return;
    }
    this.Stop();
  }
  SetSwitchGenderAnimation() {
    this.m_view?.GotoSwitchGenderAnimationEnd();
  }
}
export { DimensionSwitchGenderFormLogic as default };

