/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { enSuperSaturdayHitType } from "./CSuperSaturdayFirstWinView.mjs";

class CSuperSaturdayInfoViewData {
  constructor() {
    this.m_scoreNum = 0;
    this.m_hitType = 0;
  }
}
class CSuperSaturdayInfoView extends CBusinessViewController {
  constructor() {
    this.textScoreTip = N.UI_BINDING;
    this.textMsg = N.UI_BINDING;
    this.textTitle = N.UI_BINDING;
  }
  RefreshUI() {
    if (this.m_data.m_hitType == enSuperSaturdayHitType.enSuperSaturdayHitType_NORMAL) {
      this.textScoreTip.text = N.CTextManager.GetInstance().GetText("SuperSaturday_FirstWinBonus_AddScore_Tips", this.m_data.m_scoreNum.toString());
      return;
    }
    if (this.m_data.m_hitType == enSuperSaturdayHitType.enSuperSaturdayHitType_SUPER) {
      this.textScoreTip.text = N.CTextManager.GetInstance().GetText("SuperSaturday_FirstWinBonus_AddScore_Super_Tips", this.m_data.m_scoreNum.toString());
      return;
    }
    this.textScoreTip.text = N.CTextManager.GetInstance().GetText("SuperSaturday_FirstWinBonus_AddScore_Tips", this.m_data.m_scoreNum.toString());
  }
}
export { CSuperSaturdayInfoViewData };
export { CSuperSaturdayInfoView as default };

