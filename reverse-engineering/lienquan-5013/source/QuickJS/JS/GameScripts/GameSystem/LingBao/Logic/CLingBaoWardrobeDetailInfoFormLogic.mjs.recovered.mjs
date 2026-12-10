/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import { appInstance } from "../../../../MainApp.mjs";
import CLingBaoWardrobeDetailInfoFormView from "../View/CLingBaoWardrobeDetailInfoFormView.mjs";
import { CLingBaoWardrobeDetailInfoFormViewData } from "../View/CLingBaoWardrobeDetailInfoFormView.mjs";
import { CLingBaoClothes } from "../View/CLingBaoWardrobeFormView.mjs";

class CLingBaoWardrobeDetailInfoFormLogic extends CFormLogic {
  constructor() {
    this.m_data = new CLingBaoWardrobeDetailInfoFormViewData();
  }
  static GetFormPath() {
    return "UGUI/Form/HOK/164_LingBao/LingBaoHome/Form/Form_LingBaoWardrobe_ClothesDetailInfo.prefab";
  }
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return CLingBaoWardrobeDetailInfoFormLogic.GetFormPath();
  }
  SetView(cmp) {
    return new CLingBaoWardrobeDetailInfoFormView(cmp);
  }
  OnEnter() {
    N.CSoundManager.GetInstance().PostEvent("Play_V103_Sanrio_Expand");
    if (this.m_startParam instanceof CLingBaoClothes) {
      this.m_data.clothes = this.m_startParam;
      this.m_view.SetData(this.m_data);
    }
  }
  OnLeave() {
  }
}
export { CLingBaoWardrobeDetailInfoFormLogic as default };

