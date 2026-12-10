/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import DimensionSwitchGenderConfirmFormView from "./DimensionSwitchGenderConfirmFormView.mjs";
import { DimensionSwitchGenderConfirmFormViewData } from "./DimensionSwitchGenderConfirmFormView.mjs";
import { appInstance } from "../../../../MainApp.mjs";
import DimensionLogic from "../DimensionLogic.mjs";
import DimensionModel from "../DimensionModel.mjs";
import DimensionSystem from "../DimensionSystem.mjs";

class DimensionSwitchGenderConfirmFormLogic extends CFormLogic {
  constructor() {
    this.viewData = new DimensionSwitchGenderConfirmFormViewData();
    this.changeData = undefined;
  }
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return DimensionLogic.DimensionFormPaths.SwitchGenderConfirmFormPath;
  }
  SetView(cmp) {
    return new DimensionSwitchGenderConfirmFormView(cmp);
  }
  OnEnter() {
    this.changeData = this.m_startParam;
    this.OnRegisterEvent();
    this.OnBegin();
  }
  OnLeave() {
    this.OnUnregisterEvent();
    this.OnEnd();
  }
  OnRegisterEvent() {
  }
  OnUnregisterEvent() {
  }
  OnBegin() {
    this.BuildFormViewData();
    this.m_view.SetConfirmBtnClick(function () {
      if (N.CMatchingSystem.GetInstance().IsInMatching) {
        N.CMessageBoxHelper.instance.OpenTips("Dimension_SwitchGender_IsMatchingTips", true);
        return;
      }
      if (N.CMatchingSystem.GetInstance().IsInMatchingTeam) {
        N.CMessageBoxHelper.instance.OpenTips("Dimension_SwitchGender_IsInTeamTips", true);
        return;
      }
      if (N.CDimensionSystem.IsSwitchGenderFree || (this.IsSwitchGenderCardEnough())) {
        const dimensionSystem = appInstance.GetSystem(DimensionSystem);
        dimensionSystem.ReqChangeGender(this.changeData);
      }
    });
    this.m_view.SetData(this.viewData);
  }
  OnEnd() {
  }
  BuildFormViewData() {
    const switchGenderCardCost = N.CDimensionSystem.GetSwitchGenderCardCost();
    const gender = N.CDimensionSystem.GetDimensionHeroGender();
    if (gender !== this.changeData.gender) {
      this.viewData.ruleTexts = DimensionModel.GetLocalRules("Dimension_SwitchGender_HasGender_PopupHint");
    } else {
      this.viewData.ruleTexts = DimensionModel.GetLocalRules("Dimension_SwitchGender_NoGender_PopupHint");
    }
    this.viewData.contentText = (N.CDimensionSystem.IsSwitchGenderFree ? N.CTextManager.GetInstance().GetText("Dimension_SwitchGender_FirstSwitchFreeHint", switchGenderCardCost.toString()) : N.CTextManager.GetInstance().GetText("Dimension_SwitchGender_CardCostHint", switchGenderCardCost.toString()));
  }
  IsSwitchGenderCardEnough(showTip) {
    const switchGenderCardCount = N.CDimensionSystem.GetSwitchGenderCardCount();
    const switchGenderCardCost = N.CDimensionSystem.GetSwitchGenderCardCost();
    if (switchGenderCardCount >= switchGenderCardCost) {
      return true;
    }
    if (N.CSysDynamicBlock.bLobbyEntryBlocked) {
      if (showTip) {
        const notEnoughTip = N.CTextManager.GetInstance().GetText("Dimension_SwitchGender_ErrorItemNotEnough");
        N.OLDSYS_CUIManager.instance.OpenMessageBox(notEnoughTip);
      }
      return false;
    }
    if (!showTip) {
      return false;
    }
    const switchGenderCardProductId = N.CDimensionSystem.GetSwitchGenderCardProductId();
    const shopProduct = N.CMallSystem.GetInstance().SpecSaleController.GetProduct(switchGenderCardProductId);
    if (!shopProduct) {
      N.console.error(`DimensionSwitchGenderFormLogic:IsSwitchGenderCardEnough. Error switchGenderCardProductId: ${switchGenderCardProductId}`);
      return false;
    }
    const itemConfig = N.GameDataMgr.itemDatabin.get_Item(shopProduct.ID);
    if (!itemConfig) {
      N.console.error(`DimensionSwitchGenderFormLogic:IsSwitchGenderCardEnough. Error switchGenderCardProductId: ${switchGenderCardProductId}, shopProduct.ID: ${shopProduct.ID}`);
      return false;
    }
    const needCount = switchGenderCardCost - switchGenderCardCount;
    const usable = N.CUseableManager.CreateUseable(shopProduct.Type, BigInt(0), shopProduct.ID, shopProduct.LimitCount);
    const price = shopProduct.GetPrice(usable.GetBuyPrice(shopProduct.CoinType));
    const notEnoughHint = N.CTextManager.GetInstance().GetText("Dimension_SwitchGender_BuyHintText", (needCount * price).toString());
    const eventParam = new N.stUIEventParams();
    eventParam.ObjParam = shopProduct;
    eventParam.tag = needCount;
    N.CMessageBoxHelper.instance.OpenMessageBoxWithCancel(notEnoughHint, -1888155770, 0, eventParam);
    return false;
  }
}
export { DimensionSwitchGenderConfirmFormLogic as default };

