/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { enCLingBaoNewlyAcquiredAssetNodeTag } from "../../View/CLingBaoWardrobeFormView.mjs";
import { bqlog } from "../../../../../Plugins/BqLog.mjs";

class CLingbaoNoteDotPartViewData {
  constructor() {
    this.noteData = undefined;
  }
}
class CLingbaoNoteDotPartView extends CBusinessViewController {
  constructor() {
    this.blueDot = N.UI_BINDING;
  }
  RefreshUI() {
    bqlog.SGameLog.info("CLingbaoNoteDotPartView RefreshUI");
    N.CUICommonSystem.SetObjActive(this.blueDot, true);
    if (this.m_data.noteData) {
      if (this.m_data.noteData.count > 0) {
        if (this.m_data.noteData.tag === enCLingBaoNewlyAcquiredAssetNodeTag.assetType) {
          if (!this.m_data.noteData.allowRedDotDisplay) {
            N.RedDotManagerSystem.instance.TryHideRedPoint(40, this.blueDot);
          }
        } else {
          N.RedDotManagerSystem.instance.TryShowRedPoint(40, this.blueDot);
          N.RedDotManagerSystem.instance.TryHideRedPoint(40, this.blueDot);
        }
      }
    } else {
      N.RedDotManagerSystem.instance.TryHideRedPoint(40, this.blueDot);
    }
    const uiEventComponets = this.m_puertProxyView.GetComponents(puerts.$typeof(N.CUIEventScript));
    for (let i = 0; i < uiEventComponets.Length; i++) {
      const eventScript = uiEventComponets.get_Item(i);
      if (eventScript.GetUIEventID(N.enUIEventType.Click) === 216665506) {
        eventScript.SetUIEvent(N.enUIEventType.Click, 216665506, this.m_data.noteData);
      }
    }
  }
}
export { CLingbaoNoteDotPartViewData };
export { CLingbaoNoteDotPartView as default };

