/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";

class DimensionSwitchGenderConfirmFormViewData {
  constructor() {
    this.contentText = "";
    this.ruleTexts = [];
  }
}
class DimensionSwitchGenderConfirmFormView extends CBusinessViewController {
  constructor() {
    this.contentText = N.UI_BINDING;
    this.rulesObj = N.UI_BINDING;
    this.confirmBtn = N.UI_BINDING;
  }
  RefreshUI() {
    const data = this.m_data;
    if (!data) {
      return;
    }
    this.contentText.text = data.contentText;
    this.RefreshRules();
  }
  SetConfirmBtnClick(callback) {
    this.confirmBtn.RegisterMethodUnique(N.enUIEventType.Click, callback);
  }
  RefreshRules() {
    const data = this.m_data;
    if (!data) {
      return;
    }
    const {ruleTexts} = data;
    const hasRule = ruleTexts && (ruleTexts.length > 0);
    this.rulesObj.gameObject.CustomSetActive(hasRule);
    if (hasRule) {
      const ruleCount = ruleTexts.length;
      const t = this.rulesObj.transform;
      const {childCount} = t;
      for (let i = 0; i < childCount; i++) {
        const child = t.GetChild(i);
        const canShow = i < ruleCount;
        child.gameObject.CustomSetActive(canShow);
        if (canShow) {
          N.CUICommonSystem.SetButtonName(child.gameObject, ruleTexts[i]);
        }
      }
    }
  }
}
export { DimensionSwitchGenderConfirmFormViewData };
export { DimensionSwitchGenderConfirmFormView as default };

