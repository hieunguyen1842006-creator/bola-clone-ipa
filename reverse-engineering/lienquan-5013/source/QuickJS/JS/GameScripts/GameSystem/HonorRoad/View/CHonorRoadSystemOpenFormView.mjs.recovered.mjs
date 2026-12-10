/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CHonorRoadSystemOpenFormViewData {
  constructor() {
    this.rewardInfos = undefined;
  }
}
class CHonorRoadSystemOpenFormView extends CBusinessViewController {
  constructor() {
    this.txtPlayerName = N.UI_BINDING;
    this.btnContinue = N.UI_BINDING;
    this.rewards = N.UI_BINDING;
  }
  RefreshUI() {
    bqlog.SGameLog.info("[CHonorRoadSystemOpenFormView] RefreshUI");
    for (let i = 0; i < 5; i++) {
      const itemRoot = N.Utility.FindChild(this.rewards, `Reward_${i + 1}`);
      const itemCell = N.Utility.FindChild(itemRoot, "itemCell");
      if (this.m_data.rewardInfos) {
        if (i >= 0) {
          if (i < this.m_data.rewardInfos.Count) {
            const rewardInfo = this.m_data.rewardInfos.get_Item(i);
            const useable = (rewardInfo.rewards.Count > 0 ? rewardInfo.rewards.get_Item(0) : undefined);
          }
        }
      }
    }
    for (i = 6; i <= 7; i++) {
      itemRoot = N.Utility.FindChild(this.rewards, `Reward_${i}`);
      itemCell = N.Utility.FindChild(itemRoot, "itemCell");
    }
  }
}
export { CHonorRoadSystemOpenFormViewData };
export { CHonorRoadSystemOpenFormView as default };

