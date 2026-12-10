/* ===== Module: <prebuilt-mod> ===== */
import { CPartLogic } from "gameframework";
import CSuperSaturdayJumpActivityPartView from "../View/CSuperSaturdayJumpActivityPartView.mjs";
import { CSuperSaturdayJumpActivityElementData } from "../View/CSuperSaturdayJumpActivityPartView.mjs";
import { CSuperSaturdayJumpActivityPartViewData } from "../View/CSuperSaturdayJumpActivityPartView.mjs";
import { appInstance } from "../../../../MainApp.mjs";
import { bqlog } from "../../../../Plugins/BqLog.mjs";

class CSuperSaturdayJumpActivityPartLogic extends CPartLogic {
  constructor() {
    this.m_viewData = new CSuperSaturdayJumpActivityPartViewData();
  }
  SetView(cmp) {
    return new CSuperSaturdayJumpActivityPartView(cmp);
  }
  GetCurentApp() {
    return appInstance;
  }
  DoStart() {
    super.DoStart();
    this.AddEventListener();
    this.system = N.CSuperSaturdaySystem.instance;
    this.InitView();
  }
  DoStop() {
    this.RemoveEventListener();
    super.DoStop();
  }
  Restart() {
    this.InitView();
    bqlog.SGameLog.info("CSuperSaturdayJumpActivityPartLogic.Restart");
  }
  AddEventListener() {
    appInstance.AddUIEventListener(2087922108, this.OnClickJump, this);
    appInstance.AddEventHandler(N.EventIDNew.SuperSaturday_Date_Data_Refresh, this.OnDateDataRefresh, this);
    appInstance.AddUIEventListener(11800937, this.OnRewardItemholdOn, this);
    appInstance.AddUIEventListener(11801125, this.OnRewardItemholdUp, this);
  }
  RemoveEventListener() {
    appInstance.RemoveUIEventListener(2087922108, this.OnClickJump, this);
    appInstance.RemoveEventHandler(N.EventIDNew.SuperSaturday_Date_Data_Refresh, this.OnDateDataRefresh, this);
    appInstance.RemoveUIEventListener(11800937, this.OnRewardItemholdOn, this);
    appInstance.RemoveUIEventListener(11801125, this.OnRewardItemholdUp, this);
  }
  InitView() {
    this.FillAndSetViewData();
  }
  FillAndSetViewData() {
    this.m_viewData.m_isSuper6Open = this.system.IsInOpenDuration();
    this.m_viewData.m_isSuper6Forcast = this.system.IsInForcastDuration();
    const currentTime = N.Utility.ToUtcTime2Svr(BigInt(N.CRoleInfo.GetCurrentUTCTime()));
    const data = this.system.GetSuper6ActivityData();
    this.m_viewData.m_activityList = [];
    for (let i = 0; i < data.Count; i++) {
      const elementViewData = new CSuperSaturdayJumpActivityElementData();
      elementViewData.m_activityAppId = data.get_Item(i).m_activityAppId;
      elementViewData.m_imageUrl = data.get_Item(i).m_secondImageUrl;
      elementViewData.m_jumpInfo = data.get_Item(i).m_jumpInfo;
      elementViewData.m_jumpEventId = data.get_Item(i).m_receivePuertsEventId;
      elementViewData.m_name = data.get_Item(i).m_title;
      elementViewData.desc = data.get_Item(i).m_desc;
      elementViewData.startTime = data.get_Item(i).m_activityStartTime;
      elementViewData.endTime = data.get_Item(i).m_activityEndTime;
      elementViewData.m_jumpName = data.get_Item(i).m_name;
      elementViewData.m_jumpForm = data.get_Item(i).m_form;
      elementViewData.m_jumpParam1 = data.get_Item(i).m_param1;
      elementViewData.m_jumpParam2 = data.get_Item(i).m_param2;
      elementViewData.m_itemID = data.get_Item(i).itemID;
      elementViewData.m_itemNumDesc = data.get_Item(i).itemNumDesc;
      const startDateTime = N.Utility.ULongToDateTime(elementViewData.startTime);
      const endDateTime = N.Utility.ULongToDateTime(elementViewData.endTime);
      const isActivityOpen = startDateTime <= currentTime && (endDateTime >= currentTime);
      const isforcast = currentTime < startDateTime;
      const isEnd = endDateTime < currentTime;
      elementViewData.m_isShowLabel_1 = isActivityOpen && (this.system.IsInOpenDuration());
      elementViewData.m_isShowLabel_2 = isActivityOpen && (this.system.IsInForcastDuration());
      elementViewData.m_isOpen = isActivityOpen;
      elementViewData.m_isForcast = isforcast;
      elementViewData.m_isEnd = isEnd;
      if (data.get_Item(i).itemID > 0) {
        elementViewData.m_uesable = N.CUseableManager.CreateUseable(data.get_Item(i).itemType, data.get_Item(i).itemID);
      }
      this.m_viewData.m_activityList.push(elementViewData);
    }
    this.m_view.SetData(this.m_viewData);
  }
  OnClickJump(_evt) {
    const elementData = _evt.m_customizedParams;
    const startTimeStamp = N.Utility.GetLocalTimeFormattedStrToUtc(elementData.startTime.toString());
    const endTimeStamp = N.Utility.GetLocalTimeFormattedStrToUtc(elementData.endTime.toString());
    const currentTime = N.CRoleInfo.GetCurrentUTCTime();
    const isActivityOpen = startTimeStamp <= currentTime && (endTimeStamp >= currentTime);
    const isforcast = currentTime < startTimeStamp;
    const isEnd = endTimeStamp < currentTime;
    if (elementData) {
      if (isActivityOpen) {
        const urlObj = { name: elementData.m_jumpName, Form: elementData.m_jumpForm, param1: elementData.m_jumpParam1, param2: elementData.m_jumpParam2 };
        const jumpActionStr = JSON.stringify(urlObj);
        const urlAction = N.UrlAction.CreateOneFromJsonString(jumpActionStr);
        urlAction.Execute();
      }
    } else {
      if (isforcast) {
        const messageStr = N.CTextManager.GetInstance().GetText("commonNotOpenTips");
        N.OLDSYS_CUIManager.GetInstance().OpenTips(messageStr, false, 1);
      } else {
        if (isEnd) {
          messageStr = N.CTextManager.GetInstance().GetText("CommonActivityEnd");
          N.OLDSYS_CUIManager.GetInstance().OpenTips(messageStr, false, 1);
        }
      }
    }
    N.TLogReportMgr.GetInstance().ReportCustomEvent(5237, 0, 0, 0, elementData.m_jumpParam2);
  }
  OnDateDataRefresh() {
    this.FillAndSetViewData();
  }
  OnRewardItemholdOn(_evt) {
    const index = _evt.m_srcWidgetIndexInBelongedList;
    if (index < 0 || (index >= this.m_viewData.m_activityList.length)) {
      return;
    }
    const useable = this.m_viewData.m_activityList[index].m_uesable;
    if (useable) {
      const oldCuiEvent = N.OLDSYS_CUIEventManager.GetInstance().GetUIEvent();
      oldCuiEvent.m_eventID = 60;
      const params = new N.stUIEventParams();
      params.iconUseable = useable;
      oldCuiEvent.m_eventParams = params;
      oldCuiEvent.m_pointerEventData = _evt.m_pointerEventData;
      N.OLDSYS_CUIEventManager.GetInstance().DispatchUIEvent(oldCuiEvent);
    }
  }
  OnRewardItemholdUp(_evt) {
    N.OLDSYS_CUIEventManager.GetInstance().DispatchUIEvent(61);
  }
}
export { CSuperSaturdayJumpActivityPartLogic as default };

