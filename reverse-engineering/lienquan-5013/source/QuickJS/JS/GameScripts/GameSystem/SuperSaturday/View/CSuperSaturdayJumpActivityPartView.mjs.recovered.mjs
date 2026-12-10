/* ===== Module: <prebuilt-mod> ===== */
import { CBusinessViewController } from "gameframework";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CSuperSaturdayJumpActivityElementData {
  constructor() {
    this.m_name = "";
    this.desc = "";
    this.startTime = 0n;
    this.endTime = 0n;
    this.m_activityAppId = 0;
    this.m_imageUrl = "";
    this.m_jumpEventId = "";
    this.m_jumpName = "";
    this.m_jumpForm = "";
    this.m_jumpParam1 = "";
    this.m_jumpParam2 = "";
    this.m_itemID = 0;
    this.m_itemNumDesc = "";
    this.m_isShowLabel_1 = false;
    this.m_isShowLabel_2 = false;
    this.m_isOpen = false;
    this.m_isForcast = false;
    this.m_isEnd = false;
    this.m_uesable = null;
  }
}
class CSuperSaturdayJumpActivityPartViewData {
  constructor() {
    this.m_activityList = [];
    this.m_isSuper6Open = false;
    this.m_isSuper6Forcast = false;
  }
}
class CSuperSaturdayJumpActivityPartView extends CBusinessViewController {
  constructor() {
    this.listActivity = N.UI_BINDING;
  }
  RefreshUI() {
    const dataCount = this.m_data.m_activityList.length;
    this.listActivity.SetElementAmount(dataCount);
    for (let i = 0; i < dataCount; i++) {
      const element = this.listActivity.GetElemenet(i);
      const httpImageScript = element.transform.Find("Image").GetComponent(puerts.$typeof(N.CUIHttpImageScript));
      const titleText = element.transform.Find("Name");
      const descText = element.transform.Find("Desc");
      const Title_01 = element.transform.Find("Title_01");
      const Title_02 = element.transform.Find("Title_02");
      const endMask = element.transform.Find("EndMask");
      const Tips = element.transform.Find("Tips");
      const buttonJump = element.transform.Find("Button_Jump");
      const awardObj = element.transform.Find("Award");
      N.CUICommonSystem.SetObjActive(Tips, false);
      N.CUICommonSystem.SetObjActive(buttonJump, false);
      N.CUICommonSystem.SetObjActive(endMask, false);
      N.CUICommonSystem.SetObjActive(awardObj, false);
      httpImageScript.SetImageUrl(this.m_data.m_activityList[i].m_imageUrl);
      N.CUICommonSystem.SetTextContent(titleText, this.m_data.m_activityList[i].m_name);
      N.CUICommonSystem.SetTextContent(descText, this.m_data.m_activityList[i].desc);
      const isActivityOpen = this.m_data.m_activityList[i].m_isOpen;
      const isforcast = this.m_data.m_activityList[i].m_isForcast;
      const isEnd = this.m_data.m_activityList[i].m_isEnd;
      const isShowLabel_1 = this.m_data.m_activityList[i].m_isShowLabel_1;
      const isShowLabel_2 = this.m_data.m_activityList[i].m_isShowLabel_2;
      N.CUICommonSystem.SetObjActive(Title_01, isShowLabel_1);
      N.CUICommonSystem.SetObjActive(Title_02, isShowLabel_2);
      if (isforcast) {
        const dateTime = N.Utility.ULongToDateTime(this.m_data.m_activityList[i].startTime);
        const month = dateTime.Month;
        const day = dateTime.Day;
        const dateDesc = N.CTextManager.GetInstance().GetText("SuperSaturday_Time_Desc", month.toString(), day.toString());
        N.CUICommonSystem.SetObjText(Tips, N.CTextManager.GetInstance().GetText("SuperSaturday_Activity_OpenTime_Tips", dateDesc));
        N.CUICommonSystem.SetObjActive(Tips, true);
      } else {
        if (isActivityOpen) {
          N.CUICommonSystem.SetObjActive(buttonJump, true);
        } else {
          if (isEnd) {
            N.CUICommonSystem.SetObjText(Tips, N.CTextManager.GetInstance().GetText("SuperSaturday_Activity_EndTime_Tips"));
            N.CUICommonSystem.SetObjActive(Tips, true);
            N.CUICommonSystem.SetObjActive(endMask, true);
          }
        }
      }
      const useable = this.m_data.m_activityList[i].m_uesable;
      N.CUICommonSystem.SetObjActive(awardObj, useable != null);
      if (useable != null) {
        const iconImage = awardObj.Find("Icon").GetComponent(puerts.$typeof(U.UI.Image));
        const oldFromScript = this.m_puertProxyView.m_belongedFormScript.transform.GetComponent(puerts.$typeof(N.CUIFormScriptsAdapter));
        N.CUICommonSystem.SetItemIconAsync(iconImage, useable, oldFromScript);
        const awardTips = awardObj.Find("Tips");
        N.CUICommonSystem.SetObjText(awardTips, this.m_data.m_activityList[i].m_itemNumDesc);
        bqlog.SGameLog.info(`[CSuperSaturdayJumpActivityPartView] RefreshUI itemID: ${useable.m_baseID}`);
      }
      const jumpEventScript = element.transform.Find("ClickArea").GetComponent(puerts.$typeof(N.CUIEventScript));
      jumpEventScript.SetUIEvent(N.enUIEventType.Click, 2087922108, this.m_data.m_activityList[i]);
    }
    this.listActivity.MoveElementToScrollRectHead(0);
  }
}
export { CSuperSaturdayJumpActivityElementData };
export { CSuperSaturdayJumpActivityPartViewData };
export { CSuperSaturdayJumpActivityPartView as default };

