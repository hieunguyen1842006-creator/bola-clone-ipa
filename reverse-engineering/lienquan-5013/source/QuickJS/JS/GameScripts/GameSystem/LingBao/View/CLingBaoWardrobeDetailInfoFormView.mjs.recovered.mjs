/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";

class CLingBaoWardrobeDetailInfoFormViewData {
}
class CLingBaoWardrobeDetailInfoFormView extends CBusinessViewController {
  constructor() {
    this.name = N.UI_BINDING;
    this.descTxt = N.UI_BINDING;
    this.img = N.UI_BINDING;
    this.titleText = N.UI_BINDING;
  }
  RefreshUI() {
    if (this.titleText) {
      N.CUICommonSystem.SetTextContentByKey(this.titleText, "51042140b40be6a0");
    }
    if (this.m_data.clothes) {
      const {clothes} = this.m_data;
      this.name.text = clothes.name;
      this.descTxt.text = clothes.desc;
      const itemCellNW = this.img.GetComponent(puerts.$typeof(N.CUINestedWidget));
      if (itemCellNW) {
        const itemCell = itemCellNW.WidgetTrans;
        if (itemCell) {
          N.CUICommonSystem.SetLingBaoClothesCell(itemCell, this.m_puertProxyView.m_belongedFormScript, clothes.name, clothes.GetIconPath(), clothes.GetIpPath(), clothes.GetBIGQualityIconPath());
        }
      }
    }
  }
}
export { CLingBaoWardrobeDetailInfoFormViewData };
export { CLingBaoWardrobeDetailInfoFormView as default };

