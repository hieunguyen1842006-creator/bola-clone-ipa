/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";

class CBuyTalentFormViewData {
  constructor() {
    this.data = null;
  }
}
class CBuyTalentFormView extends CBusinessViewController {
  constructor() {
    this.title = N.UI_BINDING;
    this.icon = N.UI_BINDING;
    this.name = N.UI_BINDING;
    this.seasonCoin1Count = N.UI_BINDING;
  }
  RefreshUI() {
    if (!this.m_data.data) {
      return;
    }
    N.CUICommonSystem.SetTextContent(this.title.gameObject, N.CTextManager.GetInstance().GetText("RandomTalentUnlockDesc", N.CTextManager.instance.IntegerToStringWithSplit(this.m_data.data.moneyCount)));
    N.CUICommonSystem.SetObjImage(this.icon.gameObject, this.m_data.data.iconPath, this.m_puertProxyView.m_belongedFormScript);
    N.CUICommonSystem.SetTextContent(this.name.gameObject, N.CTextManager.GetInstance().GetText(this.m_data.data.name));
    N.CUICommonSystem.SetTextContent(this.seasonCoin1Count.gameObject, N.CTextManager.instance.IntegerToStringWithSplit(this.m_data.data.moneyCount));
  }
}
export { CBuyTalentFormViewData };
export { CBuyTalentFormView as default };

