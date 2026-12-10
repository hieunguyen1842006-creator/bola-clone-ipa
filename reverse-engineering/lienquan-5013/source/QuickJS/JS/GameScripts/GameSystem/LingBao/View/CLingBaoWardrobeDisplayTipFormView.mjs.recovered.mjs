/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { appInstance } from "../../../../MainApp.mjs";

class CLingBaoWardrobeDisplayTipFormViewData {
  constructor() {
    this.title = "";
    this.tips = "";
    this.clothes = [];
  }
}
class CLingBaoWardrobeDisplayTipFormView extends CBusinessViewController {
  constructor() {
    this.tips = N.UI_BINDING;
    this.list = N.UI_BINDING;
    this.titleText = N.UI_BINDING;
  }
  DoBusinessOpen() {
    this.RegistListener();
  }
  DoBusinessClose() {
    this.LogoutListener();
  }
  RegistListener() {
    appInstance.AddUIEventListener(-2147138555, this.OnListElementEnable, this);
  }
  LogoutListener() {
    appInstance.RemoveUIEventListener(-2147138555, this.OnListElementEnable, this);
  }
  RefreshUI() {
    if (this.titleText) {
      N.CUICommonSystem.SetTextContentByKey(this.titleText, this.m_data.title);
    }
    this.tips.text = this.m_data.tips;
    this.list.SetElementAmount(this.m_data.clothes.length);
  }
  OnListElementEnable(_uiEvent) {
    const element = _uiEvent.m_srcWidget;
    const index = _uiEvent.m_srcWidgetIndexInBelongedList;
    if (element) {
      const itemCell = N.Utility.FindChild(element, "itemCell");
      const itemCellNW = itemCell.GetComponent(puerts.$typeof(N.CUINestedWidget));
      const clothes = this.m_data.clothes[index];
      N.CUICommonSystem.SetLingBaoClothesCell(itemCellNW.WidgetTrans, this.m_puertProxyView.m_belongedFormScript, clothes.name, clothes.GetIconPath(), clothes.GetIpPath(), clothes.GetBIGQualityIconPath());
    }
  }
}
export { CLingBaoWardrobeDisplayTipFormViewData };
export { CLingBaoWardrobeDisplayTipFormView as default };

