/* ===== Module: <prebuilt-mod> ===== */
import { CFormLogic } from "gameframework";
import { appInstance } from "../../../../MainApp.mjs";
import CLingBaoWardrobeDisplayTipFormView from "../View/CLingBaoWardrobeDisplayTipFormView.mjs";
import { CLingBaoWardrobeDisplayTipFormViewData } from "../View/CLingBaoWardrobeDisplayTipFormView.mjs";

class ClingBaoWardrobeDisplayTipFormLogic extends CFormLogic {
  constructor() {
    this.m_data = new CLingBaoWardrobeDisplayTipFormViewData();
  }
  static GetFormPath() {
    return "UGUI/Form/HOK/164_LingBao/LingBaoHome/Form/Form_LingBaoWardrobe_Display_Tips.prefab";
  }
  GetCurentApp() {
    return appInstance;
  }
  m_formPath() {
    return ClingBaoWardrobeDisplayTipFormLogic.GetFormPath();
  }
  SetView(cmp) {
    return new CLingBaoWardrobeDisplayTipFormView(cmp);
  }
  OnEnter() {
    N.CSoundManager.GetInstance().PostEvent("Play_V103_Sanrio_Expand");
    if (this.m_startParam) {
      this.m_data.clothes = this.m_startParam.ObjParam;
      this.m_data.title = this.m_startParam.tagStr;
      this.m_data.tips = this.m_startParam.tagStr2;
      this.m_view.SetData(this.m_data);
    }
  }
  OnLeave() {
  }
}
export { ClingBaoWardrobeDisplayTipFormLogic as default };

