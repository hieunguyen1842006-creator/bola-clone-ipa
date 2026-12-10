/* ===== Module: <prebuilt-mod> ===== */
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class ActivityStem {
  Init() {
    bqlog.SGameLog.info("ActivityStem Init");
  }
  UnInit() {
    bqlog.SGameLog.info("ActivityStem UnInit");
  }
  static Test() {
    CSharp.Assets.Scripts.UI.CMessageBoxHelper.instance.OpenTips("流程跑通了!");
    bqlog.SGameLog.info("ActivityStem Test");
  }
}
export { ActivityStem as default };

