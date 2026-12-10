/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import { DimensionSwitchGenderChangeData } from "./DimensionSwitchGenderBaseFormView.mjs";
import { appInstance } from "../../../../MainApp.mjs";
import DimensionLogic from "../DimensionLogic.mjs";
import { Utils } from "../../../Util/Util.mjs";
import DimensionSystem from "../DimensionSystem.mjs";

class DimensionSwitchGenderBaseFormLogic extends CFormLogic {
  OnEnter() {
    this.OnRegisterEvent();
    this.OnBegin();
  }
  OnLeave() {
    this.OnUnregisterEvent();
    this.OnEnd();
  }
  OnRegisterEvent() {
    appInstance.AddEventHandler(N.EventIDNew.SCID_DIMENSION_NTF, this.OnDimensionNtf, this);
    appInstance.AddUIEventListener(222909592, this.OnNextStepClick, this);
    appInstance.AddUIEventListener(-1888155770, this.OnBuyGenderCard, this);
    appInstance.AddUIEventListener(-1021435155, this.OnConfirmClick, this);
    appInstance.AddUIEventListener(2045863975, this.OnSkinItemClick, this);
    appInstance.AddUIEventListener(1679017274, this.OnChangeGender, this);
    appInstance.AddUIEventListener(1802515706, this.OnUseSwitchGenderCardItem, this);
    Utils.TsAddEventListener(DimensionLogic.Events.ChangeGenderRsp, this.OnChangeGenderRsp, this);
  }
  OnUnregisterEvent() {
    appInstance.RemoveEventHandler(N.EventIDNew.SCID_DIMENSION_NTF, this.OnDimensionNtf, this);
    appInstance.RemoveUIEventListener(222909592, this.OnNextStepClick, this);
    appInstance.RemoveUIEventListener(-1888155770, this.OnBuyGenderCard, this);
    appInstance.RemoveUIEventListener(-1021435155, this.OnConfirmClick, this);
    appInstance.RemoveUIEventListener(2045863975, this.OnSkinItemClick, this);
    appInstance.RemoveUIEventListener(1679017274, this.OnChangeGender, this);
    appInstance.RemoveUIEventListener(1802515706, this.OnUseSwitchGenderCardItem, this);
    Utils.TsRemoveEventListener(DimensionLogic.Events.ChangeGenderRsp, this.OnChangeGenderRsp, this);
  }
  OnBegin() {
    this.BuildFormViewData();
  }
  OnEnd() {
  }
  BuildFormViewData() {
    this.viewData.ChangeData = new DimensionSwitchGenderChangeData();
    this.viewData.ChangeData.skinColorID = N.CDimensionSystem.GetDimensionHeroSkinColorID();
    this.viewData.ChangeData.gender = (N.CDimensionSystem.GetDimensionHeroGender() === 1 ? 2 : 1);
    this.viewData.skinColorList = this.GetSkinColorList();
    this.viewData.curStep = 0;
    this.viewData.isSwitchGenderFree = N.CDimensionSystem.IsSwitchGenderFree;
  }
  GetSkinColorList() {
    const dimensionSystem = appInstance.GetSystem(DimensionSystem);
    return dimensionSystem.GetSkinColorList();
  }
  OnNextStepClick(_uiEvent) {
    this.GotoNextStep();
  }
  GotoNextStep() {
    this.viewData.curStep = this.viewData.curStep + 1;
    this.m_view?.RefreshStep();
  }
  OnBuyGenderCard(uiEvent) {
    const shopProduct = uiEvent.m_customizedParams.ObjParam;
    const needCount = uiEvent.m_customizedParams.tag;
    N.CMallSystem.GetInstance().SpecSaleController.BuyShopProduct(shopProduct, needCount, false);
  }
  OnConfirmClick(_uiEvent) {
    if (this.IsOutfitChanged()) {
      this.SwitchGender();
    }
  }
  IsOutfitChanged() {
    const skinColorId = N.CDimensionSystem.GetDimensionHeroSkinColorID();
    const gender = N.CDimensionSystem.GetDimensionHeroGender();
    return skinColorId !== this.viewData.ChangeData.skinColorID || (gender !== this.viewData.ChangeData.gender);
  }
  SwitchGender() {
    appInstance.StartLogic(DimensionLogic.SwitchGenderConfirmFormLogic, this.viewData.ChangeData);
  }
  OnSkinItemClick(uiEvent) {
    const index = uiEvent.m_srcWidgetIndexInBelongedList;
    const changeID = this.viewData.skinColorList[index].bID;
    if (changeID === this.viewData.ChangeData.skinColorID) {
      return;
    }
    this.viewData.ChangeData.skinColorID = changeID;
    this.AfterDataChange();
  }
  AfterDataChange() {
    if (this.IsOutfitChanged()) {
      this.m_view.SetConfirmBtnInteractable(true);
      return;
    }
    this.m_view.SetConfirmBtnInteractable(false);
  }
  OnChangeGender(_uiEvent) {
    const selectedGender = (this.viewData.ChangeData.gender === 1 ? 2 : 1);
    this.viewData.ChangeData.gender = selectedGender;
    this.AfterDataChange();
  }
  OnUseSwitchGenderCardItem(_uiEvent) {
    const {curStep} = this.viewData;
    if (curStep === 0) {
      this.GotoNextStep();
      this.SwitchGender();
      return;
    }
    if (curStep === 1) {
      this.SwitchGender();
      return;
    }
    N.console.error(`DimensionSwitchGenderFormLogic.OnUseSwitchGenderCardItem. Error step:${curStep}`);
  }
  OnChangeGenderRsp(ok) {
    if (!ok) {
      return;
    }
    this.Stop();
  }
  OnDimensionNtf() {
    this.viewData.isSwitchGenderFree = N.CDimensionSystem.IsSwitchGenderFree;
    this.m_view?.RefreshSwitchGenderBtn();
  }
}
export { DimensionSwitchGenderBaseFormLogic as default };

