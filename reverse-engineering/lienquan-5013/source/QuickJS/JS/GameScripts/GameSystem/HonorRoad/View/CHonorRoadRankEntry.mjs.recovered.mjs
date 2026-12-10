/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CHonorRoadRankEntryData {
  constructor() {
    this.level = 0;
  }
}
class CHonorRoadRankEntry extends CBusinessViewController {
  constructor() {
    this.iconImage = N.UI_BINDING;
    this.tips = N.UI_BINDING;
  }
  RefreshUI() {
    bqlog.SGameLog.info("CHonorRoadRankEntry RefreshUI");
    N.CUICommonSystem.SetObjActive(this.tips, true);
  }
}
export { CHonorRoadRankEntryData };
export { CHonorRoadRankEntry as default };

