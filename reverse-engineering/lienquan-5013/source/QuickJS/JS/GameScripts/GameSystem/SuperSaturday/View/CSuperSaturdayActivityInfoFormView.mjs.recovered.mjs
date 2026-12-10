/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";

class CSuperSaturdayActivityInfoFormViewData {
  constructor() {
    this.title = "";
    this.msg = "";
  }
}
class CSuperSaturdayActivityInfoFormView extends CBusinessViewController {
  constructor() {
    this.textTitle = N.UI_BINDING;
    this.textMsg = N.UI_BINDING;
  }
  RefreshUI() {
    N.CUICommonSystem.SetObjText(this.textTitle, this.m_data.title);
    N.CUICommonSystem.SetObjText(this.textMsg, this.m_data.msg);
  }
}
export { CSuperSaturdayActivityInfoFormViewData };
export { CSuperSaturdayActivityInfoFormView as default };

