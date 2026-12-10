/* ===== Module: <prebuilt-mod> ===== */
import { CPartLogic } from "gameframework";
import CLingBaoNewbieEntrancePartView from "../PartView/CLingBaoNewbieEntrancePartView.mjs";
import { CLingBaoNewbieEntrancePartViewData } from "../PartView/CLingBaoNewbieEntrancePartView.mjs";
import { appInstance } from "../../../../../MainApp.mjs";
import { bqlog } from "../../../../../Plugins/BqLog.mjs";

class CLingBaoNewbieEntrancePartLogic extends CPartLogic {
  constructor() {
    this.m_data = new CLingBaoNewbieEntrancePartViewData();
  }
  SetView(cmp) {
    return new CLingBaoNewbieEntrancePartView(cmp);
  }
  GetCurentApp() {
    return appInstance;
  }
  DoStart() {
    this.m_data.defaultSuitID = this.GetDefaultSuitID(1);
    this.m_view.SetData(this.m_data);
    bqlog.SGameLog.info("CLingBaoNewbieEntrancePartLogic DoStart");
  }
  DoStop() {
    super.DoStop();
  }
  GetDefaultSuitID(shapType) {
    let suitID = 0;
    const count = N.TdrData.ResSacredAnimalAssetSuitDatabin.size;
    for (let i = 0; i < count; i++) {
      const data = N.TdrData.ResSacredAnimalAssetSuitDatabin.get(i);
      if (data) {
        if (data.FormType === shapType) {
          if (data.IsDefaultWear === 1) {
            suitID = data.ID;
            break;
          }
        }
      }
      if (!data) {
        bqlog.SGameLog.error("data is null");
      }
    }
    return suitID;
  }
}
export { CLingBaoNewbieEntrancePartLogic as default };

