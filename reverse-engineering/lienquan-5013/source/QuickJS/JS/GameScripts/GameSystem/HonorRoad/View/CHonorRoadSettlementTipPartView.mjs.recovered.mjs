/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";

class CHonorRoadSettlementTipPartViewData {
  constructor() {
    this.isFirstOpen = false;
    this.is5v5 = false;
    this.is10v10 = false;
    this.nowShowGrade = 0;
    this.nowStar = 0;
    this.oldShowGrade = 0;
    this.oldStar = 0;
    this.progressStr = "";
    this.rewardItem = undefined;
  }
}
class CHonorRoadSettlementTipPartView extends CBusinessViewController {
  constructor() {
    this.itemCell = N.UI_BINDING;
    this.txtTip = N.UI_BINDING;
    this.txtSubTip = N.UI_BINDING;
    this.txtProgress = N.UI_BINDING;
    this.imgIcon = N.UI_BINDING;
  }
  RefreshUI() {
    N.CUICommonSystem.SetObjActive(this.txtTip, this.m_data.isFirstOpen);
    N.CUICommonSystem.SetObjActive(this.txtSubTip, !this.m_data.isFirstOpen);
    N.CUICommonSystem.SetTextContentByKey(this.txtTip, "HonorRoad_SettlementTip_FirstOpen");
    N.CUICommonSystem.SetTextContent(this.txtProgress, this.m_data.progressStr);
    if (this.m_data.rewardItem) {
      if (!this.m_data.isFirstOpen) {
        N.CUICommonSystem.SetObjActive(this.imgIcon, false);
        N.CUICommonSystem.SetObjActive(this.itemCell, true);
        N.CUICommonSystem.SetObjActive(N.Utility.FindChild(this.itemCell, "lblIconCount"), false);
        N.CUICommonSystem.SetObjActive(N.Utility.FindChild(this.itemCell, "imgExperienceMark"), false);
        return;
      }
    }
    N.CUICommonSystem.SetObjActive(this.imgIcon, true);
    N.CUICommonSystem.SetObjActive(this.itemCell, false);
  }
}
export { CHonorRoadSettlementTipPartViewData };
export { CHonorRoadSettlementTipPartView as default };

