/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { bqlog } from "../../../Plugins/BqLog.mjs";
import { appInstance } from "../../../MainApp.mjs";
import { SettlementComplaintByVoiceCellViewData } from "./SettlementComplaintByVoiceCellView.mjs";

class SettlementComplaintByVoiceViewData {
  constructor() {
    this.cellData = new SettlementComplaintByVoiceCellViewData();
  }
}
class SettlementComplaintByVoiceView extends CBusinessViewController {
  constructor() {
    this.panelResult = N.UI_BINDING;
    this.btnComplaintAgain = N.UI_BINDING;
    this.btnConfirm = N.UI_BINDING;
    this.btnQuestion = N.UI_BINDING;
  }
  DoBusinessOpen() {
    bqlog.SGameLog.info("[SettlementSystem] View DoBusinessOpen");
    this.btnConfirm.SetUIEvent(N.enUIEventType.Click, -1923847502, null);
  }
  RefreshUI() {
    bqlog.SGameLog.info("[SettlementSystem] View RefreshUI");
    if (this.panelResult != null) {
      if (this.m_data) {
        const tsComponent = this.panelResult.GetComponent(puerts.$typeof(N.CUITsComponent));
        if (tsComponent != null) {
          appInstance.SetTsViewData(tsComponent, this.m_data.cellData);
          bqlog.SGameLog.info("[SettlementSystem] View -> CellView SetTsViewData done");
          return;
        }
        bqlog.SGameLog.error("[SettlementSystem] panelResult 上未找到 CUITsComponent");
      }
    }
  }
}
export { SettlementComplaintByVoiceViewData };
export { SettlementComplaintByVoiceView as default };

