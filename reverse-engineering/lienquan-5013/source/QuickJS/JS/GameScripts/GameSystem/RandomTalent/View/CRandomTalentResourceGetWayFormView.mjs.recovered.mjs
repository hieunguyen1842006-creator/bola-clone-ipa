/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";

class CRandomTalentResourceGetWayFormViewData {
  constructor() {
    this.jumpItems = [];
  }
}
class CRandomTalentResourceGetWayFormView extends CBusinessViewController {
  constructor() {
    this.wayList = N.UI_BINDING;
    this.btnClose = N.UI_BINDING;
  }
  RefreshUI() {
    if (this.m_data.jumpItems.length > 0) {
      this.wayList.SetElementAmount(this.m_data.jumpItems.length);
    }
  }
}
export { CRandomTalentResourceGetWayFormViewData };
export { CRandomTalentResourceGetWayFormView as default };

