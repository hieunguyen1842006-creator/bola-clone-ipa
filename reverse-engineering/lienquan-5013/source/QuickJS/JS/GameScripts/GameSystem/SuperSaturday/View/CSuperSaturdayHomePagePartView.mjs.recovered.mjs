/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { appInstance } from "../../../../MainApp.mjs";

var enEntryType;
(function (enEntryType) {
  enEntryType.jumpActivity = 0;
  enEntryType[0] = "jumpActivity";
  enEntryType.FreeRes = 1;
  enEntryType[1] = "FreeRes";
  enEntryType.PreviewBonus = 2;
  enEntryType[2] = "PreviewBonus";
  enEntryType.CustomCompetition = 3;
  enEntryType[3] = "CustomCompetition";
})(enEntryType || (enEntryType = {}));
class CSuperSaturdayHomePagePartViewData {
  constructor() {
    this.m_elements = [];
    this.m_activityLastTimeDesc = "";
  }
}
class CSuperSaturdayHomePagePartView extends CBusinessViewController {
  constructor() {
    this.list = N.UI_BINDING;
    this.listlong = N.UI_BINDING;
    this.textTime = N.UI_BINDING;
  }
  RefreshUI() {
    this.RefreshList();
    if (this.m_data.m_activityLastTimeDesc) {
      N.CUICommonSystem.SetObjText(this.textTime, this.m_data.m_activityLastTimeDesc);
      return;
    }
    N.CUICommonSystem.SetObjActive(this.textTime, false);
  }
  RefreshList() {
    const dataCount = this.m_data.m_elements.length;
    var curList;
    if (dataCount > 3) {
      curList = this.listlong;
      this.list.gameObject.CustomSetActive(false);
      this.listlong.gameObject.CustomSetActive(true);
    } else {
      curList = this.list;
      this.list.gameObject.CustomSetActive(true);
      this.listlong.gameObject.CustomSetActive(false);
    }
    curList.SetElementAmount(dataCount);
    for (let i = 0; i < dataCount; i++) {
      const element = curList.GetElemenet(i);
      const elementView = appInstance.GetTsView(element.transform.GetComponent(puerts.$typeof(N.CUITsComponent)));
      elementView.SetData(this.m_data.m_elements[i]);
    }
  }
}
export { enEntryType };
export { CSuperSaturdayHomePagePartViewData };
export { CSuperSaturdayHomePagePartView as default };

