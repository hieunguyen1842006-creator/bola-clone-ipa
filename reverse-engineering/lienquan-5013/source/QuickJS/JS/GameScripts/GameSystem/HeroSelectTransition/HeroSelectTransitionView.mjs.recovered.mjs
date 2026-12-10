/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { bqlog } from "../../../Plugins/BqLog.mjs";

class HeroSelectTransitionViewData {
  constructor() {
    this.resName = null;
  }
}
class HeroSelectTransitionView extends CBusinessViewController {
  constructor() {
    this.res = N.UI_BINDING;
    this.oldForm = N.UI_BINDING;
    this.stopFunc = null;
    this.video = null;
    this.loadObj = null;
  }
  RefreshUI() {
    if (this.m_data === null) {
      return;
    }
    if (this.m_data.resName !== "") {
      if (this.m_data.resName !== null) {
        bqlog.SGameLog.info("[HeroSelectTransition] load name = {0}", this.m_data.resName);
        N.CUICommonSystem.DestroyAllChildren(this.res.transform, 0);
        const isLowDevice = N.CUICommonSystem.GetCurrentDeviceIsLow();
        this.loadObj = N.CUICommonSystem.GetInstance().LoadHolidayDynamic(this.oldForm, this.res, this.m_data.resName, this.m_data.resName, false, isLowDevice);
        if (this.loadObj === null) {
          bqlog.SGameLog.warning("[HeroSelectTransition] load {0} failed", this.m_data.resName);
          return;
        }
        this.m_puertProxyView.m_belongedFormScript.AppendUIComponents(this.loadObj);
        this.video = this.loadObj.GetComponentInChildren(puerts.$typeof(N.CUIPandoraVideoPlayerScript));
        this.loadObj.gameObject.CustomSetActive(false);
      }
    }
  }
  PlayVideo() {
    if (this.video === null || (this.loadObj === null)) {
      return;
    }
    bqlog.SGameLog.warning("[HeroSelectTransition] PlayVideo");
    this.loadObj.CustomSetActive(true);
    this.video.Play();
  }
}
export { HeroSelectTransitionViewData };
export { HeroSelectTransitionView as default };

