/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import { appInstance } from "../../../../MainApp.mjs";
import CRandomTalentResourceGetWayFormView from "../View/CRandomTalentResourceGetWayFormView.mjs";
import { CRandomTalentResourceGetWayFormViewData } from "../View/CRandomTalentResourceGetWayFormView.mjs";
import { CRandomTalentResourceGetWayListItemViewData } from "../View/CRandomTalentResourceGetWayListItemView.mjs";

class CRandomTalentResourceGetWayFormLogic extends CFormLogic {
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return "UGUI/Form/HOK/205_RandomTalent/Form/Form_Talent_Resource_GetWay.prefab";
  }
  SetView(cmp) {
    return new CRandomTalentResourceGetWayFormView(cmp);
  }
  OnEnter() {
    appInstance.AddUIEventListener(1566057361, this.OnListElementEnable, this);
    let viewData = this.m_view.m_data;
    if (!viewData) {
      viewData = new CRandomTalentResourceGetWayFormViewData();
    }
    let jumpItem = new CRandomTalentResourceGetWayListItemViewData();
    jumpItem.jumpDesc = N.CTextManager.GetInstance().GetText("RandomTalentGetWayActivity");
    jumpItem.entranceType = N.RES_GAME_ENTRANCE_TYPE.RES_GAME_ENTRANCE_ACTIVITY_MAIN;
    jumpItem.targetId = 3;
    jumpItem.targetId2 = 0;
    jumpItem.needJump = true;
    viewData.jumpItems.push(jumpItem);
    jumpItem = new CRandomTalentResourceGetWayListItemViewData();
    jumpItem.jumpDesc = N.CTextManager.GetInstance().GetText("RandomTalentGetWayBattlePass");
    jumpItem.needJump = false;
    viewData.jumpItems.push(jumpItem);
    this.m_view.SetData(viewData);
  }
  OnLeave() {
    appInstance.RemoveUIEventListener(1566057361, this.OnListElementEnable, this);
  }
  OnListElementEnable(uiEvent) {
    if (!uiEvent || (!this.m_view.m_data.jumpItems)) {
      return;
    }
    const index = uiEvent.m_srcWidgetIndexInBelongedList;
    if (index < 0 || (index >= this.m_view.m_data.jumpItems.length)) {
      return;
    }
    const tsComponent = uiEvent.m_srcWidget.GetComponent(puerts.$typeof(N.CUITsComponent));
    const eleData = this.m_view.m_data.jumpItems[index];
    appInstance.SetTsViewData(tsComponent, eleData);
  }
}
export { CRandomTalentResourceGetWayFormLogic as default };

