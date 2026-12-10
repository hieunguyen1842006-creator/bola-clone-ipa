/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CTestView extends CBusinessViewController {
  DoBusinessOpen() {
    bqlog.SGameLog.error("[LingBao] CTestView DoBusinessOpen");
  }
  DoBusinessClose() {
    bqlog.SGameLog.error("[LingBao] CTestView DoBusinessClose");
  }
  RefreshUI() {
    bqlog.SGameLog.error("[LingBao] CTestView RefreshUI");
  }
}
export { CTestView as default };

