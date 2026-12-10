/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CSuperSaturdayHomePagePreviewBounsElementViewData {
  constructor() {
    this.totalBuffCount = 0;
    this.buffCount = 0;
    this.resInfo = [];
  }
}
class CSuperSaturdayHomePagePreviewBounsElementView extends CBusinessViewController {
  constructor() {
    this.buff1 = N.UI_BINDING;
    this.buff2 = N.UI_BINDING;
    this.buff3 = N.UI_BINDING;
  }
  RefreshUI() {
    bqlog.SGameLog.info(`[SuperSaturday][CSuperSaturdayHomePagePreviewBounsElementView] totalBuffCount:${this.m_data.totalBuffCount},buffCount:${this.m_data.buffCount},resInfo:${this.m_data.resInfo}`);
    const cuiListElementScript = this.m_transform.GetComponent(puerts.$typeof(N.CUIListElementScript));
    const indexInList = cuiListElementScript.m_indexInlist;
    const layOutGroup = this.m_transform.GetComponent(puerts.$typeof(U.UI.HorizontalLayoutGroup));
    if (indexInList === 0) {
      switch (this.m_data.totalBuffCount) {
        case 2:
          layOutGroup.childAlignment = CSharp.UnityEngine.TextAnchor.MiddleRight;
          break;
        default:
          layOutGroup.childAlignment = CSharp.UnityEngine.TextAnchor.MiddleCenter;
      }
    }
    if (indexInList >= 1) {
      switch (this.m_data.totalBuffCount) {
        case 2:
          layOutGroup.childAlignment = CSharp.UnityEngine.TextAnchor.MiddleLeft;
          break;
        default:
          layOutGroup.childAlignment = CSharp.UnityEngine.TextAnchor.MiddleCenter;
      }
    }
    N.CUICommonSystem.SetObjActive(this.buff1.gameObject, false);
    N.CUICommonSystem.SetObjActive(this.buff2.gameObject, false);
    N.CUICommonSystem.SetObjActive(this.buff3.gameObject, false);
    for (let i = 0; i < this.m_data.buffCount; i++) {
      if (!(i < this.m_data.resInfo.length)) {
        break;
      }
      var buffTrans;
      switch (i) {
        case 0:
          buffTrans = this.buff1.transform;
          break;
        case 1:
          buffTrans = this.buff2.transform;
          break;
        case 2:
          buffTrans = this.buff3.transform;
          break;
        default:
          continue;
      }
      N.CUICommonSystem.SetObjActive(buffTrans.gameObject, true);
      const textTrans = N.Utility.FindChild(buffTrans, "Text2");
      N.CUICommonSystem.SetTextContent(textTrans, this.m_data.resInfo[i][1]);
      N.CUICommonSystem.SetObjImage(buffTrans, `UGUI/Form/HOK/178_SuperSaturday/Sprite/EntranceBouns/${this.m_data.resInfo[i][0]}`, this.m_puertProxyView.m_belongedFormScript);
    }
  }
}
export { CSuperSaturdayHomePagePreviewBounsElementViewData };
export { CSuperSaturdayHomePagePreviewBounsElementView as default };

