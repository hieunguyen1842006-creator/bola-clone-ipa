/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";

class CSuperSaturdayFormViewData {
  constructor() {
    this.m_isInOpenDuration = false;
    this.m_isInForcastDuration = false;
    this.m_timeToOpenSeconds = 0n;
    this.m_timeToEndSeconds = 0n;
  }
}
class CSuperSaturdayFormView extends CBusinessViewController {
  constructor() {
    this.homePagePart = N.UI_BINDING;
    this.jumpActivityPart = N.UI_BINDING;
    this.freeResPart = N.UI_BINDING;
    this.previewBonusPart = N.UI_BINDING;
    this.notInTimeBg = N.UI_BINDING;
    this.inTimeBg = N.UI_BINDING;
    this.notInTimeText = N.UI_BINDING;
    this.inTimeTimer = N.UI_BINDING;
    this.notInTimeTimer = N.UI_BINDING;
  }
  DoBusinessOpen() {
    N.CSoundManager.GetInstance().PostEvent("Play_UI40_PopUp");
  }
  RefreshUI() {
    this.inTimeBg.gameObject.CustomSetActive(this.m_data.m_isInOpenDuration);
    this.notInTimeBg.gameObject.CustomSetActive(this.m_data.m_isInForcastDuration);
    if (this.m_data.m_isInOpenDuration) {
      if (this.m_data.m_timeToEndSeconds > (24n * 3600n)) {
        this.inTimeTimer.m_timerDisplayType = N.enTimerDisplayType.D_H;
      } else {
        if (this.m_data.m_timeToEndSeconds > (1n * 3600n)) {
          if (this.m_data.m_timeToEndSeconds <= (24n * 3600n)) {
            this.inTimeTimer.m_timerDisplayType = N.enTimerDisplayType.H_M;
          }
        } else {
          this.inTimeTimer.m_timerDisplayType = N.enTimerDisplayType.M_S;
        }
      }
      this.inTimeTimer.SetTotalTime(Number(this.m_data.m_timeToEndSeconds));
      this.inTimeTimer.ReStartTimer();
      return;
    }
    if (this.m_data.m_isInForcastDuration) {
      N.CUICommonSystem.SetObjActive(this.notInTimeText.gameObject, false);
      N.CUICommonSystem.SetObjActive(this.notInTimeTimer.gameObject, false);
      if (this.m_data.m_timeToOpenSeconds > 3600n) {
        const hours = this.m_data.m_timeToOpenSeconds / 3600n;
        N.CUICommonSystem.SetObjActive(this.notInTimeText.gameObject, true);
        N.CUICommonSystem.SetObjActive(this.notInTimeTimer.gameObject, false);
        this.notInTimeText.text = N.StringHelper.Format(N.CTextManager.GetInstance().GetText("SuperSaturday_Not_InTime_Tips"), hours);
        return;
      }
      N.CUICommonSystem.SetObjActive(this.notInTimeText.gameObject, false);
      N.CUICommonSystem.SetObjActive(this.notInTimeTimer.gameObject, true);
      this.notInTimeTimer.SetTotalTime(Number(this.m_data.m_timeToOpenSeconds));
      this.notInTimeTimer.ReStartTimer();
    }
  }
  HideAllPart() {
    this.homePagePart.gameObject.CustomSetActive(false);
    this.jumpActivityPart.gameObject.CustomSetActive(false);
    this.freeResPart.gameObject.CustomSetActive(false);
    this.previewBonusPart.gameObject.CustomSetActive(false);
  }
  GetAndShowHomePagePart() {
    this.HideAllPart();
    this.homePagePart.gameObject.CustomSetActive(true);
    return this.homePagePart.LoadAndGetWidgetTrans();
  }
  GetAndShowJumpActivityart() {
    this.HideAllPart();
    this.jumpActivityPart.gameObject.CustomSetActive(true);
    return this.jumpActivityPart.LoadAndGetWidgetTrans();
  }
  GetAndShowFreeResPart() {
    this.HideAllPart();
    this.freeResPart.gameObject.CustomSetActive(true);
    return this.freeResPart.LoadAndGetWidgetTrans();
  }
  GetAndShowPreviewBonusPart() {
    this.HideAllPart();
    this.previewBonusPart.gameObject.CustomSetActive(true);
    return this.previewBonusPart.LoadAndGetWidgetTrans();
  }
}
export { CSuperSaturdayFormViewData };
export { CSuperSaturdayFormView as default };

