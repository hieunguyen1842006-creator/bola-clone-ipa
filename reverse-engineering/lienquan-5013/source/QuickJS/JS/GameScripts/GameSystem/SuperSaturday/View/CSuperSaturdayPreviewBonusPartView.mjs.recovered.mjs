/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";

class CSuperSaturdayPreviewBonusElementViewData {
  constructor() {
    this.entanceType = 0;
    this.m_iconPath = "";
    this.m_title = "";
    this.m_desc = "";
    this.m_showBattleRewardTimes = false;
  }
}
class CSuperSaturdayPreviewBonusPartViewData {
  constructor() {
    this.m_dataList = [];
    this.m_battleRewardTimes = 0;
    this.m_isDuringSuperSaturday = false;
  }
}
class CSuperSaturdayPreviewBonusPartView extends CBusinessViewController {
  constructor() {
    this.listBouns = N.UI_BINDING;
    this.buttonRank = N.UI_BINDING;
    this.alone = N.UI_BINDING;
  }
  RefreshUI() {
    N.CUICommonSystem.SetObjActive(this.buttonRank, this.m_data.m_isDuringSuperSaturday);
    N.CUICommonSystem.SetObjActive(this.alone, false);
    N.CUICommonSystem.SetObjActive(this.listBouns.gameObject, false);
    const dataCount = this.m_data.m_dataList.length;
    if (dataCount == 1) {
      N.CUICommonSystem.SetObjActive(this.alone, true);
      const title = N.Utility.FindChild(this.alone, "FirstTitle");
      const desc = N.Utility.FindChild(this.alone, "SubTitle");
      N.CUICommonSystem.SetTextContent(title, this.m_data.m_dataList[0].m_title);
      N.CUICommonSystem.SetTextContent(desc, this.m_data.m_dataList[0].m_desc);
      const img = N.Utility.FindChild(this.alone, "Icon");
      N.CUICommonSystem.SetObjImage(img, this.m_data.m_dataList[0].m_iconPath, this.m_puertProxyView.m_belongedFormScript);
      return;
    }
    if (dataCount > 1) {
      N.CUICommonSystem.SetObjActive(this.listBouns.gameObject, true);
      this.listBouns.SetElementAmount(dataCount);
      for (let i = 0; i < dataCount; i++) {
        const element = this.listBouns.GetElemenet(i);
        element.transform.Find("FirstTitle").GetComponent(puerts.$typeof(U.UI.Text)).text = this.m_data.m_dataList[i].m_title;
        element.transform.Find("SubTitle").GetComponent(puerts.$typeof(U.UI.Text)).text = this.m_data.m_dataList[i].m_desc;
        img = element.transform.Find("PreviewImage");
        N.CUICommonSystem.SetObjImage(img, this.m_data.m_dataList[i].m_iconPath, this.m_puertProxyView.m_belongedFormScript);
      }
      this.listBouns.MoveElementToScrollRectHead(0);
    }
  }
}
export { CSuperSaturdayPreviewBonusElementViewData };
export { CSuperSaturdayPreviewBonusPartViewData };
export { CSuperSaturdayPreviewBonusPartView as default };

