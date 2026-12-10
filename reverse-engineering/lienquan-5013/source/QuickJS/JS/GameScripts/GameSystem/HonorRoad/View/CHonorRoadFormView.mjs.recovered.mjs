/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CHonorRoadFormViewData {
  constructor() {
    this.seasonName = "";
    this.seasonDuration = "";
  }
}
class CHonorRoadFormView extends CBusinessViewController {
  constructor() {
    this.pnlMenu = N.UI_BINDING;
    this.listTab = N.UI_BINDING;
    this.pnlTop = N.UI_BINDING;
    this.btnClose = N.UI_BINDING;
    this.txtTitle = N.UI_BINDING;
    this.btnRule = N.UI_BINDING;
    this.pnlHonorRoad = N.UI_BINDING;
    this.txtSubTitle = N.UI_BINDING;
    this.ui3BGDisplayWidget = N.UI_BINDING;
    this.onModuleTabElementEnable = function (uiEvent) {
      const index = uiEvent.m_srcWidgetIndexInBelongedList;
      if (index < 0 || (index > 1)) {
        return;
      }
      const element = uiEvent.m_srcWidget.GetComponent(puerts.$typeof(N.CUIListElementScript));
      if (element?.m_textObj) {
        const textKey = (index === 0 ? "HonorRoad_Form_Title" : "SeasonYearsAwardFormTitle");
        element.m_textObj.text = N.CTextManager.GetInstance().GetText(textKey);
      }
      this.UpdateRedDot(element, index);
    };
  }
  UpdateRedDot(element, index) {
    if (!element?.gameObject) {
      return;
    }
    const redDotGo = element.gameObject.transform.Find("RedDot")?.gameObject;
    if (!redDotGo) {
      return;
    }
    if (index === 1) {
      if (N.CLadderSeasonYearAwardBridge.instance?.HasTreasureReward?.()) {
        N.RedDotManagerSystem.instance.TryShowRedPoint(48, redDotGo);
        return;
      }
      N.RedDotManagerSystem.instance.TryHideRedPoint(48, redDotGo);
      return;
    }
    if (index === 0) {
      const isOpen = N.CHonorRoadSystem.IsFuncOpen() && (N.CHonorRoadSystem.IsDLCDownloaded(true));
      if (!isOpen) {
        N.RedDotManagerSystem.instance.TryHideRedPoint(51, redDotGo);
        return;
      }
      const hasUnseenReward = N.CLadderSeasonYearAwardBridge.instance?.HasHonorRoadUnlockedUnseenReward?.();
      const shouldShowNewRedDot = N.CLadderSeasonYearAwardBridge.instance?.HasHonorRoadShouldShowNewRedDot?.();
      bqlog.SGameLog.info("CHonorRoadFormView hasUnseenReward: {0}", hasUnseenReward);
      bqlog.SGameLog.info("CHonorRoadFormView shouldShowNewRedDot: {0}", shouldShowNewRedDot);
      if (hasUnseenReward || (shouldShowNewRedDot)) {
        N.RedDotManagerSystem.instance.TryShowRedPoint(51, redDotGo);
        return;
      }
      N.RedDotManagerSystem.instance.TryHideRedPoint(51, redDotGo);
    }
  }
  InitModuleTabs(onSelectChanged) {
    this.listTab.RegisterMethodUnique(N.enListEventType.ElementEnable, this.onModuleTabElementEnable);
    this.listTab.RegisterMethodUnique(N.enListEventType.SelectChanged, onSelectChanged);
    this.listTab.SetElementAmount(2);
    this.listTab.SelectElement(0);
  }
  UninitModuleTabs(onSelectChanged) {
    this.listTab.UnregisterMethod(N.enListEventType.ElementEnable, this.onModuleTabElementEnable);
    this.listTab.UnregisterMethod(N.enListEventType.SelectChanged, onSelectChanged);
  }
  RestoreHonorRoadTab() {
    if (this.listTab.GetSelectedIndex() !== 0) {
      this.listTab.SelectElement(0);
    }
  }
  RefreshUI() {
    bqlog.SGameLog.info("CHonorRoadFormView RefreshUI");
    this.txtTitle.text = N.CTextManager.GetInstance().GetText("HonorRoad_Form_Title");
    this.txtSubTitle.text = N.CTextManager.GetInstance().GetText("HonorRoad_SeasonDuration", this.m_data.seasonName, this.m_data.seasonDuration);
  }
  GetMainLogicRoot() {
    return this.pnlHonorRoad.transform;
  }
  SetBackgroundActive(active) {
    N.CUICommonSystem.SetObjActive(this.ui3BGDisplayWidget, active);
  }
}
export { CHonorRoadFormViewData };
export { CHonorRoadFormView as default };

